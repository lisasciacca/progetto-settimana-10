// Collegamento che cambia pagina senza ricaricare il sito
import { Link } from 'react-router-dom'
// Lo stile del messaggio d'errore (immagine di sfondo)
import './ErrorMessage.css'

// Messaggio d'errore a tutta pagina, con l'immagine satellitare di sfondo e il messaggio in una card di vetro scuro,
// come le sezioni delle città. Il testo da mostrare arriva dal valore passato al componente.
function ErrorMessage({ message }) {
  // La sezione riempie lo spazio sotto l'intestazione, con il contenuto centrato e il testo bianco (classi di Bootstrap)
  return (
    <section className="error-message flex-grow-1 d-flex flex-column justify-content-center align-items-center text-center text-white px-3">
      {/* Card di vetro (stile nel file index.css) con angoli arrotondati e spazio interno */}
      <div className="vetro rounded-4 px-4 py-4">
        {/* Il messaggio, come titolo */}
        <h1 className="h2 mb-4">{message}</h1>
        {/* Pulsante di vetro (stile nel file ErrorMessage.css) che riporta alla pagina iniziale ("/") */}
        <Link to="/" className="pulsante-vetro rounded-pill text-decoration-none d-inline-block">
          Torna alla home
        </Link>
      </div>
    </section>
  )
}

export default ErrorMessage
