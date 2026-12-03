import { useEffect } from 'react'
import { Contact } from '@/components/Contact'
import { CanaisSecao } from '@/components/design/CanaisSecao'
import { CarrosselSecao } from '@/components/design/CarrosselSecao'
import { DesignNav } from '@/components/design/DesignNav'
import { HeroDesign, ID_HERO_DESIGN } from '@/components/design/HeroDesign'
import { MinisserieSecao } from '@/components/design/MinisserieSecao'
import { BackButton } from '@/components/edicao/BackButton'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { SkipLink } from '@/components/SkipLink'
import { useNaTela } from '@/hooks/useNaTela'

// Página /#/design. Mesmo modelo de Sistemas e EdicaoVideo: Cabeçalho,
// Contato e Rodapé são os componentes da home; o miolo é daqui.
// Referência: docs/referencia-design-pagina.md
export function Design() {
  // Trocar de rota não zera a rolagem (ver EdicaoVideo).
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  // Enquanto o hero está na tela, as artes que caem passam por baixo do
  // botão de voltar (que fica parado no meio da janela). Então ele só
  // aparece depois que o hero sai da tela. Quem quer voltar antes disso
  // tem o logo no topo.
  const heroNaTela = useNaTela(ID_HERO_DESIGN)

  return (
    // pb no celular: espaço para a barra fixa não cobrir o rodapé
    // design-espacos: as variáveis de espaço vertical da página (index.css)
    <div className="design-espacos @container relative overflow-x-clip pb-[calc(96px+env(safe-area-inset-bottom))] md:pb-0">
      <SkipLink />
      {/* sobreposto: o hero começa no topo da página, atrás do logo */}
      <Header variant="pagina" sobreposto />
      <main id="topo" tabIndex={-1} className="outline-none">
        {/* As seções têm relative z-[4] e fundo branco: as artes que caem
            do hero (z 1 e 2) passam POR BAIXO delas, como se a página
            cobrisse as artes, em vez de aparecerem entre as letras. */}
        <HeroDesign />
        <CarrosselSecao />
        <CanaisSecao />
        <MinisserieSecao />
        <Contact variant="pagina" />
      </main>
      <Footer />

      <DesignNav />
      <BackButton escondido={heroNaTela} />
    </div>
  )
}
