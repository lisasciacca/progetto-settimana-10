// Lo stile del logo (sfumatura ed effetto vetro)
import './Logo.css'

// Logo di Skyline: quadrato di vetro texturizzato con sfumatura dal crema all'azzurro.
// Il prop size ("dimensione") è il lato in pixel: il disegno è costruito a 250px e poi scalato.
function Logo({ size = 44 }) {
  // scale = "scala": di quanto rimpicciolire il disegno (es. 44 / 250 = 0,176)
  const scale = size / 250

  // Il contenitore del logo; role="img" e aria-label dicono ai lettori di schermo che è un'immagine chiamata Skyline
  return (
    <span className="logo" style={{ width: size, height: size }} role="img" aria-label="Skyline">
      {/* Filtri del vetro: se il logo compare più volte nella pagina i filtri sono identici */}
      <svg className="logo-filters" width="0" height="0" aria-hidden="true" focusable="false">
        {/* noise-v = "rumore verticale": filtro che deforma in verticale e crea l'effetto vetro */}
        <filter id="noise-v">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8 0.1"
            numOctaves="3"
            seed="1"
            stitchTiles="noStitch"
            result="noise"
          />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="100" xChannelSelector="R" yChannelSelector="B" />
        </filter>

        {/* noise-h = "rumore orizzontale": lo stesso effetto, in orizzontale */}
        <filter id="noise-h">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.1 0.8"
            numOctaves="3"
            seed="1"
            stitchTiles="noStitch"
            result="noise"
          />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="100" xChannelSelector="R" yChannelSelector="B" />
        </filter>
      </svg>

      {/* pattern = "motivo": il quadrato con sfumatura e texture, ridotto con scale */}
      <span className="logo-pattern" style={{ transform: `scale(${scale})` }} />
    </span>
  )
}

export default Logo
