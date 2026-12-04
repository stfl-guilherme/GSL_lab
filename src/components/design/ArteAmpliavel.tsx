import { useState, type ReactNode } from 'react'
import { Lightbox } from '@/components/Lightbox'
import type { ImageItem } from '@/data/portfolio'
import { cn } from '@/lib/utils'

interface ArteAmpliavelProps {
  item: ImageItem // o que o visualizador mostra
  className?: string // formato do quadro (proporção, cantos…)
  children: ReactNode // a <img> pequena que fica na página
}

// Uma imagem que abre grande ao clicar. É um <button> de verdade, então
// funciona com mouse, toque e teclado (Tab + Enter).
export function ArteAmpliavel({ item, className, children }: ArteAmpliavelProps) {
  const [aberta, setAberta] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setAberta(true)}
        className={cn('block w-full cursor-zoom-in overflow-hidden rounded-[14px]', className)}
      >
        {/* o leitor de tela fala "Ampliar:" + o alt da imagem */}
        <span className="sr-only">Ampliar: </span>
        {children}
      </button>

      {aberta && <Lightbox item={item} onClose={() => setAberta(false)} />}
    </>
  )
}
