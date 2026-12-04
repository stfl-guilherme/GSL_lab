import type { MouseEvent } from 'react'
import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/hooks/useTheme'

// Troca claro ↔ escuro. O botão tem 44px (área de toque); o círculo
// desenhado dentro dele tem 40px.
export function BotaoTema() {
  const { tema, alternar } = useTheme()
  const Icone = tema === 'dark' ? Sun : Moon

  function handleClick(e: MouseEvent<HTMLButtonElement>) {
    // medimos o botão (e não o mouse): assim o teclado também funciona
    const r = e.currentTarget.getBoundingClientRect()
    alternar(r.left + r.width / 2, r.top + r.height / 2)
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={tema === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}
      className="group grid size-11 shrink-0 cursor-pointer place-items-center rounded-full"
    >
      {/* border-current: a borda acompanha a cor do texto, inclusive no hover */}
      <span className="grid size-10 place-items-center rounded-full border-[1.5px] border-current text-ink transition-[color,rotate] duration-200 group-hover:-rotate-15 group-hover:text-brand">
        <Icone size={18} aria-hidden="true" />
      </span>
    </button>
  )
}
