import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { ReactNode } from 'react'
import type { SlideCarrossel } from '@/data/design'
import { cn } from '@/lib/utils'
import { TOTAL } from './foco'

export type Legenda = 'funcao' | 'contador'

interface ControlesFocoProps {
  slide: SlideCarrossel // o slide em foco
  indice: number        // 0 a 3
  legenda: Legenda
  largura: number       // a mesma da arte (cw)
  esquerda: number      // a borda esquerda da arte (ax - cw/2)
  anterior: () => void
  proximo: () => void
}

const doisDigitos = (n: number) => String(n).padStart(2, '0')

function Seta({ rotulo, onClick, children }: { rotulo: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={rotulo}
      onClick={onClick}
      className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-line bg-surface text-ink transition-colors duration-[250ms] hover:border-ink hover:bg-ink hover:text-background"
    >
      {children}
    </button>
  )
}

// Legenda, contador, setas, barra e o anúncio para o leitor de tela.
export function ControlesFoco({ slide, indice, legenda, largura, esquerda, anterior, proximo }: ControlesFocoProps) {
  const setaAnterior = (
    <Seta rotulo="Slide anterior" onClick={anterior}>
      <ChevronLeft size={18} strokeWidth={1.6} aria-hidden="true" />
    </Seta>
  )
  const setaProxima = (
    <Seta rotulo="Próximo slide" onClick={proximo}>
      <ChevronRight size={18} strokeWidth={1.6} aria-hidden="true" />
    </Seta>
  )
  const contador = (
    <p
      aria-hidden="true"
      className={cn(
        'whitespace-nowrap tracking-[.14em] text-mute tabular-nums md:text-[13px]',
        // no celular, na versão "funcao", o contador é menor
        legenda === 'funcao' ? 'col-start-1 row-start-1 text-[12px] md:col-start-2' : 'text-[13px]',
      )}
    >
      <span className="font-extrabold text-brand">{doisDigitos(indice + 1)}</span> / {doisDigitos(TOTAL)}
    </p>
  )

  return (
    // relative z-[1]: fica por cima da sombra das artes
    <div className="relative z-[1] mt-7" style={{ width: largura, marginLeft: esquerda }}>
      {legenda === 'funcao' ? (
        // celular: 2 colunas (texto | setas); desktop: legenda | contador | setas
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-5 gap-y-1.5 md:grid-cols-[minmax(0,1fr)_auto_auto] md:gap-y-0">
          <div className="col-start-1 row-start-2 h-[46px] overflow-hidden md:row-start-1">
            {/* key: quando o slide muda, o React monta um elemento novo e a
                animação de entrada roda de novo */}
            <div key={indice} className="foco-legenda">
              <p className="text-[16px] leading-[1.2] font-extrabold md:text-[18px]">{slide.funcao}</p>
              <p className="mt-1 text-[13px] leading-[1.35] text-mute md:text-[14px]">{slide.descricao}</p>
            </div>
          </div>
          {contador}
          <div className="col-start-2 row-span-2 row-start-1 flex gap-2 md:col-start-3 md:row-span-1">
            {setaAnterior}
            {setaProxima}
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between">
          {setaAnterior}
          {contador}
          {setaProxima}
        </div>
      )}

      {/* barra: qual dos 4 está em foco */}
      <div aria-hidden="true" className="mt-4 h-0.5 overflow-hidden rounded-[2px] bg-line">
        <div
          className="h-full origin-left bg-brand transition-transform duration-[450ms] ease-[cubic-bezier(.2,.8,.2,1)]"
          style={{ transform: `scaleX(${(indice + 1) / TOTAL})` }}
        />
      </div>

      {/* sr-only: invisível na tela, lido quando o texto muda */}
      <p aria-live="polite" className="sr-only">
        {`Slide ${indice + 1} de ${TOTAL}${legenda === 'funcao' ? `, ${slide.funcao}` : ''}: ${slide.alt}`}
      </p>
    </div>
  )
}
