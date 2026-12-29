// Todo o CONTEÚDO da página Sistemas fica aqui. Os componentes só desenham
// o que recebem: para trocar um texto, um link ou um print, você mexe
// neste arquivo. A ordem do array é a ordem dos cartões na grade.

// ---------- Caminhos dos arquivos ----------
// Os prints ficam em public/sistemas/. Tudo que está em public/ é servido
// a partir da raiz do site. import.meta.env.BASE_URL é essa raiz ("/"): se um
// dia o site morar numa subpasta, o Vite troca pelo valor certo no build.
const arquivo = (nome: string) => `${import.meta.env.BASE_URL}sistemas/${nome}`

// ---------- Tipos ----------
export interface Tela {
  rotulo: string // texto da miniatura (ex.: "Relatórios")
  src: string
  // De que tela é o print. No modal, um print de celular dentro do quadro
  // largo (16:9) aparece inteiro, sem corte; o mesmo vale ao contrário.
  formato?: 'desktop' | 'celular' // sem ele: 'desktop'
  // Folha do celular: true = mostra o print inteiro (contain). Serve para
  // print mais largo que a tela de um celular, que seria cortado.
  inteira?: boolean
}

// Nome escrito como o logo do próprio sistema: uma fonte e um pedaço de
// texto para cada cor. A fonte precisa ser carregada no index.html.
export interface Logo {
  fonte: string // ex.: "'Baloo 2', sans-serif"
  peso: number
  partes: { texto: string; cor: string }[] // juntas formam o nome
}

export interface Sistema {
  slug: string          // identificador único, sem espaço nem acento (ex.: "ja-na-caixa")
  nome: string
  logo?: Logo           // sem ele, o nome usa a fonte e as cores do site
  resumo: string        // 1 linha: aparece no cartão e no subtítulo do modal
  stack: string[]
  problema: string
  oQueFaz: string[]     // 3 itens
  meuPapel: string
  demoUrl?: string      // "?" = opcional; sem ele, o botão da demo não aparece
  demoNota?: string     // só aparece se houver demo
  codigoUrl: string
  printDesktop: string  // 16:9 (capa do cartão e 1ª mídia do modal no desktop)
  rotuloCapa?: string   // nome da capa no modal e na folha; sem ele: "Tela inicial"
  printCelular: string  // tela de celular em pé (capa do cartão e 1ª imagem da folha)
  video?: string        // mp4 curto em loop (sem som); o printDesktop vira a capa
  telasExtras?: Tela[]
  // Telas extras do CELULAR (prints de celular). Sem elas, o celular
  // mostra as mesmas telasExtras do desktop.
  telasCelular?: Tela[]
}

// ---------- Sistemas ----------
export const sistemas: Sistema[] = [
  {
    slug: 'ja-na-caixa',
    nome: 'JáNaCaixa',
    logo: {
      fonte: "'Baloo 2', sans-serif",
      peso: 800,
      partes: [
        { texto: 'Já', cor: '#157A2E' },
        { texto: 'NaCaixa', cor: '#142028' },
      ],
    },
    resumo: 'Controle financeiro pessoal sem planilha.',
    stack: ['React', 'TypeScript', 'Django', 'SQLite'],
    problema:
      'Anotar gastos em planilha dá trabalho, e quase ninguém mantém o hábito.',
    oQueFaz: [
      'Registra receitas e despesas por categoria e forma de pagamento.',
      'Acompanha o limite mensal de cada categoria e avisa quando ele estoura.',
      'Mostra o mês em gráficos, com dicas geradas por regras fixas.',
    ],
    meuPapel:
      'Trabalho individual de Engenharia de Software: defini o escopo e decidi a arquitetura, com o código escrito com apoio de IA.',
    // Sem demoUrl até a demo existir: sem ele, o botão não aparece.
    codigoUrl: 'https://github.com/stfl-guilherme/ja-na-caixa',
    printDesktop: arquivo('ja-na-caixa-painel.png'),
    printCelular: arquivo('ja-na-caixa-painel-celular.jpg'),
    rotuloCapa: 'Painel',
    telasExtras: [
      { rotulo: 'Login', src: arquivo('ja-na-caixa-login-desktop.png') },
      { rotulo: 'Gráfico de saldo', src: arquivo('ja-na-caixa-grafico-desktop.webp') },
    ],
    telasCelular: [
      { rotulo: 'Login', src: arquivo('ja-na-caixa-login-celular.jpg'), formato: 'celular', inteira: true },
      { rotulo: 'Gráfico do mês', src: arquivo('ja-na-caixa-grafico-celular.jpg'), formato: 'celular' },
    ],
  },
  {
    // 3 prints do hero são do Audota: ele precisa existir aqui para o
    // clique abrir o detalhe certo.
    slug: 'audota',
    nome: 'Audota',
    resumo: 'Adoção responsável de cães na Quarta Colônia.',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    problema: 'Quem adota costuma saber pouco sobre o cão que leva para casa.',
    oQueFaz: [
      'Ficha de cada cão com saúde, comportamento e histórico.',
      'Pedido de adoção com verificação de identidade simulada e termo.',
      'Painéis para a instituição e para o fiscal de denúncias.',
    ],
    meuPapel: 'Projeto da disciplina FOIL IV: desenvolvi o protótipo.',
    demoUrl: 'https://audota-foil.vercel.app',
    demoNota: 'Protótipo com dados fictícios. Em Entrar, escolha um perfil de demonstração.',
    codigoUrl: 'https://github.com/stfl-guilherme/Audota/tree/demo',
    printDesktop: arquivo('audota-home-desktop.webp'),
    rotuloCapa: 'Início',
    printCelular: arquivo('audota-home-celular.webp'),
    telasExtras: [
      { rotulo: 'Lista de cães', src: arquivo('audota-lista-desktop.webp') },
      { rotulo: 'Ficha do cão', src: arquivo('audota-ficha-desktop.webp') },
    ],
    telasCelular: [{ rotulo: 'Ficha do cão', src: arquivo('audota-ficha-celular.webp'), formato: 'celular' }],
  },
  {
    // Este próprio site. Sem demoUrl: quem vê o modal já está na "demo".
    // Os textos são um ponto de partida: revise com as suas palavras.
    slug: 'gsl-lab',
    nome: 'GSL Lab',
    resumo: 'Este portfólio: sistemas, design e edição de vídeo.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    problema:
      'Mostrar trabalhos de três áreas diferentes num lugar só, sem virar uma vitrine genérica e funcionando bem no celular.',
    oQueFaz: [
      'Pastas de vidro que abrem em leque com os trabalhos de cada área.',
      'Páginas próprias para Edição de vídeo e Sistemas, com animações que respeitam o "reduzir animações".',
      'Navegação completa pelo teclado.',
    ],
    meuPapel: 'Projeto individual: do layout ao código, em React com TypeScript.',
    codigoUrl: 'https://github.com/stfl-guilherme/GSL_lab',
    printDesktop: arquivo('gsl-lab-inicio-desktop.webp'),
    printCelular: arquivo('gsl-lab-inicio-celular.webp'),
    rotuloCapa: 'Início',
    telasExtras: [
      { rotulo: 'Sistemas', src: arquivo('gsl-lab-sistemas-desktop.webp') },
      { rotulo: 'Edição de vídeo', src: arquivo('gsl-lab-edicao-desktop.webp') },
    ],
    telasCelular: [
      { rotulo: 'Sistemas', src: arquivo('gsl-lab-sistemas-celular.webp'), formato: 'celular' },
      { rotulo: 'Edição de vídeo', src: arquivo('gsl-lab-edicao-celular.webp'), formato: 'celular' },
    ],
  },
]

// Acha um sistema pelo slug (undefined se não existir). O modal guarda o
// SLUG do sistema aberto, não a posição no array: assim um link direto
// (/sistemas/ja-na-caixa) só precisa ler o slug da URL.
export const buscarSistema = (slug: string) => sistemas.find((s) => s.slug === slug)

// ---------- Telas do celular (cartão da fileira e galeria da folha) ----------
// Mesma ordem do modal do desktop: a capa (printCelular) primeiro, depois
// as telasCelular. O índice "tela" dos prints do hero conta com isso.
export interface TelaFolha {
  rotulo: string
  src: string
  inteira: boolean // true = object-contain (ver Tela.inteira)
}

export function telasDaFolha(s: Sistema): TelaFolha[] {
  const extras = (s.telasCelular ?? []).map((t) => ({ rotulo: t.rotulo, src: t.src, inteira: t.inteira ?? false }))
  return [{ rotulo: s.rotuloCapa ?? 'Tela inicial', src: s.printCelular, inteira: false }, ...extras]
}

// ---------- Prints do hero ----------
// Referência: docs/referencia-sistemas-hero-macbook.md (seções 1 e 2).
// Posição em CSS pronto ('32%', '22px', 'calc(50% + 73px)'): no desktop
// é % do hero; no celular, contas com --u (ver printsHeroCelular).
export interface PrintHero {
  sistema: string // slug do sistema que o clique abre
  // Índice da imagem em que o detalhe abre: tem que ser a MESMA do src.
  // Desktop: no modal ([printDesktop, ...telasExtras]); celular: na
  // galeria (telasDaFolha).
  tela: number
  rotulo: string // "ficha do cão" → aria-label "Ver print do Audota: ficha do cão"
  src: string
  pos: { left: string; top: string; width: string }
  rot: number // rotação final, em graus
  k: number // 0–1: força da sombra
  s: number // início da entrada (s)
  d: number // duração da entrada (s)
  b: number // curvatura do arco (fração da distância; sinal = lado)
  j: number // ordem na volta ao rolar (0 volta primeiro)
}

// Desktop: telas de computador, mostradas em 16:9 (o tamanho dos prints reais).
export const printsHeroDesktop: PrintHero[] = [
  { sistema: 'audota', tela: 0, rotulo: 'início', src: arquivo('audota-home-desktop.webp'),
    pos: { left: '32%', top: '10%', width: '16%' }, rot: -2, k: 0.58, s: 1.1, d: 1, b: 0.12, j: 0 },
  { sistema: 'ja-na-caixa', tela: 2, rotulo: 'gráfico de saldo', src: arquivo('ja-na-caixa-grafico-desktop.webp'),
    pos: { left: '8%', top: '24%', width: '19%' }, rot: -3.5, k: 1, s: 0.7, d: 0.95, b: 0.22, j: 4 },
  { sistema: 'audota', tela: 1, rotulo: 'lista de cães', src: arquivo('audota-lista-desktop.webp'),
    pos: { left: '66%', top: '20%', width: '17%' }, rot: 2.5, k: 0.7, s: 0.78, d: 0.8, b: -0.14, j: 3 },
  { sistema: 'ja-na-caixa', tela: 1, rotulo: 'login', src: arquivo('ja-na-caixa-login-desktop.png'),
    pos: { left: '76%', top: '56%', width: '15%' }, rot: -1, k: 0.39, s: 0.98, d: 0.75, b: 0.18, j: 1 },
  { sistema: 'audota', tela: 2, rotulo: 'ficha do cão', src: arquivo('audota-ficha-desktop.webp'),
    pos: { left: '13%', top: '58%', width: '16%' }, rot: -2, k: 0, s: 0.92, d: 0.9, b: -0.1, j: 2 },
]

// Celular: telas de celular (9:19.5). b é o mesmo nos dois (o arco sempre sobe).
// --u e --topo vêm do .iph-hero (index.css): a cena encolhe em telas baixas.
// As posições partem do centro (50%) para acompanhar o iPhone.
export const printsHeroCelular: PrintHero[] = [
  { sistema: 'ja-na-caixa', tela: 0, rotulo: 'painel', src: arquivo('ja-na-caixa-painel-celular.jpg'),
    pos: { left: 'max(8px, 50% - 173 * var(--u))', top: 'var(--topo)', width: 'calc(100 * var(--u))' }, rot: -3, k: 1, s: 1.4, d: 0.8, b: 0.16, j: 0 },
  { sistema: 'audota', tela: 1, rotulo: 'ficha do cão', src: arquivo('audota-ficha-celular.webp'),
    pos: { left: 'calc(50% + 73 * var(--u))', top: 'calc(var(--topo) + 234 * var(--u))', width: 'calc(100 * var(--u))' }, rot: 2.5, k: 0, s: 1.6, d: 0.9, b: 0.16, j: 0 },
]

// O que aparece nas telas dos aparelhos (depois: vídeo em loop).
export const telaMacbook = arquivo('ja-na-caixa-painel.png')
export const telaIPhone = arquivo('ja-na-caixa-grafico-celular.jpg')
