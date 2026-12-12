import { useEffect, useState } from 'react'
import { getAirQuality, getAirQualityForecast, getCityPhoto, ottieniCoordinate, getCurrentWeather, ottieniPrevisioni } from '../services/api.js'

// Carica tutti i dati di una città. Restituisce { status, weatherData } (stato e dati meteo).
// Se arrivano anche paese, latitudine e longitudine (città scelta dai suggerimenti) usa quelli, così le città con lo stesso nome
// non si confondono; altrimenti cerca la città per nome.
// status può essere: 'loading' (caricamento in corso), 'success' (dati pronti), 'notfound' (la città non esiste)
// oppure 'error' (errore di rete o dell'API). weatherData contiene { city, currentWeather, previsioniApi, airQuality, airQualityForecast, cityPhoto }
// quando status è 'success', altrimenti è null.
function useWeather(cityName, paese, latitudine, longitudine) {
  // weatherState = "stato del meteo"; setWeatherState è la funzione che lo cambia.
  // Salva anche il nome della città a cui si riferisce: se è diverso da quello richiesto ora,
  // i dati sono vecchi e stiamo ancora caricando la nuova città.
  // chiave = "chiave": nome e coordinate insieme, così due città con lo stesso nome ma coordinate diverse sono diverse
  const chiave = `${cityName}|${latitudine ?? ''}|${longitudine ?? ''}`
  const [weatherState, setWeatherState] = useState({ chiave: null, status: 'loading', weatherData: null })

  // Questo codice parte quando cityName cambia
  useEffect(() => {
    // isOutdated = "è obsoleta": diventa true quando la città cambia,
    // serve a ignorare le risposte di una ricerca ormai vecchia
    let isOutdated = false

    // loadCity = "carica la città"
    async function loadCity() {
      // try = "prova": se qualcosa va storto, il codice salta al catch più in basso
      try {
        // Se ci sono le coordinate (scelta da un suggerimento) le usa; altrimenti cerca la città per nome e ottiene nome e coordinate
        // (await = aspetta la risposta). Number = "numero": trasforma il testo dell'indirizzo in numero
        const city =
          latitudine && longitudine
            ? { name: cityName, latitude: Number(latitudine), longitude: Number(longitudine), country: paese }
            : await ottieniCoordinate(cityName)

        // Se la città non esiste: salva lo stato 'notfound' ed esce
        if (!city) {
          if (!isOutdated) setWeatherState({ chiave, status: 'notfound', weatherData: null })
          return
        }

        // Meteo attuale e previsioni sono indispensabili: se falliscono si va in errore.
        // La qualità dell'aria (di adesso e le previsioni dei prossimi giorni) è facoltativa: se fallisce vale null e la pagina funziona lo stesso.
        // Promise.all = "tutte le promesse": fa le 4 richieste insieme e aspetta che finiscano tutte.
        // La foto NON si aspetta qui: la pagina compare subito e la foto arriva dopo (vedi più sotto)
        const [currentWeather, previsioniApi, airQuality, airQualityForecast] = await Promise.all([
          getCurrentWeather(city.latitude, city.longitude),
          ottieniPrevisioni(city.latitude, city.longitude),
          getAirQuality(city.latitude, city.longitude).catch(() => null),
          getAirQualityForecast(city.latitude, city.longitude).catch(() => null),
        ])

        // Se la città non è cambiata nel frattempo, salva i dati con stato 'success' (successo), per ora senza foto (cityPhoto: null)
        if (!isOutdated) {
          setWeatherState({
            chiave,
            status: 'success',
            weatherData: { city, currentWeather, previsioniApi, airQuality, airQualityForecast, cityPhoto: null },
          })
        }

        // Foto della città: facoltativa, si cerca dopo aver mostrato la pagina; se fallisce resta null.
        // cityPhoto = "foto della città"; quando arriva si aggiunge ai dati, ma solo se siamo ancora sulla stessa città
        const cityPhoto = await getCityPhoto(city.name, city.country).catch(() => null)
        if (!isOutdated && cityPhoto) {
          setWeatherState((statoPrecedente) =>
            statoPrecedente.chiave === chiave && statoPrecedente.weatherData
              ? { ...statoPrecedente, weatherData: { ...statoPrecedente.weatherData, cityPhoto } }
              : statoPrecedente,
          )
        }
      } catch {
        if (!isOutdated) setWeatherState({ chiave, status: 'error', weatherData: null })
      }
    }

    // Avvia il caricamento
    loadCity()

    // Questa funzione parte quando la città cambia o la pagina si chiude: segna la ricerca come vecchia
    return () => {
      isOutdated = true
    }
  }, [chiave, cityName, paese, latitudine, longitudine])

  // Se i dati salvati sono di un'altra città, stiamo ancora caricando quella nuova
  if (weatherState.chiave !== chiave) {
    return { status: 'loading', weatherData: null }
  }

  // Altrimenti restituisce stato e dati salvati
  return { status: weatherState.status, weatherData: weatherState.weatherData }
}

export default useWeather
