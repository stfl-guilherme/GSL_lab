# O que falta — GSL Lab

Lista do que ainda precisa ser feito no site. Marque `[x]` quando concluir.
No código, as pendências de conteúdo também estão marcadas com `TODO`.

## 1. Conteúdo (você precisa me passar)

- [ ] **Vídeos** (`src/data/videos.ts`): descrição (`descricao`) e link (`instagramUrl`) dos 4. Enquanto faltam, nada aparece no lugar.
- [ ] **4º vídeo:** título definitivo (hoje "Corte vertical") e capa em `src/assets/video-4.jpg`.
- [ ] **Vídeos 1 e 2:** nomes definitivos (hoje "Corte – Byte Papo #1" e "#2").
- [ ] **Visualizações × capas:** confirmar qual número (16 mil, 9,9 mil, 7,9 mil, 5,2 mil) vai com qual vídeo.
- [ ] **Prévias em MP4:** H.264, 720×1280, 6 a 10 s, sem áudio, até 1,5 MB. O `VideoPlayer.tsx` ainda precisa ganhar a prévia muda com botão de pausa.
- [ ] **Carrossel final:** substituir `src/assets/design/carrossel-1` a `-4.webp` (3:4, mesmo nome). Se o texto da arte mudar, revisar os `alt` em `src/data/design.ts`.
- [ ] **Nome do canal:** "Saber Sabor" (`videos.ts`, `portfolio.ts`) ou "Saber e Sabor" (`design.ts`)?
- [ ] **Licença da Garet** para web e autorização para mostrar artes e pessoas dos vídeos.
- [ ] **Demo do JáNaCaixa:** quando existir, preencher `demoUrl` em `src/data/sistemas.ts`. Ela abre num iframe, onde cookies de outro site costumam ser bloqueados: faça com dados locais.
- [x] **Sistemas:** textos e prints reais do JáNaCaixa, do Audota e do GSL Lab.
- [x] **Contatos reais** em `src/config/contact.ts` e **foto do Sobre**.

## 2. Revisão de responsividade

Conferir em 390 px (celular) e 1440 px (desktop), e também nas larguras do meio.

- [x] Sem rolagem horizontal em 390 px e 1440 px.
- [x] Pastas: lado a lado e do mesmo tamanho no desktop; empilhadas no celular, com Sistemas primeiro.
- [ ] **Leque no celular:** com a pasta aberta em 390 px, os arquivos das pontas encostam na borda da tela e o primeiro fica levemente cortado. Ajustar o leque para caber.
- [ ] Larguras intermediárias: 320 px (celular pequeno), 761 px (ponto onde o layout muda para desktop), 1024 px (tablet deitado).
- [ ] Celular deitado (ex.: 844 × 390): o visualizador (lightbox) cabe na altura?
- [ ] Comparar lado a lado com `docs/design/desktop.dc.html` e `docs/design/celular.dc.html` (espaçamentos, tamanhos de texto).
- [ ] Testar num celular de verdade (toque para abrir as pastas, rolagem, texto "Toque numa pasta para abrir").

## 3. Revisão de acessibilidade

- [x] Botões e links de verdade (`<button>` e `<a>`), nada de `<div>` clicável.
- [x] Foco visível (contorno vermelho) em tudo que recebe Tab.
- [x] Pastas pelo teclado: Tab chega na pasta, Enter abre, Tab passa pelos arquivos, Esc fecha e devolve o foco à pasta.
- [x] Arquivos de pasta fechada ficam fora do Tab (`inert`).
- [x] Visualizador: Esc fecha, o foco fica preso dentro dele e volta para o arquivo ao fechar.
- [x] Link "Pular para o conteúdo" no começo da página.
- [x] Imagens decorativas com `alt=""`; imagens de conteúdo com texto alternativo.
- [ ] **Contraste:** medir o cinza dos textos secundários (`--color-mute`) e o vermelho em textos pequenos sobre branco (mínimo 4,5:1).
- [ ] **Leitor de tela:** passar a página com o Orca (Linux) ou TalkBack (Android) e conferir a ordem e os nomes lidos.
- [ ] **Zoom 200%:** o texto continua legível e nada se sobrepõe.
- [ ] Alvos de toque com pelo menos 44 × 44 px no celular (links do topo, cards de contato).
- [ ] Links que abrem em nova aba avisam isso para o leitor de tela (hoje só o play do vídeo avisa).

## 4. Revisão de reduced-motion

Quando o sistema está com "reduzir animações" ligado, o site deve aparecer pronto, sem movimento.

- [x] Regra no fim de `src/index.css` desliga todas as animações e transições.
- [x] Blocos que surgem ao rolar (`Reveal`) e pastas aparecem direto, sem ficar invisíveis.
- [ ] **Testar de verdade:** ligar a opção no sistema (ou simular no DevTools do Chrome: Rendering → Emulate CSS media feature `prefers-reduced-motion: reduce`) e conferir hero, pastas, leque e visualizador.
- [ ] Decidir se a inclinação da pasta seguindo o mouse também deve ser desligada (ela é feita por JavaScript, então a regra do CSS só tira a suavidade, não o movimento).
- [ ] Rolagem suave dos links do topo: conferir que vira rolagem instantânea.
- [ ] **Modal da página Sistemas:** com a opção ligada, conferir que o modal só aparece/some com fade (sem crescer do cartão) e que os cartões não inclinam nem ficam borrados. (Testado só com a opção desligada.)

## 5. Publicação (Vercel)

- [x] Cada push na `main` publica em https://gsl-lab.vercel.app; push em outra branch gera uma prévia.
- [x] Rotas sem `#`: o `vercel.json` entrega o `index.html` em qualquer caminho. Endereços antigos (`/#/sistemas`) são redirecionados no `src/main.tsx`.
- [x] Tags de compartilhamento no `index.html`. Se o domínio mudar, trocar `og:url` e `og:image`.
- [ ] Conferir a prévia do link no WhatsApp e no LinkedIn depois de publicar.

## 6. Página Sistemas

- [ ] **Pasta Sistemas na home:** já mostra os 3 sistemas, mas a lista é escrita à mão em `src/data/portfolio.ts`. Falta decidir se o clique leva à página Sistemas em vez do visualizador.
- [ ] **Link direto do modal** (`/sistemas/ja-na-caixa`): o estado já é guardado pelo slug em `ProjetosGrade.tsx`; falta a rota ler o slug e abrir o modal.
- [ ] **Selo "Vídeo · em loop, sem som":** a referência diz que ele "some quando houver vídeo". Como isso pareceu invertido, hoje ele aparece SÓ quando o sistema tem `video`. Confirmar.
- [ ] **Tamanho do JavaScript:** com o `motion`, o arquivo principal tem cerca de 570 kB (185 kB comprimido) e o Vite avisa no build. Dá para carregar a página Sistemas só quando alguém entra nela (`React.lazy`) ou usar o `LazyMotion` do motion.

## Fora do escopo agora

- Hero de edição de vídeo ("C", em `docs/design/hero-edicao-futuro.dc.html`): fica para uma página futura.
