import { Reveal } from '@/components/Reveal'
import { bannerCanal, canais } from '@/data/design'
import { Faixa } from './Faixa'
import { TituloSecao } from './TituloSecao'

export const ID_CANAIS = 'canais'

const legendaClass = 'mt-(--dz-card-legenda) text-[14px] text-mute'

export function CanaisSecao() {
  return (
    <section
      id={ID_CANAIS}
      aria-labelledby="canais-titulo"
      // pb-0: o espaço até a Minissérie fica todo no topo dela (--dz-minisserie-topo)
      className="relative z-[4] bg-white pt-(--dz-secao-topo) pb-0"
    >
      <div className="wrap">
        <Reveal>
          <TituloSecao
            id="canais-titulo"
            eyebrow="Canais de cortes"
            titulo="Uma série, três canais."
            lead="Identidade de lançamento para canais de cortes de podcast no YouTube."
          />
        </Reveal>

        <Reveal delay={1} className="mt-(--dz-lead-conteudo)">
          <Faixa
            className="md:grid-cols-3 md:gap-8"
            itens={canais.map((canal) => (
              // <figure> + <figcaption>: a legenda fica LIGADA à imagem
              // para o leitor de tela, e não solta na página.
              <figure>
                <div className="aspect-[4/5] overflow-hidden rounded-[14px] bg-ink">
                  <img src={canal.arte.src} alt={canal.arte.alt} className="size-full object-cover" />
                </div>
                <figcaption className="mt-(--dz-card-legenda)">
                  <span className="block text-[16px] font-extrabold md:text-[18px]">{canal.nome}</span>
                  <span className="mt-1 block text-[14px] text-mute">Post de lançamento · Instagram</span>
                </figcaption>
              </figure>
            ))}
          />
        </Reveal>

        {/* Celular: o banner (6:1) ficaria muito baixo, então o quadro é 3,7:1
            e o object-cover corta só as laterais (o conteúdo está no centro).
            No desktop (md) ele volta a aparecer inteiro. */}
        <Reveal delay={1}>
          <figure className="mt-(--dz-grade-banner)">
            <img
              src={bannerCanal.src}
              alt={bannerCanal.alt}
              // width/height reais: o navegador reserva a altura certa
              // antes de a imagem chegar (a página não "pula")
              width={bannerCanal.largura}
              height={bannerCanal.altura}
              className="block aspect-[37/10] h-auto w-full rounded-[14px] object-cover md:aspect-auto"
            />
            <figcaption className={legendaClass}>Banner do canal · Byte Papo</figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  )
}
