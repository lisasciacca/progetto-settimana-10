// Per tenere in memoria un valore (quando cambia, la pagina si aggiorna)
// e per tenere la stessa funzione tra un disegno della pagina e l'altro, invece di ricrearla
import { useCallback, useState } from 'react'

// Il nome con cui l'elenco è salvato nella memoria del browser (localStorage)
const CHIAVE_STORAGE = 'ricercheRecenti'
// Quante città al massimo restano nell'elenco
const MAX_RICERCHE = 4

// Legge l'elenco salvato nella memoria del browser. Se non c'è niente (o è rovinato) restituisce un elenco vuoto
function leggiRicerche() {
  // Se la lettura dà errore, passa alla gestione dell'errore
  try {
    // Il testo salvato con quel nome (oppure null)
    const testoSalvato = localStorage.getItem(CHIAVE_STORAGE)
    // Trasforma il testo salvato di nuovo in una lista
    return testoSalvato ? JSON.parse(testoSalvato) : []
    // Se c'è stato un errore, ricomincia da un elenco vuoto
  } catch {
    return []
  }
}

// Tiene l'elenco delle ultime città cercate. Restituisce l'elenco e la funzione per aggiungere una città
function useRecentSearches() {
  // All'avvio parte dall'elenco salvato (la funzione viene chiamata una volta sola)
  const [ricercheRecenti, setRicercheRecenti] = useState(leggiRicerche)

  // Mette la città in cima all'elenco.
  // La funzione resta sempre la stessa; le parentesi quadre vuote in fondo dicono
  // che non dipende da niente, per questo non usa ricercheRecenti ma ricerchePrecedenti (l'elenco di quel momento)
  const aggiungiRicerca = useCallback((nomeCitta) => {
    setRicercheRecenti((ricerchePrecedenti) => {
      // Toglie la stessa città se c'era già (anche scritta con maiuscole diverse)
      const senzaDoppioni = ricerchePrecedenti.filter((nome) => nome.toLowerCase() !== nomeCitta.toLowerCase())
      // La nuova città per prima, poi le altre; si tengono solo quelle che il massimo consente
      const nuoveRicerche = [nomeCitta, ...senzaDoppioni].slice(0, MAX_RICERCHE)

      // La salva nella memoria del browser, trasformando la lista in testo
      localStorage.setItem(CHIAVE_STORAGE, JSON.stringify(nuoveRicerche))
      // Il valore restituito diventa il nuovo elenco mostrato
      return nuoveRicerche
    })
  }, [])

  return { ricercheRecenti, aggiungiRicerca }
}

export default useRecentSearches
