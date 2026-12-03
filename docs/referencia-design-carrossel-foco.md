# Referência — Página Design: carrossel "3 segundos" em foco (com loop)

Especificação extraída do protótipo aprovado no Claude Design (artboards `Design-Foco-A`, `Design-Foco-A-Mobile`, `Design-Foco-B`, `Design-Foco-B-Mobile`). Os valores abaixo são os do protótipo: reproduza-os exatamente. Onde a tela real tem outro tamanho, use as fórmulas da seção 3.

> Fonte: o protótipo usa **Montserrat** só como substituta. No site real a fonte é a **Garet** (Book e Heavy). Mapeamento: peso 400/500 → Garet Book; pesos 700 e 800 → Garet Heavy. A Garet não tem peso 700: NÃO use `font-weight: 700` com ela (o navegador cria um negrito falso).

> Origem: a ideia vem do componente "Focus Pull Carousel" (21st.dev), mas a mecânica é outra. NÃO copie aquele arquivo: ele usa a rolagem nativa (`scroll-snap`), não tem loop e não deixa controlar onde a arte em foco fica. Aqui o movimento é feito com `transform`, a partir de um único número (`pos`).

---

## 1. Onde entra

Na página Design, logo depois do hero (o das artes que caem), no lugar da seção "3 segundos" atual (a grade de 4 slides com zoom ao clicar). É o segundo "bum" da página: ocupa uma tela inteira.

- **Sem título visível**: sem eyebrow, sem h2, sem linha de apoio. A seção tem só `aria-label="Carrossel 3 segundos"`.
- A seção continua registrada para a barra inferior do celular ("Próxima seção" precisa parar nela).
- O zoom ao clicar (lightbox) sai: a arte já aparece grande.

---

## 2. Tokens

| Token | Valor |
|---|---|
| `--red` | `#C1290A` |
| `--ink` (grafite) | `#2B2B2E` |
| `--mute` | `#66655F` |
| `--line` | `#E9E8E5` |
| Fundo do cartão sem imagem | `#F1EEEA` |
| Fundo da seção | `#fff` |
| Raio da arte | `14px` |
| Quebra celular | `max-width: 760px` (igual ao resto do site) |

---

## 3. Geometria

Cada arte é 3:4 (retrato) e fica `position: absolute` dentro do palco, centrada no ponto `ax` por `translate(-50%, -50%)`. Nenhuma arte ocupa lugar no layout: quem posiciona é o `transform`.

| | Desktop (protótipo 1440×900) | Celular (protótipo 390×844) |
|---|---|---|
| Modo | **fileira**: as artes seguem o movimento e saem da tela pelos lados | **pilha**: arte no centro, vizinhas atrás dela |
| Largura da arte `cw` | 495px | 310px |
| Altura da arte `ch` | 660px | 413px |
| Centro da arte em foco `ax` | 458px (borda esquerda da arte a ~210px = 14,6% da largura) | 195px (centro da tela) |
| Distância entre centros `SP` | 539px (`cw + 44`) | 58px |
| Arrasto por slide `UNIT` | 539px | 240px |
| Escala da vizinha `S1` | 0.86 | 0.80 |
| Desfoque a 1 slide `BLUR` | 7px | 4px |
| Volta do loop `L` | 1.5 | 2 |

**Fórmulas para telas reais** (medir a largura `W` da seção com `ResizeObserver` e a altura `H` da janela):

- Desktop: `ch = min(660, H - 240)`, `cw = ch * 3/4`, `ax = max(48, 0.146 * W) + cw/2`, `SP = cw + 44`, `UNIT = SP`.
- Celular: `cw = min(310, W - 80)`, `ch = cw * 4/3`, `ax = W/2`, `SP = cw * 0.187`, `UNIT = 240`.

O palco tem altura `ch` e largura 100% da seção, com `overflow: hidden` na seção (as artes cortadas nas bordas não podem gerar rolagem lateral).

Seção: desktop com `min-height: 100svh`; conteúdo em coluna, centralizado na vertical, sem padding. Celular: o mesmo, com `padding-bottom: 72px` para não ficar embaixo da barra inferior.

---

## 4. A lógica (o coração)

Um único estado: **`pos`**, um número real. `0` = Capa em foco, `1` = Problema… Ele **cresce sem limite** (avançar do 4º slide dá `pos = 4`, que é a Capa de novo). Tudo o que aparece na tela é calculado a partir dele.

```ts
const N = 4

// resto da divisão que funciona com negativos: mod(-1, 4) = 3
const mod = (a: number, n: number) => ((a % n) + n) % n

// slide em foco (0..3)
const indiceAtual = (pos: number) => mod(Math.round(pos), N)

// distância da arte i até o foco, "dando a volta":
// fica sempre em [-L, N - L). A arte que passa do limite pula para o outro lado,
// e esse pulo acontece fora da tela (desktop) ou com opacidade 0 (celular).
const distancia = (i: number, pos: number, L: number) => mod(i - pos + L, N) - L

type Foco = { x: number; escala: number; blur: number; saturacao: number; opacidade: number; z: number; sombra: number }

function focoDe(d: number, g: { SP: number; S1: number; BLUR: number; fileira: boolean }, reduzir: boolean): Foco {
  const a = Math.abs(d)
  const f = Math.min(a, 1)
  return {
    x: d * g.SP,
    escala: 1 - (1 - g.S1) * f,
    blur: reduzir ? 0 : Math.min(a, g.fileira ? 2 : 1.5) * g.BLUR,
    saturacao: 1 - 0.45 * f,
    opacidade: g.fileira
      ? (a <= 1 ? 1 - 0.45 * f : 0.55 - 0.15 * Math.min(a - 1, 1))   // todas visíveis, esmaecendo
      : (a <= 1 ? 1 - 0.3 * f : Math.max(0, 0.7 * (1 - (a - 1) / 0.5))), // só a central e uma de cada lado
    z: 100 - Math.round(a * 10),
    sombra: 0.2 * (1 - f),
  }
}
```

Estilo de cada arte, a partir do `Foco`:

```
transform: translate(-50%, -50%) translateX({x}px) scale({escala});
filter: blur({blur}px) saturate({saturacao});   // "none" quando blur < 0.05
opacity: {opacidade};
z-index: {z};
box-shadow: 0 24px 56px rgba(43,43,46,{sombra});
visibility: hidden quando opacidade < 0.01
```

**Por que um número só**: o React re-renderiza a cada quadro da animação ou do arrasto, e cada arte recalcula o próprio estilo. Não há "slide anterior/próximo" guardado em lugar nenhum. É o mesmo raciocínio de "estado mínimo, o resto é derivado".

> Desempenho: atualizar `pos` com `useState` a cada quadro é aceitável com 4 artes. Se travar, guarde `pos` num `useRef` e aplique os estilos direto nos elementos dentro do `requestAnimationFrame` (sem re-render). Comece pelo `useState`, que é mais fácil de entender.

---

## 5. Movimento

### Animação até um slide (`irPara(alvo)`)
- `alvo` é um número inteiro **sem limite** (nada de prender entre 0 e 3).
- Duração: `420 + 140 * min(3, |alvo - pos|)` ms. Curva: ease-out cúbica `e = 1 - (1 - p)^3`.
- Feita com `requestAnimationFrame`; cancela a anterior antes de começar.
- Movimento reduzido: pula direto para o alvo.

### Setas (botões)
- Anterior: `irPara(Math.round(pos) - 1)`. Próximo: `irPara(Math.round(pos) + 1)`.
- **Nunca ficam desativadas** (o loop não tem começo nem fim).

### Teclado (no palco, que é focável: `tabIndex={0}`)
- `→` / `←`: próximo / anterior. `Home`: Capa. `End`: Fechamento.
  - Home: `irPara(r - i)`; End: `irPara(r - i + N - 1)`, com `r = Math.round(pos)` e `i = indiceAtual(pos)`.
- `preventDefault` só nessas teclas.
- Foco visível: contorno em volta da ARTE em foco (não do palco inteiro): `outline: 2px solid var(--red); outline-offset: 8px; border-radius: 16px`, desenhado num `::after` do palco com o tamanho da arte.

### Arrasto (mouse e dedo, com Pointer Events)
- Palco com `touch-action: pan-y` (a rolagem vertical da página continua livre) e `cursor: grab` (`grabbing` enquanto arrasta). `user-select: none`; imagens com `draggable={false}` e `pointer-events: none`.
- `pointerdown`: só botão esquerdo no mouse; cancela a animação; guarda `x`, `pos` inicial, `start = Math.round(pos)`.
- `pointermove`: só começa a arrastar depois de **6px**; aí chama `setPointerCapture`. `pos = pos0 - dx / UNIT` (sem resistência nas pontas). Velocidade suavizada: `v = 0.8 * v + 0.2 * (dx_do_quadro / dt)` (px/ms).
- `pointerup` / `pointercancel`: se arrastou, `alvo = Math.round(pos - v * 160 / UNIT)`, limitado a `start ± 1` (um "peteleco" rápido troca de slide, mas nunca pula dois). Depois `irPara(alvo)`.
- Um clique logo depois de um arrasto é ignorado (flag `acabouDeArrastar` que zera num `setTimeout(…, 0)`).

### Clique numa arte desfocada
Cada arte é um `<button type="button" tabIndex={-1} aria-label="Ir para o slide N">`. Clicar leva até ela pelo caminho mais curto na tela: `irPara(Math.round(pos + d))`, usando o `d` atual daquela arte.

---

## 6. Embaixo da arte

Legenda, controles e barra ficam com a **largura da arte** (`cw`) e **alinhados à borda esquerda dela** (`margin-left: ax - cw/2`). Espaço: 28px entre a arte e a linha de controles; 16px até a barra.

Há duas versões. Implemente as duas com uma prop `legenda: "funcao" | "contador"` (padrão `"funcao"`), para comparar no site.

### A — `legenda="funcao"` (função do slide)
- Desktop: `grid-template-columns: minmax(0,1fr) auto auto; column-gap: 20px; align-items: center` → legenda | contador | setas.
- Legenda: caixa de 46px de altura com `overflow: hidden`. Ao trocar de slide, a legenda nova entra com `translateY(60%) → 0` + `opacity 0 → 1`, `.55s cubic-bezier(.2,.8,.2,1)` (no React: `key={indiceAtual}` no elemento, para ele remontar e a animação rodar de novo).
  - Nome: Heavy 18px, `line-height 1.2`. Descrição: Book 14px, `--mute`, `margin-top 4px`.
- Celular: duas linhas à esquerda e as setas à direita ocupando as duas: linha 1 = contador (12px), linha 2 = legenda (nome 16px, descrição 13px); `row-gap: 6px`.
- Leitor de tela (`aria-live="polite"`, visualmente oculto): `"Slide 2 de 4, Problema: <texto alternativo>"`.

### B — `legenda="contador"` (só contador e setas)
- `display: flex; justify-content: space-between; align-items: center` → seta anterior | contador | seta próxima.
- Leitor de tela: `"Slide 2 de 4: <texto alternativo>"`.

### Comum às duas
- **Contador**: `01 / 04`, 13px, `letter-spacing: .14em`, `--mute`, `font-variant-numeric: tabular-nums`; o número atual em vermelho e Heavy. `aria-hidden`.
- **Setas**: 44×44, círculo, `border: 1px solid var(--line)`, fundo branco, texto `--ink`; hover: fundo `--ink`, borda `--ink`, ícone branco; foco: `outline: 2px solid var(--red); outline-offset: 3px`; transição `.25s`. Ícones `ChevronLeft` / `ChevronRight` do lucide-react, 18px, `strokeWidth={1.6}`. `aria-label`: "Slide anterior" / "Próximo slide".
- **Barra**: 2px de altura, raio 2px, fundo `--line`; preenchimento vermelho com `transform-origin: left` e `scaleX((indiceAtual + 1) / 4)`, transição `.45s cubic-bezier(.2,.8,.2,1)`. Mostra qual dos 4 slides está em foco (não a posição contínua, que daria um salto no loop). `aria-hidden`.

---

## 7. Dados

```ts
type SlideCarrossel = {
  src: string
  alt: string        // o texto da arte, para leitor de tela
  funcao: string     // versão A
  descricao: string  // versão A
}
```

| # | funcao | descricao | alt |
|---|---|---|---|
| 1 | Capa | O gancho dos 3 segundos | "3 segundos" — é o tempo que você tem antes do algoritmo te esquecer. O seu conteúdo não é o problema. |
| 2 | Problema | A dor de quem grava | Você domina o seu mercado, separa o seu tempo, liga a câmera e dá o seu melhor. E mesmo assim, o público sai antes dos primeiros segundos. |
| 3 | Virada | O culpado é o corte | Ninguém sai no meio de uma fala boa. Saem no meio de um corte ruim. |
| 4 | Fechamento | Chamada para o direct | Gravar é a sua parte. Fazer o público ficar é a minha. Direct aberto. |

As descrições curtas foram escritas no protótipo: revise antes de publicar. As imagens são as 4 que a seção "3 segundos" atual já usa.

---

## 8. Acessibilidade e movimento reduzido (obrigatório)

- Palco: `role="region" aria-roledescription="carrossel" aria-label="Carrossel 3 segundos. Use as setas do teclado para trocar de slide."`, `tabIndex={0}`.
- Imagens com `alt=""` (o texto vai na região `aria-live`), para o leitor não ler as 4 artes de uma vez.
- Alvos de toque ≥ 44px. Contraste ≥ 4.5:1 (o `--mute` sobre branco passa).
- `prefers-reduced-motion: reduce`: sem desfoque, sem animação de troca (pula direto), sem entrada da legenda, sem transições.
- Nada passa sozinho (sem autoplay).

---

## 9. Ponto de atenção

Com 4 artes no loop, no desktop cabem 4 posições ao mesmo tempo (anterior, foco e duas à direita). Se um dia a arte ficar mais estreita ou o `SP` menor e couber uma 5ª posição, vai faltar arte e aparece um buraco. Nesse caso, duplique a lista (8 itens) e use `N = 8` na geometria, mantendo o contador em 4.
