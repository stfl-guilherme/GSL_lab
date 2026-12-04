import { Reveal } from '@/components/Reveal'
import { itemDoVisualizador, minisserie } from '@/data/design'
import { ArteAmpliavel } from './ArteAmpliavel'
import { TituloSecao } from './TituloSecao'

export const ID_MINISSERIE = 'minisserie'

export function MinisserieSecao() {
  return (
    <section id={ID_MINISSERIE} aria-labelledby="minisserie-titulo" className="relative z-[4] bg-background pt-(--dz-minisserie-topo) pb-(--dz-minisserie-base)">
      {/* celular: 1 coluna, imagem em cima. 761–1023px: imagem de até
          360px, para sobrar espaço ao texto. A partir de 1024px (lg): 480px.
          No celular o gap é vertical (imagem em cima do texto) e usa o
          espaço "texto → conteúdo"; no desktop é horizontal e não mudou.
          minmax(0, 360px): a coluna pode encolher abaixo de 360 se faltar
          espaço, em vez de empurrar o texto. */}
      <div className="wrap grid items-center gap-(--dz-lead-conteudo) md:grid-cols-[minmax(0,360px)_1fr] md:gap-12 lg:grid-cols-[480px_1fr] lg:gap-20">
        <Reveal>
          <ArteAmpliavel item={itemDoVisualizador('minisserie', minisserie)}>
            <img src={minisserie.src} alt={minisserie.alt} className="block aspect-[4/5] w-full object-cover" />
          </ArteAmpliavel>
        </Reveal>

        <Reveal delay={1}>
          <TituloSecao
            id="minisserie-titulo"
            eyebrow="Byte Papo · Minissérie"
            titulo="O segredo de um pitch deck de respeito"
            // mesmo peso, linha e espaçamento do text-title, com tamanho fixo;
            // 44px entre 761 e 1023px, onde a coluna do texto é estreita
            tituloClassName="text-[34px] leading-[1.02] font-extrabold tracking-[-.025em] md:text-[44px] lg:text-[56px]"
            lead="Capa de episódio para o Instagram do podcast. O título em blocos de tamanhos e cores diferentes se lê de relance, mesmo no feed escuro."
          />
        </Reveal>
      </div>
    </section>
  )
}
