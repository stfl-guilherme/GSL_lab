import { useLayoutEffect, useRef, useState } from 'react'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { calcularGeometria } from './foco'

// Mede a largura do carrossel e a altura da janela e devolve a geometria.
// Ponha o "ref" no elemento que tem a largura toda da seção.
export function useGeometria() {
  const ref = useRef<HTMLDivElement>(null)
  // Mesmo ponto de troca do md: do Tailwind (761px).
  const desktop = useMediaQuery('(min-width: 47.5625rem)')
  // Valores do primeiro render, antes de o elemento existir para ser medido.
  const [tela, setTela] = useState(() => ({
    W: document.documentElement.clientWidth,
    H: window.innerHeight,
  }))

  // useLayoutEffect: mede antes de o navegador pintar, sem "piscar".
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return

    function medir() {
      const W = el!.clientWidth
      const H = window.innerHeight
      // mesmos números = devolve o objeto antigo, e o React não redesenha
      setTela((t) => (t.W === W && t.H === H ? t : { W, H }))
    }

    medir()
    const observer = new ResizeObserver(medir) // largura da seção
    observer.observe(el)
    window.addEventListener('resize', medir) // altura da janela
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', medir)
    }
  }, [])

  // derivado a cada render: não precisa ser estado
  return { ref, g: calcularGeometria(tela.W, tela.H, !desktop) }
}
