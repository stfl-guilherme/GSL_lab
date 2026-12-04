import logo from '@/assets/logo-completo.png'

// A versão escura é opcional: o glob devolve vazio enquanto o arquivo não
// existir (um import normal quebraria o build).
const [logoEscuro] = Object.values(
  import.meta.glob<string>('../assets/logo-completo-escuro.png', { eager: true, import: 'default' }),
)

export function Footer() {
  const year = new Date().getFullYear() // atualiza sozinho a cada ano

  return (
    <footer className="border-t border-line pt-10 pb-12">
      <div className="wrap flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
        <img
          src={logo}
          alt="GSL Lab — Desenvolvendo ideias"
          className={logoEscuro ? 'h-auto w-[120px] dark:hidden' : 'h-auto w-[120px]'}
        />
        {logoEscuro && (
          <img src={logoEscuro} alt="GSL Lab — Desenvolvendo ideias" className="hidden h-auto w-[120px] dark:block" />
        )}
        <p className="text-[13px] text-mute">Recanto Maestro/RS</p>
        <p className="text-[13px] text-mute">© {year} GSL Lab</p>
      </div>
    </footer>
  )
}
