import { ChevronDown } from 'lucide-react'
import { PaginaNav } from '@/components/PaginaNav'
import { useSecaoAtual } from '@/hooks/useSecaoAtual'
import { scrollToSection } from '@/lib/scroll'
import { cn } from '@/lib/utils'
import { ID_CANAIS } from './CanaisSecao'
import { ID_CARROSSEL } from './CarrosselSecao'
import { ID_HERO_DESIGN } from './HeroDesign'
import { ID_MINISSERIE } from './MinisserieSecao'

// Mesmo modelo da EdicaoNav: as listas ficam FORA do componente para
// serem sempre as mesmas (o useSecaoAtual depende disso).
const CONTATO = 'contato'
const PROJETOS = [ID_CARROSSEL, ID_CANAIS, ID_MINISSERIE] // por onde o botão passa
const SECOES = [ID_HERO_DESIGN, ...PROJETOS, CONTATO]
const ULTIMO = PROJETOS.length - 1

// Barra do celular da página Design: a PaginaNav com "Próxima seção" no meio.
export function DesignNav() {
  const atual = useSecaoAtual(SECOES)
  const noContato = atual === CONTATO

  // No hero, indexOf devolve -1: -1 + 1 = 0 → vai para o Carrossel.
  const cur = PROJETOS.indexOf(atual)
  // "No fim" = última seção ou contato: o botão passa a voltar à primeira.
  const noFim = noContato || cur === ULTIMO
  const destino = noFim ? 0 : cur + 1

  return (
    <PaginaNav
      noContato={noContato}
      meio={{
        id: 'proxima',
        // a seta gira 180° (aponta para cima) quando o destino é voltar à 1ª
        icon: <ChevronDown className={cn('transition-[rotate,opacity] duration-300', noFim && 'rotate-180')} />,
        label: noFim ? 'Voltar à primeira seção' : 'Próxima seção',
        onClick: () => scrollToSection(PROJETOS[destino]),
      }}
    />
  )
}
