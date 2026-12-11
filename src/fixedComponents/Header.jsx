// Link = collegamento che cambia pagina senza ricaricare il sito
import { Link } from 'react-router-dom'
// Il logo di Skyline (il quadrato azzurro)
import Logo from './Logo.jsx'
// La barra per cercare una città
import SearchBar from './SearchBar.jsx'

// Intestazione (header) del sito: a sinistra logo e nome, a destra la barra di ricerca.
function Header() {
  // header = intestazione; d-flex mette gli elementi in riga, justify-content-between li separa
  // (uno a sinistra, uno a destra), align-items-center li allinea in verticale; px/py = spazio interno
  return (
    <header className="d-flex align-items-center justify-content-between gap-3 px-3 py-2">
      {/* Logo e scritta formano un collegamento alla pagina iniziale ("/") */}
      <Link to="/" className="d-flex align-items-center gap-2 text-decoration-none text-dark">
        <Logo size={40} />
        <span className="fs-4 fw-semibold">Skyline</span>
      </Link>
      {/* La barra di ricerca */}
      <SearchBar />
    </header>
  )
}

export default Header
