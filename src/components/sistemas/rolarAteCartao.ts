import { esperarFimDaRolagem, prefersReducedMotion, scrollToElement } from '@/lib/scroll'
import { ID_PROJETOS } from './ProjetosGrade'

const FOLGA_TOPO = 120 // px livres acima do cartão quando a página para

// ---------------------------------------------------------------
// "Ir ao projeto" (prévia do print do hero): rola a página até o cartão
// do sistema na seção Projetos e, no celular, rola também a fileira
// horizontal até ele. Devolve o <button> do cartão QUANDO AS ROLAGENS
// TERMINAM, para a página abrir o detalhe a partir dele.
//
// Por que esperar? O modal do desktop "cresce" do cartão (morph): o
// motion mede onde o cartão está no instante em que o modal abre. Se
// abrir no meio da rolagem, ele mede o cartão ainda longe (ou fora da
// tela) e a animação sai de um lugar errado. Esperando o fim, o cartão
// já está parado no lugar certo. Na folha do celular, o mesmo vale para
// a fileira: ela precisa estar no cartão certo antes de a folha cobrir.
//
// Os cartões são achados pelo atributo data-sistema (no <li> da grade e
// no item da fileira): o mesmo seletor serve para desktop e celular.
// ---------------------------------------------------------------
export async function rolarAteCartao(slug: string): Promise<HTMLButtonElement | null> {
  const cartao = document.querySelector<HTMLElement>(`#${ID_PROJETOS} [data-sistema="${slug}"]`)
  const botao = cartao?.querySelector('button') ?? null
  if (!cartao || !botao) return null

  const instantaneo = prefersReducedMotion()
  const esperas: Promise<void>[] = []

  // Celular: a fileira rola para o lado até o cartão ficar no começo
  // (respeitando o scroll-padding de 20px, igual ao encaixe do snap).
  const fileira = cartao.closest<HTMLElement>('[data-fileira]')
  if (fileira) {
    const folga = parseFloat(getComputedStyle(fileira).scrollPaddingLeft) || 0
    const maximo = fileira.scrollWidth - fileira.clientWidth
    const destino =
      fileira.scrollLeft + cartao.getBoundingClientRect().left - fileira.getBoundingClientRect().left - folga
    const left = Math.max(0, Math.min(maximo, destino))
    // Só espera se for mexer: sem movimento, o scrollend nunca chega.
    if (!instantaneo && Math.abs(left - fileira.scrollLeft) > 1) esperas.push(esperarFimDaRolagem(fileira))
    fileira.scrollTo({ left, behavior: instantaneo ? 'instant' : 'smooth' })
  }

  // A página: o topo do cartão para 120px abaixo do topo da janela.
  const antes = window.scrollY
  const top = scrollToElement(cartao, FOLGA_TOPO)
  if (!instantaneo && Math.abs(top - antes) > 1) esperas.push(esperarFimDaRolagem(window))

  // As duas rolagens correm juntas; seguimos quando AMBAS terminam.
  await Promise.all(esperas)
  return botao
}
