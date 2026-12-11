// useParams = "usa i parametri": legge dall'indirizzo la parte variabile (il nome della città)
import { useParams } from 'react-router-dom'
// L'hook che carica tutti i dati meteo di una città
import useWeather from '../hooks/useWeather.js'
// L'indicatore di caricamento (il sole che gira)
import Loader from '../fixedComponents/Loader.jsx'
// Il messaggio d'errore a tutta pagina
import ErrorMessage from '../fixedComponents/ErrorMessage.jsx'
// Le funzioni che preparano i dati delle previsioni
import { ottieniFasceOrarie, ottieniProssimiGiorni } from '../utils/forecast.js'

// Pagina di dettaglio della città. Versione provvisoria: quando i dati sono pronti li mostra grezzi, senza grafica.
// defaultCity = "città predefinita": si usa sulla pagina iniziale, dove l'indirizzo non ha il nome
function CityPage({ defaultCity }) {
  // nome = la parte variabile dell'indirizzo /citta/:nome (es. "Milano")
  const { nome } = useParams()
  // cityName = "nome della città": quello dell'indirizzo, oppure quella predefinita se manca
  const cityName = nome ?? defaultCity
  // status = "stato" del caricamento, weatherData = "dati meteo" (valgono null finché non arrivano)
  const { status, weatherData } = useWeather(cityName)

  // 'loading' = "in caricamento": mostra il sole che gira
  if (status === 'loading') {
    return <Loader />
  }

  // 'notfound' = "non trovata": la città non esiste
  if (status === 'notfound') {
    return <ErrorMessage message="Non abbiamo trovato questa città" />
  }

  // 'error' = "errore": problema di rete o dell'API
  if (status === 'error') {
    return <ErrorMessage message="Qualcosa è andato storto, riprova tra poco" />
  }

  // summary = "riepilogo": raccoglie in un solo oggetto i dati da mostrare
  const summary = {
    // city = "città"
    city: weatherData.city,
    // currentWeather = "meteo attuale"
    currentWeather: weatherData.currentWeather,
    // nextDays = "prossimi giorni": i 4 giorni completi
    nextDays: ottieniProssimiGiorni(weatherData.previsioniApi),
    // hourly = "orario": le fasce da 3 ore per il grafico
    hourly: ottieniFasceOrarie(weatherData.previsioniApi),
    // airQualityIndex = "indice di qualità dell'aria" (da 1 a 5); "?." e "?? null" danno null se manca
    airQualityIndex: weatherData.airQuality?.list[0].main.aqi ?? null,
    // cityPhoto = "foto della città"
    cityPhoto: weatherData.cityPhoto,
  }

  // <pre> mostra il testo così com'è; JSON.stringify trasforma l'oggetto in testo leggibile
  return <pre>{JSON.stringify(summary, null, 2)}</pre>
}

export default CityPage
