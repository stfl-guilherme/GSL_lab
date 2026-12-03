// Lógica pura do carrossel "3 segundos": só contas, sem React e sem tela.
// Entra número, sai número. Referência: docs/referencia-design-carrossel-foco.md
//
// Tudo parte de "pos", um número real que cresce sem limite:
// 0 = Capa em foco, 1 = Problema… 4 = Capa de novo, -1 = Fechamento.

/** Quantos slides existem de verdade (contador, barra, legenda). */
export const TOTAL = 4

// Resto da divisão que funciona com negativos: mod(-1, 4) = 3
// (o % do JavaScript daria -1).
export const mod = (a: number, n: number) => ((a % n) + n) % n

/** Slide em foco, de 0 a 3. */
export const indiceAtual = (pos: number) => mod(Math.round(pos), TOTAL)

// Distância (em slides) da arte i até o foco, "dando a volta":
// fica sempre em [-L, n - L). Quem passa do limite pula para o outro lado.
// n = quantas artes estão na roda (8 na fileira, 4 na pilha).
export const distancia = (i: number, pos: number, L: number, n: number) => mod(i - pos + L, n) - L

export interface Geometria {
  fileira: boolean // true = desktop (fileira); false = celular (pilha)
  copias: number   // artes desenhadas (o n da função distancia)
  L: number        // onde a volta do loop acontece
  cw: number       // largura da arte
  ch: number       // altura da arte
  ax: number       // centro da arte em foco, a partir da esquerda
  SP: number       // distância entre os centros
  UNIT: number     // quantos px de arrasto valem 1 slide
  S1: number       // escala da vizinha
  BLUR: number     // desfoque a 1 slide de distância
}

/** W = largura da seção; H = altura da janela. Fórmulas da seção 3. */
export function calcularGeometria(W: number, H: number, celular: boolean): Geometria {
  if (celular) {
    const cw = Math.min(310, W - 80)
    return {
      fileira: false,
      copias: TOTAL,
      L: 2,
      cw,
      ch: (cw * 4) / 3,
      ax: W / 2,
      SP: cw * 0.187,
      UNIT: 240,
      S1: 0.8,
      BLUR: 4,
    }
  }

  const ch = Math.max(0, Math.min(660, H - 240))
  const cw = (ch * 3) / 4
  const SP = cw + 44
  return {
    fileira: true,
    // A fileira desenha cada slide DUAS vezes: com 4 artes só, a troca de
    // lado aconteceria à vista em telas largas.
    copias: TOTAL * 2,
    L: 3.5,
    cw,
    ch,
    ax: Math.max(48, 0.146 * W) + cw / 2,
    SP,
    UNIT: SP,
    S1: 0.86,
    BLUR: 7,
  }
}

export interface Foco {
  x: number
  escala: number
  blur: number
  saturacao: number
  opacidade: number
  z: number
  sombra: number
}

/** Como uma arte aparece, dada a distância d dela até o foco. */
export function focoDe(
  d: number,
  g: Pick<Geometria, 'SP' | 'S1' | 'BLUR' | 'fileira'>,
  reduzir: boolean,
): Foco {
  const a = Math.abs(d)
  const f = Math.min(a, 1) // 0 = em foco, 1 = a um slide ou mais
  return {
    x: d * g.SP,
    escala: 1 - (1 - g.S1) * f,
    blur: reduzir ? 0 : Math.min(a, g.fileira ? 2 : 1.5) * g.BLUR,
    saturacao: 1 - 0.45 * f,
    opacidade: g.fileira
      ? a <= 1 ? 1 - 0.45 * f : 0.55 - 0.15 * Math.min(a - 1, 1) // todas visíveis, esmaecendo
      : a <= 1 ? 1 - 0.3 * f : Math.max(0, 0.7 * (1 - (a - 1) / 0.5)), // central e uma de cada lado
    z: 100 - Math.round(a * 10),
    sombra: 0.2 * (1 - f),
  }
}
