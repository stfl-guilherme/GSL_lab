import type { ReactNode } from 'react'
import { Eyebrow } from '@/components/Eyebrow'

interface TituloSecaoProps {
  id: string // id do h2: a <section> aponta para ele com aria-labelledby
  eyebrow: string
  titulo: ReactNode
  lead: string
  // Substitui o text-title (a Minissérie tem tamanho fixo). Substitui em vez
  // de somar: com duas classes de tamanho, venceria a que vem depois no CSS
  // gerado, não a que vem depois aqui.
  tituloClassName?: string
}

// Eyebrow + h2 + texto de apoio: o começo de cada seção da página Design.
export function TituloSecao({ id, eyebrow, titulo, lead, tituloClassName }: TituloSecaoProps) {
  return (
    <>
      {/* O Eyebrow (compartilhado) já tem mb-5. O "!" faz este espaço vencer
          o dele só aqui: duas classes de margem sem "!" disputariam pela
          ordem do CSS gerado, não pela ordem escrita. */}
      <Eyebrow className="mb-(--dz-eyebrow-titulo)!">{eyebrow}</Eyebrow>
      <h2 id={id} className={tituloClassName ?? 'text-title'}>
        {titulo}
      </h2>
      <p className="mt-(--dz-titulo-lead) max-w-[560px] text-[16px] leading-[1.55] text-mute md:text-[18px]">{lead}</p>
    </>
  )
}
