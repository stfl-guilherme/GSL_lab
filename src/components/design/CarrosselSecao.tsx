import type { CSSProperties } from 'react'
import { PE_ARTES_DESKTOP, slidesFoco } from '@/data/design'
import { CarrosselFoco } from './CarrosselFoco'

export const ID_CARROSSEL = 'carrossel'

// A seção "3 segundos": ocupa uma tela inteira, sem título visível.
export function CarrosselSecao() {
  return (
    <section
      id={ID_CARROSSEL}
      aria-label="Carrossel 3 segundos"
      // flex-col + os dois espaçadores flex-1 centralizam o carrossel.
      // overflow-x-clip: corta as artes nas laterais sem criar rolagem e
      // deixa o ::before (que fica acima da seção) aparecer.
      // CELULAR — pb de 72px: espaço da barra inferior. O before é o degradê
      // de 200px LOGO ACIMA da seção, onde as artes que caem vão sumindo.
      // DESKTOP — a seção é transparente; o degradê é o espaçador de cima.
      className="relative z-[4] flex min-h-svh flex-col overflow-x-clip bg-background pb-[72px] before:pointer-events-none before:absolute before:inset-x-0 before:bottom-full before:h-[200px] before:bg-linear-to-b before:from-background/0 before:to-background md:bg-transparent md:pb-0 md:before:hidden"
      style={{ '--dz-pe-artes': PE_ARTES_DESKTOP - 1 } as CSSProperties}
    >
      {/* termina em branco exatamente onde o palco começa */}
      <div aria-hidden="true" className="carrossel-degrade flex-1" />
      <div className="bg-background">
        <CarrosselFoco slides={slidesFoco} />
      </div>
      <div className="flex-1 bg-background" />
    </section>
  )
}
