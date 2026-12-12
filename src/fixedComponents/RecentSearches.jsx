// Link = collegamento che cambia pagina senza ricaricare il sito
import { Link } from 'react-router-dom'

// Ricerche recenti (recent searches): le ultime città cercate, mostrate come "pill" (pulsanti arrotondati).
// ricercheRecenti = l'elenco dei nomi delle città, arriva dal componente che usa questo
function RecentSearches({ ricercheRecenti }) {
  // Se l'elenco è vuoto, non mostra niente
  if (ricercheRecenti.length === 0) {
    return null
  }

  // nav = zona di navigazione; aria-label = nome letto dai lettori di schermo.
  // list-unstyled = lista senza puntini; d-flex flex-wrap gap-2 = pill in riga, che vanno a capo se manca spazio;
  // justify-content-start = allineate a sinistra (mobile); justify-content-md-end = da schermi medi in su allineate a destra
  return (
    <nav aria-label="Ricerche recenti">
      <ul className="list-unstyled d-flex flex-wrap justify-content-start justify-content-md-end gap-2 mb-0">
        {/* map = "per ogni": crea una pill per ogni città. key = etichetta unica che serve a React */}
        {ricercheRecenti.map((nomeCitta) => (
          <li key={nomeCitta}>
            {/* Cliccando la pill si va alla pagina di quella città */}
            <Link to={`/citta/${encodeURIComponent(nomeCitta)}`} className="btn btn-sm btn-outline-light rounded-pill">
              {nomeCitta}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default RecentSearches
