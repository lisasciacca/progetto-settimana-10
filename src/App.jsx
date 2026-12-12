// Routes = "percorsi": l'elenco delle pagine. Route = "percorso": una singola pagina
import { Routes, Route } from 'react-router-dom'
// L'intestazione con logo, ricerche recenti e barra di ricerca
import Header from './fixedComponents/Header.jsx'
// L'hook che tiene l'elenco delle ultime città cercate
import useRecentSearches from './hooks/useRecentSearches.js'
// La pagina che mostra il meteo di una città
import CityPage from './pages/CityPage.jsx'
// Il messaggio d'errore a tutta pagina
import ErrorMessage from './fixedComponents/ErrorMessage.jsx'

// DEFAULT_CITY = "città predefinita": quella che si vede aprendo la pagina iniziale
const DEFAULT_CITY = 'Roma'

function App() {
  // L'elenco sta qui in App perché serve a due componenti: la pagina lo riempie, l'intestazione lo mostra
  const { ricercheRecenti, aggiungiRicerca } = useRecentSearches()

  // Il div occupa almeno tutta l'altezza dello schermo (min-vh-100) e mette le cose in colonna;
  // position-relative = l'intestazione (che sta sopra la pagina, in alto) si posiziona rispetto a questo div.
  // La pagina può allargarsi per riempire lo spazio.
  // Ogni Route collega un indirizzo (path) alla pagina da mostrare (element):
  // "/" = pagina iniziale, mostra la città predefinita
  // "/citta/:nome" = pagina di una città; ":nome" cambia in base alla città cercata
  // "*" = qualsiasi altro indirizzo: la pagina non esiste, mostra l'errore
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
