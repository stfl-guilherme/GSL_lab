// O sistema está com "reduzir animações" ligado?
export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// Rola a página até a seção com esse id.
//
// Por que não usar href="#sobre"? Com o HashRouter, tudo depois do "#" na
// URL é a ROTA. "#sobre" viraria a rota "/sobre", que não existe.
// Então rolamos "na mão" com scrollIntoView.
export function scrollToSection(id: string) {
  // Quem pediu "reduzir animações" no sistema recebe um salto instantâneo.
  document.getElementById(id)?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
}

// Rola até um elemento, parando "folga" px ABAIXO do topo da janela.
// Usado quando há uma barra fixa em cima que cobriria o começo do elemento.
// getBoundingClientRect().top = distância do elemento ao topo da JANELA;
// somando window.scrollY vira a distância ao topo da PÁGINA.
// Devolve o topo de destino (px da página), já limitado ao máximo que dá
// para rolar: assim quem chama sabe se a página vai mesmo se mexer.
export function scrollToElement(el: HTMLElement, folga = 0): number {
  const maximo = document.documentElement.scrollHeight - window.innerHeight
  const top = Math.max(0, Math.min(maximo, el.getBoundingClientRect().top + window.scrollY - folga))
  window.scrollTo({ top, behavior: prefersReducedMotion() ? 'instant' : 'smooth' })
  return top
}

// Espera a rolagem de `alvo` (a janela ou uma fileira) terminar.
//
// Uma rolagem suave (behavior: 'smooth') leva centenas de ms, e o
// scrollTo() volta NA HORA, sem esperar. Quem precisa fazer algo quando
// ela chega (abrir o modal a partir de um cartão, por exemplo) espera o
// evento "scrollend", que o navegador dispara quando a rolagem para
// (também se a pessoa interromper com o dedo ou a rodinha).
// Navegadores sem "scrollend" (Safari antigo) usam um tempo de reserva.
export function esperarFimDaRolagem(alvo: Window | HTMLElement, reservaMs = 700): Promise<void> {
  return new Promise((resolve) => {
    if (!('onscrollend' in window)) {
      setTimeout(resolve, reservaMs)
      return
    }
    alvo.addEventListener('scrollend', () => resolve(), { once: true })
  })
}
