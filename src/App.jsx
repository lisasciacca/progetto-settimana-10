import { Routes, Route } from 'react-router-dom'
import CityPage from './pages/CityPage.jsx'
import ErrorMessage from './fixedComponents/ErrorMessage.jsx'

// Città mostrata sulla pagina iniziale
const DEFAULT_CITY = 'Roma'

function App() {
  return (
    <Routes>
      <Route path="/" element={<CityPage defaultCity={DEFAULT_CITY} />} />
      <Route path="/citta/:nome" element={<CityPage />} />
      <Route path="*" element={<ErrorMessage message="Questa pagina non esiste" />} />
    </Routes>
  )
}

export default App
