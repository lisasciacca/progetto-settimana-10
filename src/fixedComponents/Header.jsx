// Link = collegamento che cambia pagina senza ricaricare il sito
import { Link } from 'react-router-dom'
// Il logo di Skyline (il quadrato azzurro)
import Logo from './Logo.jsx'
// Le ultime città cercate, come pill
import RecentSearches from './RecentSearches.jsx'
// La barra per cercare una città
import SearchBar from './SearchBar.jsx'

// Intestazione (header) del sito: a sinistra logo e nome, poi le ricerche recenti, a destra la barra di ricerca.
// ricercheRecenti = l'elenco delle ultime città cercate, arriva da App
function Header({ ricercheRecenti }) {
  // header = intestazione; d-flex mette gli elementi in riga, align-items-center li allinea in verticale;
  // flex-wrap = su schermi stretti gli elementi vanno a capo invece di uscire dallo schermo; px/py = spazio interno
  return (
    <header className="d-flex flex-wrap align-items-center gap-3 px-3 py-2">
      {/* Logo e scritta formano un collegamento alla pagina iniziale ("/") */}
      <Link to="/" className="d-flex align-items-center gap-2 text-decoration-none text-dark">
        <Logo size={40} />
        <span className="fs-4 fw-semibold">Skyline</span>
      </Link>
      {/* Le pill: me-auto = "margine a destra automatico", spinge la barra di ricerca all'estremità destra */}
      <div className="me-auto">
        <RecentSearches ricercheRecenti={ricercheRecenti} />
      </div>
      {/* La barra di ricerca */}
      <SearchBar />
    </header>
  )
}

export default Header
