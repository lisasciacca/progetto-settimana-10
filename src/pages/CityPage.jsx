// useEffect = "usa effetto"; lazy = "pigro": carica un componente solo quando serve; Suspense = "in attesa": mostra un segnaposto mentre il componente arriva
import { Suspense, lazy, useEffect } from 'react'
// useParams = legge il nome dall'indirizzo; useSearchParams = "usa i parametri di ricerca": legge la parte dopo il "?" (es. ?paese=IT)
import { useParams, useSearchParams } from 'react-router-dom'
import useWeather from '../hooks/useWeather.js'
import Loader from '../fixedComponents/Loader.jsx'
import ErrorMessage from '../fixedComponents/ErrorMessage.jsx'
import CitySection from '../components/CitySection.jsx'
import WeatherSection from '../components/WeatherSection.jsx'
import DetailsList from '../components/DetailsList.jsx'
import Forecast from '../components/Forecast.jsx'
// HourlyChart si carica dopo il resto della pagina (lazy): così il codice di Chart.js, che pesa molto, non rallenta il primo disegno
const HourlyChart = lazy(() => import('../components/HourlyChart.jsx'))
import Footer from '../components/Footer.jsx'
// Lo stile della foto di sfondo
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
  // parametri = quello che c'è dopo il "?" nell'indirizzo; arrivano dai suggerimenti della barra di ricerca (paese e coordinate)
  const [parametri] = useSearchParams()
  const { status, weatherData } = useWeather(cityName, parametri.get('paese'), parametri.get('lat'), parametri.get('lon'))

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

  // In ordine: lo sfondo, cioè la foto della città ferma dietro a tutta la pagina (alt="" e aria-hidden: è solo decorazione;
  // se la foto manca si vede la sfumatura azzurra del sito); poi CitySection = "sezione città" (nome, paese, orologio e, in basso,
  // WeatherSection = "sezione meteo": il meteo di adesso). Poi la parte bassa: flex-grow-1 = riempie lo spazio fino in fondo alla pagina;
  // d-flex flex-column gap-4 pt-4 = sezioni in colonna con lo stesso spazio tra una e l'altra (gap-4 = 1.5rem) e in alto; text-white = testo bianco.
  // Dentro: HourlyChart = "grafico orario" (le colonne delle prossime 24 ore),
  // DetailsList = "elenco dei dettagli", Forecast = "previsioni" dei prossimi giorni (i 4 giorni completi),
  // Footer = "piè di pagina" (credito della foto e nome)
  return (
    <>
      <div className="sfondo-citta" aria-hidden="true">
        {/* srcSet = "elenco delle immagini": la versione piccola (640w = larga 640 px) e quella grande (1280w), il browser sceglie;
            sizes = "dimensioni": sugli schermi stretti (fino a 600px) conta come se l'immagine fosse larga 340px, così sul telefono sceglie la piccola;
            fetchPriority="high" = scaricala per prima; decoding="async" = la decodifica non blocca la pagina */}
        {weatherData.cityPhoto && (
          <img
            src={weatherData.cityPhoto.url}
            srcSet={`${weatherData.cityPhoto.smallUrl} 640w, ${weatherData.cityPhoto.url} 1280w`}
            sizes="(max-width: 600px) 340px, 100vw"
            alt=""
            fetchPriority="high"
            decoding="async"
          />
        )}
      </div>
      <CitySection city={weatherData.city}>
        <WeatherSection currentWeather={weatherData.currentWeather} />
      </CitySection>
      <div className="d-flex flex-column gap-4 pt-4 text-white flex-grow-1">
        {/* Suspense: finché il grafico non è arrivato mostra un riquadro vuoto alto uguale, così le sezioni sotto non saltano */}
        <Suspense fallback={<div className="contenuto-centrato" style={{ minHeight: '17rem' }} />}>
          <HourlyChart colonne={ottieniColonneOrarie(weatherData.previsioniApi, weatherData.currentWeather)} />
        </Suspense>
        <DetailsList currentWeather={weatherData.currentWeather} airQualityIndex={airQualityIndex} />
        <Forecast nextDays={ottieniProssimiGiorni(weatherData.previsioniApi)} />
        <Footer cityPhoto={weatherData.cityPhoto} />
      </div>
    </>
  )
}

export default CityPage
