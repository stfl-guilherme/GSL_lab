import { useEffectEvent, useLayoutEffect } from 'react'

// ---------------------------------------------------------------
// Motor das animações do hero (desktop e celular). Ele só decide
// QUANDO desenhar; O QUE desenhar é do componente (medir/desenhar).
//
// Por que não usar estado (useState) para animar?
//   setState faz o React rodar o componente de novo, comparar o
//   resultado e só então mexer no DOM. 60 vezes por segundo, para 5
//   prints + título + tampa, isso pesa e engasga. Aqui o React monta
//   a estrutura UMA vez; depois, a cada quadro, o `desenhar` escreve
//   variáveis CSS (--la, --tx…) direto nos elementos (via ref), e o
//   CSS faz o resto. O React nem fica sabendo: não há re-render.
//
// Fluxo:
//   1. useLayoutEffect (antes da 1ª pintura): mede e desenha t = 0, ou
//      seja, o primeiro quadro já sai com a tampa fechada, sem "piscar"
//      o estado final.
//   2. requestAnimationFrame: um desenho por quadro durante a entrada.
//   3. Depois da entrada, só desenha quando a página rola (listener
//      passive: avisa o navegador que não vamos cancelar a rolagem, e
//      ele pode rolar sem esperar o JS) ou quando o tamanho muda.
//   4. Ao desmontar (ou ao ligar "reduzir animações"): cancela tudo e
//      `limpar` apaga as variáveis, voltando ao estado final do CSS.
// ---------------------------------------------------------------

interface OpcoesCena {
  ativa: boolean // false = movimento reduzido: não anima nada
  duracao: number // duração da entrada, em segundos
  medir: () => void // lê medidas do DOM (início e a cada mudança de tamanho)
  desenhar: (t: number) => void // t = segundos de entrada (Infinity = entrada acabou)
  limpar: () => void // apaga o que o desenhar escreveu
  observar: () => (Element | null)[] // elementos cujo tamanho muda as medidas
}

export function useCenaAnimada({ ativa, duracao, medir, desenhar, limpar, observar }: OpcoesCena) {
  // useEffectEvent: o efeito chama sempre a versão MAIS NOVA destas
  // funções sem precisar listá-las nas dependências (senão ele seria
  // desfeito e refeito a cada render, reiniciando a entrada).
  const aoMedir = useEffectEvent(medir)
  const aoDesenhar = useEffectEvent(desenhar)
  const aoLimpar = useEffectEvent(limpar)
  const alvos = useEffectEvent(observar)

  useLayoutEffect(() => {
    if (!ativa) return

    let pedido = 0 // id do requestAnimationFrame pendente (0 = nenhum)
    let inicio = 0
    let primeiro = true
    let entradaAcabou = false

    function quadro(agora: number) {
      pedido = 0
      if (primeiro) {
        primeiro = false
        inicio = agora
        // A página abriu já rolada (voltar, âncora): sem entrada, vai
        // direto ao estado da rolagem. Conferido aqui, no 1º quadro, e
        // não antes: a página só zera a rolagem depois deste efeito.
        if (window.scrollY > 0) entradaAcabou = true
      }
      const t = (agora - inicio) / 1000
      if (t >= duracao) entradaAcabou = true
      aoDesenhar(entradaAcabou ? Infinity : t)
      if (!entradaAcabou) pedir() // entrada em andamento: próximo quadro
    }

    // Vários eventos no mesmo quadro (rolagem dispara muito) viram UM desenho.
    function pedir() {
      if (!pedido) pedido = requestAnimationFrame(quadro)
    }

    aoMedir()
    aoDesenhar(0)
    pedir()

    window.addEventListener('scroll', pedir, { passive: true })
    const observador = new ResizeObserver(() => {
      aoMedir()
      pedir()
    })
    for (const el of alvos()) if (el) observador.observe(el)

    return () => {
      cancelAnimationFrame(pedido)
      window.removeEventListener('scroll', pedir)
      observador.disconnect()
      aoLimpar()
    }
  }, [ativa, duracao])
}
