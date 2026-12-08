// ---------------------------------------------------------------
// Matemática das animações do hero da página Sistemas.
// Referência: docs/referencia-sistemas-hero-macbook.md
//
// Tudo aqui é função PURA: recebe números, devolve números, não lê
// nem escreve nada fora dela (nada de DOM, React ou relógio). Por
// isso dá para testar no console: ease(0.5), settle(0.8)...
// Convenção: x, t e u são "progresso", de 0 (início) a 1 (fim).
// ---------------------------------------------------------------

/** Prende x entre 0 e 1. */
export const clamp = (x: number): number => Math.min(1, Math.max(0, x))

/**
 * Cria a função de uma curva cubic-bezier do CSS (a mesma de
 * `transition-timing-function`). A curva é dada em função de um
 * parâmetro interno p, então para um x qualquer precisamos ACHAR o p
 * em que a curva passa por x (método de Newton, com bisseção de reserva).
 */
export function cubicBezier(x1: number, y1: number, x2: number, y2: number): (x: number) => number {
  // Bézier cúbica com P0 = (0,0) e P3 = (1,1), em forma de polinômio.
  const cx = 3 * x1
  const bx = 3 * (x2 - x1) - cx
  const ax = 1 - cx - bx
  const cy = 3 * y1
  const by = 3 * (y2 - y1) - cy
  const ay = 1 - cy - by
  const curvaX = (p: number) => ((ax * p + bx) * p + cx) * p
  const curvaY = (p: number) => ((ay * p + by) * p + cy) * p
  const derivadaX = (p: number) => (3 * ax * p + 2 * bx) * p + cx

  return (xEntrada: number) => {
    const x = clamp(xEntrada)
    let p = x
    for (let i = 0; i < 8; i++) {
      const erro = curvaX(p) - x
      if (Math.abs(erro) < 1e-6) return curvaY(p)
      const d = derivadaX(p)
      if (Math.abs(d) < 1e-6) break
      p -= erro / d
    }
    // Newton não convergiu: bisseção (mais lenta, mas sempre acha)
    let baixo = 0
    let alto = 1
    p = x
    for (let i = 0; i < 30; i++) {
      if (curvaX(p) < x) baixo = p
      else alto = p
      p = (baixo + alto) / 2
    }
    return curvaY(p)
  }
}

/** A curva padrão do site: cubic-bezier(.22, 1, .36, 1). Sai rápido e chega devagar. */
export const ease = cubicBezier(0.22, 1, 0.36, 1)

/** "smoothstep": começa e termina devagar. x² · (3 − 2x), com x preso em 0–1. */
export const smooth = (xEntrada: number): number => {
  const x = clamp(xEntrada)
  return x * x * (3 - 2 * x)
}

/**
 * Chega com "acomodação": até 72% do tempo vai a 103% do lugar (passa
 * um pouquinho) e no resto volta para 100%. Usado na entrada dos prints.
 */
export const settle = (x: number): number =>
  x < 0.72 ? 1.03 * ease(x / 0.72) : 1.03 - 0.03 * smooth((x - 0.72) / 0.28)

/**
 * Junta os dois "progressos" de um elemento: o da entrada (sobe de 0 a
 * 1, às vezes passando um pouco de 1) e o da rolagem (desce de 1 a 0).
 * Vale o MENOR dos dois, exceto com a rolagem em 1 (sem efeito): assim
 * a acomodação da entrada (1,03 → 1) não é cortada.
 */
export const juntar = (entrada: number, rolagem: number): number =>
  rolagem >= 1 ? entrada : Math.min(entrada, rolagem)

// ---------- Rolagem ----------
// Sem pin: a página rola normal e a cena acontece por trás, medida em
// PIXELS rolados (s = window.scrollY). Cada etapa tem um intervalo
// [início, fim] em px; os valores ficam nos heroes (ROLAGEM_MAC e
// ROLAGEM_IPHONE), estas funções só fazem a conta.

/** Intervalo de rolagem em px: [onde começa, onde termina]. */
export type Intervalo = readonly [number, number]

/** Progresso suave dentro do intervalo: 0 antes do início → 1 depois do fim. */
export const trecho = ([inicio, fim]: Intervalo, s: number): number => smooth((s - inicio) / (fim - inicio))

/** Igual ao trecho, mas linear (sem suavizar as pontas). */
export const trechoLinear = ([inicio, fim]: Intervalo, s: number): number => clamp((s - inicio) / (fim - inicio))

/**
 * Volta de um print para a tela ao rolar (1 = no lugar, 0 = dentro da tela).
 * Os prints saem em ordem pelo j: cada um começa `atraso` px depois do
 * anterior, e todos terminam até o fim do intervalo. A duração de cada um
 * é o que sobra: (fim − início) − atraso · jMaximo.
 */
export function voltaPrint(intervalo: Intervalo, atraso: number, j: number, jMaximo: number, s: number): number {
  const [inicio, fim] = intervalo
  const duracao = fim - inicio - atraso * jMaximo
  const comeco = inicio + j * atraso
  return 1 - trecho([comeco, comeco + duracao], s)
}

export interface Vetor {
  x: number
  y: number
}

/**
 * Deslocamento de um print no trajeto em arco (Bézier quadrática).
 *
 * A = origem − centro final: o vetor do lugar final do print até o
 * centro da tela do aparelho. O print "mora" no lugar final (no CSS) e
 * o JS só o desloca: em u = 0 o deslocamento é A (está na tela), em
 * u = 1 é zero (está no lugar).
 *
 * A curva vai de A até 0 e passa perto do ponto de controle C, que fica
 * no meio do caminho (A/2) empurrado para o lado pela normal n, b vezes
 * o comprimento. b > 0 curva para um lado, b < 0 para o outro.
 *
 * @param subir true = escolhe o lado do arco que sobe (celular).
 */
export function arco(A: Vetor, b: number, u: number, subir = false): Vetor {
  const len = Math.hypot(A.x, A.y)
  if (len === 0) return { x: 0, y: 0 }
  let n: Vetor = { x: -A.y / len, y: A.x / len } // A girado 90°, com tamanho 1
  if (subir && n.y > 0) n = { x: -n.x, y: -n.y } // y cresce para baixo na tela
  const C: Vetor = { x: A.x / 2 + n.x * b * len, y: A.y / 2 + n.y * b * len }
  // B(u) = (1−u)²·A + 2u(1−u)·C + u²·0
  const a = (1 - u) * (1 - u)
  const c = 2 * u * (1 - u)
  return { x: a * A.x + c * C.x, y: a * A.y + c * C.y }
}
