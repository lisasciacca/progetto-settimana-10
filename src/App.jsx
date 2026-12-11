import { Routes, Route } from 'react-router-dom'
import CityPage from './pages/CityPage.jsx'

// Città mostrata sulla pagina iniziale
const DEFAULT_CITY = 'Roma'

function App() {
  return (
    <Routes>
      <Route path="/" element={<CityPage defaultCity={DEFAULT_CITY} />} />
      <Route path="/citta/:nome" element={<CityPage />} />
      {/* Provvisorio: verrà sostituita dal componente ErrorMessage */}
      <Route path="*" element={<h1>Pagina non trovata</h1>} />
    </Routes>
  )
}

export default App
