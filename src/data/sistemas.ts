// Todo o CONTEÚDO da página Sistemas fica aqui. Os componentes só desenham
// o que recebem: para trocar um texto, um link ou um print, você mexe
// neste arquivo. A ordem do array é a ordem dos cartões na grade.

// ---------- Caminhos dos arquivos ----------
// Os prints ficam em public/sistemas/. Tudo que está em public/ é servido
// a partir da raiz do site, MAS no GitHub Pages o site mora numa subpasta
// (ex.: /GSL_lab/). import.meta.env.BASE_URL é essa subpasta: o Vite troca
// pelo valor certo no build ("/" no dev). Sempre termina com "/".
const arquivo = (nome: string) => `${import.meta.env.BASE_URL}sistemas/${nome}`

// ---------- Tipos ----------
export interface Tela {
  rotulo: string // texto da miniatura (ex.: "Relatórios")
  src: string
  // De que tela é o print. No modal, um print de celular dentro do quadro
  // largo (16:9) aparece inteiro, sem corte; o mesmo vale ao contrário.
  formato?: 'desktop' | 'celular' // sem ele: 'desktop'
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
  demoUrl?: string      // "?" = opcional; sem ele, o botão "Abrir demo" não aparece
  demoNota?: string     // só aparece se houver demo
  codigoUrl: string
  printDesktop: string  // 16:9 (capa do cartão e 1ª mídia do modal no desktop)
  rotuloCapa?: string   // nome da 1ª miniatura do modal; sem ele: "Tela inicial" (desktop) e "Celular"
  printCelular: string  // 4:5 (capa do cartão e 1ª mídia do modal no celular)
  video?: string        // mp4 curto em loop (sem som); o printDesktop vira a capa
  telasExtras?: Tela[]
  // Telas extras do CELULAR (prints de celular). Sem elas, o celular
  // mostra as mesmas telasExtras do desktop.
  telasCelular?: Tela[]
}

// ---------- Sistemas ----------
// TODO: os textos entre [colchetes] e os prints .svg são provisórios
// (o JáNaCaixa já tem os prints reais).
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
    stack: ['React', 'TypeScript', 'Django', 'PostgreSQL'],
    problema:
      'Anotar gastos em planilha dá trabalho e quase ninguém mantém o hábito. [Revise: o problema com as suas palavras.]',
    oQueFaz: [
      'Login real, com botão para entrar como usuário de demonstração.',
      '[Função 2]',
      '[Função 3]',
    ],
    meuPapel: 'Projeto individual: banco de dados, API em Django e interface em React.',
    demoUrl: 'https://[demo-ja-na-caixa]', // TODO: link da demo publicada
    demoNota: 'A demo tem login de demonstração: não precisa criar conta.',
    codigoUrl: 'https://github.com/stfl-guilherme/ja-na-caixa',
    // o login é a capa: tem as cores mais fortes da grade
    printDesktop: arquivo('ja-na-caixa-login-desktop.png'),
    printCelular: arquivo('ja-na-caixa-login-celular.jpg'),
    rotuloCapa: 'Login',
    telasExtras: [
      { rotulo: 'Tela principal', src: arquivo('ja-na-caixa-painel.png') },
      { rotulo: 'Categorias', src: arquivo('ja-na-caixa-categorias.png') },
    ],
    telasCelular: [
      { rotulo: 'Tela principal', src: arquivo('ja-na-caixa-painel-celular.jpg'), formato: 'celular' },
      { rotulo: 'Gráfico do mês', src: arquivo('ja-na-caixa-grafico-celular.jpg'), formato: 'celular' },
    ],
  },
  {
    // TODO: tudo entre [colchetes] e os prints .svg são provisórios.
    // 3 prints do hero são do Audota: ele precisa existir aqui para o
    // clique abrir o detalhe certo. Sem demoUrl por enquanto.
    slug: 'audota',
    nome: 'Audota',
    resumo: 'Adoção de cães: perfis, lista e cadastro de adoção.',
    stack: ['[Tecnologia 1]', '[Tecnologia 2]', '[Tecnologia 3]'],
    problema: '[Qual problema o Audota resolve.]',
    oQueFaz: ['[Função 1]', '[Função 2]', '[Função 3]'],
    meuPapel: '[O que você fez neste projeto.]',
    codigoUrl: 'https://github.com/stfl-guilherme/[audota]',
    printDesktop: arquivo('audota-perfil-desktop.svg'),
    rotuloCapa: 'Perfil do cão',
    printCelular: arquivo('audota-capa-celular.svg'),
    telasExtras: [
      { rotulo: 'Lista de cães', src: arquivo('audota-lista-desktop.svg') },
      { rotulo: 'Cadastro de adoção', src: arquivo('audota-cadastro-desktop.svg') },
    ],
    telasCelular: [{ rotulo: 'Perfil do cão', src: arquivo('audota-perfil-celular.svg'), formato: 'celular' }],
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
      'Navegação completa pelo teclado e por leitor de tela.',
    ],
    meuPapel: 'Projeto individual: do layout ao código, em React com TypeScript.',
    codigoUrl: 'https://github.com/stfl-guilherme/GSL_lab',
    printDesktop: arquivo('gsl-lab-inicio.png'),
    printCelular: arquivo('gsl-lab-inicio-celular.jpg'),
    rotuloCapa: 'Início',
    telasExtras: [
      { rotulo: 'Sistemas', src: arquivo('gsl-lab-sistemas.png') },
      { rotulo: 'Edição de vídeo', src: arquivo('gsl-lab-edicao.png') },
    ],
    telasCelular: [
      { rotulo: 'Sistemas', src: arquivo('gsl-lab-sistemas-celular.jpg'), formato: 'celular' },
      { rotulo: 'Edição de vídeo', src: arquivo('gsl-lab-edicao-celular.jpg'), formato: 'celular' },
    ],
  },
  {
    slug: 'sistema-3',
    nome: '[Sistema 3]',
    resumo: '[Resumo do sistema em uma linha.]',
    stack: ['[Tecnologia 1]', '[Tecnologia 2]', '[Tecnologia 3]'],
    problema: '[Qual problema este sistema resolve.]',
    oQueFaz: ['[Função 1]', '[Função 2]', '[Função 3]'],
    meuPapel: '[O que você fez neste projeto.]',
    demoUrl: 'https://[demo-sistema-3]',
    codigoUrl: 'https://github.com/stfl-guilherme/[sistema-3]',
    printDesktop: arquivo('sistema-3-desktop.svg'),
    printCelular: arquivo('sistema-3-celular.svg'),
    telasExtras: [{ rotulo: '[Outra tela]', src: arquivo('sistema-3-extra.svg') }],
  },
]

// Acha um sistema pelo slug (undefined se não existir). O modal guarda o
// SLUG do sistema aberto, não a posição no array: assim um link direto
// (/#/sistemas/ja-na-caixa) só precisa ler o slug da URL.
export const buscarSistema = (slug: string) => sistemas.find((s) => s.slug === slug)

// ---------- Telas do celular (cartão da fileira e galeria da folha) ----------
// A galeria da folha começa pelas telas de uso (telasCelular, a 1ª é a
// "Tela principal") e termina na capa (printCelular, 4:5). A capa entra
// inteira (contain) no quadro alto do celular; as outras preenchem (cover).
export interface TelaFolha {
  rotulo: string
  src: string
  inteira: boolean // true = object-contain (a capa 4:5)
}

export function telasDaFolha(s: Sistema): TelaFolha[] {
  const uso = (s.telasCelular ?? []).map((t) => ({ rotulo: t.rotulo, src: t.src, inteira: false }))
  return [...uso, { rotulo: s.rotuloCapa ?? 'Celular', src: s.printCelular, inteira: true }]
}

// Imagem do cartão da fileira (celular): uma tela de uso, nunca o login.
export const capaFileira = (s: Sistema) => s.telasCelular?.[0]?.src ?? s.printCelular

// ---------- Prints do hero ----------
// Referência: docs/referencia-sistemas-hero-macbook.md (seções 1 e 2).
// Posição em CSS pronto ('32%', '22px', 'calc(50% + 73px)'): no desktop
// é % do hero; no celular, px (o hero do celular tem altura fixa).
export interface PrintHero {
  sistema: string // slug do sistema que o clique abre
  // Índice da imagem em que o detalhe abre. Desktop: no modal
  // ([printDesktop, ...telasExtras]); celular: na galeria (telasDaFolha).
  // Sem ele, abre na 1ª.
  tela?: number
  rotulo: string // "perfil do cão" → aria-label "Abrir Audota: perfil do cão"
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
  { sistema: 'audota', tela: 0, rotulo: 'perfil do cão', src: arquivo('audota-perfil-desktop.svg'),
    pos: { left: '32%', top: '10%', width: '16%' }, rot: -2, k: 0.58, s: 1.1, d: 1, b: 0.12, j: 0 },
  // O modal do JáNaCaixa não tem o gráfico no computador: abre na 1ª imagem.
  { sistema: 'ja-na-caixa', rotulo: 'gráfico de gastos', src: arquivo('ja-na-caixa-grafico-desktop.svg'),
    pos: { left: '8%', top: '24%', width: '19%' }, rot: -3.5, k: 1, s: 0.7, d: 0.95, b: 0.22, j: 4 },
  { sistema: 'audota', tela: 1, rotulo: 'lista de cães', src: arquivo('audota-lista-desktop.svg'),
    pos: { left: '66%', top: '20%', width: '17%' }, rot: 2.5, k: 0.7, s: 0.78, d: 0.8, b: -0.14, j: 3 },
  { sistema: 'ja-na-caixa', tela: 0, rotulo: 'login', src: arquivo('ja-na-caixa-login-desktop.png'),
    pos: { left: '76%', top: '56%', width: '15%' }, rot: -1, k: 0.39, s: 0.98, d: 0.75, b: 0.18, j: 1 },
  { sistema: 'audota', tela: 2, rotulo: 'cadastro de adoção', src: arquivo('audota-cadastro-desktop.svg'),
    pos: { left: '13%', top: '58%', width: '16%' }, rot: -2, k: 0, s: 0.92, d: 0.9, b: -0.1, j: 2 },
]

// Celular: telas de celular (9:19.5). b é o mesmo nos dois (o arco sempre sobe).
export const printsHeroCelular: PrintHero[] = [
  { sistema: 'ja-na-caixa', tela: 0, rotulo: 'tela principal', src: arquivo('ja-na-caixa-painel-celular.jpg'),
    pos: { left: '22px', top: '96px', width: '100px' }, rot: -3, k: 1, s: 1.4, d: 0.8, b: 0.16, j: 0 },
  // calc(50% + 73px) = 268px em 390px, e acompanha o centro em outras larguras
  { sistema: 'audota', tela: 0, rotulo: 'perfil do cão', src: arquivo('audota-perfil-celular.svg'),
    pos: { left: 'calc(50% + 73px)', top: '330px', width: '100px' }, rot: 2.5, k: 0, s: 1.6, d: 0.9, b: 0.16, j: 0 },
]

// O que aparece nas telas dos aparelhos (depois: vídeo em loop).
export const telaMacbook = arquivo('ja-na-caixa-painel.png')
export const telaIPhone = arquivo('ja-na-caixa-grafico-celular.jpg')
