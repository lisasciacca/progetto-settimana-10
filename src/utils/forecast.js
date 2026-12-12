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

// Costruisce le colonne del grafico delle ore: "Ora" (il meteo di adesso), le prime numeroFasce fasce da 3 ore
// e, se cadono in mezzo, l'alba e il tramonto. Ogni colonna è
// { tipo, dataTime, orario, icon, temperature, rainProbability }: tipo è 'ora', 'fascia', 'alba' o 'tramonto';
// orario = il testo da mostrare sopra ('Ora' oppure l'ora della città, es. "15:00");
// alba e tramonto non hanno temperatura (null) e quindi non hanno il punto sulla linea
export function ottieniColonneOrarie(previsioniApi, currentWeather, numeroFasce = 8) {
  const timezoneOffset = previsioniApi.city.timezone

  // formatOrario = "formatta l'orario": l'ora della città come testo "HH:MM" (con lo 0 davanti se serve)
  const formatOrario = (dataTime) => {
    const data = getCityDate(dataTime, timezoneOffset)
    const ore = String(data.getUTCHours()).padStart(2, '0')
    const minuti = String(data.getUTCMinutes()).padStart(2, '0')
    return `${ore}:${minuti}`
  }

  // colonnaOra = "colonna dell'ora": il meteo di adesso
  const colonnaOra = {
    tipo: 'ora',
    dataTime: currentWeather.dt,
    orario: 'Ora',
    icon: currentWeather.weather[0].icon,
    temperature: currentWeather.main.temp,
    rainProbability: null,
  }

  // Prende le prime numeroFasce fasce e per ognuna costruisce una colonna
  const colonneFasce = previsioniApi.list.slice(0, numeroFasce).map((fascia) => ({
    tipo: 'fascia',
    dataTime: fascia.dt,
    orario: formatOrario(fascia.dt),
    icon: fascia.weather[0].icon,
    temperature: fascia.main.temp,
    // rainProbability = probabilità di pioggia (da 0 a 1)
    rainProbability: fascia.pop ?? 0,
  }))

  // ultimaFascia = "ultima fascia": dopo di lei il grafico finisce
  const ultimoMomento = colonneFasce[colonneFasce.length - 1].dataTime
  const SECONDI_IN_UN_GIORNO = 86400
  const { sunrise, sunset } = currentWeather.sys

  // L'API dà alba e tramonto solo di oggi: aggiungiamo anche quelli di domani (+ un giorno)
  // e teniamo solo quelli che cadono tra adesso e la fine del grafico
  const colonneSole = [
    { tipo: 'alba', dataTime: sunrise },
    { tipo: 'tramonto', dataTime: sunset },
    { tipo: 'alba', dataTime: sunrise + SECONDI_IN_UN_GIORNO },
    { tipo: 'tramonto', dataTime: sunset + SECONDI_IN_UN_GIORNO },
  ]
    .filter((evento) => evento.dataTime > currentWeather.dt && evento.dataTime <= ultimoMomento)
    .map((evento) => ({
      ...evento,
      orario: formatOrario(evento.dataTime),
      icon: null,
      temperature: null,
      rainProbability: null,
    }))

  // Mette tutto in ordine di tempo: "Ora" per prima, poi fasce, alba e tramonto al loro posto
  return [colonnaOra, ...colonneFasce, ...colonneSole].sort((a, b) => a.dataTime - b.dataTime)
}
