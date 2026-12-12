// Link = collegamento che cambia pagina senza ricaricare il sito
import { Link } from 'react-router-dom'
// Il logo di Skyline (il quadrato azzurro)
import Logo from './Logo.jsx'
// Le ultime città cercate, come pill
import RecentSearches from './RecentSearches.jsx'
// La barra per cercare una città
import SearchBar from './SearchBar.jsx'
// Lo stile di vetro dell'header (sfondo trasparente e sfocato)
import './Header.css'

// Intestazione (header) del sito: a sinistra logo e nome, a destra le ricerche recenti e la barra di ricerca.
// ricercheRecenti = l'elenco delle ultime città cercate, arriva da App
function Header({ ricercheRecenti }) {
  // header = intestazione; header-glass = lo stile di vetro; position-absolute top-0 start-0 w-100 = sta sopra la pagina,
  // attaccato in alto e largo quanto lo schermo; z-3 = sta davanti alla foto;
  // d-flex mette gli elementi in riga, align-items-center li allinea in verticale;
  // flex-wrap = su schermi stretti gli elementi vanno a capo invece di uscire dallo schermo; px/py = spazio interno
  return (
    <header className="header-glass position-absolute top-0 start-0 w-100 z-3 d-flex flex-wrap align-items-center gap-3 px-3 py-2">
      {/* Logo e scritta formano un collegamento alla pagina iniziale ("/") */}
      <Link to="/" className="d-flex align-items-center gap-2 text-decoration-none text-dark">
        <Logo size={27} />
        <span className="fs-4 fw-semibold">Skyline</span>
      </Link>
      {/* Le pill: ms-auto = "margine a sinistra automatico", le spinge a destra, accanto alla barra di ricerca */}
      <div className="ms-auto">
        <RecentSearches ricercheRecenti={ricercheRecenti} />
      </div>
      {/* La barra di ricerca */}
      <SearchBar />
    </header>
  )
}

export default Header
