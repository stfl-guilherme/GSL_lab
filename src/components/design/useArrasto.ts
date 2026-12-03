import { useRef, useState, type PointerEvent, type RefObject } from 'react'

const LIMIAR = 6 // px: abaixo disto é clique, não arrasto

interface Arrasto {
  id: number       // qual ponteiro (dedo ou mouse) está arrastando
  x0: number       // x onde começou
  pos0: number     // pos onde começou
  start: number    // slide mais próximo no começo
  x: number        // x do último movimento
  t: number        // hora do último movimento (ms)
  v: number        // velocidade suavizada (px/ms)
  arrastando: boolean // já passou dos 6px?
}

interface Opcoes {
  unit: number // px de arrasto que valem 1 slide
  posRef: RefObject<number>
  mover: (p: number) => void
  parar: () => void
  irPara: (alvo: number) => void
}

export function useArrasto({ unit, posRef, mover, parar, irPara }: Opcoes) {
  // Ref: estes valores mudam a cada movimento e não aparecem na tela.
  const arrasto = useRef<Arrasto | null>(null)
  const acabouDeArrastar = useRef(false)
  // Estado: só este muda o desenho (cursor grabbing).
  const [arrastando, setArrastando] = useState(false)

  function onPointerDown(e: PointerEvent) {
    if (!e.isPrimary || (e.pointerType === 'mouse' && e.button !== 0)) return
    parar()
    arrasto.current = {
      id: e.pointerId,
      x0: e.clientX,
      pos0: posRef.current,
      start: Math.round(posRef.current),
      x: e.clientX,
      t: e.timeStamp,
      v: 0,
      arrastando: false,
    }
  }

  function onPointerMove(e: PointerEvent) {
    const a = arrasto.current
    if (!a || a.id !== e.pointerId) return
    // o botão foi solto fora do palco antes dos 6px: encerra
    if (e.buttons === 0) {
      soltar(e)
      return
    }
    const dx = e.clientX - a.x0

    if (!a.arrastando) {
      if (Math.abs(dx) <= LIMIAR) return
      a.arrastando = true
      setArrastando(true)
      // "captura": os próximos eventos vêm para o palco, mesmo fora dele
      e.currentTarget.setPointerCapture(e.pointerId)
    }

    const dt = e.timeStamp - a.t
    if (dt > 0) a.v = 0.8 * a.v + 0.2 * ((e.clientX - a.x) / dt)
    a.x = e.clientX
    a.t = e.timeStamp
    mover(a.pos0 - dx / unit) // arrastar para a esquerda avança
  }

  // pointerup e pointercancel
  function soltar(e: PointerEvent) {
    const a = arrasto.current
    if (!a || a.id !== e.pointerId) return
    arrasto.current = null

    if (!a.arrastando) {
      // Foi só um toque, mas o pointerdown pode ter parado uma animação no
      // meio do caminho: termina no slide mais próximo.
      if (!Number.isInteger(posRef.current)) irPara(Math.round(posRef.current))
      return
    }

    setArrastando(false)
    // o navegador dispara "click" logo depois de soltar: ignorar esse
    acabouDeArrastar.current = true
    setTimeout(() => {
      acabouDeArrastar.current = false
    }, 0)

    // projeta a velocidade (peteleco), sem passar de 1 slide
    const alvo = Math.round(posRef.current - (a.v * 160) / unit)
    irPara(Math.min(a.start + 1, Math.max(a.start - 1, alvo)))
  }

  return {
    arrastando,
    acabouDeArrastar,
    eventos: { onPointerDown, onPointerMove, onPointerUp: soltar, onPointerCancel: soltar },
  }
}
