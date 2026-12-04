import type { CSSProperties } from 'react'
import type { Sistema } from '@/data/sistemas'

// O nome do sistema no cartão e no modal. Com logo, cada pedaço sai na
// fonte e na cor do logo; o leitor de tela continua lendo o nome inteiro.
export function NomeSistema({ sistema }: { sistema: Sistema }) {
  const { logo } = sistema
  if (!logo) return sistema.nome

  return (
    <span style={{ fontFamily: logo.fonte, fontWeight: logo.peso, letterSpacing: 0 }}>
      {logo.partes.map((parte) => (
        // as duas cores viram variáveis CSS; a classe escolhe qual usar
        <span
          key={parte.texto}
          className="text-(--cor) dark:text-(--cor-escura)"
          style={{ '--cor': parte.cor, '--cor-escura': parte.corEscura ?? parte.cor } as CSSProperties}
        >
          {parte.texto}
        </span>
      ))}
    </span>
  )
}
