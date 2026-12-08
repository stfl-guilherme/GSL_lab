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
import { ProjetosGrade } from '@/components/sistemas/ProjetosGrade'
import { SistemasNav } from '@/components/sistemas/SistemasNav'
import { useMediaQuery } from '@/hooks/useMediaQuery'

// Qual sistema está aberto. Guardado pelo SLUG (não pela posição).
//   atual  = sistema na tela (muda com as setas / "Próximo sistema")
//   origem = cartão da grade que abriu (o morph volta para ele);
//            null = abriu por um print do hero (sem morph)
//   tela   = imagem em que o detalhe abre
type Aberto = { atual: string; origem: string | null; tela: number } | null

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

  function abrir(slug: string, el: HTMLElement, tela = 0, doHero = false) {
    voltarPara.current = el
    setAberto({ atual: slug, origem: doHero ? null : slug, tela })
  }

  return (
    // pb no celular: espaço para a barra fixa não cobrir o rodapé
    <div className="@container relative overflow-x-clip pb-[calc(96px+env(safe-area-inset-bottom))] md:pb-0">
      <SkipLink />
      {/* No desktop o cabeçalho mora dentro do hero (fica preso junto com ele). */}
      {!desktop && <Header variant="pagina" />}
      <main id="topo" tabIndex={-1} className="outline-none">
        {/* Desktop e celular têm heroes diferentes (outra estrutura, outro
            aparelho): o JS escolhe qual montar, em vez de esconder um com CSS. */}
        {desktop ? (
          <HeroMac reduzido={reduzido} onAbrir={(slug, tela, el) => abrir(slug, el, tela, true)} />
        ) : (
          <HeroIPhone reduzido={reduzido} onAbrir={(slug, tela, el) => abrir(slug, el, tela, true)} />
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
              origem={aberto.origem ?? aberto.atual}
              telaInicial={aberto.tela}
              // aberto pelo hero: não há cartão para crescer, então só fade
              reduzido={reduzido || aberto.origem === null}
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

      <SistemasNav />
      <BackButton />
    </div>
  )
}
