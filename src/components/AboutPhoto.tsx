import foto from '@/assets/foto-guilherme.jpg'

// Foto do Sobre, na proporção 4:5.
// object-cover preenche o quadro sem distorcer, cortando o que sobra.
// A foto é um pouco mais alta que 4:5: com object-bottom o corte sai todo de
// cima (teto), e o rosto fica no terço superior.
export function AboutPhoto() {
  return (
    <div className="aspect-[4/5] overflow-hidden rounded-[20px] bg-off">
      <img src={foto} alt="Foto de Guilherme" className="size-full object-cover object-bottom" />
    </div>
  )
}
