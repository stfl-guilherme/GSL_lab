# Referência — Página Sistemas: hero "MacBook abrindo" + projetos e detalhe no celular

Extraído dos artboards aprovados no Claude Design (canvas "GSL Lab — Site-portfólio"):
- `Sistemas-Hero-Mac-Abrindo` → hero desktop e celular
- `Sistemas-Projetos-Mobile` → seção Projetos no celular
- `Sistemas-Detalhe-Folha` → detalhe do sistema no celular (folha que sobe)

**Substitui** `referencia-sistemas-hero.md` (editor de código) e `referencia-sistemas-hero-t1.md` (aparelhos desenhados). A grade e o modal do **desktop** continuam como em `referencia-sistemas-grade-modal.md`.

> Fonte: o protótipo usa Montserrat 400/800 como substituta. No site é **Garet** (Book/Heavy). Nunca use `font-weight: 700` com a Garet.

Tokens: `--red #C1290A` · `--gray #DCDBD8` · `--ink #2B2B2E` · `--mute #66655F` · `--off #F6F5F3` · `--line #E9E8E5` · curva padrão `cubic-bezier(.22,1,.36,1)`. Container 1280px / padding 48px (celular 20px). Quebra: 760px.

---

## 1. Hero — desktop (> 760px)

### Estrutura
```
header (88px, logo 28px)              ← o de sempre, fora do hero
section.hero (height: 100svh − 88px; ~812px em 900)
  h1 "Sistemas"
  div.mac (MacBook: base + tampa + linha da dobradiça)
  5 × button.print
```
**Sem pin**: o hero rola com a página. A pessoa rola para continuar navegando, não para assistir; a cena se desfaz em segundo plano (ver "Ao rolar").
O botão flutuante de voltar (esquerda) continua como já existe.

### Título
`h1` "Sistemas" (sem ponto). Garet Heavy, `font-size: clamp(56px, 6cqi, 88px)`, `line-height: 1`, `letter-spacing: -.04em`, centralizado, `position: absolute; left: 0; right: 0; top: calc(47% - .5em)`, `z-index: 5`, `pointer-events: none`. A seção precisa de `container-type: inline-size`.

### MacBook (componente `MacbookPro`, SVG viewBox 650 × 400)
- Tamanho: escala .85 → `552.5 × 340px`, `left: calc(50% − 276.25px)`, `bottom: calc(3% − 11.2px)`, `z-index: 1`.
- `perspective: 2000px; perspective-origin: 50% 90.7225%` no `.mac`. **A câmera fica na altura da dobradiça.** Em −90° a tampa fica exatamente de perfil e não aparece nada fora da base.
- **Dividido em 3 SVGs com o mesmo viewBox**, empilhados (`position: absolute; inset: 0`):
  1. **BASE** (fixa): os paths de y ≥ 362.6 (o `#acadaf` da base, os 4 polígonos dos pés, o `#8f9091` do entalhe).
  2. **TAMPA** dentro de `div.lidw` (gira): `#a4a5a7`, `#222`, a moldura `#000`, o `rect` da tela (`fill: #000`) e a faixa `#1d1d1d`. Por cima, a **tela** (`div.mscr`, ver abaixo) e um terceiro SVG só com o notch (`#000`) + a câmera (`#080d4c`).
- `div.lidw`: `transform-origin: 50% 90.7225%` (dobradiça, y 362.89/400), `transform: rotateX(var(--la))`. **Aberta: `--la: 47deg`. Fechada: `--la: -90deg`.**
- **Tampa escondida perto de fechada**: abaixo de −50° a perspectiva amplia a borda solta da tampa (ela vem na direção da câmera) e a tela preta vira um bloco do tamanho da base. Por isso, em `div.lidw`: `opacity: var(--lo)` e `filter: blur((1 − --lo) · 6px)`, com `--lo = clamp((la + 60) / 20)` (0 até −60°, 1 a partir de −40°). Vale na abertura e no fechamento.
- **Tela** `div.mscr`: `left 11.4646%; top 5.33%; width 77.1108%; height 80.9625%; border-radius 4.25px; overflow hidden; background --off; opacity var(--so)` (`--so` 0 = apagada, 1 = acesa). Conteúdo: print do JáNaCaixa (painel); depois, vídeo em loop. Um ponto `span.org` no centro dela marca a **origem dos prints**.
- **Linha da dobradiça** `span.hinge` (tampa fechada): `left 56.5px; top 304.5px; 440 × 4px; border-radius 2px 2px 0 0; background #a4a5a7; opacity var(--hl)`. `--hl = 1 − --lo`: o contrário da tampa, no mesmo trecho (apaga entre −60° e −40°). Enquanto a tampa não aparece, só a linha aparece.

### Prints (desktop: 5 + o painel na tela do MacBook = 6)
Todos são telas de computador 16:10 (`aspect-ratio: 16/10`). Posições em % do hero:

| # | Sistema · tela | posição | rot. | sombra k | início s | duração d | curva b | ordem na volta j |
|---|---|---|---|---|---|---|---|---|
| P1 | Audota · Perfil do cão | left 32%, top 10%, width 16% | −2° | .58 | 1.10 | 1.00 | .12 | 0 |
| P2 | JáNaCaixa · Gráfico de gastos | left 8%, top 24%, width 19% | −3.5° | 1 | .70 | .95 | .22 | 4 |
| P3 | Audota · Lista de cães | left 66%, top 20%, width 17% | 2.5° | .70 | .78 | .80 | −.14 | 3 |
| P4 | JáNaCaixa · Login | left 76%, top 56%, width 15% | −1° | .39 | .98 | .75 | .18 | 1 |
| P5 | Audota · Cadastro de adoção | left 13%, top 58%, width 16% | −2° | 0 | .92 | .90 | −.10 | 2 |

- Cartão: `border-radius 12px; border 1px --line; background --off`. Sombra por k: `0 (8+10k)px (20+20k)px rgba(43,43,46, .10+.04k)`.
- Cada print é `<button type="button" aria-label="Ver print do Audota: perfil do cão">` e abre a **prévia do print** (seção 2.1), não o detalhe direto.
- Hover (só `(hover:hover) and (pointer:fine)`) e foco: o cartão interno faz `translateY(-6px) rotate(−rotação) scale(1.04)` em .3s na curva padrão. Foco: `outline 3px --red; offset 4px`.
- **Trajeto:** o botão recebe `transform: translate(var(--tx), var(--ty)) rotate(var(--rr)) scale(var(--s)); opacity: var(--o)`. Com `u` (0 = dentro da tela, 1 = no lugar):
  - `A = origem − centro final` (vetor até o centro da tela), `len = |A|`, normal `n = (−Ay, Ax)/len`, controle `C = A/2 + n · b · len` (Bézier quadrática).
  - `tx,ty = (1−u)²·A + 2u(1−u)·C`; `rr = rot · u`; `s = .3 + .7 · min(1,u)`; `o = min(1, 2.5u)`, com `filter: blur((1 − o) · 4px)` (o print desfoca enquanto some na tela).
  - Com `u ≤ .2` o botão fica `inert` (sem foco nem clique).
  - **Meça com a tampa em 47°** (a origem muda quando a tampa gira).

### Entrada (ao carregar, uma vez, termina em 2.6s)
Função `ease` = a curva padrão. `settle(x)`: `x < .72 → 1.03 · ease(x/.72)`; senão `1.03 − .03 · smooth((x−.72)/.28)` (passa 3% do lugar e volta). `smooth(x) = x²(3−2x)`, com x limitado a 0–1.
- Tampa: `la = −90 + 137 · ease(t / .9)` (0–0,9s).
- Tela: `so = clamp((t − .5) / .25)`.
- Título: `tp = ease(clamp((t − .6) / .8))`, `opacity = clamp(tr / .25)`. O título nasce no centro da tela: `transform: translateY(tdy · (1 − tp)) scale(.14 + .86 · tp)`, em que `tdy` = distância vertical entre o centro da tela e o centro do título.
- Prints: `u = settle((t − s) / d)` de cada um.

### Ao rolar (sem pin, em pixels: uma cena só, de volta para dentro do Mac)
Com `s = max(window.scrollY, 0)` (o "quique" do iOS dá valor negativo) e `smooth(x) = x²(3 − 2x)`, x limitado a 0–1. Os intervalos ficam numa constante nomeada (`ROLAGEM_MAC` em `HeroMac.tsx`), para ajustar sem mexer na lógica:

| Etapa | Intervalo (px) | Regra |
|---|---|---|
| Prints voltam até entrar na tela | 0–260 | `u = 1 − smooth((s − j·30) / 140)` (ordem inversa pelo j; P1 primeiro). Opacidade e desfoque só do trajeto (`o = min(1, 2.5u)`, `blur((1 − o)·4px)`): o print some ao chegar. Com `u ≤ .2` o botão fica `inert`. |
| Título volta para a tela | 120–340 | `tp = 1 − smooth((s − 120) / 220)`; o mesmo `translateY(tdy·(1 − tp)) scale(.14 + .86·tp)` da entrada, `blur((1 − tp)·4px)`, opacidade `clamp(tp / .25)` (cai no último quarto). |
| Tela apaga | 300–360 | `so = 1 − clamp((s − 300) / 60)` |
| Tampa fecha | 300–460 | `la = 47 − 137 · smooth((s − 300) / 160)`, com `--lo`/`--hl` como acima (a tampa desfoca e some entre −40° e −60°). |
| O Mac fechado some | 420–560 | No `.mac` inteiro (base + linha): `opacity = 1 − smooth((s − 420) / 140)`, `blur((1 − opacity)·6px)`, `translateY((1 − opacity)·24px)`. Assim não sobra a faixa cinza solta antes da seção Projetos. |

- A origem dos prints e do título é o centro da tela do Mac, que rola junto com o hero: eles acompanham a tela.
- Durante a entrada, cada valor é o menor entre o da entrada e o da rolagem (a rolagem assume). Rolar para cima desfaz tudo na ordem inversa. Se a página abrir já rolada (voltar, âncora), vai direto ao estado da rolagem, sem entrada.

---

## 2. Hero — celular (≤ 760px)

- Cabeçalho 72px; hero `height: 676px` (100svh − cabeçalho, com folga para a barra inferior). **Sem pin**: o hero rola normalmente.
- **iPhone** (desenho simples, não o componente da 21st.dev): `193 × 400px`, `left: calc(50% − 96.5px); top: 160px`. SVG: `rect 193×400 rx34 #D3D3D6` + `rect x3.5 y3.5 186×393 rx31 #1C1C1E`. Tela `left 9; top 9; 175 × 382; radius 26px; background --off; opacity var(--so)`; ilha `left 70.5; top 19; 52 × 15; radius 8; #0E0E10`. Origem dos prints no centro da tela.
- **Título abaixo do iPhone**: mesmo estilo, `top: 588px`.
- **2 prints de celular** (`aspect-ratio: 9/19.5`, largura 100px):
  - JáNaCaixa · Painel (celular): `left 22px; top 96px`, rot −3°, k 1, s 1.4, d .8
  - Audota · Perfil do cão (celular): `left 268px; top 330px`, rot 2.5°, k 0, s 1.6, d .9
  - Trajeto: o mesmo arco, com `b = .16` e o lado escolhido para o arco subir (se `n.y > 0`, inverte `n`). Sem `settle`: `u = ease((t − s)/d)`.
- Entrada: aparelho já no lugar (`la` fixo); tela `so = clamp((t − 1.1)/.2)`; título `tr = clamp((t − 1.2)/.8)`.
- Ao rolar: **a mesma cena do desktop, sem tampa** (constante `ROLAGEM_IPHONE` em `HeroIPhone.tsx`):
  - prints 0–200px: `u = 1 − smooth(s / 200)` (os dois juntos);
  - título 80–260px: `tp = 1 − smooth((s − 80) / 180)`, com o mesmo transform, desfoque e opacidade do desktop;
  - tela apaga 240–280px: `so = 1 − clamp((s − 240) / 40)`;
  - iPhone some 280–400px: opacidade, desfoque e translateY como o Mac.
- Toque num print abre a **folha** do sistema (seção 4).

## 2.1 Prévia do print (`PreviaPrint.tsx`, desktop e celular)
- **Fundo** igual ao do modal: `rgba(255,255,255,.3)` + `backdrop-filter: blur(8px)`.
- **Cartão** centralizado: `max-width: min(880px, 92vw)`, raio 24px, fundo branco, borda `--line`, sombra `0 24px 60px rgba(43,43,46,.12)`, padding 16px.
- **Print** ampliado, raio 12px: 16:9 no desktop; no celular, o print de celular inteiro, sem corte, com altura máxima de 60svh.
- **Linha de baixo**: "Print do **{sistema}** · {tela}" (15px, `--mute`, nome em Heavy `--ink`; é o título do diálogo) e, à direita, "Ir ao projeto →" (vermelho, texto branco, min-height 48px, raio 999px, Heavy 15px). No celular o botão vai embaixo, com largura total.
- **X** 44 × 44 no canto. Fecha com X, Esc e clique no fundo; no celular, também com o voltar (`pushState({ previa: true }, '')` + `popstate`, como a folha).
- **Foco**: vai para "Ir ao projeto" ao abrir e fica preso na prévia; ao fechar, volta para o print clicado (menos quando a prévia fecha pelo "Ir ao projeto": aí o foco segue para o modal/folha).
- **Entrada**: fade + `scale(.96 → 1)` em .3s na curva padrão; movimento reduzido: só fade de .2s. Sem animação de saída: a página pode rolar logo em seguida.
- **"Ir ao projeto"**:
  1. fecha a prévia (no celular, espera o `popstate` do `history.back()`, que restaura a rolagem salva na entrada; rolar antes brigaria com essa restauração);
  2. espera 2 quadros (o React tira a prévia e a trava de rolagem do Radix);
  3. rola a página até o cartão daquele sistema na seção Projetos, com 120px de folga no topo (suave; instantâneo com movimento reduzido). No celular, rola também a fileira até o cartão (as duas rolagens ao mesmo tempo);
  4. espera o fim das rolagens (`scrollend`; sem ele no navegador, 700ms de reserva) e **clica no cartão**: abre o detalhe pelo mesmo caminho de um clique de verdade (modal com morph no desktop, folha no celular).
- Enquanto a página rola, a cena do hero ao rolar acontece normalmente.
- Por que esperar o fim: o morph do modal mede onde o cartão está no instante em que abre. No meio da rolagem, o cartão ainda está em movimento e o modal cresceria de um lugar errado.

## 3. Movimento reduzido (`prefers-reduced-motion: reduce`)
Estado final direto: tampa 47°, tela acesa, título no lugar, prints no lugar com a rotação final, sem entrada e **sem nenhuma reação à rolagem**.

---

## 4. Projetos no celular (`Sistemas-Projetos-Mobile`)

- Seção `#projetos`, `padding-top 40px`. Eyebrow "Projetos" (12px, caixa alta, `letter-spacing .24em`, vermelho, Heavy, `margin-bottom 12px`). h2 "Do banco à tela." (Heavy 36px, `line-height 1.02`, `letter-spacing −.025em`).
- **Fileira horizontal**: `display flex; gap 12px; overflow-x auto; scroll-snap-type: x mandatory; padding 0 20px; scroll-padding 0 20px; margin-top 24px; overscroll-behavior-x: contain`, sem barra. `role="region" aria-label="Sistemas — deslize para o lado" tabIndex=0`.
- **Cartão** (`<a>` ou `<button>` que abre a folha): `flex: 0 0 85%` da largura da tela, `scroll-snap-align: start`, `aspect-ratio 4/5`, `border-radius 24px`, **`border 1px --line`**, fundo branco. Imagem **nítida** (sem blur, sem escala) mostrando o topo de uma **tela de uso** (não o login). Botão "+" 44×44 (`top/right 14px`, fundo `rgba(255,255,255,.94)`, borda `--line`). Faixa de vidro igual à do desktop (`padding 16px 18px 18px`, nome Heavy 22px, resumo 15px, pílulas 12px).
- **Indicador** abaixo (`margin-top 6px`): pontos (botões 44×44 com ponto 8×8 `--gray`; ativo 22×8 `--ink`, transição .3s), à esquerda; contador "1 / 3" (13px Heavy `--mute`, `tabular-nums`, `aria-live="polite"`), à direita. O ponto ativo vem de `round(scrollLeft / (larguraDoCartão + 12))`; tocar num ponto rola até o cartão (suave, ou instantâneo com movimento reduzido).

## 5. Detalhe no celular — folha que sobe (`Sistemas-Detalhe-Folha`)

Substitui o modal em tela cheia **só no celular**. O desktop continua com o modal com morph.
- **Fundo**: a página continua visível no topo, escurecida com `rgba(43,43,46,.32)`. Tocar no fundo fecha.
- **Folha**: `position fixed; left/right/bottom 0; height 92svh; background #fff; border-radius 24px 24px 0 0; box-shadow 0 −10px 30px rgba(43,43,46,.14)`; coluna com cabeçalho, corpo rolável e rodapé. Sobe de baixo ao abrir.
- **Cabeçalho = área de arrasto** (52px, `touch-action: none`): alça 36×4 `--gray` centralizada (`top 24px`, fica `--ink` enquanto arrasta); nome do sistema à esquerda (15px Heavy, aparece só quando o corpo rola, com uma linha `--line` embaixo do cabeçalho); X à direita (44×44, círculo, borda `--line`). **Arrastar o cabeçalho mais de 120px para baixo fecha**; menos que isso, volta. Arrastar no corpo **não** fecha, só rola.
- **Corpo** (`overflow-y auto; overscroll-behavior contain`):
  1. **Galeria**: fileira com scroll-snap; cada slide ocupa 100% da largura, altura 460px, fundo `--off`, com a tela de celular centralizada em moldura `203 × 440`, raio 24, borda `--line`, sombra `0 8px 24px rgba(43,43,46,.08)`. **Arrastar para o lado troca a imagem do mesmo sistema.** A primeira é a "Tela principal".
  2. Indicador: pontos das imagens (iguais aos da fileira) + legenda "Tela principal · 1 de 3" (13px Heavy `--mute`).
  3. Texto (`padding 12px 20px 32px`): nome Heavy 24px; resumo 15px `--mute`; blocos "O problema", "O que faz", "Stack", "Meu papel" (`gap 22px`, `margin-top 28px`; rótulos 11px caixa alta `letter-spacing .2em` vermelho Heavy; parágrafos 15px/1.55; lista com bolinha 6px `--gray`; pílulas 12px Heavy com borda `--line`); nota da demo 13px `--mute`.
  4. **"Próximo sistema →"** (17px Heavy, seta vermelha; nome do próximo embaixo, 13px `--mute`; linhas `--line` em cima e embaixo; altura mínima 72px). Troca para o próximo sistema (circular), volta a galeria para a 1ª imagem e o corpo para o topo.
- **Rodapé fixo**: "Abrir demo ↗" (vermelho, só se houver demo) e "Ver código ↗" (contorno `--ink`), lado a lado (`flex: 1`, `gap 10px`, `min-height 48px`), `padding 12px 20px calc(12px + env(safe-area-inset-bottom))`, `border-top 1px --line`.
- **Fecha com**: X, toque no fundo, Esc, arrastar o cabeçalho, **e o botão/gesto de voltar do celular**: ao abrir, faça `history.pushState` (ex.: `#ja-na-caixa`); o evento `popstate` fecha a folha. Fechar pelo X/fundo/arrasto chama `history.back()` para não deixar entrada sobrando.
- Foco vai para o X ao abrir e fica preso na folha. Ao fechar, volta para o cartão (ou print) de origem. Rolagem da página travada com a folha aberta.
- Movimento reduzido: a folha aparece/some com fade de .2s, sem subir.

## 6. Dados
Os prints do hero e os cartões usam o mesmo array de sistemas. **O Audota precisa existir no array**, porque 3 prints do hero são dele e o clique precisa abrir o detalhe certo. Cada print do hero aponta para `{ slugDoSistema, indiceDaTela }`: a prévia mostra o sistema e a tela; o detalhe abre pelo cartão, como num clique nele.
