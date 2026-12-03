import { AboutPhoto } from './AboutPhoto'
import { Eyebrow } from './Eyebrow'
import { Reveal } from './Reveal'

const facts = [
  { label: 'Base', value: 'Recanto Maestro/RS' },
  { label: 'Estudo', value: 'Sistemas de Informação · AMF' },
  { label: 'Faço', value: 'Sistemas, design e vídeo' },
]

export function About() {
  return (
    <section id="sobre" aria-labelledby="sobre-titulo" className="py-24 md:py-40">
      {/* mobile first: uma coluna; a partir de md, duas (5 partes + 7 partes) */}
      <div className="wrap grid items-center gap-10 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-24">
        <Reveal>
          <AboutPhoto />
        </Reveal>

        <Reveal delay={1}>
          <Eyebrow>Sobre</Eyebrow>
          <h2 id="sobre-titulo" className="text-title">
            Oi, eu sou o Guilherme.
          </h2>
          <p className="mt-7 max-w-[580px] text-[17px] leading-[1.6] md:text-[20px]">
            Sou desenvolvedor, designer e editor de vídeo. Estudo Sistemas de Informação na AMF,
            onde também trabalho desenvolvendo sistemas, e dou aulas para crianças no Projeto
            Jovem e Tecnologia.
          </p>
          <p className="mt-4 max-w-[580px] text-[17px] leading-[1.6] md:text-[20px]">
            A GSL Lab é onde essas três frentes viram uma só: sites, artes e vídeos feitos pela
            mesma pessoa, do código ao corte final.
          </p>

          <dl className="mt-9 grid md:mt-13 md:grid-cols-3 md:gap-6">
            {facts.map((fact) => (
              <div key={fact.label} className="border-t border-line py-3.5 md:pt-4 md:pb-0">
                <dt className="text-[11px] tracking-[.2em] text-mute uppercase">{fact.label}</dt>
                <dd className="mt-2 text-[15px] leading-[1.45] font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}
