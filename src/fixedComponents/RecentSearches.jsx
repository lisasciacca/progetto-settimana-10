// Collegamento che cambia pagina senza ricaricare il sito
import { Link } from 'react-router-dom'

// Le ultime città cercate, mostrate come "pill" (pulsanti arrotondati).
// L'elenco dei nomi delle città arriva dal componente che usa questo
function RecentSearches({ ricercheRecenti }) {
  // Se l'elenco è vuoto, non mostra niente
  if (ricercheRecenti.length === 0) {
    return null
  }

  // Zona di navigazione con un nome letto dai lettori di schermo.
  // Lista senza puntini, con le pill in riga che vanno a capo se manca spazio: allineate a sinistra su mobile e a destra da schermi medi in su
  return (
    <nav aria-label="Ricerche recenti">
      <ul className="list-unstyled d-flex flex-wrap justify-content-start justify-content-md-end gap-2 mb-0">
        {/* Crea una pill per ogni città; la chiave è un'etichetta unica che serve a React */}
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
