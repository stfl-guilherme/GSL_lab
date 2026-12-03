import { useState, type CSSProperties } from 'react'
import { Lightbox } from '@/components/Lightbox'
import { Reveal } from '@/components/Reveal'
import { itemDoVisualizador, PE_ARTES_DESKTOP, slidesCarrossel } from '@/data/design'
import type { ImageItem } from '@/data/portfolio'
import { Faixa } from './Faixa'
import { TituloSecao } from './TituloSecao'

export const ID_CARROSSEL = 'carrossel'

// O Lightbox (o mesmo visualizador da home) recebe um item no formato das
// pastas. Montamos esses itens UMA vez, fora do componente.
const itens: ImageItem[] = slidesCarrossel.map((slide, i) => itemDoVisualizador(`slide-${i + 1}`, slide))

export function CarrosselSecao() {
  // Qual slide está aberto no visualizador (null = nenhum).
  const [aberto, setAberto] = useState<ImageItem | null>(null)

  return (
    <section
      id={ID_CARROSSEL}
      aria-labelledby="carrossel-titulo"
      // CELULAR — before: degradê de 200px LOGO ACIMA da seção (bottom-full),
      // de transparente a branco. Ele está no z-[4] da seção, acima das artes
      // que caem, então elas vão sumindo antes de chegar à borda branca, em
      // vez de serem cortadas numa linha reta. Um pseudo-elemento não entra
      // no leitor de tela nem recebe clique (pointer-events-none).
      // DESKTOP — sem o before e sem o fundo branco liso: o degradê fica
      // dentro do padding de cima (.carrossel-degrade, no index.css), abaixo
      // do pé das artes paradas.
      className="carrossel-degrade relative z-[4] bg-white pt-(--dz-carrossel-topo) pb-(--dz-secao-base) before:pointer-events-none before:absolute before:inset-x-0 before:bottom-full before:h-[200px] before:bg-linear-to-b before:from-white/0 before:to-white md:bg-transparent md:before:hidden"
      style={{ '--dz-pe-artes': PE_ARTES_DESKTOP - 1 } as CSSProperties}
    >
      <div className="wrap">
        <Reveal>
          <TituloSecao
            id="carrossel-titulo"
            eyebrow="Carrossel"
            titulo="3 segundos."
            lead={`Carrossel para Instagram · ${slidesCarrossel.length} slides`}
          />
        </Reveal>

        <Reveal delay={1} className="mt-(--dz-lead-conteudo)">
          <Faixa
            className="md:grid-cols-4 md:gap-6"
            rotuloBolinha={(i) => `Ir para o slide ${i + 1}`}
            itens={itens.map((item, i) => (
              <button
                type="button"
                // O nome do botão é a AÇÃO. O texto do slide (alt) é lido
                // dentro do visualizador, que mostra a mesma imagem grande.
                aria-label={`Ver slide ${i + 1} em tamanho grande`}
                onClick={() => setAberto(item)}
                className="block aspect-[3/4] w-full cursor-zoom-in overflow-hidden rounded-[14px] bg-creme shadow-[0_2px_10px_rgb(43_43_46/.05)] transition-[translate,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-[0_12px_26px_rgb(43_43_46/.10)] focus-visible:-translate-y-1 focus-visible:shadow-[0_12px_26px_rgb(43_43_46/.10)] focus-visible:outline-offset-4"
              >
                <img src={item.image} alt="" className="size-full object-cover" />
              </button>
            ))}
          />
        </Reveal>
      </div>

      {aberto && <Lightbox item={aberto} onClose={() => setAberto(null)} />}
    </section>
  )
}
