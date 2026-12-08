import { useRef, type CSSProperties } from 'react'
import { Header } from '@/components/Header'
import { MacbookPro } from '@/components/ui/macbook-pro'
import { buscarSistema, printsHeroDesktop, telaMacbook, type PrintHero } from '@/data/sistemas'
import { useCenaAnimada } from '@/hooks/useCenaAnimada'
import { arco, clamp, ease, juntar, settle, smooth, type Vetor } from '@/lib/animacao'
import { ID_HERO } from './ids'

// ---------------------------------------------------------------
// Hero da página Sistemas no DESKTOP: um MacBook e 5 prints que saem
// da tela dele. Referência: docs/referencia-sistemas-hero-macbook.md (1).
//
// O que está escrito no JSX e no CSS (classes .mac-*) é o ESTADO FINAL:
// tampa a 47°, tela acesa, título e prints no lugar. É isso que aparece
// com "reduzir animações".
// ---------------------------------------------------------------

interface HeroMacProps {
  onAbrir: (slug: string, tela: number, el: HTMLElement) => void
  reduzido: boolean // "reduzir animações": fica no estado final, sem pin
}

// Quanto a pessoa rola com o hero PARADO (preso no topo), em vh: o
// .mac-pin tem esta altura e o .mac-stick (100vh) gruda dentro dele, então
// o trecho preso é ALTURA_PIN_VH − 100. Com 150 são 50vh (com 30vh os
// prints voltavam num clique só da rodinha do mouse). As fórmulas da
// volta usam P de 0 a 1 nesse trecho: diminuir só deixa a volta mais rápida.
const ALTURA_PIN_VH = 150

// Medidas lidas do DOM em medir() e usadas a cada quadro em desenhar().
interface Medidas {
  A: Vetor[] // por print: do centro final até a origem (centro da tela)
  tdy: number // do centro do título até a origem, na vertical
  pinTopo: number // onde o .mac-pin começa na página
  curso: number // quanto se rola com o hero preso (ALTURA_PIN_VH − 100, em px)
}

// Sombra do cartão pela força k (0–1).
const sombra = (k: number) =>
  `0 ${8 + 10 * k}px ${20 + 20 * k}px rgb(43 43 46 / ${0.1 + 0.04 * k})`

// "Abrir Audota: perfil do cão"
const rotuloPrint = (p: PrintHero) => `Abrir ${buscarSistema(p.sistema)?.nome ?? p.sistema}: ${p.rotulo}`

export function HeroMac({ onAbrir, reduzido }: HeroMacProps) {
  // Refs = "ponteiros" para os elementos do DOM. Mudar um ref NÃO faz o
  // React redesenhar; é por eles que o JS escreve as variáveis CSS.
  const pin = useRef<HTMLDivElement>(null)
  const stick = useRef<HTMLDivElement>(null)
  const hero = useRef<HTMLElement>(null)
  const titulo = useRef<HTMLHeadingElement>(null)
  const aparelho = useRef<HTMLDivElement>(null)
  const origem = useRef<HTMLSpanElement>(null)
  const prints = useRef<(HTMLButtonElement | null)[]>([])
  const medidas = useRef<Medidas>({ A: [], tdy: 0, pinTopo: 0, curso: 1 })

  // ---------- medir: lê posições (no início e quando o tamanho muda) ----------
  function medir() {
    const h = hero.current
    const mac = aparelho.current
    const org = origem.current
    const tit = titulo.current
    if (!h || !mac || !org || !tit || !pin.current || !stick.current) return

    // A origem (centro da tela) muda de lugar quando a tampa gira: medimos
    // SEMPRE com a tampa a 47°. Trocamos --la por um instante, lemos, e
    // devolvemos o valor (tudo no mesmo quadro: nada disso é pintado).
    const laAntes = mac.style.getPropertyValue('--la')
    mac.style.setProperty('--la', '47deg')
    const caixaHero = h.getBoundingClientRect()
    const caixaOrg = org.getBoundingClientRect()
    mac.style.setProperty('--la', laAntes)
    const o: Vetor = { x: caixaOrg.left - caixaHero.left, y: caixaOrg.top - caixaHero.top }

    // Lugar FINAL de cada print: offsetLeft/Top ignoram transform (é a
    // posição do CSS), diferente do getBoundingClientRect.
    const A = prints.current.map((el) =>
      el ? { x: o.x - (el.offsetLeft + el.offsetWidth / 2), y: o.y - (el.offsetTop + el.offsetHeight / 2) } : { x: 0, y: 0 },
    )
    const tdy = o.y - (tit.offsetTop + tit.offsetHeight / 2)
    const pinTopo = pin.current.getBoundingClientRect().top + window.scrollY
    const curso = Math.max(1, pin.current.offsetHeight - stick.current.offsetHeight)
    medidas.current = { A, tdy, pinTopo, curso }
  }

  // ---------- desenhar: calcula o quadro e escreve as variáveis ----------
  // t = segundos desde o início da entrada (Infinity = acabou).
  function desenhar(t: number) {
    const mac = aparelho.current
    const tit = titulo.current
    if (!mac || !tit) return
    const { A, tdy, pinTopo, curso } = medidas.current
    // P: 0 no topo do pin → 1 no fim do trecho em que ele fica preso
    const P = clamp((window.scrollY - pinTopo) / curso)

    // Tampa: abre de −90° a 47° na entrada; fecha de volta ao rolar.
    const la = Math.min(-90 + 137 * ease(t / 0.9), 47 - 137 * smooth((P - 0.55) / 0.35))
    const so = Math.min(clamp((t - 0.5) / 0.25), 1 - clamp((P - 0.55) / 0.12))
    mac.style.setProperty('--la', `${la}deg`)
    mac.style.setProperty('--so', `${so}`)
    // Abaixo de −50° a tampa vira um "bloco" preto do tamanho da base
    // (efeito da perspectiva): some com fade + blur entre −40° e −60°.
    // A linha da dobradiça faz o contrário, no mesmo trecho: enquanto a
    // tampa não aparece, só a linha aparece. Vale na abertura e no
    // fechamento, porque depende só do ângulo.
    const lo = clamp((la + 60) / 20) // 0 até −60°, 1 a partir de −40°
    mac.style.setProperty('--lo', `${lo}`)
    mac.style.setProperty('--hl', `${1 - lo}`)

    // Título: tr = presença (opacidade), tp = crescimento (com curva na entrada)
    const trEntrada = clamp((t - 0.6) / 0.8)
    const trRolagem = 1 - smooth((P - 0.35) / 0.3)
    const tr = Math.min(trEntrada, trRolagem)
    const tp = Math.min(ease(trEntrada), trRolagem)
    tit.style.setProperty('--tp', `${tp}`)
    tit.style.setProperty('--to', `${clamp(tr / 0.25)}`)
    tit.style.setProperty('--tdy', `${tdy}px`)

    // Prints: u = 0 dentro da tela, 1 no lugar.
    printsHeroDesktop.forEach((p, i) => {
      const el = prints.current[i]
      const a = A[i]
      if (!el || !a) return
      const u = juntar(settle((t - p.s) / p.d), 1 - smooth((P - p.j * 0.08) / 0.23))
      const { x, y } = arco(a, p.b, u)
      el.style.setProperty('--tx', `${x}px`)
      el.style.setProperty('--ty', `${y}px`)
      el.style.setProperty('--rr', `${p.rot * u}deg`)
      el.style.setProperty('--s', `${0.3 + 0.7 * Math.min(1, u)}`)
      el.style.setProperty('--o', `${Math.min(1, 2.5 * u)}`)
      // quase dentro da tela: inert tira do Tab e do clique
      el.inert = u <= 0.2
    })
  }

  // ---------- limpar: volta ao CSS puro (estado final) ----------
  function limpar() {
    for (const v of ['--la', '--so', '--hl', '--lo']) aparelho.current?.style.removeProperty(v)
    for (const v of ['--tp', '--to', '--tdy']) titulo.current?.style.removeProperty(v)
    for (const el of prints.current) {
      if (!el) continue
      for (const v of ['--tx', '--ty', '--rr', '--s', '--o']) el.style.removeProperty(v)
      el.inert = false
    }
  }

  useCenaAnimada({
    ativa: !reduzido,
    duracao: 2.6,
    medir,
    desenhar,
    limpar,
    observar: () => [hero.current, titulo.current],
  })

  return (
    // .mac-pin é mais alto que a tela (ALTURA_PIN_VH); o .mac-stick, dentro
    // dele, gruda no topo (sticky) enquanto a página rola o que sobra.
    // A altura vai como variável (--pin) e não como height: assim a regra
    // de movimento reduzido do CSS (height: auto) ainda consegue ganhar.
    <div ref={pin} className="mac-pin" style={{ '--pin': `${ALTURA_PIN_VH}vh` } as CSSProperties}>
      <div ref={stick} className="mac-stick">
        <Header variant="pagina" />

        <section ref={hero} id={ID_HERO} aria-labelledby="sistemas-titulo" className="mac-hero">
          <h1 ref={titulo} id="sistemas-titulo" className="mac-titulo">
            Sistemas
          </h1>

          {/* Enfeite: aria-hidden tira do leitor de tela */}
          <div aria-hidden="true">
            <MacbookPro
              ref={aparelho}
              className="mac-aparelho"
              tela={
                <>
                  <img src={telaMacbook} alt="" className="size-full object-cover object-left-top" />
                  {/* Ponto no centro da tela: a origem dos prints */}
                  <span ref={origem} className="mac-origem" />
                </>
              }
            >
              {/* Borda da tampa fechada (só aparece com ela quase fechada) */}
              <span className="mac-dobradica" />
            </MacbookPro>
          </div>

          {printsHeroDesktop.map((p, i) => (
            <button
              key={p.src}
              ref={(el) => {
                prints.current[i] = el
              }}
              type="button"
              aria-haspopup="dialog"
              aria-label={rotuloPrint(p)}
              onClick={(e) => onAbrir(p.sistema, p.tela ?? 0, e.currentTarget)}
              className="mac-print"
              // Variáveis CSS no style: o TypeScript não conhece "--rot",
              // por isso o "as CSSProperties" (dizemos: confie, é CSS válido).
              style={{ ...p.pos, '--rot': `${p.rot}deg` } as CSSProperties}
            >
              <span className="mac-cartao" style={{ boxShadow: sombra(p.k) }}>
                <img src={p.src} alt="" className="size-full object-cover object-left-top" />
              </span>
            </button>
          ))}
        </section>
      </div>
    </div>
  )
}
