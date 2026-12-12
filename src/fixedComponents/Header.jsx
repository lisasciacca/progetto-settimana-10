// Link = collegamento che cambia pagina senza ricaricare il sito
import { Link } from 'react-router-dom'
// Le ultime città cercate, come pill
import RecentSearches from './RecentSearches.jsx'
// La barra per cercare una città
import SearchBar from './SearchBar.jsx'
// Lo stile di vetro dell'header (sfondo trasparente e sfocato)
import './Header.css'

// Intestazione (header) del sito: a sinistra il nome, a destra le ricerche recenti e la barra di ricerca.
// ricercheRecenti = l'elenco delle ultime città cercate, arriva da App
function Header({ ricercheRecenti }) {
  // header = intestazione; header-glass = lo stile di vetro; position-relative w-100 = sta nella pagina (occupa il suo spazio,
  // quindi il contenuto sotto parte sempre dopo l'header, anche quando su mobile va su più righe) e largo quanto lo schermo;
  // z-3 = sta davanti alla foto;
  // py-2 = spazio in alto e in basso. Dentro, il div contenuto-centrato (largo l'85% e centrato, vedi index.css) tiene gli elementi in riga:
  // d-flex li mette in riga, align-items-center li allinea in verticale;
  // flex-wrap = su schermi stretti gli elementi vanno a capo invece di uscire dallo schermo
  return (
    <header className="header-glass position-relative w-100 z-3 py-2">
      <div className="contenuto-centrato d-flex flex-wrap align-items-center gap-3">
        {/* La scritta è un collegamento alla pagina iniziale ("/"); text-uppercase = "testo maiuscolo": si vede SKYLINE, il nome è nel file CSS */}
        <Link to="/" className="text-decoration-none text-white">
          <span className="header-nome text-uppercase">Skyline</span>
        </Link>
        {/* header-destra (stile in Header.css) = pill e barra di ricerca insieme, a destra: se non c'è posto accanto al nome
            vanno a capo come un unico blocco, sempre allineato a destra. Su mobile il contenitore "sparisce" e gli elementi si dispongono da soli */}
        <div className="header-destra">
          {/* Le pill: header-pills = su mobile vanno in una riga a parte, in fondo all'header */}
          <div className="header-pills">
            <RecentSearches ricercheRecenti={ricercheRecenti} />
          </div>
          {/* La barra di ricerca */}
          <SearchBar />
        </div>
      </div>
    </header>
  )
}

export default Header
