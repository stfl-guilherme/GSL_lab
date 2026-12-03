import { useRef, useState, type AnimationEvent, type CSSProperties } from 'react'
import { BASE_CELULAR, BASE_DESKTOP, emPct, larguraDesktop, type ArteHero } from '@/data/design'
import { cn } from '@/lib/utils'

// Acima disto (px rolados) a arte já está caindo: o hover não balança.
const ROLAGEM_MAX_BALANCO = 8

// "px da base × escala" em CSS, com escala = min(largura do hero / 1440,
// altura do hero / 900). O CSS não divide um comprimento por outro, então
// a conta vai para dentro do min(): px/1440 da largura (em %) ou px/900 da
// altura (--hero-h). Com px negativo, o menor valor × um número negativo
// vira o MAIOR resultado, por isso o max().
function escalado(px: number) {
  const pelaLargura = `${(px / BASE_DESKTOP.largura) * 100}%`
  const pelaAltura = `calc(var(--hero-h) * ${px / BASE_DESKTOP.altura})`
  return `${px < 0 ? 'max' : 'min'}(${pelaLargura}, ${pelaAltura})`
}

// Desktop: posição e largura a partir do CENTRO do hero, na mesma escala.
//   centro da arte = 50% + (x + largura/2 − 720) × escala
//   borda esquerda = centro − largura × escala / 2 = 50% + (x − 720) × escala
// Em 1440×900 a escala é 1 e "left" dá exatamente x.
function posicaoDesktop(arte: ArteHero) {
  return {
    left: `calc(50% + ${escalado(arte.desktop.x - BASE_DESKTOP.largura / 2)})`,
    top: emPct(arte.desktop.y, BASE_DESKTOP.altura),
    width: escalado(larguraDesktop(arte)),
  }
}

// Celular: posição em % do hero; largura limitada pela altura (base 844).
function posicaoCelular(arte: ArteHero) {
  const pos = arte.celular!
  return {
    left: emPct(pos.x, BASE_CELULAR.largura),
    top: emPct(pos.y, BASE_CELULAR.altura),
    width: `min(${emPct(pos.w, BASE_CELULAR.largura)}, calc(var(--hero-h) * ${pos.w / BASE_CELULAR.altura}))`,
  }
}

interface ArtePenduradaProps {
  arte: ArteHero
  desktop: boolean // qual conjunto de posições usar
  indice: number // posição na lista: escalona a entrada (80 ms cada)
  parado: boolean // "reduzir animações" ligado: nada se mexe
  // ref de função: o HeroDesign guarda o .arte-fly para escrever a queda
  flyRef: (el: HTMLDivElement | null) => void
  onAbrir: () => void // clique: abre a arte grande no visualizador
}

// Uma arte "pendurada" do hero. São 4 elementos, um dentro do outro, e
// cada um cuida de UM movimento (ver a explicação em index.css, bloco
// "Hero da página Design").
export function ArtePendurada({ arte, desktop, indice, parado, flyRef, onAbrir }: ArtePenduradaProps) {
  // O "!" diz ao TypeScript: "no celular, esta arte TEM celular". É verdade
  // porque o HeroDesign só manda para cá, no celular, as que têm.
  const pos = desktop ? arte.desktop : arte.celular!

  // Estado, e não ref: estes dois mudam a TELA (classes), e só mudam no
  // começo e no fim de um balanço, nunca a cada quadro.
  const [balancando, setBalancando] = useState(false)
  const [elevada, setElevada] = useState(false) // z-index maior
  // Ref, e não estado: "o mouse está em cima?" só é LIDO nos eventos;
  // mudar isso não precisa redesenhar nada.
  const dentro = useRef(false)

  function handleEnter() {
    dentro.current = true
    // Já balançando: deixa terminar (não recomeça a cada entrada do mouse).
    if (parado || balancando || window.scrollY > ROLAGEM_MAX_BALANCO) return
    setBalancando(true)
    setElevada(true)
  }

  function handleLeave() {
    dentro.current = false
    // Se ainda balança, quem baixa a arte é o fim da animação (abaixo).
    if (!balancando) setElevada(false)
  }

  // O navegador avisa quando uma animação CSS termina. É mais confiável que
  // um setTimeout de 1200 ms: se a aba ficar em segundo plano ou a duração
  // mudar no CSS, o aviso continua chegando na hora certa.
  // O evento "borbulha": a entrada (arte-drop) deste elemento também avisa
  // aqui, por isso filtramos pelo nome.
  function handleAnimationEnd(e: AnimationEvent<HTMLDivElement>) {
    if (e.animationName !== 'arte-swing') return
    setBalancando(false)
    if (!dentro.current) setElevada(false)
  }

  return (
    <div
      ref={flyRef}
      className={cn(
        'arte-fly',
        elevada && 'is-elevada',
        // variante com media query própria: só vale se a tela tiver até 700px de altura
        !desktop && arte.someEmCelularBaixo && '[@media(max-height:700px)]:hidden',
      )}
      // --hero-h vem da raiz da página (index.css, .design-espacos)
      style={desktop ? posicaoDesktop(arte) : posicaoCelular(arte)}
    >
      <div
        className={cn('arte-hang', balancando && 'is-balancando')}
        onAnimationEnd={handleAnimationEnd}
        // variáveis CSS próprias precisam do "as CSSProperties"
        style={
          {
            '--atraso': `${0.15 + indice * 0.08}s`,
            '--dir': pos.dir,
          } as CSSProperties
        }
      >
        <div
          className="arte-sway"
          style={{ '--dur': `${arte.dur}s`, '--ph': `${arte.ph}s`, '--amp': arte.amp } as CSSProperties}
        >
          {/* pointerenter/leave valem para mouse E toque: no celular, o
              toque dispara o "enter" e, ao soltar o dedo, o "leave" */}
          <div
            className="arte-pa"
            style={{ '--r': `${pos.r}deg` } as CSSProperties}
            onPointerEnter={handleEnter}
            onPointerLeave={handleLeave}
            onClick={onAbrir}
          >
            <img src={arte.arte.src} alt="" draggable={false} style={{ aspectRatio: arte.arte.proporcao }} />
          </div>
        </div>
      </div>
    </div>
  )
}
