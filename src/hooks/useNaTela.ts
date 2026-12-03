import { useEffect, useState } from 'react'

// Diz se o elemento com esse id está na tela AGORA (qualquer pedaço dele).
// Diferente do useInView, não para depois da primeira vez: continua
// observando e volta a false quando o elemento sai da tela.
//
// Começa em true: a página abre no topo, com o elemento (o hero) à vista.
export function useNaTela(id: string) {
  const [naTela, setNaTela] = useState(true)

  useEffect(() => {
    const el = document.getElementById(id)
    if (!el) return

    // Sem threshold: basta 1px do elemento na tela para contar.
    // O observador só avisa quando isso MUDA, não a cada rolagem.
    const observer = new IntersectionObserver(([entry]) => setNaTela(entry.isIntersecting))
    observer.observe(el)
    return () => observer.disconnect()
  }, [id])

  return naTela
}
