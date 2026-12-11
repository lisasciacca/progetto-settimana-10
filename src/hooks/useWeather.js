// useEffect = "usa effetto": esegue del codice quando la pagina si apre o cambia qualcosa
// useState = "usa stato": tiene in memoria un valore che, quando cambia, aggiorna la pagina
import { useEffect, useState } from 'react'
// Le funzioni che chiamano le API
import { getAirQuality, getCityPhoto, ottieniCoordinate, getCurrentWeather, ottieniPrevisioni } from '../services/api.js'

// Carica tutti i dati di una città. Restituisce { status, weatherData } (stato e dati meteo).
// status può essere: 'loading' (caricamento in corso), 'success' (dati pronti), 'notfound' (la città non esiste)
// oppure 'error' (errore di rete o dell'API). weatherData contiene { city, currentWeather, previsioniApi, airQuality, cityPhoto }
// quando status è 'success', altrimenti è null.
// cityName = "nome della città"
function useWeather(cityName) {
  // weatherState = "stato del meteo"; setWeatherState è la funzione che lo cambia.
  // Salva anche il nome della città a cui si riferisce: se è diverso da quello richiesto ora,
  // i dati sono vecchi e stiamo ancora caricando la nuova città
  const [weatherState, setWeatherState] = useState({ cityName: null, status: 'loading', weatherData: null })

  // Questo codice parte quando cityName cambia (le parentesi quadre in fondo)
  useEffect(() => {
    // isOutdated = "è obsoleta": diventa true quando la città cambia,
    // serve a ignorare le risposte di una ricerca ormai vecchia
    let isOutdated = false

    // loadCity = "carica la città"
    async function loadCity() {
      // try = "prova": se qualcosa va storto, il codice salta al catch più in basso
      try {
        // Cerca la città per nome e ottiene nome e coordinate (await = aspetta la risposta)
        const city = await ottieniCoordinate(cityName)

        // Se la città non esiste: salva lo stato 'notfound' ed esce
        if (!city) {
          if (!isOutdated) setWeatherState({ cityName, status: 'notfound', weatherData: null })
          return
        }

        // Meteo attuale e previsioni sono indispensabili: se falliscono si va in errore.
        // Qualità dell'aria e foto sono facoltative: se falliscono valgono null e la pagina funziona lo stesso.
        // Promise.all = "tutte le promesse": fa le 4 richieste insieme e aspetta che finiscano tutte.
        // latitude = latitudine, longitude = longitudine
        const [currentWeather, previsioniApi, airQuality, cityPhoto] = await Promise.all([
          getCurrentWeather(city.latitude, city.longitude),
          ottieniPrevisioni(city.latitude, city.longitude),
          getAirQuality(city.latitude, city.longitude).catch(() => null),
          getCityPhoto(city.name).catch(() => null),
        ])

        // Se la città non è cambiata nel frattempo, salva i dati con stato 'success' (successo)
        if (!isOutdated) {
          setWeatherState({
            cityName,
            status: 'success',
            weatherData: { city, currentWeather, previsioniApi, airQuality, cityPhoto },
          })
        }
        // catch = "cattura": qui arriva se una richiesta indispensabile è fallita
      } catch {
        if (!isOutdated) setWeatherState({ cityName, status: 'error', weatherData: null })
      }
    }

    // Avvia il caricamento
    loadCity()

    // Questa funzione parte quando la città cambia o la pagina si chiude: segna la ricerca come vecchia
    return () => {
      isOutdated = true
    }
  }, [cityName])

  // Se i dati salvati sono di un'altra città, stiamo ancora caricando quella nuova
  if (weatherState.cityName !== cityName) {
    return { status: 'loading', weatherData: null }
  }

  // Altrimenti restituisce stato e dati salvati
  return { status: weatherState.status, weatherData: weatherState.weatherData }
}

export default useWeather
