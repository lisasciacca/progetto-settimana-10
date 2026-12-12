// Collegamento che cambia pagina senza ricaricare il sito
import { Link } from 'react-router-dom'
// Le ultime città cercate, come pill
import RecentSearches from './RecentSearches.jsx'
// La barra per cercare una città
import SearchBar from './SearchBar.jsx'
// Lo stile di vetro dell'header (sfondo trasparente e sfocato)
import './Header.css'

// Intestazione del sito: a sinistra il nome, a destra le ricerche recenti e la barra di ricerca.
// L'elenco delle ultime città cercate arriva da App
function Header({ ricercheRecenti }) {
  // L'header è di vetro (stile in Header.css) e sta nella pagina: occupa il suo spazio, quindi il contenuto sotto parte sempre
  // dopo l'header, anche quando su mobile va su più righe; è largo quanto lo schermo, sta davanti alla foto e ha spazio in alto e in basso.
  // Dentro, il contenuto è largo come il resto della pagina (vedi index.css) e gli elementi stanno in riga, allineati in verticale;
  // su schermi stretti vanno a capo invece di uscire dallo schermo
  return (
    <header className="header-glass position-relative w-100 z-3 py-2">
      <div className="contenuto-centrato d-flex flex-wrap align-items-center gap-3">
        {/* La scritta è un collegamento alla pagina iniziale ("/"): si vede SKYLINE in maiuscolo, lo stile del nome è nel file CSS */}
        <Link to="/" className="header-logo text-decoration-none text-white">
          <span className="header-nome text-uppercase">Skyline</span>
        </Link>
        {/* Pill e barra di ricerca insieme, a destra (stile in Header.css): se non c'è posto accanto al nome
            vanno a capo come un unico blocco, sempre allineato a destra. Su mobile il contenitore "sparisce":
            il nome sta da solo in alto, sotto c'è la barra di ricerca e a destra della barra le pill */}
        <div className="header-destra">
          {/* Le pill: su mobile stanno a destra della barra di ricerca e vanno a capo se manca spazio */}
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
