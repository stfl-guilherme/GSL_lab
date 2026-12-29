import { ArrowLeft, ArrowUpRight, X } from 'lucide-react'
import { motion } from 'motion/react'
import { Dialog as DialogPrimitive } from 'radix-ui'
import { useEffect, useRef, useState } from 'react'
import type { Sistema } from '@/data/sistemas'

interface DemoSistemaProps {
  sistema: Sistema & { demoUrl: string } // só existe para quem tem demo
  onVoltar: () => void
}

const botaoClass =
  'inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-line bg-white px-4 text-[14px] font-extrabold text-ink transition-colors hover:border-ink [&_svg]:size-4'

// ---------------------------------------------------------------
// A demo do sistema dentro do modal (só desktop; no celular ela abre em
// nova aba). Cobre o painel inteiro: uma barra em cima e o site embaixo.
//
// O <iframe> é outro site dentro do nosso. Ele só existe enquanto este
// componente está montado, ou seja, do clique em "Ver demo" até sair:
// quem não clica não baixa nada.
//
// Com o foco DENTRO da demo, o teclado é dela: o Esc não chega aqui (o
// navegador isola um site do outro). Por isso a barra está sempre à vista.
// ---------------------------------------------------------------
export function DemoSistema({ sistema, onVoltar }: DemoSistemaProps) {
  const [carregou, setCarregou] = useState(false)
  const voltar = useRef<HTMLButtonElement>(null)

  // O botão "Ver demo" acabou de ficar inert: o foco vem para a barra.
  useEffect(() => voltar.current?.focus(), [])

  return (
    <motion.div
      className="absolute inset-0 z-10 flex flex-col bg-white"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.2 } }}
      exit={{ opacity: 0, transition: { duration: 0.15 } }}
    >
      <div className="flex shrink-0 items-center gap-3 border-b border-line px-5 py-3">
        <button ref={voltar} type="button" onClick={onVoltar} className={botaoClass}>
          <ArrowLeft aria-hidden="true" /> Voltar aos detalhes
        </button>
        <p className="min-w-0 flex-1 truncate text-center text-[13px] text-mute">{sistema.demoNota}</p>
        <a href={sistema.demoUrl} target="_blank" rel="noreferrer" className={botaoClass}>
          Abrir em nova aba <ArrowUpRight aria-hidden="true" />
        </a>
        <DialogPrimitive.Close className={botaoClass}>
          <X aria-hidden="true" /> Fechar
        </DialogPrimitive.Close>
      </div>

      <div className="relative min-h-0 flex-1 bg-off">
        {!carregou && (
          <p role="status" className="absolute inset-0 grid place-items-center text-[15px] text-mute">
            Carregando a demo do {sistema.nome}…
          </p>
        )}
        <iframe
          src={sistema.demoUrl}
          title={`Demonstração do ${sistema.nome}`}
          onLoad={() => setCarregou(true)}
          // sandbox: a demo pode rodar, guardar os dados DELA e abrir links em
          // nova aba, mas não pode trocar o endereço do portfólio.
          sandbox="allow-scripts allow-same-origin allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox"
          className="relative block size-full border-0"
        />
      </div>
    </motion.div>
  )
}
