// useState = "usa stato": tiene in memoria un valore; quando cambia, la pagina si aggiorna
// useEffect = "usa effetto": esegue del codice dopo che la pagina è stata mostrata (qui: cerca i suggerimenti)
import { useEffect, useState } from 'react'
// useNavigate = "usa navigazione": dà una funzione per andare a un'altra pagina
import { useNavigate } from 'react-router-dom'
// cercaSuggerimentiCitta = "cerca suggerimenti di città": chiede a OpenWeatherMap le città che corrispondono al testo
import { cercaSuggerimentiCitta } from '../services/api.js'

// Quante lettere servono prima di cercare i suggerimenti, e quanti millisecondi aspettare dopo l'ultima lettera scritta
const LETTERE_MINIME = 3
const ATTESA_MILLISECONDI = 400

// Barra di ricerca (search bar): un campo di testo e un pulsante per cercare una città, con un menu di suggerimenti mentre scrivi.
function SearchBar() {
  const [testoRicerca, setTestoRicerca] = useState('')
  // suggerimenti = le città trovate per il testo scritto; menuAperto = "menu aperto": se l'elenco è visibile;
  // indiceAttivo = "posizione attiva": quale suggerimento è evidenziato con le frecce (-1 = nessuno)
  const [suggerimenti, setSuggerimenti] = useState([])
  const [menuAperto, setMenuAperto] = useState(false)
  const [indiceAttivo, setIndiceAttivo] = useState(-1)
  const navigate = useNavigate()

  // Ogni volta che cambia il testo, dopo una breve attesa (il "debounce": così non chiediamo a ogni lettera) cerca i suggerimenti
  useEffect(() => {
    const testoPulito = testoRicerca.trim()

    // Con poche lettere non cerca niente
    if (testoPulito.length < LETTERE_MINIME) {
      return
    }

    // annullata = se il testo cambia prima della risposta, la risposta vecchia viene ignorata
    let annullata = false
    const timer = setTimeout(async () => {
      try {
        const risultati = await cercaSuggerimentiCitta(testoPulito)
        if (!annullata) {
          setSuggerimenti(risultati)
        }
      } catch {
        // Se la richiesta fallisce non mostriamo suggerimenti (la ricerca normale funziona lo stesso)
        if (!annullata) {
          setSuggerimenti([])
        }
      }
    }, ATTESA_MILLISECONDI)

    // Pulizia: se il testo cambia, ferma il timer e ignora la risposta in arrivo
    return () => {
      annullata = true
      clearTimeout(timer)
    }
  }, [testoRicerca])

  // Con poche lettere l'elenco non si mostra, anche se ci sono suggerimenti vecchi in memoria
  const suggerimentiVisibili = testoRicerca.trim().length >= LETTERE_MINIME ? suggerimenti : []
  const mostraMenu = menuAperto && suggerimentiVisibili.length > 0

  // vaiAllaCitta = "vai alla città": apre la pagina della città, svuota il campo e chiude il menu.
  // suggerimento = la città scelta dall'elenco (se c'è): le sue coordinate vanno nell'indirizzo, così non si confonde con una città dallo stesso nome
  function vaiAllaCitta(nomeCitta, suggerimento) {
    // Va alla pagina della città. encodeURIComponent rende il nome sicuro nell'indirizzo (spazi, accenti)
    let indirizzo = `/citta/${encodeURIComponent(nomeCitta)}`

    // URLSearchParams = "parametri di ricerca": costruisce la parte dopo il "?" (es. ?paese=IT&lat=41.7&lon=12.3)
    if (suggerimento) {
      const parametri = new URLSearchParams({
        paese: suggerimento.paese,
        lat: suggerimento.latitudine,
        lon: suggerimento.longitudine,
      })
      indirizzo += `?${parametri}`
    }

    navigate(indirizzo)
    setTestoRicerca('')
    setMenuAperto(false)
    setIndiceAttivo(-1)
  }

  // gestisciInvio = "gestisci l'invio": parte quando premi il pulsante o invio
  function gestisciInvio(evento) {
    evento.preventDefault()

    // Se hai evidenziato un suggerimento con le frecce, va a quella città
    if (mostraMenu && indiceAttivo >= 0) {
      vaiAllaCitta(suggerimentiVisibili[indiceAttivo].nome, suggerimentiVisibili[indiceAttivo])
      return
    }

    const nomeCitta = testoRicerca.trim()

    if (nomeCitta === '') {
      return
    }

    vaiAllaCitta(nomeCitta)
  }

  // gestisciTasti = "gestisci i tasti": frecce su/giù per scegliere un suggerimento, Esc per chiudere il menu
  function gestisciTasti(evento) {
    if (evento.key === 'Escape') {
      setMenuAperto(false)
      setIndiceAttivo(-1)
      return
    }

    if (!mostraMenu) {
      return
    }

    if (evento.key === 'ArrowDown') {
      // preventDefault = "impedisci il comportamento normale" (qui: il cursore che salta a fine testo)
      evento.preventDefault()
      setIndiceAttivo((indice) => (indice + 1) % suggerimentiVisibili.length)
    } else if (evento.key === 'ArrowUp') {
      evento.preventDefault()
      setIndiceAttivo((indice) => (indice <= 0 ? suggerimentiVisibili.length - 1 : indice - 1))
    }
  }

  // Quando il focus esce da tutta la barra (campo e menu) il menu si chiude; relatedTarget = "elemento che riceve il focus"
  function gestisciUscita(evento) {
    if (!evento.currentTarget.contains(evento.relatedTarget)) {
      setMenuAperto(false)
      setIndiceAttivo(-1)
    }
  }

  return (
    // position-relative = il menu dei suggerimenti si posiziona rispetto a questo modulo; ricerca-modulo = su mobile sta a destra (stile in Header.css)
    <form className="ricerca-modulo d-flex position-relative" role="search" onSubmit={gestisciInvio} onBlur={gestisciUscita}>
      {/* label = "etichetta": nascosta alla vista, letta dai lettori di schermo */}
      <label htmlFor="ricerca-citta" className="visually-hidden">
        Cerca una città
      </label>
      {/* ricerca-campo rounded-pill = campo di vetro con gli angoli completamente arrotondati (stile nel file Header.css);
          value = il testo mostrato; onChange = "al cambiamento": salva ciò che scrivi e apre il menu; placeholder = testo di esempio.
          role="combobox" e gli attributi aria-* dicono ai lettori di schermo che c'è un elenco di suggerimenti e quale è evidenziato;
          autoComplete="off" = spegne i suggerimenti del browser, ci sono i nostri */}
      <input
        id="ricerca-citta"
        type="search"
        className="ricerca-campo rounded-pill me-2"
        placeholder="Cerca una città"
        autoComplete="off"
        role="combobox"
        aria-expanded={mostraMenu}
        aria-controls="ricerca-suggerimenti"
        aria-autocomplete="list"
        aria-activedescendant={mostraMenu && indiceAttivo >= 0 ? `suggerimento-${indiceAttivo}` : undefined}
        value={testoRicerca}
        onChange={(evento) => {
          setTestoRicerca(evento.target.value)
          setMenuAperto(true)
          setIndiceAttivo(-1)
        }}
        onKeyDown={gestisciTasti}
      />
      {/* Pulsante che invia il modulo: ricerca-pulsante = pulsante di vetro (stile nel file Header.css).
          Dentro c'è la lente d'ingrandimento (icona di Bootstrap Icons): aria-label = "etichetta" letta dai lettori di schermo,
          perché senza testo non saprebbero cos'è; aria-hidden = l'icona in sé viene ignorata; fill="currentColor" = prende il colore del testo */}
      <button type="submit" className="ricerca-pulsante rounded-pill" aria-label="Cerca">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" focusable="false">
          <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
        </svg>
      </button>
      {/* Elenco dei suggerimenti: compare sotto il campo solo se ci sono città trovate.
          onMouseDown con preventDefault = cliccando una voce il campo non perde il focus, così il click funziona */}
      {mostraMenu && (
        <ul id="ricerca-suggerimenti" role="listbox" className="ricerca-suggerimenti list-unstyled">
          {suggerimentiVisibili.map((citta, indice) => (
            <li
              key={`${citta.latitudine},${citta.longitudine}`}
              id={`suggerimento-${indice}`}
              role="option"
              aria-selected={indice === indiceAttivo}
              className="ricerca-suggerimento"
              onMouseDown={(evento) => evento.preventDefault()}
              onClick={() => vaiAllaCitta(citta.nome, citta)}
            >
              {/* Esempio: "Dragona, Lazio (IT)"; la regione c'è solo per alcune città */}
              {citta.nome}
              {citta.regione ? `, ${citta.regione}` : ''} ({citta.paese})
            </li>
          ))}
        </ul>
      )}
    </form>
  )
}

export default SearchBar
