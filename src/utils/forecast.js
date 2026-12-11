// Funzioni per trasformare la risposta di /forecast (slot da 3 ore) in dati pronti da mostrare.
// Le date e gli orari sono quelli della città (dt + city.timezone), non quelli del PC.

const SLOTS_PER_DAY = 8
const MIDDAY_HOUR = 12

// Data e ora locali della città a partire dal timestamp in secondi
function getCityDate(dt, timezone) {
  return new Date((dt + timezone) * 1000)
}

// Chiave del giorno nel formato AAAA-MM-GG, nell'ora della città
function getDayKey(dt, timezone) {
  return getCityDate(dt, timezone).toISOString().slice(0, 10)
}

// Per l'icona di un giorno usa sempre la versione diurna (es. "04n" diventa "04d")
function toDayIcon(icon) {
  return icon.replace('n', 'd')
}

// Raggruppa gli slot per giorno. Restituisce un array con, per ogni giorno:
// { date, dt, tempMin, tempMax, icon, description, pop, slotsCount }
export function groupForecastByDay(forecast) {
  const timezone = forecast.city.timezone
  const groups = new Map()

  forecast.list.forEach((slot) => {
    const key = getDayKey(slot.dt, timezone)

    if (!groups.has(key)) {
      groups.set(key, [])
    }

    groups.get(key).push(slot)
  })

  return Array.from(groups, ([date, slots]) => {
    // Lo slot più vicino a mezzogiorno rappresenta la giornata (icona e descrizione)
    const midday = slots.reduce((best, slot) => {
      const bestDistance = Math.abs(getCityDate(best.dt, timezone).getUTCHours() - MIDDAY_HOUR)
      const distance = Math.abs(getCityDate(slot.dt, timezone).getUTCHours() - MIDDAY_HOUR)
      return distance < bestDistance ? slot : best
    })

    return {
      date,
      dt: midday.dt,
      tempMin: Math.min(...slots.map((slot) => slot.main.temp_min)),
      tempMax: Math.max(...slots.map((slot) => slot.main.temp_max)),
      icon: toDayIcon(midday.weather[0].icon),
      description: midday.weather[0].description,
      pop: Math.max(...slots.map((slot) => slot.pop ?? 0)),
      slotsCount: slots.length,
    }
  })
}

// I prossimi giorni completi (8 slot): il primo e l'ultimo giorno della risposta di solito sono parziali
export function getNextDays(forecast, count = 4) {
  return groupForecastByDay(forecast)
    .filter((day) => day.slotsCount === SLOTS_PER_DAY)
    .slice(0, count)
}

// Gli slot per il grafico orario: { dt, hour, temp, icon, pop }
export function getHourlySlots(forecast, count = 8) {
  const timezone = forecast.city.timezone

  return forecast.list.slice(0, count).map((slot) => ({
    dt: slot.dt,
    hour: getCityDate(slot.dt, timezone).getUTCHours(),
    temp: slot.main.temp,
    icon: slot.weather[0].icon,
    pop: slot.pop ?? 0,
  }))
}
