import { useReducedMotion } from 'motion/react'
import { useRef } from 'react'
import { Eyebrow } from '@/components/Eyebrow'
import { Reveal } from '@/components/Reveal'
import { sistemas } from '@/data/sistemas'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { cn } from '@/lib/utils'
import { CartaoSistema } from './CartaoSistema'
import { ProjetosFileira } from './ProjetosFileira'

export const ID_PROJETOS = 'projetos'
export const ID_GRADE = 'projetos-grade' // a barra do celular rola até aqui

interface ProjetosGradeProps {
  // Slug do cartão que abriu o modal (ele vira o "buraco" do morph).
  // null = nada aberto, ou aberto por um print do hero.
  origemAberta: string | null
  onAbrir: (slug: string, el: HTMLElement) => void
}

// Quem guarda QUAL sistema está aberto agora é a página (Sistemas.tsx):
// o hero também abre o detalhe, então o estado subiu para o pai comum.
export function ProjetosGrade({ origemAberta, onAbrir }: ProjetosGradeProps) {
  // "Reduzir animações" ligado: sem morph e sem inclinação.
  const reduzido = useReducedMotion() ?? false
  const desktop = useMediaQuery('(min-width: 47.5625rem)')
  const comMouse = useMediaQuery('(hover: hover)')

  // Botões dos cartões, por slug: o foco volta para o de origem ao fechar.
  const botoes = useRef(new Map<string, HTMLButtonElement>())

  return (
    <section id={ID_PROJETOS} aria-labelledby="projetos-titulo" className="pt-10 pb-24 md:py-40">
      <div className="wrap">
        <Reveal>
          {/* celular: Heavy e 12px abaixo (referência, seção 4) */}
          <Eyebrow className="max-md:mb-3 max-md:font-extrabold">Projetos</Eyebrow>
          <h2 id="projetos-titulo" className="text-title">
            Do banco à tela.
          </h2>
        </Reveal>

        {desktop && (
          <ul
            id={ID_GRADE}
            className={cn('mt-8 grid gap-5 md:mt-14 md:gap-8', sistemas.length > 1 && 'md:grid-cols-2')}
          >
            {sistemas.map((sistema, i) => {
              // Total ímpar: o último ficaria sozinho na linha, então ocupa as 2 colunas
              const largo = sistemas.length > 1 && sistemas.length % 2 === 1 && i === sistemas.length - 1
              return (
                // data-sistema: o "Ir ao projeto" da prévia acha o cartão por aqui
                <li key={sistema.slug} data-sistema={sistema.slug} className={cn(largo && 'md:col-span-2')}>
                  <CartaoSistema
                    ref={(el) => {
                      if (el) botoes.current.set(sistema.slug, el)
                      else botoes.current.delete(sistema.slug)
                    }}
                    sistema={sistema}
                    largo={largo}
                    escondido={origemAberta === sistema.slug}
                    morph={desktop && !reduzido} // no celular o modal não cresce do cartão
                    inclina={desktop && comMouse && !reduzido}
                    onAbrir={() => {
                      const el = botoes.current.get(sistema.slug)
                      if (el) onAbrir(sistema.slug, el)
                    }}
                  />
                </li>
              )
            })}
          </ul>
        )}
      </div>

      {/* Celular: fileira que desliza. Fora do .wrap para ir de borda a borda. */}
      {!desktop && (
        <ProjetosFileira id={ID_GRADE} reduzido={reduzido} onAbrir={onAbrir} />
      )}
    </section>
  )
}
