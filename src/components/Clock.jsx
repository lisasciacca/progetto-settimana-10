import { useEffect, useState } from 'react'

// Orologio: mostra ora e data del computer di chi usa il sito e si aggiorna ogni secondo
function Clock() {
  // Data e ora attuali, con la funzione che le aggiorna.
  // Si scrive () => new Date() (una funzione) così la data viene presa una volta sola, al primo caricamento
  const [adesso, setAdesso] = useState(() => new Date())

  // Parte una volta sola, quando l'orologio appare
  useEffect(() => {
    // Ogni secondo ripete la funzione e aggiorna l'ora
    const timerId = setInterval(() => setAdesso(new Date()), 1000)
    // La funzione restituita parte quando l'orologio sparisce e ferma il timer
    return () => clearInterval(timerId)
  }, [])

  // L'ora, es. "19:15:42"
  const ora = adesso.toLocaleTimeString('it-IT')
  // La data: giorno della settimana, giorno e mese; es. "venerdì 11 dicembre"
  const data = adesso.toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' })

  // <time> è il tag per ora e date
  return (
    <time dateTime={adesso.toISOString()} className="d-block text-end">
      <span className="d-block fs-1 fw-semibold">{ora}</span>
      <span className="d-block">{data}</span>
    </time>
  )
}

export default Clock
