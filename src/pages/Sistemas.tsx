import { AnimatePresence } from 'motion/react'
import { useLayoutEffect, useRef, useState } from 'react'
import { Contact } from '@/components/Contact'
import { BackButton } from '@/components/edicao/BackButton'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { SkipLink } from '@/components/SkipLink'
import { FolhaSistema } from '@/components/sistemas/FolhaSistema'
import { HeroIPhone } from '@/components/sistemas/HeroIPhone'
import { HeroMac } from '@/components/sistemas/HeroMac'
import { ModalSistema } from '@/components/sistemas/ModalSistema'
import { PreviaPrint } from '@/components/sistemas/PreviaPrint'
import { ProjetosGrade } from '@/components/sistemas/ProjetosGrade'
import { rolarAteCartao } from '@/components/sistemas/rolarAteCartao'
import { SistemasNav } from '@/components/sistemas/SistemasNav'
import type { PrintHero } from '@/data/sistemas'
import { useMediaQuery } from '@/hooks/useMediaQuery'

// Qual sistema está aberto. Guardado pelo SLUG (não pela posição).
//   atual  = sistema na tela (muda com as setas / "Próximo sistema")
//   origem = cartão da grade que abriu (o morph volta para ele)
//   tela   = imagem em que o detalhe abre
// O detalhe só abre por um cartão: os prints do hero abrem a prévia.
type Aberto = { atual: string; origem: string; tela: number } | null

// Espera n quadros: tempo para o React tirar a prévia da tela (e, com
// ela, a trava de rolagem do Radix) antes de a página começar a rolar.
const esperarQuadros = (n: number) =>
  new Promise<void>((resolve) => {
    const passo = (resta: number) => (resta === 0 ? resolve() : requestAnimationFrame(() => passo(resta - 1)))
    passo(n)
  })

// Página /#/sistemas. Cabeçalho, Contato e Rodapé são os da home.
export function Sistemas() {
  // Trocar de rota não zera a rolagem (ver EdicaoVideo). useLayoutEffect
  // (e não useEffect): zera ANTES do 1º quadro do hero, que decide pela
  // rolagem se faz a entrada ou não (ver useCenaAnimada).
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const desktop = useMediaQuery('(min-width: 47.5625rem)')
  const reduzido = useMediaQuery('(prefers-reduced-motion: reduce)')

  // ESTADO do React: muda poucas vezes (ao abrir/fechar) e muda o que
  // está montado na tela (o modal aparece ou some). Isso é trabalho do React.
  const [aberto, setAberto] = useState<Aberto>(null)
  // Ref: o elemento que abriu (cartão ou print), para devolver o foco ao
  // fechar. Não aparece na tela, então não precisa ser estado.
  const voltarPara = useRef<HTMLElement | null>(null)

  // Imagem em que o próximo detalhe abre. 0 = a capa (clique no cartão);
  // "Ir ao projeto" troca para a imagem do print clicado.
  const telaPedida = useRef(0)

  // A função que o cartão usa para abrir o detalhe (a única).
  function abrir(slug: string, el: HTMLElement) {
    voltarPara.current = el
    setAberto({ atual: slug, origem: slug, tela: telaPedida.current })
    telaPedida.current = 0
  }

  // Prévia do print do hero: outro estado, porque é outra janela.
  const [previa, setPrevia] = useState<PrintHero | null>(null)
  const printClicado = useRef<HTMLElement | null>(null)

  function abrirPrevia(p: PrintHero, el: HTMLElement) {
    printClicado.current = el
    setPrevia(p)
  }

  // "Ir ao projeto": a prévia já fechou. Rola até o cartão e, quando a
  // rolagem acaba, clica nele: o mesmo caminho de quem clica no cartão
  // (o cartão endireita e chama abrir()), sem repetir lógica aqui.
  async function irAoProjeto(print: PrintHero) {
    await esperarQuadros(2)
    const cartao = await rolarAteCartao(print.sistema)
    if (!cartao) return
    telaPedida.current = print.tela
    cartao.click()
  }

  return (
    // pb no celular: espaço para a barra fixa não cobrir o rodapé
    <div className="@container relative overflow-x-clip pb-[calc(96px+env(safe-area-inset-bottom))] md:pb-0">
      <SkipLink />
      <Header variant="pagina" />
      <main id="topo" tabIndex={-1} className="outline-none">
        {/* Desktop e celular têm heroes diferentes (outra estrutura, outro
            aparelho): o JS escolhe qual montar, em vez de esconder um com CSS. */}
        {desktop ? (
          <HeroMac reduzido={reduzido} onAbrirPrevia={abrirPrevia} />
        ) : (
          <HeroIPhone reduzido={reduzido} onAbrirPrevia={abrirPrevia} />
        )}
        <ProjetosGrade origemAberta={aberto?.origem ?? null} onAbrir={(slug, el) => abrir(slug, el)} />
        <Contact variant="pagina" />
      </main>
      <Footer />

      {/* Detalhe do sistema: modal no desktop, folha que sobe no celular */}
      {desktop ? (
        // AnimatePresence segura o modal na tela até a animação de saída acabar
        <AnimatePresence>
          {aberto && (
            <ModalSistema
              key="modal"
              atual={aberto.atual}
              origem={aberto.origem}
              telaInicial={aberto.tela}
              reduzido={reduzido}
              onTrocar={(slug) => setAberto({ ...aberto, atual: slug, tela: 0 })}
              onFechar={() => setAberto(null)}
              devolverFoco={() => voltarPara.current?.focus()}
            />
          )}
        </AnimatePresence>
      ) : (
        <FolhaSistema
          aberto={aberto}
          onTrocar={(slug) => aberto && setAberto({ ...aberto, atual: slug, tela: 0 })}
          onFechar={() => setAberto(null)}
          devolverFoco={() => voltarPara.current?.focus()}
        />
      )}

      <PreviaPrint
        print={previa}
        celular={!desktop}
        onFechar={() => setPrevia(null)}
        onIrAoProjeto={(print) => void irAoProjeto(print)}
        devolverFoco={() => printClicado.current?.focus()}
      />

      <SistemasNav />
      <BackButton />
    </div>
  )
}
