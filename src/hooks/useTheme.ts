import { useState } from 'react'
import { flushSync } from 'react-dom'
import { prefersReducedMotion } from '@/lib/scroll'

export type Tema = 'light' | 'dark'

// A mesma chave do script do index.html
const CHAVE = 'gsl-tema'

// Fora do componente: continua valendo mesmo se o botão for remontado
// (troca de página no meio da animação).
let emTransicao = false

// Quem decidiu o tema inicial foi o script do index.html; aqui só lemos.
const temaAtual = (): Tema => (document.documentElement.classList.contains('dark') ? 'dark' : 'light')

export function useTheme() {
  const [tema, setTema] = useState<Tema>(temaAtual)

  function aplicar(novo: Tema) {
    document.documentElement.classList.toggle('dark', novo === 'dark')
    // localStorage pode lançar erro (modo privado, armazenamento bloqueado)
    try {
      localStorage.setItem(CHAVE, novo)
    } catch {
      // sem salvar: o tema vale até fechar a página
    }
    setTema(novo)
  }

  // (x, y) = centro do botão: de onde o círculo cresce
  function alternar(x: number, y: number) {
    if (emTransicao) return
    const novo: Tema = tema === 'dark' ? 'light' : 'dark'

    // O TypeScript acha que a função sempre existe, mas navegadores antigos
    // não a têm: por isso a checagem em tempo de execução.
    if (typeof document.startViewTransition !== 'function' || prefersReducedMotion()) {
      aplicar(novo)
      return
    }

    emTransicao = true
    // O navegador fotografa a tela, roda o callback e mostra o "depois".
    // flushSync obriga o React a redesenhar JÁ, antes da segunda foto.
    const transicao = document.startViewTransition(() => flushSync(() => aplicar(novo)))

    // distância do botão até o canto mais longe da tela (Pitágoras)
    const raio = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))

    transicao.ready
      .then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${raio}px at ${x}px ${y}px)`] },
          { duration: 700, easing: 'cubic-bezier(.65,0,.35,1)', pseudoElement: '::view-transition-new(root)' },
        )
      })
      // o navegador pode pular a transição (aba escondida): o tema já trocou
      .catch(() => {})

    transicao.finished.finally(() => {
      emTransicao = false
    })
  }

  return { tema, alternar }
}
