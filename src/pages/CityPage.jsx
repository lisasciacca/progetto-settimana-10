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
import Footer from '../components/Footer.jsx'
import WeatherBackground from '../components/WeatherBackground.jsx'
import { ottieniTipoMeteo } from '../utils/weatherType.js'
// Lo stile della parte bassa della pagina (sfondo e testo in base al tempo)
import './CityPage.css'
import { ottieniColonneOrarie, ottieniProssimiGiorni } from '../utils/forecast.js'

// Pagina di dettaglio della città: mentre carica mostra il sole, se c'è un problema l'errore, altrimenti tutte le sezioni del meteo.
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

  // airQualityIndex = "indice di qualità dell'aria" (da 1 a 5); "?." e "?? null" danno null se manca
  const airQualityIndex = weatherData.airQuality?.list[0].main.aqi ?? null

  // icon = "icona": il codice dell'icona del meteo attuale (es. "01d"); tipo = che tempo fa, momento = giorno o notte
  const icon = weatherData.currentWeather.weather[0].icon
  const { tipo, momento } = ottieniTipoMeteo(icon)

  // In ordine: CitySection = "sezione città" (foto, nome, paese e orologio);
  // WeatherBackground = "sfondo del meteo": lo sfondo animato, solo dietro WeatherSection = "sezione meteo" (meteo di adesso).
  // Poi la parte bassa, con sfondo e testo scelti dal tempo (classe city-page--TIPO-MOMENTO, nel file CSS);
  // flex-grow-1 = riempie lo spazio fino in fondo alla pagina. Dentro: HourlyChart = "grafico orario" (le colonne delle prossime 24 ore),
  // DetailsList = "elenco dei dettagli", Forecast = "previsioni" dei prossimi giorni (i 4 giorni completi),
  // Footer = "piè di pagina" (credito della foto e nome)
  return (
    <>
      <CitySection city={weatherData.city} cityPhoto={weatherData.cityPhoto} />
      <WeatherBackground icon={icon}>
        <WeatherSection currentWeather={weatherData.currentWeather} />
      </WeatherBackground>
      <div className={`city-page city-page--${tipo}-${momento} flex-grow-1`}>
        <HourlyChart colonne={ottieniColonneOrarie(weatherData.previsioniApi, weatherData.currentWeather)} />
        <DetailsList currentWeather={weatherData.currentWeather} airQualityIndex={airQualityIndex} />
        <Forecast nextDays={ottieniProssimiGiorni(weatherData.previsioniApi)} />
        <Footer cityPhoto={weatherData.cityPhoto} />
      </div>
    </>
  )
}

export default CityPage
