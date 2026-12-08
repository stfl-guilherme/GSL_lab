import { Plus } from 'lucide-react'
import { useRef, useState } from 'react'
import { capaFileira, sistemas } from '@/data/sistemas'
import { NomeSistema } from './NomeSistema'
import { Pontos } from './Pontos'

// ---------------------------------------------------------------
// Seção Projetos no CELULAR: os sistemas numa fileira que desliza para
// o lado, com scroll-snap (o navegador "encaixa" cada cartão no começo).
// Referência: docs/referencia-sistemas-hero-macbook.md (seção 4).
// ---------------------------------------------------------------

interface ProjetosFileiraProps {
  id: string // a barra do celular rola até aqui
  reduzido: boolean
  onAbrir: (slug: string, el: HTMLElement) => void
}

const GAP = 12 // gap-3 da fileira, usado na conta do cartão ativo

export function ProjetosFileira({ id, reduzido, onAbrir }: ProjetosFileiraProps) {
  const fileira = useRef<HTMLDivElement>(null)
  // Aqui sim, ESTADO: o cartão ativo muda o que está desenhado (ponto e
  // contador) e muda poucas vezes. A rolagem dispara muitos eventos, mas
  // setAtivo com o MESMO número não redesenha nada: o React compara com o
  // valor atual e para ali.
  const [ativo, setAtivo] = useState(0)

  // Largura de um "passo" = cartão + gap. Lida na hora (muda com a tela).
  const passo = () => {
    const primeiro = fileira.current?.firstElementChild
    return primeiro instanceof HTMLElement ? primeiro.offsetWidth + GAP : 1
  }

  function aoRolar() {
    const f = fileira.current
    if (!f) return
    setAtivo(Math.min(sistemas.length - 1, Math.round(f.scrollLeft / passo())))
  }

  function irPara(i: number) {
    fileira.current?.scrollTo({ left: i * passo(), behavior: reduzido ? 'instant' : 'smooth' })
  }

  return (
    <>
      {/* role="region" + aria-label + tabIndex: quem usa teclado consegue
          focar a fileira e rolar com as setas; o leitor de tela anuncia o nome. */}
      <div
        ref={fileira}
        id={id}
        role="region"
        aria-label="Sistemas — deslize para o lado"
        tabIndex={0}
        onScroll={aoRolar}
        data-fileira // o "Ir ao projeto" rola esta fileira até o cartão
        className="mt-6 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto overscroll-x-contain px-5 [scrollbar-width:none] focus-visible:outline-3 focus-visible:-outline-offset-3 [&::-webkit-scrollbar]:hidden"
      >
        {sistemas.map((s) => (
          // 85vw: 85% da largura da TELA (o pedaço do próximo cartão aparece)
          <div key={s.slug} data-sistema={s.slug} className="shrink-0 basis-[85vw] snap-start">
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={(e) => onAbrir(s.slug, e.currentTarget)}
              className="relative block aspect-[4/5] w-full cursor-pointer overflow-hidden rounded-[24px] border border-line bg-white text-left focus-visible:outline-3 focus-visible:outline-offset-4"
            >
              {/* nítida: sem blur e sem escala (diferente da grade do desktop) */}
              <img src={capaFileira(s)} alt="" className="absolute inset-0 size-full object-cover object-top" />

              <span
                aria-hidden="true"
                className="absolute top-3.5 right-3.5 grid size-11 place-items-center rounded-full border border-line bg-white/94 text-ink"
              >
                <Plus className="size-5" strokeWidth={2} />
              </span>

              {/* Faixa de vidro igual à do desktop. Dentro de <button>, só <span>. */}
              <span className="absolute inset-x-0 bottom-0 flex flex-col gap-1.5 border-t border-white/60 bg-white/72 px-[18px] pt-4 pb-[18px] backdrop-blur-[16px]">
                <span className="block text-[22px] leading-[1.15] font-extrabold tracking-[-.01em] text-ink">
                  <NomeSistema sistema={s} />
                </span>
                <span className="block text-[15px] leading-[1.45] text-ink">{s.resumo}</span>
                <span className="mt-1 flex flex-wrap gap-1.5">
                  {s.stack.map((tec) => (
                    <span key={tec} className="rounded-full bg-off px-2.5 py-1.5 text-[12px] font-extrabold text-ink">
                      {tec}
                    </span>
                  ))}
                </span>
              </span>
            </button>
          </div>
        ))}
      </div>

      <div className="mt-1.5 flex items-center justify-between px-5">
        <Pontos
          total={sistemas.length}
          ativo={ativo}
          onIr={irPara}
          rotulo={(i) => `Ir para ${sistemas[i].nome}`}
        />
        {/* aria-live: o leitor de tela anuncia quando o número muda */}
        <p aria-live="polite" className="text-[13px] font-extrabold text-mute tabular-nums">
          {ativo + 1} / {sistemas.length}
        </p>
      </div>
    </>
  )
}
