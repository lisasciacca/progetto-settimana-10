import { useEffect, useState } from 'react'
import { getAirQuality, getCityPhoto, getCoordinates, getCurrentWeather, getForecast } from '../services/api.js'

// Carica tutti i dati di una città. Restituisce { status, data } dove status è:
// 'loading' (in corso), 'success' (dati pronti), 'notfound' (città inesistente), 'error' (errore di rete o API)
function useWeather(cityName) {
  // Il risultato ricorda a quale città appartiene: se non coincide con quella richiesta, stiamo ancora caricando
  const [result, setResult] = useState({ cityName: null, status: 'loading', data: null })

  useEffect(() => {
    // Evita di usare la risposta di una ricerca vecchia se nel frattempo la città è cambiata
    let ignore = false

    async function loadCity() {
      try {
        const city = await getCoordinates(cityName)

        if (!city) {
          if (!ignore) setResult({ cityName, status: 'notfound', data: null })
          return
        }

        // Meteo e previsioni sono indispensabili; qualità dell'aria e foto no, se falliscono diventano null
        const [current, forecast, air, photo] = await Promise.all([
          getCurrentWeather(city.lat, city.lon),
          getForecast(city.lat, city.lon),
          getAirQuality(city.lat, city.lon).catch(() => null),
          getCityPhoto(city.name).catch(() => null),
        ])

        if (!ignore) setResult({ cityName, status: 'success', data: { city, current, forecast, air, photo } })
      } catch {
        if (!ignore) setResult({ cityName, status: 'error', data: null })
      }
    }

    loadCity()

    return () => {
      ignore = true
    }
  }, [cityName])

  if (result.cityName !== cityName) {
    return { status: 'loading', data: null }
  }

  return { status: result.status, data: result.data }
}

export default useWeather
