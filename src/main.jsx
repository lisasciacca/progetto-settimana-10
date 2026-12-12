// StrictMode = "modalità rigorosa": in sviluppo controlla il codice e segnala i problemi
import { StrictMode } from 'react'
// createRoot = "crea la radice": collega React alla pagina
import { createRoot } from 'react-dom/client'
// BrowserRouter = "router del browser": permette di cambiare pagina cambiando l'indirizzo
import { BrowserRouter } from 'react-router-dom'
// Lo stile di Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css'
// Il nostro stile generale (la font), dopo quello di Bootstrap così vince
import './index.css'
// Il componente principale dell'app
import App from './App.jsx'

// Trova nella pagina l'elemento con id "root" e disegna l'app lì dentro
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
