import { X } from 'lucide-react'
import { Dialog as DialogPrimitive } from 'radix-ui'
import { useEffect, useEffectEvent, useRef, useState, type PointerEvent } from 'react'
import { buscarSistema, sistemas, telasDaFolha } from '@/data/sistemas'
import { cn } from '@/lib/utils'
import { Bloco, BotaoLink } from './ModalSistema'
import { NomeSistema } from './NomeSistema'
import { Pontos } from './Pontos'

// ---------------------------------------------------------------
// Detalhe do sistema no CELULAR: uma folha que sobe de baixo (no lugar
// do modal em tela cheia). O desktop continua com o ModalSistema.
// Referência: docs/referencia-sistemas-hero-macbook.md (seção 5).
//
// O Radix Dialog faz a parte chata de acessibilidade: prende o foco
// aqui dentro, fecha com Esc e com toque no fundo, trava a rolagem da
// página e anuncia título e descrição. A animação é CSS (.folha no
// index.css), sem framer-motion.
// ---------------------------------------------------------------

interface FolhaSistemaProps {
  aberto: { atual: string; tela: number } | null // null = fechada
  onTrocar: (slug: string) => void // "Próximo sistema"
  onFechar: () => void
  devolverFoco: () => void
}

const LIMITE_ARRASTO = 120 // px para baixo que fecham a folha

// A folha criou a entrada atual do histórico?
const folhaNoHistorico = () => Boolean((window.history.state as { folha?: string } | null)?.folha)

export function FolhaSistema({ aberto, onTrocar, onFechar, devolverFoco }: FolhaSistemaProps) {
  // Ao fechar, a folha ainda fica uns 300 ms na tela descendo. Durante
  // esse tempo `aberto` já é null, então guardamos o último aberto para
  // continuar desenhando o conteúdo. É o padrão "ajustar estado quando
  // uma prop muda", feito durante o render (sem useEffect).
  const [ultimo, setUltimo] = useState(aberto)
  const [imagem, setImagem] = useState(0) // imagem atual da galeria
  if (aberto && aberto !== ultimo) {
    setUltimo(aberto)
    setImagem(aberto.tela) // abriu (ou trocou de sistema): começa na imagem pedida
  }
  const exibido = aberto ?? ultimo
  const sistema = exibido ? buscarSistema(exibido.atual) : undefined

  const [rolou, setRolou] = useState(false) // corpo rolado: mostra o nome no cabeçalho

  const folha = useRef<HTMLDivElement>(null)
  const alca = useRef<HTMLSpanElement>(null)
  const galeria = useRef<HTMLDivElement>(null)
  const corpo = useRef<HTMLDivElement>(null)
  const fechar = useRef<HTMLButtonElement>(null)
  const arrasto = useRef<{ y0: number; dy: number } | null>(null)

  // ---------- Histórico: o "voltar" do celular fecha a folha ----------
  // Ao abrir, criamos uma entrada no histórico SEM mudar a URL (no
  // HashRouter, mudar o "#" trocaria de rota). Voltar remove essa entrada
  // e dispara "popstate": é aí que a folha fecha.
  const aberta = aberto !== null
  const marcar = useEffectEvent(() => {
    const estado = { ...(window.history.state as object | null), folha: aberto?.atual }
    // Já marcado (o StrictMode do dev roda o efeito 2 vezes): só atualiza.
    if (folhaNoHistorico()) window.history.replaceState(estado, '')
    else window.history.pushState(estado, '')
  })
  const aoVoltar = useEffectEvent(() => {
    if (!folhaNoHistorico()) onFechar()
  })
  useEffect(() => {
    if (!aberta) return
    marcar()
    window.addEventListener('popstate', aoVoltar)
    return () => window.removeEventListener('popstate', aoVoltar)
  }, [aberta])

  // Todo fechamento (X, fundo, Esc, arrasto) passa por aqui. Se a folha
  // criou a entrada, voltamos uma (o popstate acima fecha), para não
  // sobrar uma entrada "fantasma" no histórico.
  function pedirFechar() {
    if (folhaNoHistorico()) window.history.back()
    else onFechar()
  }

  // ---------- Arrasto pelo cabeçalho ----------
  // Como no hero: o dedo mexe a folha a cada evento, então escrevemos o
  // transform direto no DOM, sem estado (nada de re-render por pixel).
  function aoApertar(e: PointerEvent<HTMLDivElement>) {
    if ((e.target as HTMLElement).closest('button')) return // o X não arrasta
    arrasto.current = { y0: e.clientY, dy: 0 }
    e.currentTarget.setPointerCapture(e.pointerId) // continua recebendo o dedo mesmo fora do cabeçalho
    if (folha.current) folha.current.style.transition = 'none'
    alca.current?.classList.add('bg-ink')
  }
  function aoMover(e: PointerEvent<HTMLDivElement>) {
    const a = arrasto.current
    if (!a || !folha.current) return
    a.dy = Math.max(0, e.clientY - a.y0) // só para baixo
    folha.current.style.transform = `translateY(${a.dy}px)`
  }
  function aoSoltar() {
    const a = arrasto.current
    arrasto.current = null
    alca.current?.classList.remove('bg-ink')
    if (!a || !folha.current) return
    if (a.dy > LIMITE_ARRASTO) {
      // Fecha a partir de onde está: a animação de saída (CSS) parte do
      // transform atual, então a folha continua descendo, sem pulo.
      pedirFechar()
    } else {
      folha.current.style.transition = 'transform .3s cubic-bezier(.22, 1, .36, 1)'
      folha.current.style.transform = ''
    }
  }

  // ---------- Galeria ----------
  function aoRolarGaleria() {
    const g = galeria.current
    if (g) setImagem(Math.round(g.scrollLeft / g.clientWidth))
  }
  function irParaImagem(i: number, instantaneo = false) {
    const g = galeria.current
    if (!g) return
    const reduzido = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    g.scrollTo({ left: i * g.clientWidth, behavior: instantaneo || reduzido ? 'instant' : 'smooth' })
  }

  if (!sistema || !exibido) return null

  const telas = telasDaFolha(sistema)
  const atual = Math.min(imagem, telas.length - 1)
  const pos = sistemas.indexOf(sistema)
  const proximo = sistemas[(pos + 1) % sistemas.length] // circular

  function irParaProximo() {
    onTrocar(proximo.slug)
    // de volta ao começo: 1ª imagem e corpo no topo
    galeria.current?.scrollTo({ left: 0, behavior: 'instant' })
    corpo.current?.scrollTo({ top: 0, behavior: 'instant' })
  }

  return (
    <DialogPrimitive.Root open={aberta} onOpenChange={(abrir) => !abrir && pedirFechar()}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="folha-fundo fixed inset-0 z-60 bg-ink/32" />
        <DialogPrimitive.Content
          ref={folha}
          className="folha fixed inset-x-0 bottom-0 z-60 flex h-[92svh] flex-col rounded-t-[24px] bg-white shadow-[0_-10px_30px_rgb(43_43_46/.14)] outline-none"
          onOpenAutoFocus={(e) => {
            e.preventDefault()
            fechar.current?.focus() // o foco vai para o X
            irParaImagem(exibido.tela, true) // abre já na imagem pedida
          }}
          onCloseAutoFocus={(e) => {
            e.preventDefault()
            devolverFoco() // volta para o cartão ou print que abriu
          }}
        >
          {/* ---------- Cabeçalho = área de arrasto ---------- */}
          <div
            onPointerDown={aoApertar}
            onPointerMove={aoMover}
            onPointerUp={aoSoltar}
            onPointerCancel={aoSoltar}
            className={cn(
              'relative flex h-[52px] shrink-0 touch-none items-center justify-between border-b px-5 select-none',
              rolou ? 'border-line' : 'border-transparent',
            )}
          >
            <span
              ref={alca}
              aria-hidden="true"
              className="absolute top-6 left-1/2 h-1 w-9 -translate-x-1/2 rounded-full bg-rabisco"
            />
            {/* o título de verdade está no corpo; este é só um lembrete visual */}
            <p
              aria-hidden="true"
              className={cn('text-[15px] font-extrabold transition-opacity', rolou ? 'opacity-100' : 'opacity-0')}
            >
              {sistema.nome}
            </p>
            <DialogPrimitive.Close asChild>
              <button
                ref={fechar}
                type="button"
                aria-label="Fechar"
                className="grid size-11 cursor-pointer place-items-center rounded-full border border-line bg-white text-ink [&_svg]:size-5"
              >
                <X />
              </button>
            </DialogPrimitive.Close>
          </div>

          {/* ---------- Corpo rolável ---------- */}
          <div
            ref={corpo}
            onScroll={(e) => setRolou(e.currentTarget.scrollTop > 0)}
            className="min-h-0 flex-1 overflow-y-auto overscroll-contain"
          >
            {/* Galeria: arrastar para o lado troca a imagem do MESMO sistema */}
            <div
              ref={galeria}
              role="region"
              aria-label={`Telas do ${sistema.nome}`}
              tabIndex={0}
              onScroll={aoRolarGaleria}
              className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] focus-visible:outline-3 focus-visible:-outline-offset-3 [&::-webkit-scrollbar]:hidden"
            >
              {telas.map((t) => (
                <div key={t.src} className="grid h-[460px] w-full shrink-0 snap-start place-items-center bg-off">
                  <div className="h-[440px] w-[203px] overflow-hidden rounded-[24px] border border-line bg-white shadow-[0_8px_24px_rgb(43_43_46/.08)]">
                    <img
                      src={t.src}
                      alt={`${sistema.nome}: ${t.rotulo}`}
                      className={cn('size-full', t.inteira ? 'object-contain' : 'object-cover object-left-top')}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex min-h-11 items-center justify-between px-5">
              <Pontos
                total={telas.length}
                ativo={atual}
                onIr={(i) => irParaImagem(i)}
                rotulo={(i) => `Ver imagem ${i + 1}: ${telas[i].rotulo}`}
              />
              <p className="ml-auto text-[13px] font-extrabold text-mute tabular-nums">
                {telas[atual].rotulo} · {atual + 1} de {telas.length}
              </p>
            </div>

            {/* ---------- Texto ---------- */}
            <div className="px-5 pt-3 pb-8">
              <DialogPrimitive.Title className="text-[24px] leading-[1.15] font-extrabold tracking-[-.01em]">
                <NomeSistema sistema={sistema} />
              </DialogPrimitive.Title>
              <DialogPrimitive.Description className="mt-1.5 text-[15px] text-mute">
                {sistema.resumo}
              </DialogPrimitive.Description>

              <div className="mt-7 flex flex-col gap-[22px]">
                <Bloco titulo="O problema">
                  <p className="text-[15px] leading-[1.55]">{sistema.problema}</p>
                </Bloco>
                <Bloco titulo="O que faz">
                  <ul className="flex flex-col gap-2">
                    {sistema.oQueFaz.map((item) => (
                      <li
                        key={item}
                        className="relative pl-4 text-[15px] leading-[1.55] before:absolute before:top-[.6em] before:left-0 before:size-1.5 before:rounded-full before:bg-rabisco"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </Bloco>
                <Bloco titulo="Stack">
                  <ul className="flex flex-wrap gap-1.5">
                    {sistema.stack.map((tec) => (
                      <li key={tec} className="rounded-full border border-line px-[11px] py-[7px] text-[12px] font-extrabold">
                        {tec}
                      </li>
                    ))}
                  </ul>
                </Bloco>
                <Bloco titulo="Meu papel">
                  <p className="text-[15px] leading-[1.55]">{sistema.meuPapel}</p>
                </Bloco>
                {sistema.demoUrl && sistema.demoNota && (
                  <p className="text-[13px] text-mute">{sistema.demoNota}</p>
                )}
              </div>
            </div>

            {/* ---------- Próximo sistema (circular) ---------- */}
            <button
              type="button"
              onClick={irParaProximo}
              className="flex min-h-[72px] w-full cursor-pointer flex-col justify-center gap-0.5 border-y border-line px-5 py-3 text-left"
            >
              <span className="text-[17px] font-extrabold">
                Próximo sistema <span aria-hidden="true" className="text-brand">→</span>
              </span>
              <span className="text-[13px] text-mute">{proximo.nome}</span>
            </button>
          </div>

          {/* ---------- Rodapé fixo ---------- */}
          <div className="flex shrink-0 gap-2.5 border-t border-line px-5 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] *:flex-1">
            {sistema.demoUrl && (
              <BotaoLink href={sistema.demoUrl} principal>
                Abrir demo
              </BotaoLink>
            )}
            <BotaoLink href={sistema.codigoUrl}>Ver código</BotaoLink>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}
