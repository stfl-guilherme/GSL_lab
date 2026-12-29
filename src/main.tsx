import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App'

// Endereços antigos: o site já usou "#" nas rotas (/#/sistemas). Quem chega
// por um link desses vai para /sistemas. Roda ANTES do React, para o router
// já ler o endereço certo. O replace tira as barras a mais do começo: sem
// isso, "#//site.com" viraria um endereço de outro site e daria erro.
if (window.location.hash.startsWith('#/')) {
  const rota = window.location.hash.slice(1).replace(/^[/\\]+/, '')
  window.history.replaceState(null, '', `/${rota}`)
}

// Ponto de entrada: o React assume a <div id="root"> do index.html.
// BrowserRouter: a rota é o próprio caminho (/sistemas). Esse arquivo não
// existe no servidor, então o vercel.json manda a Vercel entregar o
// index.html em qualquer caminho, e quem lê a rota é o React.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
