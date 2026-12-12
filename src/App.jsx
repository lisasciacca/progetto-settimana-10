// L'elenco delle pagine (Routes) e una singola pagina (Route)
import { Routes, Route } from 'react-router-dom'
// L'intestazione con logo, ricerche recenti e barra di ricerca
import Header from './fixedComponents/Header.jsx'
// L'hook che tiene l'elenco delle ultime città cercate
import useRecentSearches from './hooks/useRecentSearches.js'
// La pagina che mostra il meteo di una città
import CityPage from './pages/CityPage.jsx'
// Il messaggio d'errore a tutta pagina
import ErrorMessage from './fixedComponents/ErrorMessage.jsx'

// La città che si vede aprendo la pagina iniziale
const DEFAULT_CITY = 'Roma'

function App() {
  // L'elenco sta qui in App perché serve a due componenti: la pagina lo riempie, l'intestazione lo mostra
  const { ricercheRecenti, aggiungiRicerca } = useRecentSearches()

  // Il div occupa almeno tutta l'altezza dello schermo e mette le cose in colonna;
  // l'intestazione (che sta sopra la pagina, in alto) si posiziona rispetto a questo div.
  // La pagina può allargarsi per riempire lo spazio.
  // Ogni Route collega un indirizzo alla pagina da mostrare:
  // la pagina iniziale mostra la città predefinita;
  // l'indirizzo "/citta/" seguito dal nome mostra la città cercata;
  // qualsiasi altro indirizzo mostra l'errore, perché la pagina non esiste
  return (
    <div className="position-relative d-flex flex-column min-vh-100">
      <Header ricercheRecenti={ricercheRecenti} />
      <Routes>
        <Route path="/" element={<CityPage defaultCity={DEFAULT_CITY} aggiungiRicerca={aggiungiRicerca} />} />
        <Route path="/citta/:nome" element={<CityPage aggiungiRicerca={aggiungiRicerca} />} />
        <Route path="*" element={<ErrorMessage message="Questa pagina non esiste" />} />
      </Routes>
    </div>
  )
}

export default App
