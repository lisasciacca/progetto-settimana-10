// Lo stile del loader (colori e animazione)
import './Loader.css'

// Indicatore di caricamento (loader): un sole con i raggi che girano.
// Il testo "Caricamento" è visibile solo per i lettori di schermo.
function Loader() {
  // div centrato in orizzontale e in verticale (classi di Bootstrap); flex-grow-1 = "cresci": occupa tutto lo spazio,
  // così il sole sta al centro della pagina e non sotto l'header; role="status" = avvisa che sta caricando
  return (
    <div className="flex-grow-1 d-flex justify-content-center align-items-center" role="status">
      {/* svg = disegno fatto di linee e forme; aria-hidden = i lettori di schermo lo ignorano */}
      <svg className="loader-sun" width="100" height="100" viewBox="0 0 100 100" aria-hidden="true" focusable="false">
        {/* rays = "raggi": 8 linee attorno al centro, sono la parte che gira */}
        <g className="loader-rays" strokeWidth="5" strokeLinecap="round">
          <line x1="50" y1="8" x2="50" y2="20" />
          <line x1="50" y1="80" x2="50" y2="92" />
          <line x1="8" y1="50" x2="20" y2="50" />
          <line x1="80" y1="50" x2="92" y2="50" />
          <line x1="20.3" y1="20.3" x2="28.8" y2="28.8" />
          <line x1="71.2" y1="71.2" x2="79.7" y2="79.7" />
          <line x1="20.3" y1="79.7" x2="28.8" y2="71.2" />
          <line x1="71.2" y1="28.8" x2="79.7" y2="20.3" />
        </g>
        {/* disc = "disco": il cerchio al centro del sole */}
        <circle className="loader-disc" cx="50" cy="50" r="17" strokeWidth="3" />
      </svg>
      {/* visually-hidden = nascosto alla vista, letto dai lettori di schermo */}
      <span className="visually-hidden">Caricamento</span>
    </div>
  )
}

export default Loader
