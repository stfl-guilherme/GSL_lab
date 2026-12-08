import { useRef, type CSSProperties } from 'react'
import { buscarSistema, printsHeroCelular, telaIPhone, type PrintHero } from '@/data/sistemas'
import { useCenaAnimada } from '@/hooks/useCenaAnimada'
import { arco, clamp, ease, esmaecer, juntar, progressoRolagem, telaRolagem, voltaPrint, type Vetor } from '@/lib/animacao'
import { ID_HERO } from './ids'

// ---------------------------------------------------------------
// Hero da página Sistemas no CELULAR: um iPhone simples, 2 prints que
// saem da tela dele e o título embaixo. O hero rola normal com a página.
// Referência: docs/referencia-sistemas-hero-macbook.md (seção 2).
// O mesmo motor do desktop (useCenaAnimada) e a mesma ideia: o CSS
// (classes .iph-*) tem o estado final; o JS escreve as variáveis.
// A rolagem segue as mesmas regras do desktop, em pixels.
// ---------------------------------------------------------------

interface HeroIPhoneProps {
  onAbrir: (slug: string, tela: number, el: HTMLElement) => void
  reduzido: boolean
}

interface Medidas {
  A: Vetor[]
  tdy: number
}

const sombra = (k: number) =>
  `0 ${8 + 10 * k}px ${20 + 20 * k}px rgb(43 43 46 / ${0.1 + 0.04 * k})`
const rotuloPrint = (p: PrintHero) => `Abrir ${buscarSistema(p.sistema)?.nome ?? p.sistema}: ${p.rotulo}`

export function HeroIPhone({ onAbrir, reduzido }: HeroIPhoneProps) {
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
    // Aqui o aparelho não gira: dá para medir direto.
    const caixaHero = h.getBoundingClientRect()
    const caixaOrg = org.getBoundingClientRect()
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
    const s = Math.max(window.scrollY, 0) // o "quique" do iOS dá valor negativo
    const P = progressoRolagem(s)
    const e = esmaecer(s)

    // Tela: acende na entrada; apaga ao rolar (mesma regra da tela do MacBook)
    ap.style.setProperty('--so', `${Math.min(clamp((t - 1.1) / 0.2), telaRolagem(P))}`)

    // Título: só a entrada; ao rolar ele sobe com a página
    const tr = clamp((t - 1.2) / 0.8)
    tit.style.setProperty('--tp', `${ease(tr)}`)
    tit.style.setProperty('--to', `${clamp(tr / 0.25)}`)
    tit.style.setProperty('--tdy', `${tdy}px`)

    printsHeroCelular.forEach((p, i) => {
      const el = prints.current[i]
      const a = A[i]
      if (!el || !a) return
      // sem acomodação no celular: ease simples
      const u = juntar(ease((t - p.s) / p.d), voltaPrint(P, p.j))
      const { x, y } = arco(a, p.b, u, true) // true: o arco sempre sobe
      el.style.setProperty('--tx', `${x}px`)
      el.style.setProperty('--ty', `${y}px`)
      el.style.setProperty('--rr', `${p.rot * u}deg`)
      el.style.setProperty('--s', `${0.3 + 0.7 * Math.min(1, u)}`)
      el.style.setProperty('--o', `${Math.min(1, 2.5 * u)}`)
      el.style.setProperty('--e', `${e}`)
      el.inert = u <= 0.2 || e <= 0.05
    })
  }

  function limpar() {
    aparelho.current?.style.removeProperty('--so')
    for (const v of ['--tp', '--to', '--tdy']) titulo.current?.style.removeProperty(v)
    for (const el of prints.current) {
      if (!el) continue
      for (const v of ['--tx', '--ty', '--rr', '--s', '--o', '--e']) el.style.removeProperty(v)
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
          onClick={(e) => onAbrir(p.sistema, p.tela ?? 0, e.currentTarget)}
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
