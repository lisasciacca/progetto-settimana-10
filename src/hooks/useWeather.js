import { useEffect, useState } from 'react'
import { getAirQuality, getCityPhoto, getCoordinates, getCurrentWeather, getForecast } from '../services/api.js'

// Carica tutti i dati di una città. Restituisce { status, weatherData } dove status è:
// 'loading' (in corso), 'success' (dati pronti), 'notfound' (città inesistente), 'error' (errore di rete o API)
function useWeather(cityName) {
  // Il risultato ricorda a quale città appartiene: se non coincide con quella richiesta, stiamo ancora caricando
  const [weatherState, setWeatherState] = useState({ cityName: null, status: 'loading', weatherData: null })

  useEffect(() => {
    // Evita di usare la risposta di una ricerca vecchia se nel frattempo la città è cambiata
    let isOutdated = false

    async function loadCity() {
      try {
        const city = await getCoordinates(cityName)

        if (!city) {
          if (!isOutdated) setWeatherState({ cityName, status: 'notfound', weatherData: null })
          return
        }

        // Meteo e previsioni sono indispensabili; qualità dell'aria e foto no, se falliscono diventano null
        const [currentWeather, forecast, airQuality, cityPhoto] = await Promise.all([
          getCurrentWeather(city.latitude, city.longitude),
          getForecast(city.latitude, city.longitude),
          getAirQuality(city.latitude, city.longitude).catch(() => null),
          getCityPhoto(city.name).catch(() => null),
        ])

        if (!isOutdated) {
          setWeatherState({
            cityName,
            status: 'success',
            weatherData: { city, currentWeather, forecast, airQuality, cityPhoto },
          })
        }
      } catch {
        if (!isOutdated) setWeatherState({ cityName, status: 'error', weatherData: null })
      }
    }

    loadCity()

    return () => {
      isOutdated = true
    }
  }, [cityName])

  if (weatherState.cityName !== cityName) {
    return { status: 'loading', weatherData: null }
  }

  return { status: weatherState.status, weatherData: weatherState.weatherData }
}

export default useWeather
