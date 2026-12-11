import { Link } from 'react-router-dom'
import './ErrorMessage.css'

// Messaggio d'errore a tutta pagina, con l'immagine satellitare di sfondo.
// Il testo da mostrare arriva dal prop message.
function ErrorMessage({ message }) {
  return (
    <section className="error-message d-flex flex-column justify-content-center align-items-center text-center text-white px-3">
      <h1 className="h2 mb-4">{message}</h1>
      <Link to="/" className="btn btn-light">
        Torna alla home
      </Link>
    </section>
  )
}

export default ErrorMessage
