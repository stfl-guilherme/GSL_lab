import { cn } from '@/lib/utils'

interface PontosProps {
  total: number
  ativo: number
  onIr: (i: number) => void
  rotulo: (i: number) => string // texto do botão para o leitor de tela
}

// Indicador de posição de uma fileira com scroll-snap (fileira de
// projetos e galeria da folha). Cada ponto é um botão de 44 × 44 (alvo
// de toque confortável) com o ponto de 8 × 8 desenhado no meio; o ativo
// estica para 22 × 8.
export function Pontos({ total, ativo, onIr, rotulo }: PontosProps) {
  if (total < 2) return null
  return (
    <div className="flex">
      {Array.from({ length: total }, (_, i) => (
        <button
          key={i}
          type="button"
          aria-label={rotulo(i)}
          aria-current={i === ativo || undefined}
          onClick={() => onIr(i)}
          className="grid size-11 cursor-pointer place-items-center"
        >
          <span
            className={cn(
              'h-2 rounded-full transition-[width,background-color] duration-300',
              i === ativo ? 'w-[22px] bg-ink' : 'w-2 bg-rabisco',
            )}
          />
        </button>
      ))}
    </div>
  )
}
