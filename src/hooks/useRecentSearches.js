// useState = "usa stato": tiene in memoria un valore; quando cambia, la pagina si aggiorna
// useCallback = "usa richiamo": tiene la stessa funzione tra un disegno della pagina e l'altro, invece di ricrearla
import { useCallback, useState } from 'react'

// CHIAVE_STORAGE = il nome con cui l'elenco è salvato nella memoria del browser (localStorage)
const CHIAVE_STORAGE = 'ricercheRecenti'
// MAX_RICERCHE = quante città al massimo restano nell'elenco
const MAX_RICERCHE = 5

// Legge l'elenco salvato nella memoria del browser. Se non c'è niente (o è rovinato) restituisce un elenco vuoto
function leggiRicerche() {
  // try = "prova": se la lettura dà errore, salta al catch
  try {
    // getItem = "prendi l'elemento": il testo salvato con quel nome (oppure null)
    const testoSalvato = localStorage.getItem(CHIAVE_STORAGE)
    // JSON.parse = "interpreta il JSON": trasforma il testo salvato di nuovo in una lista
    return testoSalvato ? JSON.parse(testoSalvato) : []
    // catch = "cattura": se c'è stato un errore, ricomincia da un elenco vuoto
  } catch {
    return []
  }
}

// Tiene l'elenco delle ultime città cercate (ricerche recenti). Restituisce:
// ricercheRecenti = l'elenco; aggiungiRicerca = la funzione per aggiungere una città
function useRecentSearches() {
  // useState(leggiRicerche): all'avvio parte dall'elenco salvato (la funzione viene chiamata una volta sola)
  const [ricercheRecenti, setRicercheRecenti] = useState(leggiRicerche)

  // aggiungiRicerca = "aggiungi ricerca": mette la città in cima all'elenco.
  // Dentro useCallback la funzione resta sempre la stessa; le parentesi quadre vuote [] in fondo dicono
  // che non dipende da niente, per questo non usa ricercheRecenti ma ricerchePrecedenti (l'elenco di quel momento)
  const aggiungiRicerca = useCallback((nomeCitta) => {
    setRicercheRecenti((ricerchePrecedenti) => {
      // filter = "filtra": toglie la stessa città se c'era già (anche scritta con maiuscole diverse)
      const senzaDoppioni = ricerchePrecedenti.filter((nome) => nome.toLowerCase() !== nomeCitta.toLowerCase())
      // [nomeCitta, ...senzaDoppioni] = la nuova città per prima, poi le altre; slice tiene solo le prime MAX_RICERCHE
      const nuoveRicerche = [nomeCitta, ...senzaDoppioni].slice(0, MAX_RICERCHE)

      // La salva nella memoria del browser (JSON.stringify = trasforma la lista in testo)
      localStorage.setItem(CHIAVE_STORAGE, JSON.stringify(nuoveRicerche))
      // Il valore restituito diventa il nuovo elenco mostrato
      return nuoveRicerche
    })
  }, [])

  return { ricercheRecenti, aggiungiRicerca }
}

export default useRecentSearches
