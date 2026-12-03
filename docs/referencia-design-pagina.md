# Referência — Página Design (versão A, "Queda")

Extraída do protótipo aprovado no Claude Design (artboards `Design-Pagina-Queda`, desktop 1440×900, e `Design-Pagina-Queda-Mobile`, 390×844). No protótipo a fonte é Montserrat como substituta. No site, use a Garet (Book e Heavy), como no resto.

## Ideia

No hero, o título fica no centro e 6 artes ficam espalhadas ao redor dele, como se estivessem **penduradas**. Ninguém vê fio nenhum: só o movimento sugere isso.
- Em repouso, cada arte balança quase nada, cada uma no seu ritmo.
- Ao passar o mouse (ou tocar, no celular), a arte balança como um pêndulo.
- Ao rolar a página, as artes **caem**: cada uma numa velocidade (parallax), girando um pouco, e somem antes da primeira seção.

Depois vêm as seções, organizadas por projeto: Carrossel "3 segundos" → Canais de cortes → Byte Papo · Minissérie → Contato → rodapé.

## Cores e tokens usados na página

| Token | Valor | Uso |
|---|---|---|
| `--red` | `#C1290A` | eyebrow, "gráfico.", destaques, foco |
| `--ink` | `#2B2B2E` | texto, fundo dos cards escuros |
| `--gray` (rabisco) | `#DCDBD8` | bolinhas inativas |
| `--mute` | `#66655F` | textos secundários (`lead`, legendas) |
| `--line` | `#E9E8E5` | bordas |
| `--off` | `#F6F5F3` | hover do contato |
| creme dos slides | `#F1EEEA` | fundo do card do carrossel |

## Arquivos de imagem

| Arquivo | Proporção | Onde aparece |
|---|---|---|
| `carrossel-1.png` … `carrossel-4.png` | 3:4 | seção Carrossel; 1 e 2 também no hero |
| `post-bytepapo-pitch.jpg` | 4:5 | hero + seção Minissérie |
| `post-podfazer.webp` | 4:5 | hero + seção Canais |
| `post-bytepapo-canal.jpg` | 4:5 | hero + seção Canais |
| `post-sabersabor.jpg` | 4:5 | hero + seção Canais |
| `banner-bytepapo.jpg` | ~6:1 | seção Canais (só lá) |

Converta para WebP com cerca de 2× o tamanho em que aparecem. Os originais têm até 1350×1687; nenhum card passa de ~480px de largura.

---

## 1. Hero

### Layout
- `section`: altura 900px no desktop e 844px no celular. Conteúdo centralizado nos dois eixos, `text-align: center`, `position: relative`.
- Bloco de texto: `max-width: 820px`, `padding: 0 20px`, **z-index acima das artes**.
- Eyebrow "GSL Lab · Design": 12px, caixa alta, `letter-spacing .24em`, vermelho, peso 500, `margin-bottom 20px`. Entra subindo 16px com fade, 0.8s, atraso 0.1s.
- `h1`: "Design <span vermelho>gráfico.</span>". Heavy, 100px (celular 52px), `line-height .98`, `letter-spacing -.035em`. Entra subindo 16px com fade, 0.6s, `cubic-bezier(.22,1,.36,1)`, atraso 0.1s.
- Frase de apoio: "Artes para redes sociais e divulgação, feitas para segurar o olhar nos primeiros segundos." 18px (celular 16px), `line-height 1.55`, `max-width 500px` (celular 300px), `margin-top 24px` (celular 18px). Mesma entrada, atraso 0.2s.
- O cabeçalho fica por cima do hero (`position: absolute`, topo).

### As artes (desktop, base 1440×900)
Valores em px no protótipo. Entre parênteses, a mesma posição em % do hero, para o layout ser responsivo. Todas ficam em `position: absolute` dentro de uma camada que cobre o hero, com `aria-hidden="true"` e `alt=""`.

| id | imagem | x | y | largura | inclinação em repouso | f (queda) | dir | sway: dur / fase / amp |
|---|---|---|---|---|---|---|---|---|
| c1 | carrossel-1 | 110 (7.6%) | 150 (16.7%) | 220 (15.3%) | -2.5° | 0.35 | -1 | 5.2s / -1.3s / 0.6° |
| pitch | post-bytepapo-pitch | 1120 (77.8%) | 110 (12.2%) | 240 (16.7%) | 3° | 0.80 | 1 | 4.4s / -3.1s / 0.8° |
| sabor | post-sabersabor | -60 (-4.2%) | 500 (55.6%) | 260 (18.1%) | 2.5° | 0.55 | -1 | 5.8s / -0.4s / 0.5° |
| c2 | carrossel-2 | 1290 (89.6%) | 470 (52.2%) | 190 (13.2%) | -3° | 1.05 | 1 | 4.8s / -2.2s / 0.7° |
| podfazer | post-podfazer | 300 (20.8%) | 640 (71.1%) | 200 (13.9%) | 2° | 0.65 | -1 | 5.5s / -4.0s / 0.6° |
| canal | post-bytepapo-canal | 830 (57.6%) | 680 (75.6%) | 180 (12.5%) | -1.5° | 0.90 | 1 | 4.1s / -1.8s / 0.8° |

A altura sai da proporção (3:4 para o carrossel, 4:5 para os posts). Algumas artes são cortadas de propósito pela borda da tela, então o hero precisa de `overflow: hidden` no eixo x.

### As artes (celular, base 390×844): só 4

| id | x | y | largura | inclinação | f | dir |
|---|---|---|---|---|---|---|
| c1 | -30 | 96 | 140 | -2.5° | 0.45 | -1 |
| pitch | 232 | 128 | 130 | 3° | 0.85 | 1 |
| sabor | -22 | 598 | 150 | 2° | 0.60 | -1 |
| podfazer | 268 | 612 | 140 | -2° | 1.00 | 1 |

O sway (dur, fase, amp) de cada uma é o mesmo do desktop.

### Visual de cada arte
`border-radius 14px`, `box-shadow 0 10px 26px rgba(43,43,46,.12)`, `object-fit: cover`.

### Estrutura em camadas (uma transformação por elemento)
Cada arte é formada por 4 elementos aninhados. Cada um cuida de **um** movimento. Se dois movimentos ficassem no mesmo elemento, uma animação sobrescreveria a outra.

```
.fly    → posição (left/top/width) + QUEDA ao rolar (transform: translate3d + rotate) + opacidade
 .hang  → ENTRADA (desce com quique) + BALANÇO do hover; transform-origin: 50% 0
  .sway → BALANÇO DE REPOUSO, infinito; transform-origin: 50% 0
   .pa  → inclinação fixa em repouso (rotate: r) + recebe hover/toque; transform-origin: 50% 0
    img
```

`transform-origin: 50% 0` (centro da borda de cima) é o que dá a sensação de "pendurado": a arte gira a partir de um ponto no topo.

### Entrada (ao abrir a página)
- Em `.hang`: `drop 0.6s cubic-bezier(.22,1,.36,1)`, atraso `0.15s + índice × 80ms`, `fill-mode: both`.
- Keyframes: `0%` translateY(−(y + altura + 60)px), ou seja, começa acima da tela → `72%` +7px → `88%` −2px → `100%` 0. Esse quique é o "fio esticando".

### Balanço de repouso
- Em `.sway`: `rotate` de −amp° a +amp°, ida e volta, duração `dur`, `ease-in-out`, infinito, `animation-delay` = fase (o valor negativo faz cada arte começar num ponto diferente do ciclo).
- **Pausa** (`animation-play-state: paused`) assim que a rolagem passa de 4px.

### Balanço do hover (desktop) ou toque (celular)
- Só acontece se a rolagem estiver em até 8px e a arte não estiver balançando.
- Em `.hang`: `swing 1.2s cubic-bezier(.37,0,.63,1)`, uma vez. Keyframes, com `dir` = ±1:
  `0%` 0° → `16%` 6°·dir → `40%` −3.4°·dir → `62%` 1.7°·dir → `81%` −0.6°·dir → `100%` 0°.
- Depois de começar, vai até o fim mesmo que o mouse saia.
- Enquanto balança, a arte sobe na pilha (z-index maior). Volta ao normal quando o mouse sai e o balanço já terminou.

### Queda ao rolar
Com `s` = quanto a página rolou, em px:
- `quedaY = s × f × (1 + s / 700)`. O fator `(1 + s/700)` acelera a queda, como gravidade.
- `p = clamp(s / 500, 0, 1)` → rotação `dir × 16° × p`, em torno do centro da arte.
- `opacidade = 1 − clamp((s − 120) / 360, 0, 1)`: começa a sumir em 120px e some de vez em 480px.
- Aplicado em `.fly`: `transform: translate3d(0, quedaY, 0) rotate(...)`.
- O título e a frase sobem normalmente com a página.

### Movimento reduzido (`prefers-reduced-motion: reduce`)
Tudo parado no estado final: artes no lugar, sem entrada, sem sway, sem balanço, sem queda. Os textos aparecem sem animação.

---

## 2. Seções (comum)
- Container: `max-width 1280px`, `padding 0 48px` (celular `0 20px`).
- Padding da seção: `140px 0`. A primeira seção (Carrossel) usa topo 120px; Canais e Minissérie, topo 40px. No celular, `96px 0`.
- Eyebrow igual ao do hero, sem animação.
- `h2`: Heavy, `clamp(36px, 4.8cqi, 68px)`, `line-height 1.02`, `letter-spacing -.025em`.
- `lead`: 18px (celular 16px), `line-height 1.55`, cor `--mute`, `max-width 560px`, `margin-top 16px`.

## 3. Carrossel "3 segundos"

Carrossel em foco, com loop, ocupando uma tela inteira. Substituiu a grade de 4 slides com zoom ao clicar. Especificação completa: `docs/referencia-design-carrossel-foco.md`.

- **Sem título visível** (sem eyebrow, h2 ou lead). A `<section>` tem `aria-label="Carrossel 3 segundos"` e mantém o id `carrossel`, usado pela barra do celular.
- Desktop: fileira, com a arte em foco presa à esquerda. Celular (até 760px): pilha, com a arte no centro.
- Setas, teclado (← → Home End), arrasto e clique numa arte desfocada. Sem autoplay e sem lightbox.
- Legenda: prop `legenda="funcao"` (padrão) ou `"contador"` do `CarrosselFoco`.

**Onde está no código** (`src/components/design/`): `CarrosselSecao.tsx` (seção e degradê), `CarrosselFoco.tsx` (palco), `ControlesFoco.tsx` (legenda, setas, barra), `foco.ts` (contas), `useMovimento.ts`, `useArrasto.ts`, `useGeometria.ts`. Textos em `slidesFoco` (`src/data/design.ts`).

**Diferenças em relação à especificação do carrossel** (decididas na implementação):

- Na fileira, as 4 artes são desenhadas **duas vezes** (8 itens, `L = 3.5`), para a troca de lado acontecer fora da tela. As cópias 5 a 8 têm `aria-hidden`; contador, barra, legenda e leitor de tela continuam em 4. No celular são 4 itens com `L = 2`. Limite: acima de uns 2250px de largura a troca volta a aparecer.
- O degradê onde as artes do hero somem continua: no celular, 200px acima da seção; no desktop, no espaço acima do palco (o fundo atrás das artes do carrossel é branco).
- A seção usa `overflow-x: clip` (e não `hidden`), para não apagar o degradê do celular.
- Os textos alternativos do carrossel são os da especificação; os do hero não mudaram.

**Pendências:** revisar as descrições curtas; a legenda `"funcao"` é cortada quando a arte fica estreita (janela com menos de ~750px de altura no desktop, ou celular de 320px); o degradê do desktop ficou curto (74px em telas de até 900px de altura).

## 4. Canais de cortes
- Eyebrow "Canais de cortes" · h2 "Uma série, três canais." · lead "Identidade de lançamento para canais de cortes de podcast no YouTube."
- Desktop: grade de 3 colunas, `gap 32px`. Ordem: Pod Fazer, Byte Papo, Saber e Sabor.
- Card: 4:5, `border-radius 14px`, fundo `--ink`. Legenda: nome em Heavy 18px (celular 16px) + "Post de lançamento · Instagram" em 14px `--mute`, `margin-top 14px`.
- Banner Byte Papo: `margin-top 40px`, largura do container, `border-radius 14px`, legenda "Banner do canal · Byte Papo". No celular, o banner vai de ponta a ponta da tela, sem raio, e a legenda fica com padding de 20px.
- Celular: os 3 cards numa faixa horizontal igual à do carrossel, sem bolinhas.

## 5. Byte Papo · Minissérie
- Desktop: grade `480px | 1fr`, `gap 80px`, alinhada ao centro. Imagem 4:5 com raio de 14px à esquerda; texto à direita.
- Eyebrow "Byte Papo · Minissérie" · h2 "O segredo de um pitch deck de respeito" (56px; celular 34px) · lead "Capa de episódio para o Instagram do podcast. O título em blocos de tamanhos e cores diferentes se lê de relance, mesmo no feed escuro."
- Celular: 1 coluna, `gap 28px`, imagem em cima.

## 6. Contato, rodapé e navegação
Iguais às outras páginas: reaproveite os componentes que já existem. Desktop tem o botão "voltar" flutuante; celular tem a barra inferior com Voltar, Próxima seção e Contato.

---

## Textos alternativos (do protótipo)
- carrossel-1: "Slide 1, capa: “3 segundos” — é o tempo que você tem antes do algoritmo te esquecer. O seu conteúdo não é o problema."
- carrossel-2: "Slide 2: Você domina o seu mercado, separa o seu tempo, liga a câmera e dá o seu melhor. E mesmo assim, o público sai antes dos primeiros segundos."
- carrossel-3: "Slide 3: Ninguém sai no meio de uma fala boa. Saem no meio de um corte ruim."
- carrossel-4: "Slide 4, fechamento: Gravar é a sua parte. Fazer o público ficar é a minha. Direct aberto."
- post-podfazer: "Post de lançamento do canal de cortes Pod Fazer no YouTube: notebook com a página do canal cercado de miniaturas de episódios."
- post-bytepapo-canal: "Post de lançamento do canal de cortes Byte Papo no YouTube: notebook com a página do canal cercado de miniaturas de cortes."
- post-sabersabor: "Post de lançamento do canal de cortes Saber e Sabor no YouTube: notebook com a página do canal, tomates e uma faca de cozinha."
- banner-bytepapo: "Banner do canal Cortes – Byte Papo no YouTube."
- post-bytepapo-pitch: "Post da minissérie do podcast Byte Papo: dois convidados no estúdio e o título “O segredo de um pitch deck de respeito”."
- No hero, as mesmas imagens usam alt="" (são decorativas e repetem as das seções).

## Notas de implementação (React)
- **Rolagem**: o protótipo rola dentro de uma caixa; no site é a janela (`window.scrollY`). Use um único listener de `scroll` com `requestAnimationFrame` e escreva o `transform` e a `opacity` **direto no elemento via `ref`**. Usar `setState` a cada quadro faria o React renderizar a página 60 vezes por segundo.
- **Responsivo**: as posições estão em px para 1440×900. No site, use as porcentagens da tabela (posição e largura relativas ao hero), com altura pela `aspect-ratio`. Abaixo de 760px, troque para o conjunto do celular.
- **Balanço do hover**: um estado por arte ("balançando sim/não") é suficiente, porque não muda a cada quadro. Para saber quando terminou, prefira `onAnimationEnd` a um `setTimeout`.
- **Dados das artes** num array tipado (TypeScript), por exemplo `type ArteHero = { id; src; x; y; w; r; f; dir; dur; ph; amp }`. Os componentes só fazem `map` nele.
- **Acessibilidade**: a camada das artes do hero é decorativa (`aria-hidden`, `alt=""`). Nas seções, as imagens têm `alt` descritivo (veja o protótipo).

## Pendências
- O que acontece ao clicar num slide do carrossel: abrir grande num modal (reaproveitando o da página Sistemas) ou nada por enquanto?
- A página Design é uma rota própria? (O protótipo tem botão "voltar ao início", e isso exige rotas.)
- A licença da Garet para web.
- Permissão para mostrar as artes de clientes e convidados.
- O carrossel ainda vai ser ajustado (incluindo o fundo do slide 4, que deve ser creme). Os nomes dos arquivos precisam continuar os mesmos.
