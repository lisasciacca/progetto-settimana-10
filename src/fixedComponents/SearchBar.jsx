// useState = "usa stato": tiene in memoria un valore; quando cambia, la pagina si aggiorna
import { useState } from 'react'
// useNavigate = "usa navigazione": dà una funzione per andare a un'altra pagina
import { useNavigate } from 'react-router-dom'

// Barra di ricerca (search bar): un campo di testo e un pulsante per cercare una città.
function SearchBar() {
  // testoRicerca = il testo scritto nel campo; setTestoRicerca è la funzione che lo cambia
  const [testoRicerca, setTestoRicerca] = useState('')
  // navigate = "naviga": la funzione che porta a un'altra pagina
  const navigate = useNavigate()

  // gestisciInvio = "gestisci l'invio": parte quando premi il pulsante o invio
  function gestisciInvio(evento) {
    // preventDefault = "impedisci il comportamento normale": il modulo non ricarica la pagina
    evento.preventDefault()

    // trim = "taglia": toglie gli spazi all'inizio e alla fine
    const nomeCitta = testoRicerca.trim()

    // Se il campo è vuoto, non fa niente
    if (nomeCitta === '') {
      return
    }

    // Va alla pagina della città. encodeURIComponent rende il nome sicuro nell'indirizzo (spazi, accenti)
    navigate(`/citta/${encodeURIComponent(nomeCitta)}`)
    // Svuota il campo
    setTestoRicerca('')
  }

  // form = modulo; role="search" dice ai lettori di schermo che è una ricerca; onSubmit = "all'invio"
  return (
    <form className="d-flex" role="search" onSubmit={gestisciInvio}>
      {/* label = "etichetta": nascosta alla vista, letta dai lettori di schermo */}
      <label htmlFor="ricerca-citta" className="visually-hidden">
        Cerca una città
      </label>
      {/* value = il testo mostrato; onChange = "al cambiamento": salva ciò che scrivi; placeholder = testo di esempio */}
      <input
        id="ricerca-citta"
        type="search"
        className="form-control me-2"
        placeholder="Cerca una città"
        value={testoRicerca}
        onChange={(evento) => setTestoRicerca(evento.target.value)}
      />
      {/* Pulsante che invia il modulo */}
      <button type="submit" className="btn btn-primary">
        Cerca
      </button>
    </form>
  )
}

export default SearchBar
