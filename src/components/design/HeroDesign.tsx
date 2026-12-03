import { useEffect, useRef, useState } from 'react'
import { Eyebrow } from '@/components/Eyebrow'
import { Lightbox } from '@/components/Lightbox'
import { artesHero, itemDoVisualizador, type ArteHero } from '@/data/design'
import type { ImageItem } from '@/data/portfolio'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { ArtePendurada } from './ArtePendurada'

export const ID_HERO_DESIGN = 'design-hero'

// As duas listas são calculadas UMA vez, fora do componente: no celular
// entram só as artes que têm posição de celular.
const ARTES_DESKTOP = artesHero
const ARTES_CELULAR = artesHero.filter((a) => a.celular)

// Acima de 4px rolados, o balanço de repouso congela.
const ROLAGEM_PAUSA_SWAY = 4

// A queda usa só 60% da rolagem: as artes precisam de mais rolagem para
// chegar embaixo (com 100%, como no protótipo, caíam rápido demais).
const RITMO_QUEDA = 0.6

// Onde a queda para: aqui a opacidade já chegou a 0 (120 + 360, abaixo).
const FIM_QUEDA = 480

// Limita um número entre 0 e 1.
const limitar = (n: number) => Math.min(Math.max(n, 0), 1)

// Escreve a queda de todas as artes para uma rolagem "s" (em px).
// Fica fora do componente: é só conta, não usa nada do React.
function aplicarQueda(s: number, artes: ArteHero[], els: (HTMLDivElement | null)[], desktop: boolean) {
  // "q" é a rolagem que a queda enxerga. As fórmulas abaixo são as da
  // referência, com q no lugar de s. Em px reais de rolagem:
  //   giro completo aos 833px (500 / 0,6)
  //   opacidade some entre 200px e 800px (120 / 0,6 e 480 / 0,6)
  // O teto é obrigatório: um elemento deslocado com transform ainda aumenta
  // a área rolável. Sem ele, a arte (mesmo invisível) descia, a página
  // crescia, dava para rolar mais, ela descia mais… sem fim.
  const q = Math.min(s * RITMO_QUEDA, FIM_QUEDA)
  const p = limitar(q / 500) // 0 → 1: quanto já girou
  const opacidade = 1 - limitar((q - 120) / 360)

  artes.forEach((arte, i) => {
    const el = els[i]
    if (!el) return
    const { f, dir } = desktop ? arte.desktop : arte.celular!
    // (1 + q/700) cresce com a rolagem: a queda acelera, como a gravidade
    const quedaY = q * f * (1 + q / 700)
    el.style.transform = `translate3d(0, ${quedaY}px, 0) rotate(${dir * 16 * p}deg)`
    el.style.opacity = String(opacidade)
  })
}

// Hero da página Design: título no centro e artes "penduradas" ao redor.
// Referência: docs/referencia-design-pagina.md, seção 1.
export function HeroDesign() {
  // Mesmo ponto de troca do md: do Tailwind (761px).
  const desktop = useMediaQuery('(min-width: 47.5625rem)')
  // "Reduzir animações" ligado: as animações CSS a regra do fim do
  // index.css já desliga; este valor desliga as que dependem de JS.
  const parado = useMediaQuery('(prefers-reduced-motion: reduce)')
  const artes = desktop ? ARTES_DESKTOP : ARTES_CELULAR

  // Elementos que a rolagem mexe. Refs, e não estado: o React não precisa
  // saber dessas mudanças, quem desenha é o navegador.
  const camada = useRef<HTMLDivElement>(null)
  const flys = useRef<(HTMLDivElement | null)[]>([])

  // Arte aberta no visualizador (null = nenhuma). Clicar numa arte do hero
  // abre a mesma imagem grande, como os slides do Carrossel.
  const [aberta, setAberta] = useState<ImageItem | null>(null)

  // Queda ao rolar. Um listener de scroll, e a cada quadro no máximo uma
  // escrita de transform/opacity direto nos elementos.
  // Por que não setState? setState a cada scroll faria o React redesenhar
  // o hero umas 60 vezes por segundo só para trocar um número no style.
  // Escrevendo no elemento, o React nem fica sabendo: só o navegador
  // recalcula a posição, o que é bem mais barato.
  useEffect(() => {
    if (parado) {
      // "reduzir animações": as artes ficam no lugar. Se a opção foi
      // ligada com a página já rolada, apaga a queda que estava escrita.
      for (const el of flys.current) {
        el?.style.removeProperty('transform')
        el?.style.removeProperty('opacity')
      }
      return
    }

    // O scroll pode disparar várias vezes entre dois quadros da tela.
    // requestAnimationFrame agenda a conta para o próximo quadro; se já
    // há uma agendada (pedido !== 0), as outras chamadas não fazem nada.
    let pedido = 0

    function atualizar() {
      pedido = 0
      const s = Math.max(window.scrollY, 0) // o "quique" do iOS dá valor negativo
      camada.current?.classList.toggle('is-rolando', s > ROLAGEM_PAUSA_SWAY)
      aplicarQueda(s, artes, flys.current, desktop)
    }

    function onScroll() {
      if (pedido === 0) pedido = requestAnimationFrame(atualizar)
    }

    atualizar() // a página pode abrir já rolada (F5 no meio dela)
    // passive: avisa que não vamos chamar preventDefault, então o
    // navegador não precisa esperar este código para rolar
    window.addEventListener('scroll', onScroll, { passive: true })
    // Limpeza: roda ao sair da página ou antes de o efeito rodar de novo
    // (trocou celular ↔ desktop). Sem ela, os listeners se acumulariam.
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(pedido)
    }
  }, [artes, desktop, parado])

  return (
    <section
      id={ID_HERO_DESIGN}
      aria-labelledby="design-titulo"
      // overflow-x-clip: corta as artes que passam da borda da tela, mas
      // (ao contrário do overflow-hidden) deixa o eixo y livre.
      // h-(--hero-h): a altura do hero vem de uma variável definida na raiz
      // da página (index.css, .design-espacos), porque as artes e o degradê
      // do Carrossel também usam esse valor.
      // pb no celular: em telas baixas, tira de 0 a 80px de baixo da área de
      // centralização (a barra inferior tem 64px + 16px da borda), para a
      // frase não parar embaixo dela. Em telas altas sobra espaço e vale 0.
      className="relative flex h-(--hero-h) items-center justify-center overflow-x-clip pb-[clamp(0px,calc(720px-100svh),80px)] text-center md:pb-0"
    >
      {/* Camada das artes: cobre o hero inteiro. É enfeite (as mesmas
          artes aparecem nas seções, com descrição), então fica escondida
          do leitor de tela. pointer-events-none: só as artes recebem o
          mouse, o espaço vazio entre elas não.
          O clique que abre a arte grande é um atalho para mouse e toque:
          as artes não entram no Tab, porque estão escondidas do leitor de
          tela e repetem as imagens das seções abaixo. */}
      <div ref={camada} aria-hidden="true" className="pointer-events-none absolute inset-0">
        {artes.map((arte, i) => (
          // a key muda junto com o conjunto: trocar de celular para desktop
          // monta artes novas, em vez de reaproveitar as com outra posição
          <ArtePendurada
            key={`${desktop ? 'd' : 'c'}-${arte.id}`}
            arte={arte}
            desktop={desktop}
            indice={i}
            parado={parado}
            // "ref de função": o React chama com o elemento ao montar
            // (e com null ao desmontar); guardamos na posição i
            flyRef={(el) => {
              flys.current[i] = el
            }}
            onAbrir={() => setAberta(itemDoVisualizador(`hero-${arte.id}`, arte.arte))}
          />
        ))}
      </div>

      {/* Texto: relative + z-[3] o coloca acima das artes */}
      <div className="relative z-[3] max-w-[820px] px-5">
        <Eyebrow className="dh-eyebrow">GSL Lab · Design</Eyebrow>
        <h1
          id="design-titulo"
          className="dh-titulo text-[52px] leading-[.98] font-extrabold tracking-[-.035em] md:text-display md:leading-[.98]"
        >
          Design <span className="text-brand">gráfico.</span>
        </h1>
        <p className="dh-frase mx-auto mt-[18px] max-w-[300px] text-[16px] leading-[1.55] text-ink md:mt-6 md:max-w-[500px] md:text-[18px]">
          Artes para redes sociais e divulgação, feitas para segurar o olhar nos primeiros segundos.
        </p>
      </div>

      {/* O visualizador abre por cima de tudo (o Radix o leva para o fim do
          <body>), então não importa estar dentro da camada das artes. */}
      {aberta && <Lightbox item={aberta} onClose={() => setAberta(null)} />}
    </section>
  )
}
