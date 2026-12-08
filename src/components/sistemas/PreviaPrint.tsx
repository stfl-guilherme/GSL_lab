import { X } from 'lucide-react'
import { Dialog as DialogPrimitive } from 'radix-ui'
import { useEffect, useEffectEvent, useRef, useState } from 'react'
import { buscarSistema, type PrintHero } from '@/data/sistemas'

// ---------------------------------------------------------------
// Prévia de um print do hero: o print ampliado, a frase "Print do
// {sistema} · {tela}" e o botão "Ir ao projeto". O detalhe completo
// (modal/folha) só abre depois, a partir do cartão na seção Projetos.
//
// Radix Dialog, como a folha: prende o foco aqui dentro, fecha com Esc e
// com clique no fundo e trava a rolagem da página. A animação é CSS
// (.previa no index.css).
// ---------------------------------------------------------------

interface PreviaPrintProps {
  print: PrintHero | null // null = fechada
  celular: boolean // print de celular inteiro + o "voltar" do celular fecha
  onFechar: () => void
  onIrAoProjeto: (slug: string) => void // chamado JÁ com a prévia fechada
  devolverFoco: () => void // volta para o print clicado
}

// A prévia criou a entrada atual do histórico?
const previaNoHistorico = () => Boolean((window.history.state as { previa?: boolean } | null)?.previa)

export function PreviaPrint({ print, celular, onFechar, onIrAoProjeto, devolverFoco }: PreviaPrintProps) {
  // Mesmo padrão da folha: guardamos o último print para continuar
  // desenhando enquanto a prévia fecha.
  const [ultimo, setUltimo] = useState(print)
  if (print && print !== ultimo) setUltimo(print)
  const exibido = print ?? ultimo
  const sistema = exibido ? buscarSistema(exibido.sistema) : undefined

  const irBotao = useRef<HTMLButtonElement>(null)
  // "Ir ao projeto" fecha a prévia, mas o foco NÃO volta para o print:
  // ele vai para o modal/folha que abre depois. Ref, não estado: só é
  // lido no fechamento e não muda nada na tela.
  const indoAoProjeto = useRef(false)

  // ---------- Histórico (só no celular): o "voltar" fecha a prévia ----------
  // Igual à folha: uma entrada no histórico SEM mudar a URL.
  const aberta = print !== null
  const comHistorico = aberta && celular
  const marcar = useEffectEvent(() => {
    const estado = { ...(window.history.state as object | null), previa: true }
    if (previaNoHistorico()) window.history.replaceState(estado, '')
    else window.history.pushState(estado, '')
  })
  const aoVoltar = useEffectEvent(() => {
    if (!previaNoHistorico()) onFechar()
  })
  useEffect(() => {
    if (!comHistorico) return
    marcar()
    window.addEventListener('popstate', aoVoltar)
    return () => window.removeEventListener('popstate', aoVoltar)
  }, [comHistorico])

  // Fecha e devolve uma Promise que termina quando a prévia está
  // fechada DE FATO. Com histórico, o fechamento acontece no popstate,
  // que chega depois (history.back() não é instantâneo).
  function fechar(): Promise<void> {
    if (!previaNoHistorico()) {
      onFechar()
      return Promise.resolve()
    }
    return new Promise((resolve) => {
      window.addEventListener('popstate', () => resolve(), { once: true })
      window.history.back() // o popstate chama aoVoltar → onFechar
    })
  }

  async function irAoProjeto() {
    if (!exibido) return
    indoAoProjeto.current = true
    // Esperar o popstate antes de rolar importa: voltar no histórico
    // restaura a posição de rolagem salva naquela entrada, e isso
    // brigaria com a rolagem até o cartão se as duas corressem juntas.
    await fechar()
    onIrAoProjeto(exibido.sistema)
  }

  if (!exibido || !sistema) return null

  return (
    <DialogPrimitive.Root open={aberta} onOpenChange={(abrir) => !abrir && void fechar()}>
      <DialogPrimitive.Portal>
        {/* mesmo fundo do modal do desktop */}
        <DialogPrimitive.Overlay className="previa-fundo fixed inset-0 z-60 bg-white/30 backdrop-blur-[8px]" />
        <DialogPrimitive.Content
          aria-describedby={undefined} // a frase do título já diz tudo
          className="previa fixed top-1/2 left-1/2 z-60 max-h-[94svh] w-[min(880px,92vw)] -translate-x-1/2 -translate-y-1/2 overflow-auto overscroll-contain rounded-[24px] border border-line bg-white p-4 shadow-[0_24px_60px_rgb(43_43_46/.12)] outline-none"
          onOpenAutoFocus={(e) => {
            e.preventDefault()
            indoAoProjeto.current = false
            irBotao.current?.focus() // o foco vai para "Ir ao projeto"
          }}
          onCloseAutoFocus={(e) => {
            e.preventDefault()
            if (!indoAoProjeto.current) devolverFoco()
          }}
        >
          {celular ? (
            // celular: o print inteiro, sem corte, até ~60% da altura da tela
            <img
              src={exibido.src}
              alt=""
              className="mx-auto block max-h-[60svh] w-auto max-w-full rounded-[12px] border border-line object-contain"
            />
          ) : (
            <img
              src={exibido.src}
              alt=""
              className="block aspect-video w-full rounded-[12px] border border-line object-cover object-left-top"
            />
          )}

          <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-6">
            <DialogPrimitive.Title className="text-[15px] leading-[1.45] font-normal text-mute">
              Print do <span className="font-extrabold text-ink">{sistema.nome}</span> · {exibido.rotulo}
            </DialogPrimitive.Title>
            <button
              ref={irBotao}
              type="button"
              onClick={() => void irAoProjeto()}
              className="inline-flex min-h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-brand px-6 text-[15px] font-extrabold text-white focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-brand max-md:w-full"
            >
              Ir ao projeto <span aria-hidden="true">→</span>
            </button>
          </div>

          <DialogPrimitive.Close asChild>
            <button
              type="button"
              aria-label="Fechar"
              className="absolute top-6 right-6 grid size-11 cursor-pointer place-items-center rounded-full border border-line bg-white text-ink [&_svg]:size-5"
            >
              <X />
            </button>
          </DialogPrimitive.Close>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}
