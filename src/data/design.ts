// Todo o CONTEÚDO da página Design fica aqui. Os componentes só desenham o
// que recebem: para trocar uma arte, um texto alternativo ou a posição de
// uma arte no hero, você mexe neste arquivo.
// Valores tirados de docs/referencia-design-pagina.md.

// As imagens ficam em src/assets/design/ (e não em public/): importadas
// assim, o Vite dá um nome único a cada arquivo no build. Quando uma arte
// for trocada por outra com o MESMO nome, o navegador não mostra a velha
// guardada no cache.
import bannerBytePapo from '@/assets/design/banner-bytepapo.webp'
import carrossel1 from '@/assets/design/carrossel-1.webp'
import carrossel2 from '@/assets/design/carrossel-2.webp'
import carrossel3 from '@/assets/design/carrossel-3.webp'
import carrossel4 from '@/assets/design/carrossel-4.webp'
import postBytePapoCanal from '@/assets/design/post-bytepapo-canal.webp'
import postBytePapoPitch from '@/assets/design/post-bytepapo-pitch.webp'
import postPodFazer from '@/assets/design/post-podfazer.webp'
import postSaberSabor from '@/assets/design/post-sabersabor.webp'
import type { ImageItem } from './portfolio'

// ---------- Tipos ----------
// Uma imagem e o que o leitor de tela fala dela. A mesma Arte aparece no
// hero (lá com alt="", porque é enfeite) e numa seção (com este alt).
export interface Arte {
  src: string
  alt: string
  // título e legenda que aparecem embaixo da imagem no visualizador
  nome: string
  detalhe: string
  // proporção largura / altura, no formato do CSS aspect-ratio ("3 / 4").
  // Um tipo com só estes valores: escrever "3/4" sem espaço daria erro
  // aqui, e não um layout quebrado lá na tela.
  proporcao: '3 / 4' | '4 / 5'
}

// Onde uma arte fica no hero e como ela cai. Os números são os px do
// protótipo, iguais aos da tabela da referência; o componente converte
// para % com emPct() (abaixo), e é isso que deixa o hero responsivo.
export interface PosicaoHero {
  x: number    // distância da esquerda (px na base)
  y: number    // distância do topo (px na base)
  w: number    // largura (px na base); a altura sai da proporção
  r: number    // inclinação em repouso, em graus
  f: number    // velocidade da queda ao rolar (0,35 = devagar, 1,05 = rápido)
  dir: 1 | -1  // para que lado gira ao cair e ao balançar
}

export interface ArteHero {
  id: string
  arte: Arte
  // balanço de repouso: igual no desktop e no celular
  dur: number  // duração de um ciclo, em segundos
  ph: number   // fase: atraso NEGATIVO, em segundos (começa no meio do ciclo)
  amp: number  // amplitude, em graus (vai de -amp a +amp)
  desktop: PosicaoHero
  celular?: PosicaoHero // "?" = opcional: sem ele, a arte não aparece no celular
  // true = no celular, some quando a tela tem até 700px de altura (não cabe)
  someEmCelularBaixo?: boolean
  // Multiplica a largura no desktop (1 = tamanho do protótipo). Cada arte
  // tem o seu: tamanhos variados deixam o hero com cara de mural, não de grade.
  escala: number
}

// ---------- Artes ----------
// Cada imagem é cadastrada UMA vez; hero e seções apontam para cá.
const artes = {
  carrossel1: {
    src: carrossel1,
    proporcao: '3 / 4',
    nome: '3 segundos · slide 1',
    detalhe: 'Carrossel para Instagram',
    alt: 'Slide 1, capa: “3 segundos” — é o tempo que você tem antes do algoritmo te esquecer. O seu conteúdo não é o problema.',
  },
  carrossel2: {
    src: carrossel2,
    proporcao: '3 / 4',
    nome: '3 segundos · slide 2',
    detalhe: 'Carrossel para Instagram',
    alt: 'Slide 2: Você domina o seu mercado, separa o seu tempo, liga a câmera e dá o seu melhor. E mesmo assim, o público sai antes dos primeiros segundos.',
  },
  carrossel3: {
    src: carrossel3,
    proporcao: '3 / 4',
    nome: '3 segundos · slide 3',
    detalhe: 'Carrossel para Instagram',
    alt: 'Slide 3: Ninguém sai no meio de uma fala boa. Saem no meio de um corte ruim.',
  },
  carrossel4: {
    src: carrossel4,
    proporcao: '3 / 4',
    nome: '3 segundos · slide 4',
    detalhe: 'Carrossel para Instagram',
    alt: 'Slide 4, fechamento: Gravar é a sua parte. Fazer o público ficar é a minha. Direct aberto.',
  },
  podFazer: {
    src: postPodFazer,
    proporcao: '4 / 5',
    nome: 'Pod Fazer',
    detalhe: 'Post de lançamento · Instagram',
    alt: 'Post de lançamento do canal de cortes Pod Fazer no YouTube: notebook com a página do canal cercado de miniaturas de episódios.',
  },
  bytePapoCanal: {
    src: postBytePapoCanal,
    proporcao: '4 / 5',
    nome: 'Byte Papo',
    detalhe: 'Post de lançamento · Instagram',
    alt: 'Post de lançamento do canal de cortes Byte Papo no YouTube: notebook com a página do canal cercado de miniaturas de cortes.',
  },
  saberSabor: {
    src: postSaberSabor,
    proporcao: '4 / 5',
    nome: 'Saber e Sabor',
    detalhe: 'Post de lançamento · Instagram',
    alt: 'Post de lançamento do canal de cortes Saber e Sabor no YouTube: notebook com a página do canal, tomates e uma faca de cozinha.',
  },
  bytePapoPitch: {
    src: postBytePapoPitch,
    proporcao: '4 / 5',
    nome: 'O segredo de um pitch deck de respeito',
    detalhe: 'Byte Papo · Minissérie',
    alt: 'Post da minissérie do podcast Byte Papo: dois convidados no estúdio e o título “O segredo de um pitch deck de respeito”.',
  },
} satisfies Record<string, Arte>
// "satisfies": o TypeScript confere que cada item é uma Arte válida, mas
// guarda os nomes exatos das chaves. Assim, artes.podFazr (erro de
// digitação) é apontado na hora, em vez de virar "undefined" na tela.

// Uma Arte no formato que o visualizador (Lightbox) recebe: o mesmo das
// pastas da home. Usado pelas artes do hero.
export const itemDoVisualizador = (id: string, arte: Arte): ImageItem => ({
  id,
  kind: 'image',
  name: arte.nome,
  detail: arte.detalhe,
  image: arte.src,
  alt: arte.alt,
})

// ---------- Hero ----------
// Tamanho do hero no protótipo. As posições acima são relativas a ele.
export const BASE_DESKTOP = { largura: 1440, altura: 900 }
export const BASE_CELULAR = { largura: 390, altura: 844 }

// px na base → % do hero. Ex.: x = 110 numa base de 1440 → "7.64%".
export const emPct = (px: number, base: number) => `${(px / base) * 100}%`

// Largura final da arte no desktop, em px da base (1440×900).
export const larguraDesktop = (a: ArteHero) => a.desktop.w * a.escala

// Altura / largura da arte, a partir da proporção ("3 / 4" → 4/3).
const alturaPorLargura = (a: Arte) => {
  const [l, h] = a.proporcao.split(' / ').map(Number)
  return h / l
}

// A ordem do array é a ordem da entrada (cada uma desce 80 ms depois da
// anterior). No celular entram só as que têm "celular".
export const artesHero: ArteHero[] = [
  {
    id: 'c1',
    arte: artes.carrossel1,
    dur: 5.2, ph: -1.3, amp: 0.6,
    desktop: { x: 125, y: 115, w: 220, r: -5, f: 0.35, dir: -1 },
    celular: { x: -30, y: 96, w: 140, r: -2.5, f: 0.45, dir: -1 },
    escala: 1,
  },
  {
    id: 'pitch',
    arte: artes.bytePapoPitch,
    dur: 4.4, ph: -3.1, amp: 0.8,
    desktop: { x: 1120, y: 110, w: 240, r: 4, f: 0.8, dir: 1 },
    escala: 1.15, // a maior: protagonista
    celular: { x: 260, y: 100, w: 130, r: 3, f: 0.85, dir: 1 }, // referência: (232, 128); movida para não encostar no eyebrow
    someEmCelularBaixo: true, // em telas baixas ficaria atrás do título
  },
  {
    id: 'sabor',
    arte: artes.saberSabor,
    dur: 5.8, ph: -0.4, amp: 0.5,
    desktop: { x: -60, y: 450, w: 260, r: 6, f: 0.55, dir: -1 },
    escala: 1.05,
    celular: { x: -22, y: 598, w: 150, r: 2, f: 0.6, dir: -1 },
  },
  {
    id: 'c2',
    arte: artes.carrossel2,
    dur: 4.8, ph: -2.2, amp: 0.7,
    desktop: { x: 1220, y: 530, w: 190, r: -4.5, f: 1.05, dir: 1 },
    escala: 0.88,
  },
  {
    id: 'podfazer',
    arte: artes.podFazer,
    dur: 5.5, ph: -4.0, amp: 0.6,
    desktop: { x: 300, y: 630, w: 200, r: -3, f: 0.65, dir: -1 },
    escala: 0.92,
    celular: { x: 268, y: 612, w: 140, r: -2, f: 1.0, dir: 1 },
  },
  {
    id: 'canal',
    arte: artes.bytePapoCanal,
    dur: 4.1, ph: -1.8, amp: 0.8,
    desktop: { x: 860, y: 590, w: 180, r: 5, f: 0.9, dir: 1 }, // referência: x 830
    escala: 1.1, // 198px na base: um pouco maior que a Pod Fazer (184px)
  },
]

// Ponto mais baixo de uma arte parada, em px da base. Ela gira em volta do
// meio da borda de cima (inclinação r, mais o balanço amp): um dos cantos
// de baixo desce (largura/2) × sen(θ) e a altura vira altura × cos(θ).
function peDaArte(a: ArteHero) {
  const w = larguraDesktop(a)
  const h = w * alturaPorLargura(a.arte)
  const theta = ((Math.abs(a.desktop.r) + a.amp) * Math.PI) / 180
  return a.desktop.y + h * Math.cos(theta) + (w / 2) * Math.sin(theta)
}

// Onde fica o pé da arte mais baixa no desktop, com a página no topo,
// como fração da altura do hero (1,0 = exatamente no fim do hero).
// É uma conta "no pior caso": a largura real nunca passa de
// largura × altura do hero / 900, então o pé real nunca fica abaixo disto.
// O degradê do Carrossel começa abaixo deste ponto (CarrosselSecao.tsx).
export const PE_ARTES_DESKTOP = Math.max(...artesHero.map(peDaArte)) / BASE_DESKTOP.altura

// ---------- Seção Carrossel "3 segundos" ----------
export interface SlideCarrossel {
  src: string
  alt: string       // o texto da arte, para o leitor de tela
  funcao: string    // legenda "funcao"
  descricao: string // legenda "funcao"
}

// A ordem é a ordem dos slides no post. Só o src vem de "artes": os alts
// de lá começam com "Slide 1…" e repetiriam o que o carrossel já anuncia.
// TODO: revisar as descrições curtas antes de publicar.
export const slidesFoco: SlideCarrossel[] = [
  {
    src: artes.carrossel1.src,
    funcao: 'Capa',
    descricao: 'O gancho dos 3 segundos',
    alt: '"3 segundos" — é o tempo que você tem antes do algoritmo te esquecer. O seu conteúdo não é o problema.',
  },
  {
    src: artes.carrossel2.src,
    funcao: 'Problema',
    descricao: 'A dor de quem grava',
    alt: 'Você domina o seu mercado, separa o seu tempo, liga a câmera e dá o seu melhor. E mesmo assim, o público sai antes dos primeiros segundos.',
  },
  {
    src: artes.carrossel3.src,
    funcao: 'Virada',
    descricao: 'O culpado é o corte',
    alt: 'Ninguém sai no meio de uma fala boa. Saem no meio de um corte ruim.',
  },
  {
    src: artes.carrossel4.src,
    funcao: 'Fechamento',
    descricao: 'Chamada para o direct',
    alt: 'Gravar é a sua parte. Fazer o público ficar é a minha. Direct aberto.',
  },
]

// ---------- Seção Canais de cortes ----------
export interface Canal {
  nome: string
  arte: Arte
}

export const canais: Canal[] = [
  { nome: 'Pod Fazer', arte: artes.podFazer },
  { nome: 'Byte Papo', arte: artes.bytePapoCanal },
  { nome: 'Saber e Sabor', arte: artes.saberSabor },
]

// O banner é ~6:1 e só aparece nesta seção, por isso fica fora de "artes"
// (o tipo Arte só aceita 3:4 e 4:5). O width/height reais ficam aqui para
// o <img> reservar o espaço certo antes de a imagem carregar.
export const bannerCanal = {
  src: bannerBytePapo,
  alt: 'Banner do canal Cortes – Byte Papo no YouTube.',
  largura: 1280,
  altura: 211,
}

// ---------- Seção Byte Papo · Minissérie ----------
export const minisserie = artes.bytePapoPitch
