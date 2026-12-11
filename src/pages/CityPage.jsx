import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import useWeather from '../hooks/useWeather.js'
import Loader from '../fixedComponents/Loader.jsx'
import ErrorMessage from '../fixedComponents/ErrorMessage.jsx'
import CitySection from '../components/CitySection.jsx'
import WeatherSection from '../components/WeatherSection.jsx'
import DetailsList from '../components/DetailsList.jsx'
import Forecast from '../components/Forecast.jsx'
import HourlyChart from '../components/HourlyChart.jsx'
import WeatherBackground from '../components/WeatherBackground.jsx'
import { ottieniFasceOrarie, ottieniProssimiGiorni } from '../utils/forecast.js'

// Pagina di dettaglio della città. Versione provvisoria: quando i dati sono pronti li mostra grezzi, senza grafica.
// defaultCity = "città predefinita": si usa sulla pagina iniziale, dove l'indirizzo non ha il nome
// aggiungiRicerca = la funzione che salva la città tra le ricerche recenti
function CityPage({ defaultCity, aggiungiRicerca }) {
  // nome = la parte variabile dell'indirizzo /citta/:nome (es. "Milano")
  const { nome } = useParams()
  // cityName =  quello dell'indirizzo, oppure quella predefinita se manca
  const cityName = nome ?? defaultCity
  // status = "stato" del caricamento, weatherData = "dati meteo" (valgono null finché non arrivano)
  const { status, weatherData } = useWeather(cityName)

  // useEffect = "usa effetto": quando il caricamento è riuscito ('success') salva la città tra le ricerche recenti.
  // Le città inesistenti non arrivano mai qui, quindi non vengono salvate
  useEffect(() => {
    if (status === 'success') {
      aggiungiRicerca(weatherData.city.name)
    }
  }, [status, weatherData, aggiungiRicerca])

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
    city: weatherData.city,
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

  // CitySection = "sezione città" (foto, nome e paese), WeatherSection = "sezione meteo" (meteo di adesso), DetailsList = "elenco dei dettagli", Forecast = "previsioni" dei prossimi giorni, HourlyChart = "grafico orario".
  // WeatherBackground = "sfondo del meteo": avvolge tutto e sceglie lo sfondo dal codice dell'icona (es. "01d"); sotto, provvisoriamente, i dati grezzi:
  // <pre> mostra il testo così com'è; JSON.stringify trasforma l'oggetto in testo leggibile
  return (
    <WeatherBackground icon={weatherData.currentWeather.weather[0].icon}>
      <CitySection city={weatherData.city} cityPhoto={weatherData.cityPhoto} />
      <WeatherSection currentWeather={weatherData.currentWeather} />
      <DetailsList currentWeather={weatherData.currentWeather} airQualityIndex={summary.airQualityIndex} />
      <Forecast nextDays={summary.nextDays} />
      <HourlyChart hourly={summary.hourly} />
      <pre>{JSON.stringify(summary, null, 2)}</pre>
    </WeatherBackground>
  )
}

export default CityPage
