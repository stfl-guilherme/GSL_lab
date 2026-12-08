import type { ReactNode, Ref } from 'react'

// ---------------------------------------------------------------
// MacBook Pro em SVG (viewBox 650 × 400), dividido em 3 camadas com o
// MESMO viewBox, empilhadas uma sobre a outra:
//   1. BASE  (fixa)  — tudo abaixo da dobradiça (y ≥ 362,6)
//   2. TAMPA (gira)  — moldura e tela; por cima dela, a div da tela
//   3. NOTCH (gira junto) — o recorte e a câmera, por cima da tela
// Como têm o mesmo viewBox e o mesmo tamanho, as 3 se encaixam como o
// desenho original. Separar é o que permite girar SÓ a tampa.
//
// A tampa gira em rotateX(var(--la)) em volta da dobradiça (y 362,89 de
// 400 = 90,7225%). Quem escreve --la (e --so, o brilho da tela, e --lo,
// a presença da tampa) é o componente que usa o MacBook; sem elas, valem
// 47°, tela acesa e tampa visível.
// Quem usa precisa dar a este elemento: position (relative ou absolute),
// tamanho (proporção 650:400) e `perspective`, para a tampa parecer 3D
// (ele é o pai direto da tampa).
// ---------------------------------------------------------------

interface MacbookProProps {
  ref?: Ref<HTMLDivElement>
  className?: string
  tela?: ReactNode // o que aparece na tela (imagem; depois, <video>)
  children?: ReactNode // extras posicionados por quem usa (ex.: linha da dobradiça)
}

const viewBox = '0 0 650 400'

export function MacbookPro({ ref, className, tela, children }: MacbookProProps) {
  return (
    // Sem classe de posição aqui: quem usa posiciona (relative/absolute).
    // Uma utilitária "relative" do Tailwind ganharia do CSS de quem usa.
    <div ref={ref} className={className}>
      {/* 1. BASE */}
      <svg viewBox={viewBox} fill="none" className="absolute inset-0 size-full" aria-hidden="true">
        <path
          fill="#acadaf"
          d="M19.04,362.77h611.92v10.39c0,5.95-4.83,10.79-10.79,10.79H29.83c-5.95,0-10.79-4.83-10.79-10.79v-10.39h0Z"
        />
        <polygon fill="#b9b9bb" points="600.06 385.39 567.29 385.39 565.84 383.95 601.82 383.95 600.06 385.39" />
        <polygon fill="#292929" points="598.73 386.82 568.64 386.82 567.32 385.39 600.35 385.39 598.73 386.82" />
        <polygon fill="#b9b9bb" points="82.64 385.39 49.87 385.39 48.43 383.95 84.41 383.95 82.64 385.39" />
        <polygon fill="#292929" points="81.31 386.82 51.23 386.82 49.9 385.39 82.93 385.39 81.31 386.82" />
        <path
          fill="#8f9091"
          d="M278.11,362.6h94.05c0,3.63-2.95,6.58-6.58,6.58h-80.89c-3.63,0-6.58-2.95-6.58-6.58h0Z"
        />
      </svg>

      {/* 2 + 3. TAMPA: gira inteira (moldura, tela e notch juntos) */}
      <div
        className="absolute inset-0 origin-[50%_90.7225%]"
        // --lo (0–1): presença da tampa. Quem usa esconde a tampa nos
        // ângulos em que ela não deve aparecer (fade + desfoque de até 6px).
        style={{
          transform: 'rotateX(var(--la, 47deg))',
          opacity: 'var(--lo, 1)',
          filter: 'blur(calc((1 - var(--lo, 1)) * 6px))',
        }}
      >
        <svg viewBox={viewBox} fill="none" className="absolute inset-0 size-full text-black" aria-hidden="true">
          <path
            fill="#a4a5a7"
            d="M79.56,13.18h491.32c7.23,0,13.1,5.87,13.1,13.1v336.61H66.46V26.28c0-7.23,5.87-13.1,13.1-13.1Z"
          />
          <path
            fill="#222"
            d="M79.96,14.24h490.45c6.83,0,12.37,5.54,12.37,12.37v336.28H67.59V26.6c0-6.83,5.54-12.37,12.37-12.37Z"
          />
          <path
            fill="#000"
            d="M570.25,15.74H80.34c-6.12,0-11.08,4.96-11.08,11.08v336.07h512.08V26.82c0-6.12-4.96-11.08-11.08-11.08ZM575.74,345.17H74.52V27.31c0-3.31,2.68-5.99,5.99-5.99h489.24c3.31,0,5.99,2.68,5.99,5.99v317.86Z"
          />
          {/* fundo da tela: preto (currentColor = text-black acima) */}
          <rect fill="currentColor" x="74.52" y="21.32" width="501.22" rx="5" ry="5" height="323.85" />
          <rect fill="#1d1d1d" x="69.09" y="350.51" width="512.11" height="12.48" />
        </svg>

        {/* A tela é uma div (não SVG): vai receber <img> e depois <video>.
            overflow-hidden + border-radius recortam o conteúdo, então não
            precisamos do clipPath do componente original. */}
        <div
          className="absolute top-[5.33%] left-[11.4646%] h-[80.9625%] w-[77.1108%] overflow-hidden rounded-[4.25px] bg-off"
          style={{ opacity: 'var(--so, 1)' }}
        >
          {tela}
        </div>

        <svg viewBox={viewBox} fill="none" className="pointer-events-none absolute inset-0 size-full" aria-hidden="true">
          <path
            fill="#000"
            d="M298.14,21.02h54.07v6.5c0,1.56-1.27,2.82-2.82,2.82h-48.42c-1.56,0-2.82-1.27-2.82-2.82v-6.5h0Z"
          />
          <path fill="#080d4c" d="M325.11,25.14c-1.99.03-1.99-3.09,0-3.06,1.99-.03,1.99,3.09,0,3.06Z" />
        </svg>
      </div>

      {children}
    </div>
  )
}
