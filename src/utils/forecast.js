// Funzioni per trasformare la risposta di /forecast (slot da 3 ore) in dati pronti da mostrare.
// Le date e gli orari sono quelli della città (dt + city.timezone), non quelli del PC.

const SLOTS_PER_DAY = 8
const MIDDAY_HOUR = 12

// Data e ora locali della città a partire dal timestamp in secondi
function getCityDate(dataTime, timezoneOffset) {
  return new Date((dataTime + timezoneOffset) * 1000)
}

// Chiave del giorno nel formato AAAA-MM-GG, nell'ora della città
function getDayKey(dataTime, timezoneOffset) {
  return getCityDate(dataTime, timezoneOffset).toISOString().slice(0, 10)
}

// Per l'icona di un giorno usa sempre la versione diurna (es. "04n" diventa "04d")
function toDayIcon(icon) {
  return icon.replace('n', 'd')
}

// Raggruppa gli slot per giorno. Restituisce un array con, per ogni giorno:
// { date, dataTime, tempMin, tempMax, icon, description, rainProbability, slotsCount }
export function groupForecastByDay(forecast) {
  const timezoneOffset = forecast.city.timezone
  const slotsByDay = new Map()

  forecast.list.forEach((slot) => {
    const dayKey = getDayKey(slot.dt, timezoneOffset)

    if (!slotsByDay.has(dayKey)) {
      slotsByDay.set(dayKey, [])
    }

    slotsByDay.get(dayKey).push(slot)
  })

  return Array.from(slotsByDay, ([date, slots]) => {
    // Lo slot più vicino a mezzogiorno rappresenta la giornata (icona e descrizione)
    const middaySlot = slots.reduce((closestSlot, candidateSlot) => {
      const closestDistance = Math.abs(getCityDate(closestSlot.dt, timezoneOffset).getUTCHours() - MIDDAY_HOUR)
      const candidateDistance = Math.abs(getCityDate(candidateSlot.dt, timezoneOffset).getUTCHours() - MIDDAY_HOUR)
      return candidateDistance < closestDistance ? candidateSlot : closestSlot
    })

    return {
      date,
      dataTime: middaySlot.dt,
      tempMin: Math.min(...slots.map((slot) => slot.main.temp_min)),
      tempMax: Math.max(...slots.map((slot) => slot.main.temp_max)),
      icon: toDayIcon(middaySlot.weather[0].icon),
      description: middaySlot.weather[0].description,
      rainProbability: Math.max(...slots.map((slot) => slot.pop ?? 0)),
      slotsCount: slots.length,
    }
  })
}

// I prossimi giorni completi (8 slot): il primo e l'ultimo giorno della risposta di solito sono parziali
export function getNextDays(forecast, daysCount = 4) {
  return groupForecastByDay(forecast)
    .filter((day) => day.slotsCount === SLOTS_PER_DAY)
    .slice(0, daysCount)
}

// Gli slot per il grafico orario: { dataTime, hour, temperature, icon, rainProbability }
export function getHourlySlots(forecast, slotsCount = 8) {
  const timezoneOffset = forecast.city.timezone

  return forecast.list.slice(0, slotsCount).map((slot) => ({
    dataTime: slot.dt,
    hour: getCityDate(slot.dt, timezoneOffset).getUTCHours(),
    temperature: slot.main.temp,
    icon: slot.weather[0].icon,
    rainProbability: slot.pop ?? 0,
  }))
}
