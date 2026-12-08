import { useRef, type CSSProperties } from 'react'
import { buscarSistema, printsHeroCelular, telaIPhone, type PrintHero } from '@/data/sistemas'
import { useCenaAnimada } from '@/hooks/useCenaAnimada'
import { arco, clamp, ease, juntar, trecho, trechoLinear, voltaPrint, type Intervalo, type Vetor } from '@/lib/animacao'
import { ID_HERO } from './ids'

// ---------------------------------------------------------------
// Hero da página Sistemas no CELULAR: um iPhone simples, 2 prints que
// saem da tela dele e o título embaixo. O hero rola normal com a página.
// Referência: docs/referencia-sistemas-hero-macbook.md (seção 2).
// O mesmo motor do desktop (useCenaAnimada) e a mesma ideia: o CSS
// (classes .iph-*) tem o estado final; o JS escreve as variáveis.
// Ao rolar, a mesma cena do desktop (sem a tampa): prints e título
// voltam para a tela, a tela apaga e o iPhone some.
// ---------------------------------------------------------------

interface HeroIPhoneProps {
  onAbrirPrevia: (print: PrintHero, el: HTMLElement) => void // abre a prévia do print
  reduzido: boolean
}

// Quando cada etapa acontece, em PIXELS rolados, como [início, fim].
// Mais curto que no desktop: o hero do celular é menor.
const ROLAGEM_IPHONE = {
  prints: [0, 200], // os prints voltam para dentro da tela
  atrasoPrint: 0, // os dois voltam juntos (os dois têm j = 0)
  titulo: [80, 260], // "Sistemas" volta para dentro da tela
  tela: [240, 280], // a tela apaga
  sumir: [280, 400], // o iPhone some: esmaece, desfoca e desce 24px
} as const satisfies Record<string, Intervalo | number>

const J_MAXIMO = Math.max(...printsHeroCelular.map((p) => p.j))

interface Medidas {
  A: Vetor[]
  tdy: number
}

const sombra = (k: number) =>
  `0 ${8 + 10 * k}px ${20 + 20 * k}px rgb(43 43 46 / ${0.1 + 0.04 * k})`
const rotuloPrint = (p: PrintHero) => `Ver print do ${buscarSistema(p.sistema)?.nome ?? p.sistema}: ${p.rotulo}`

export function HeroIPhone({ onAbrirPrevia, reduzido }: HeroIPhoneProps) {
  const hero = useRef<HTMLElement>(null)
  const titulo = useRef<HTMLHeadingElement>(null)
  const aparelho = useRef<HTMLDivElement>(null)
  const origem = useRef<HTMLSpanElement>(null)
  const prints = useRef<(HTMLButtonElement | null)[]>([])
  const medidas = useRef<Medidas>({ A: [], tdy: 0 })

  function medir() {
    const h = hero.current
    const org = origem.current
    const tit = titulo.current
    if (!h || !org || !tit) return
    // O aparelho não gira, mas desce 24px ao sumir: medimos com --mo em 1.
    const ap = aparelho.current
    const moAntes = ap?.style.getPropertyValue('--mo') ?? ''
    ap?.style.setProperty('--mo', '1')
    const caixaHero = h.getBoundingClientRect()
    const caixaOrg = org.getBoundingClientRect()
    ap?.style.setProperty('--mo', moAntes)
    const o: Vetor = { x: caixaOrg.left - caixaHero.left, y: caixaOrg.top - caixaHero.top }
    const A = prints.current.map((el) =>
      el ? { x: o.x - (el.offsetLeft + el.offsetWidth / 2), y: o.y - (el.offsetTop + el.offsetHeight / 2) } : { x: 0, y: 0 },
    )
    const tdy = o.y - (tit.offsetTop + tit.offsetHeight / 2)
    medidas.current = { A, tdy }
  }

  function desenhar(t: number) {
    const tit = titulo.current
    const ap = aparelho.current
    if (!tit || !ap) return
    const { A, tdy } = medidas.current
    const R = ROLAGEM_IPHONE
    const s = Math.max(window.scrollY, 0) // o "quique" do iOS dá valor negativo

    // Tela: acende na entrada; apaga ao rolar
    ap.style.setProperty('--so', `${Math.min(clamp((t - 1.1) / 0.2), 1 - trechoLinear(R.tela, s))}`)
    // O iPhone inteiro some no fim
    ap.style.setProperty('--mo', `${1 - trecho(R.sumir, s)}`)

    // Título: nasce da tela na entrada e volta para ela ao rolar
    const trEntrada = clamp((t - 1.2) / 0.8)
    const tpRolagem = 1 - trecho(R.titulo, s)
    tit.style.setProperty('--tp', `${Math.min(ease(trEntrada), tpRolagem)}`)
    tit.style.setProperty('--to', `${Math.min(clamp(trEntrada / 0.25), clamp(tpRolagem / 0.25))}`)
    tit.style.setProperty('--tb', `${1 - tpRolagem}`)
    tit.style.setProperty('--tdy', `${tdy}px`)

    printsHeroCelular.forEach((p, i) => {
      const el = prints.current[i]
      const a = A[i]
      if (!el || !a) return
      // sem acomodação no celular: ease simples
      const u = juntar(ease((t - p.s) / p.d), voltaPrint(R.prints, R.atrasoPrint, p.j, J_MAXIMO, s))
      const { x, y } = arco(a, p.b, u, true) // true: o arco sempre sobe
      el.style.setProperty('--tx', `${x}px`)
      el.style.setProperty('--ty', `${y}px`)
      el.style.setProperty('--rr', `${p.rot * u}deg`)
      el.style.setProperty('--s', `${0.3 + 0.7 * Math.min(1, u)}`)
      el.style.setProperty('--o', `${Math.min(1, 2.5 * u)}`)
      el.inert = u <= 0.2
    })
  }

  function limpar() {
    for (const v of ['--so', '--mo']) aparelho.current?.style.removeProperty(v)
    for (const v of ['--tp', '--to', '--tb', '--tdy']) titulo.current?.style.removeProperty(v)
    for (const el of prints.current) {
      if (!el) continue
      for (const v of ['--tx', '--ty', '--rr', '--s', '--o']) el.style.removeProperty(v)
      el.inert = false
    }
  }

  useCenaAnimada({
    ativa: !reduzido,
    duracao: 2.5,
    medir,
    desenhar,
    limpar,
    observar: () => [hero.current, titulo.current],
  })

  return (
    <section ref={hero} id={ID_HERO} aria-labelledby="sistemas-titulo" className="iph-hero">
      {/* mac-titulo traz o estilo e a animação; iph-titulo só muda o lugar */}
      <h1 ref={titulo} id="sistemas-titulo" className="mac-titulo iph-titulo">
        Sistemas
      </h1>

      <div ref={aparelho} aria-hidden="true" className="iph-aparelho">
        <svg viewBox="0 0 193 400" className="absolute inset-0 size-full">
          <rect width="193" height="400" rx="34" fill="#D3D3D6" />
          <rect x="3.5" y="3.5" width="186" height="393" rx="31" fill="#1C1C1E" />
        </svg>
        <div className="iph-tela">
          <img src={telaIPhone} alt="" className="size-full object-cover object-top" />
          <span ref={origem} className="mac-origem" />
        </div>
        <span className="iph-ilha" />
      </div>

      {printsHeroCelular.map((p, i) => (
        <button
          key={p.src}
          ref={(el) => {
            prints.current[i] = el
          }}
          type="button"
          aria-haspopup="dialog"
          aria-label={rotuloPrint(p)}
          onClick={(e) => onAbrirPrevia(p, e.currentTarget)}
          className="mac-print iph-print"
          style={{ ...p.pos, '--rot': `${p.rot}deg` } as CSSProperties}
        >
          <span className="mac-cartao" style={{ boxShadow: sombra(p.k) }}>
            <img src={p.src} alt="" className="size-full object-cover object-left-top" />
          </span>
        </button>
      ))}
    </section>
  )
}
