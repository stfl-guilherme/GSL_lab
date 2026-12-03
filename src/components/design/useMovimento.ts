import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { prefersReducedMotion } from '@/lib/scroll'
import { indiceAtual, TOTAL } from './foco'

// Guarda o "pos" do carrossel e tudo o que o muda.
export function useMovimento() {
  const [pos, setPos] = useState(0)
  // Cópia do pos num ref: a animação precisa ler o valor de AGORA, e não o
  // do render em que a função foi criada.
  const posRef = useRef(0)
  const quadro = useRef(0) // id do requestAnimationFrame em andamento

  const mover = useCallback((p: number) => {
    posRef.current = p
    setPos(p)
  }, [])

  const parar = useCallback(() => cancelAnimationFrame(quadro.current), [])

  // Anima até um slide. "alvo" é um inteiro sem limite (o loop não tem fim).
  const irPara = useCallback(
    (alvo: number) => {
      parar()
      if (prefersReducedMotion()) {
        mover(alvo)
        return
      }
      const de = posRef.current
      const duracao = 420 + 140 * Math.min(3, Math.abs(alvo - de))
      let inicio: number | undefined

      function passo(agora: number) {
        inicio ??= agora // o 1º quadro marca o começo
        const p = Math.min(1, (agora - inicio) / duracao) // 0 → 1
        const e = 1 - (1 - p) ** 3 // ease-out cúbica: rápido e freando
        mover(de + (alvo - de) * e)
        if (p < 1) quadro.current = requestAnimationFrame(passo)
      }
      quadro.current = requestAnimationFrame(passo)
    },
    [mover, parar],
  )

  // saiu da página no meio da animação: cancela
  useEffect(() => parar, [parar])

  const anterior = () => irPara(Math.round(posRef.current) - 1)
  const proximo = () => irPara(Math.round(posRef.current) + 1)

  function onKeyDown(evento: KeyboardEvent) {
    const r = Math.round(posRef.current)
    const i = indiceAtual(posRef.current)

    if (evento.key === 'ArrowRight') proximo()
    else if (evento.key === 'ArrowLeft') anterior()
    else if (evento.key === 'Home') irPara(r - i)
    else if (evento.key === 'End') irPara(r - i + TOTAL - 1)
    else return // outras teclas seguem normais (Tab, rolagem…)

    evento.preventDefault()
  }

  return { pos, posRef, mover, parar, irPara, anterior, proximo, onKeyDown }
}
