import { useRef, useState, type ReactNode } from 'react'
import { prefersReducedMotion } from '@/lib/scroll'
import { cn } from '@/lib/utils'

interface FaixaProps {
  itens: ReactNode[] // um item por cartão; a Faixa põe cada um num <li>
  className?: string // grade do desktop (ex.: "md:grid-cols-4 md:gap-6")
  // Com bolinhas (só no celular): o texto de cada uma, ex.: i => `Ir para o slide ${i + 1}`
  rotuloBolinha?: (i: number) => string
}

// Lista de cartões que é GRADE no desktop e FAIXA com rolagem lateral no
// celular. É a mesma <ul> nos dois: só as classes mudam no md:. Assim o
// conteúdo existe uma vez só na página, não um bloco para cada tela.
//
// Celular: a faixa encosta nas bordas da tela. O -mx-5 "desfaz" os 20px
// do .wrap e o px-5 devolve esse espaço por dentro, então o 1º cartão
// começa alinhado com o texto, mas os outros passam por baixo da borda.
export function Faixa({ itens, className, rotuloBolinha }: FaixaProps) {
  const faixa = useRef<HTMLUListElement>(null)
  // Estado, e não ref: a bolinha ativa muda a TELA. E só muda quando o
  // índice muda: setAtivo com o mesmo número não redesenha nada.
  const [ativo, setAtivo] = useState(0)

  // Distância entre o começo de um cartão e o do próximo (238 + 12 = 250).
  // Medida no próprio DOM, em vez de escrita aqui: se a largura ou o gap
  // mudarem no CSS, a conta continua certa.
  function passo() {
    const [a, b] = faixa.current?.children ?? []
    return a instanceof HTMLElement && b instanceof HTMLElement ? b.offsetLeft - a.offsetLeft : 1
  }

  function handleScroll() {
    const el = faixa.current
    if (!el) return
    // No fim da faixa, o último cartão nem sempre consegue encostar na
    // esquerda (não há conteúdo depois dele). Então "chegou ao fim" vale
    // como último, senão ele nunca ficaria ativo em telas mais largas.
    const noFim = el.scrollLeft >= el.scrollWidth - el.clientWidth - 1
    setAtivo(noFim ? itens.length - 1 : Math.round(el.scrollLeft / passo()))
  }

  function irPara(i: number) {
    faixa.current?.scrollTo({ left: i * passo(), behavior: prefersReducedMotion() ? 'instant' : 'smooth' })
  }

  return (
    <>
      <ul
        ref={faixa}
        onScroll={rotuloBolinha && handleScroll}
        className={cn(
          // snap-x snap-mandatory: ao soltar o dedo, a faixa sempre para com
          // um cartão alinhado. scroll-px-5: esse alinhamento é a 20px da
          // borda (onde o texto começa), e não colado nela.
          // py-2 -my-2: espaço para o contorno de foco e a sombra, que a
          // rolagem lateral cortaria.
          '-mx-5 -my-2 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 py-2',
          // esconde a barra de rolagem (Firefox | Chrome e Safari)
          '[scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
          'md:m-0 md:grid md:overflow-visible md:p-0',
          className,
        )}
      >
        {itens.map((item, i) => (
          // 238px: aparece um cartão e meio, o que convida a arrastar
          <li key={i} className="w-[238px] shrink-0 snap-start md:w-auto">
            {item}
          </li>
        ))}
      </ul>

      {rotuloBolinha && (
        <div className="mt-3 flex justify-center md:hidden">
          {itens.map((_, i) => (
            // O botão tem 36×44 (fácil de acertar com o dedo); a bolinha
            // de 8px é só o desenho dentro dele.
            <button
              key={i}
              type="button"
              aria-label={rotuloBolinha(i)}
              // aria-current: o leitor de tela anuncia qual é a atual
              aria-current={i === ativo ? 'true' : undefined}
              onClick={() => irPara(i)}
              className="grid h-11 w-9 cursor-pointer place-items-center"
            >
              <span
                className={cn(
                  'h-2 rounded-full transition-[width,background-color] duration-300',
                  i === ativo ? 'w-5 bg-brand' : 'w-2 bg-rabisco',
                )}
              />
            </button>
          ))}
        </div>
      )}
    </>
  )
}
