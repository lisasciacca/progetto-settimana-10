// Link = collegamento che cambia pagina senza ricaricare il sito
import { Link } from 'react-router-dom'
// Lo stile del messaggio d'errore (immagine di sfondo)
import './ErrorMessage.css'

// Messaggio d'errore (error message) a tutta pagina, con l'immagine satellitare di sfondo.
// Il testo da mostrare arriva dal prop message ("messaggio"), cioè dal valore passato al componente.
function ErrorMessage({ message }) {
  // section che riempie lo spazio sotto l'intestazione (flex-grow-1 = "cresci"): contenuto centrato, testo bianco (classi di Bootstrap)
  return (
    <section className="error-message flex-grow-1 d-flex flex-column justify-content-center align-items-center text-center text-white px-3">
      {/* Il messaggio, come titolo */}
      <h1 className="h2 mb-4">{message}</h1>
      {/* Pulsante che riporta alla pagina iniziale ("/") */}
      <Link to="/" className="btn btn-light">
        Torna alla home
      </Link>
    </section>
  )
}

export default ErrorMessage
