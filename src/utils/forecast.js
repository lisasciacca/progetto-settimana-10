// Funzioni che trasformano le previsioni di OpenWeatherMap (una fascia ogni 3 ore) in dati pronti da mostrare.
// I giorni e le ore sono quelli della città, non quelli del PC.

// FASCE_PER_GIORNO: un giorno completo ha 8 fasce da 3 ore
const FASCE_PER_GIORNO = 8
// MIDDAY_HOUR = "ora di mezzogiorno": a 12:00
const MIDDAY_HOUR = 12

// (get city date = "ottieni la data della città").
// dataTime = "momento": secondi dal 1970 (il campo dt dell'API). timezoneOffset = "scostamento del fuso orario":
// di quanti secondi la città è avanti rispetto a UTC. Lo scostamento è già sommato: l'ora si legge con i metodi UTC.
function getCityDate(dataTime, timezoneOffset) {
  // * 1000 perché JavaScript conta in millisecondi, mentre dataTime è in secondi
  return new Date((dataTime + timezoneOffset) * 1000)
}

// Restituisce il giorno della città come testo AAAA-MM-GG (get day key = "ottieni la chiave del giorno"),
// usato per raggruppare le fasce
function getDayKey(dataTime, timezoneOffset) {
  return getCityDate(dataTime, timezoneOffset).toISOString().slice(0, 10) //.toISOString() trasforma la data in un testo standard: "2026-12-11T20:00:00.000Z"
}

// Raggruppa le fasce per giorno. Restituisce un array con un oggetto per ogni giorno:
// { date, dataTime, tempMin, tempMax, icon, description, rainProbability, numeroFasce }
// dataTime è la fascia di mezzogiorno, rainProbability la probabilità di pioggia più alta del giorno (da 0 a 1)
// e numeroFasce quante fasce ha il giorno (meno di 8 se il giorno è parziale)
export function raggruppaPrevisioniPerGiorno(previsioniApi) {
  const timezoneOffset = previsioniApi.city.timezone
  //  contenitore di coppie etichetta/valore. giorno → fasce di quel giorno
  const fascePerGiorno = new Map()

  // Per ogni fascia delle previsioni
  previsioniApi.list.forEach((fascia) => {
    // dayKey = "chiave del giorno": il giorno della fascia, per esempio "2026-12-11"
    const dayKey = getDayKey(fascia.dt, timezoneOffset)

    // Se non c'è ancora la scatola di quel giorno, creala vuota
    if (!fascePerGiorno.has(dayKey)) {
      fascePerGiorno.set(dayKey, [])
    }

    // Prendi la scatola di quel giorno e aggiungi la fascia
    fascePerGiorno.get(dayKey).push(fascia)
  })

  // Trasforma la Map in un array: per ogni giorno (date) e le sue fasce, costruisce il riepilogo
  return Array.from(fascePerGiorno, ([date, fasce]) => {
    // Tra le fasce del giorno sceglie quella più vicina alle 12:00: ne prendiamo icona e descrizione.
    // confronta le fasce a due a due e tiene la migliore
    const fasciaDiMezzogiorno = fasce.reduce((fasciaPiuVicina, fasciaCandidata) => {
      // closestDistance = "distanza della più vicina": di quante ore è lontana da mezzogiorno
      const closestDistance = Math.abs(getCityDate(fasciaPiuVicina.dt, timezoneOffset).getUTCHours() - MIDDAY_HOUR)
      // candidateDistance = "distanza della candidata": la stessa cosa per la fascia che sto controllando
      const candidateDistance = Math.abs(getCityDate(fasciaCandidata.dt, timezoneOffset).getUTCHours() - MIDDAY_HOUR)
      // Tiene quella più vicina a mezzogiorno
      return candidateDistance < closestDistance ? fasciaCandidata : fasciaPiuVicina
    })

    return {
      date,
      dataTime: fasciaDiMezzogiorno.dt,
      // tempMin / tempMax = temperatura minima / massima: la più bassa / più alta tra tutte le fasce del giorno
      tempMin: Math.min(...fasce.map((fascia) => fascia.main.temp_min)),
      tempMax: Math.max(...fasce.map((fascia) => fascia.main.temp_max)),
      // icon = icona, description = descrizione del tempo (es. "cielo coperto")
      icon: fasciaDiMezzogiorno.weather[0].icon,
      description: fasciaDiMezzogiorno.weather[0].description,
      // rainProbability = probabilità di pioggia: la più alta del giorno (0 se l'API non la manda)
      rainProbability: Math.max(...fasce.map((fascia) => fascia.pop ?? 0)),
      // numeroFasce = quante fasce ha il giorno
      numeroFasce: fasce.length,
    }
  })
}

// Restituisce i primi daysCount (numero di giorni) giorni completi (8 fasce ciascuno).
// Il primo giorno (oggi) e l'ultimo della risposta sono quasi sempre parziali, quindi vengono scartati
export function ottieniProssimiGiorni(previsioniApi, daysCount = 4) {
  return raggruppaPrevisioniPerGiorno(previsioniApi)
    // filter = tiene solo i giorni con tutte le 8 fasce
    .filter((day) => day.numeroFasce === FASCE_PER_GIORNO)
    // slice = prende solo i primi giorni di daysCount scartando l'eccesso (4)
    .slice(0, daysCount)
}

// Restituisce le prime numeroFasce fasce da 3 ore, per il grafico orario.
// Ogni fascia è { dataTime, hour, temperature, icon, rainProbability }, con hour = ora della città
export function ottieniFasceOrarie(previsioniApi, numeroFasce = 8) {
  const timezoneOffset = previsioniApi.city.timezone

  // Prende le prime numeroFasce fasce e per ognuna costruisce un oggetto semplice
  return previsioniApi.list.slice(0, numeroFasce).map((fascia) => ({
    // dataTime = il momento della fascia
    dataTime: fascia.dt,
    // l'ora della città
    hour: getCityDate(fascia.dt, timezoneOffset).getUTCHours(),
    temperature: fascia.main.temp,
    icon: fascia.weather[0].icon,
    // rainProbability = probabilità di pioggia (da 0 a 1)
    rainProbability: fascia.pop ?? 0,
  }))
}
