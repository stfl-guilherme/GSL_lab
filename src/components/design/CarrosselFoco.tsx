import { useRef, type CSSProperties } from 'react'
import type { SlideCarrossel } from '@/data/design'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { cn } from '@/lib/utils'
import { ControlesFoco, type Legenda } from './ControlesFoco'
import { distancia, focoDe, indiceAtual, mod, TOTAL } from './foco'
import { useArrasto } from './useArrasto'
import { useGeometria } from './useGeometria'
import { useMovimento } from './useMovimento'

interface CarrosselFocoProps {
  slides: SlideCarrossel[]
  legenda?: Legenda
}

// Carrossel "3 segundos". Referência: docs/referencia-design-carrossel-foco.md
export function CarrosselFoco({ slides, legenda = 'funcao' }: CarrosselFocoProps) {
  const { pos, posRef, mover, parar, irPara, anterior, proximo, onKeyDown } = useMovimento()
  const { ref, g } = useGeometria()
  const { arrastando, acabouDeArrastar, eventos } = useArrasto({ unit: g.UNIT, posRef, mover, parar, irPara })
  const palco = useRef<HTMLDivElement>(null)
  const reduzir = useMediaQuery('(prefers-reduced-motion: reduce)')
  const indice = indiceAtual(pos) // derivado: não é guardado em estado

  function irAte(d: number) {
    if (acabouDeArrastar.current) return
    // o clique deixaria o foco no botão da arte; passa para o palco, onde
    // as setas do teclado funcionam
    palco.current?.focus({ preventScroll: true })
    irPara(Math.round(posRef.current + d)) // caminho mais curto na tela
  }

  return (
    <div ref={ref} className="w-full">
      <div
        ref={palco}
        role="region"
        aria-roledescription="carrossel"
        aria-label="Carrossel 3 segundos. Use as setas do teclado para trocar de slide."
        tabIndex={0}
        onKeyDown={onKeyDown}
        {...eventos}
        // touch-pan-y: o dedo na vertical continua rolando a página
        // foco-palco: contorno em volta da arte em foco (index.css)
        // z-0: os z-index das artes (até 100) ficam presos dentro do palco
        className={cn(
          'foco-palco relative z-0 w-full touch-pan-y select-none',
          arrastando ? 'cursor-grabbing' : 'cursor-grab',
        )}
        style={
          {
            height: g.ch,
            '--foco-x': `${g.ax - g.cw / 2}px`,
            '--foco-w': `${g.cw}px`,
          } as CSSProperties
        }
      >
        {Array.from({ length: g.copias }, (_, j) => {
          const d = distancia(j, pos, g.L, g.copias)
          const f = focoDe(d, g, reduzir)
          return (
            <button
              key={j}
              type="button"
              tabIndex={-1}
              aria-label={`Ir para o slide ${mod(j, TOTAL) + 1}`}
              // j 4..7 são as segundas cópias: o leitor de tela as ignora
              aria-hidden={j >= TOTAL || undefined}
              onClick={() => irAte(d)}
              className="absolute cursor-[inherit] overflow-hidden rounded-[14px] bg-creme p-0 outline-none"
              style={{
                left: g.ax,
                top: g.ch / 2,
                width: g.cw,
                height: g.ch,
                transform: `translate(-50%, -50%) translateX(${f.x}px) scale(${f.escala})`,
                opacity: f.opacidade,
                filter: f.blur < 0.05 ? 'none' : `blur(${f.blur}px) saturate(${f.saturacao})`,
                zIndex: f.z,
                boxShadow: `0 24px 56px rgba(43,43,46,${f.sombra})`,
                visibility: f.opacidade < 0.01 ? 'hidden' : 'visible',
              }}
            >
              <img
                src={slides[j % TOTAL].src}
                alt=""
                draggable={false}
                className="pointer-events-none size-full object-cover"
              />
            </button>
          )
        })}
      </div>

      <ControlesFoco
        slide={slides[indice]}
        indice={indice}
        legenda={legenda}
        largura={g.cw}
        esquerda={g.ax - g.cw / 2}
        anterior={anterior}
        proximo={proximo}
      />
    </div>
  )
}
