// useState = "usa stato": tiene in memoria un valore; quando cambia, la pagina si aggiorna
import { useState } from 'react'
// useNavigate = "usa navigazione": dà una funzione per andare a un'altra pagina
import { useNavigate } from 'react-router-dom'

// Barra di ricerca (search bar): un campo di testo e un pulsante per cercare una città.
function SearchBar() {
  const [testoRicerca, setTestoRicerca] = useState('')
  const navigate = useNavigate()

  // gestisciInvio = "gestisci l'invio": parte quando premi il pulsante o invio
  function gestisciInvio(evento) {
    evento.preventDefault()
    const nomeCitta = testoRicerca.trim()

    if (nomeCitta === '') {
      return
    }

    // Va alla pagina della città. encodeURIComponent rende il nome sicuro nell'indirizzo (spazi, accenti)
    navigate(`/citta/${encodeURIComponent(nomeCitta)}`)
    // Svuota il campo
    setTestoRicerca('')
  }

  return (
    <form className="d-flex" role="search" onSubmit={gestisciInvio}>
      {/* label = "etichetta": nascosta alla vista, letta dai lettori di schermo */}
      <label htmlFor="ricerca-citta" className="visually-hidden">
        Cerca una città
      </label>
      {/* ricerca-campo rounded-pill = campo di vetro con gli angoli completamente arrotondati (stile nel file Header.css);
          value = il testo mostrato; onChange = "al cambiamento": salva ciò che scrivi; placeholder = testo di esempio */}
      <input
        id="ricerca-citta"
        type="search"
        className="ricerca-campo rounded-pill me-2"
        placeholder="Cerca una città"
        value={testoRicerca}
        onChange={(evento) => setTestoRicerca(evento.target.value)}
      />
      {/* Pulsante che invia il modulo: ricerca-pulsante = pulsante di vetro (stile nel file Header.css) */}
      <button type="submit" className="ricerca-pulsante rounded-pill">
        Cerca
      </button>
    </form>
  )
}

export default SearchBar
