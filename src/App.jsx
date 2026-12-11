// Routes = "percorsi": l'elenco delle pagine. Route = "percorso": una singola pagina
import { Routes, Route } from 'react-router-dom'
// L'intestazione con logo e barra di ricerca
import Header from './fixedComponents/Header.jsx'
// La pagina che mostra il meteo di una città
import CityPage from './pages/CityPage.jsx'
// Il messaggio d'errore a tutta pagina
import ErrorMessage from './fixedComponents/ErrorMessage.jsx'

// DEFAULT_CITY = "città predefinita": quella che si vede aprendo la pagina iniziale
const DEFAULT_CITY = 'Roma'

function App() {
  // Il div occupa almeno tutta l'altezza dello schermo (min-vh-100) e mette le cose in colonna:
  // sopra l'intestazione, sotto la pagina, che può allargarsi per riempire lo spazio rimasto.
  // Ogni Route collega un indirizzo (path) alla pagina da mostrare (element):
  // "/" = pagina iniziale, mostra la città predefinita
  // "/citta/:nome" = pagina di una città; ":nome" cambia in base alla città cercata
  // "*" = qualsiasi altro indirizzo: la pagina non esiste, mostra l'errore
  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      <Routes>
        <Route path="/" element={<CityPage defaultCity={DEFAULT_CITY} />} />
        <Route path="/citta/:nome" element={<CityPage />} />
        <Route path="*" element={<ErrorMessage message="Questa pagina non esiste" />} />
      </Routes>
    </div>
  )
}

export default App
