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

// SECONDI_IN_UN_GIORNO = quanti secondi dura un giorno; GIORNI_DI_PREVISIONE = quanti giorni dopo oggi può arrivare il grafico
const SECONDI_IN_UN_GIORNO = 86400
const GIORNI_DI_PREVISIONE = 5

// Restituisce una funzione che trasforma un momento (dataTime) nell'ora della città come testo "HH:MM" (con lo 0 davanti se serve)
// (crea formattatore orario = "crea il formattatore dell'orario")
function creaFormattatoreOrario(timezoneOffset) {
  return (dataTime) => {
    const data = getCityDate(dataTime, timezoneOffset)
    const ore = String(data.getUTCHours()).padStart(2, '0')
    const minuti = String(data.getUTCMinutes()).padStart(2, '0')
    return `${ore}:${minuti}`
  }
}

// Costruisce la colonna di una fascia da 3 ore (la fascia è un elemento di previsioniApi.list)
function creaColonnaFascia(fascia, formatOrario) {
  return {
    tipo: 'fascia',
    dataTime: fascia.dt,
    orario: formatOrario(fascia.dt),
    icon: fascia.weather[0].icon,
    temperature: fascia.main.temp,
    // rainProbability = probabilità di pioggia (da 0 a 1)
    rainProbability: fascia.pop ?? 0,
  }
}

// Costruisce le colonne di alba e tramonto che cadono dopo "dopoQuando" e fino a "finoA" (compreso).
// L'API dà alba e tramonto solo di oggi: per i giorni dopo aggiungiamo 1, 2, 3... giorni (cambiano di pochi minuti)
function creaColonneSole(currentWeather, dopoQuando, finoA, formatOrario) {
  const { sunrise, sunset } = currentWeather.sys
  const eventi = []

  for (let giorniDopo = 0; giorniDopo <= GIORNI_DI_PREVISIONE; giorniDopo++) {
    eventi.push({ tipo: 'alba', dataTime: sunrise + giorniDopo * SECONDI_IN_UN_GIORNO })
    eventi.push({ tipo: 'tramonto', dataTime: sunset + giorniDopo * SECONDI_IN_UN_GIORNO })
  }

  return eventi
    .filter((evento) => evento.dataTime > dopoQuando && evento.dataTime <= finoA)
    .map((evento) => ({
      ...evento,
      orario: formatOrario(evento.dataTime),
      icon: null,
      temperature: null,
      rainProbability: null,
    }))
}

// Costruisce le colonne del grafico delle ore: "Ora" (il meteo di adesso), le prime numeroFasce fasce da 3 ore
// e, se cadono in mezzo, l'alba e il tramonto. Ogni colonna è
// { tipo, dataTime, orario, icon, temperature, rainProbability }: tipo è 'ora', 'fascia', 'alba' o 'tramonto';
// orario = il testo da mostrare sopra ('Ora' oppure l'ora della città, es. "15:00");
// alba e tramonto non hanno temperatura (null) e quindi non hanno il punto sulla linea
export function ottieniColonneOrarie(previsioniApi, currentWeather, numeroFasce = 8) {
  const formatOrario = creaFormattatoreOrario(previsioniApi.city.timezone)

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
  const colonneFasce = previsioniApi.list.slice(0, numeroFasce).map((fascia) => creaColonnaFascia(fascia, formatOrario))

  // ultimoMomento = dopo di lui il grafico finisce; alba e tramonto si tengono solo tra adesso e la fine del grafico
  const ultimoMomento = colonneFasce[colonneFasce.length - 1].dataTime
  const colonneSole = creaColonneSole(currentWeather, currentWeather.dt, ultimoMomento, formatOrario)

  // Mette tutto in ordine di tempo: "Ora" per prima, poi fasce, alba e tramonto al loro posto
  return [colonnaOra, ...colonneFasce, ...colonneSole].sort((a, b) => a.dataTime - b.dataTime)
}

// Colonne del grafico per un giorno scelto (date = "AAAA-MM-GG"): le fasce di quel giorno, con alba e tramonto al loro posto.
// Non c'è la colonna "Ora", perché non è il giorno di adesso
export function ottieniColonneOrarieGiorno(previsioniApi, currentWeather, date) {
  const timezoneOffset = previsioniApi.city.timezone
  const formatOrario = creaFormattatoreOrario(timezoneOffset)

  const fasceDelGiorno = previsioniApi.list.filter((fascia) => getDayKey(fascia.dt, timezoneOffset) === date)
  const colonneFasce = fasceDelGiorno.map((fascia) => creaColonnaFascia(fascia, formatOrario))
  const primoMomento = fasceDelGiorno[0].dt
  const ultimoMomento = fasceDelGiorno[fasceDelGiorno.length - 1].dt
  // primoMomento - 1 = il tramonto o l'alba proprio alla prima fascia entrano comunque
  const colonneSole = creaColonneSole(currentWeather, primoMomento - 1, ultimoMomento, formatOrario)

  return [...colonneFasce, ...colonneSole].sort((a, b) => a.dataTime - b.dataTime)
}

// La card "Oggi": icona e descrizione di adesso; minima e massima tra il meteo di adesso e le fasce che restano di oggi;
// probabilità di pioggia più alta delle fasce di oggi. Ha la stessa forma dei giorni di ottieniProssimiGiorni
export function ottieniGiornoOggi(previsioniApi, currentWeather) {
  const chiaveOggi = getDayKey(currentWeather.dt, previsioniApi.city.timezone)
  const fasceDiOggi = raggruppaPrevisioniPerGiorno(previsioniApi).find((giorno) => giorno.date === chiaveOggi)

  return {
    date: chiaveOggi,
    dataTime: currentWeather.dt,
    tempMin: Math.min(currentWeather.main.temp_min, fasceDiOggi?.tempMin ?? Infinity),
    tempMax: Math.max(currentWeather.main.temp_max, fasceDiOggi?.tempMax ?? -Infinity),
    icon: currentWeather.weather[0].icon,
    description: currentWeather.weather[0].description,
    rainProbability: fasceDiOggi?.rainProbability ?? 0,
  }
}

// Il meteo di un giorno scelto, nella stessa forma del meteo attuale (così le sezioni funzionano senza cambiare):
// è la fascia di metà giornata, con la minima e la massima di tutto il giorno. giorno = un elemento di ottieniProssimiGiorni
export function ottieniMeteoDelGiorno(previsioniApi, giorno) {
  const fasciaDiMezzogiorno = previsioniApi.list.find((fascia) => fascia.dt === giorno.dataTime)

  return {
    ...fasciaDiMezzogiorno,
    main: { ...fasciaDiMezzogiorno.main, temp_min: giorno.tempMin, temp_max: giorno.tempMax },
  }
}

// L'indice di qualità dell'aria (da 1 a 5) di un giorno scelto, preso all'ora più vicina a mezzogiorno,
// oppure null se le previsioni non arrivano fino a quel giorno. qualitaAriaPrevisioni = la risposta dell'API (o null)
export function ottieniQualitaAriaGiorno(qualitaAriaPrevisioni, previsioniApi, date) {
  const timezoneOffset = previsioniApi.city.timezone
  const oreDelGiorno = (qualitaAriaPrevisioni?.list ?? []).filter((ora) => getDayKey(ora.dt, timezoneOffset) === date)

  if (oreDelGiorno.length === 0) {
    return null
  }

  // Tra le ore del giorno tiene quella più vicina a mezzogiorno
  const oraDiMezzogiorno = oreDelGiorno.reduce((oraPiuVicina, oraCandidata) => {
    const distanzaPiuVicina = Math.abs(getCityDate(oraPiuVicina.dt, timezoneOffset).getUTCHours() - MIDDAY_HOUR)
    const distanzaCandidata = Math.abs(getCityDate(oraCandidata.dt, timezoneOffset).getUTCHours() - MIDDAY_HOUR)
    return distanzaCandidata < distanzaPiuVicina ? oraCandidata : oraPiuVicina
  })

  return oraDiMezzogiorno.main.aqi
}

// Il giorno come testo, es. "sabato 13 dicembre" (date = "AAAA-MM-GG").
// Si aggiunge T12:00:00Z (mezzogiorno UTC) e timeZone: 'UTC' così il giorno non cambia per via del fuso orario del PC
export function formattaGiorno(date) {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString('it-IT', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  })
}
