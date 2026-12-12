// Effetto, stato, caricamento di un componente solo quando serve e segnaposto da mostrare mentre il componente arriva
import { Suspense, lazy, useEffect, useState } from 'react'
// Leggono il nome dall'indirizzo e la parte dopo il "?" (es. ?paese=IT)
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
import {
  formattaGiorno,
  ottieniColonneOrarie,
  ottieniColonneOrarieGiorno,
  ottieniGiornoOggi,
  ottieniMeteoDelGiorno,
  ottieniProssimiGiorni,
  ottieniQualitaAriaGiorno,
} from '../utils/forecast.js'

// Pagina di dettaglio della città: mentre carica mostra il sole, se c'è un problema l'errore, altrimenti tutte le sezioni del meteo.
// La città predefinita si usa sulla pagina iniziale, dove l'indirizzo non ha il nome;
// la funzione per aggiungere la ricerca salva la città tra le ricerche recenti
function CityPage({ defaultCity, aggiungiRicerca }) {
  // La parte variabile dell'indirizzo /citta/:nome (es. "Milano")
  const { nome } = useParams()
  // Il nome dell'indirizzo, oppure quello predefinito se manca
  const cityName = nome ?? defaultCity
  // Lo stato del caricamento e i dati meteo (valgono null finché non arrivano).
  // Quello che c'è dopo il "?" nell'indirizzo arriva dai suggerimenti della barra di ricerca (paese e coordinate)
  const [parametri] = useSearchParams()
  const { status, weatherData } = useWeather(cityName, parametri.get('paese'), parametri.get('lat'), parametri.get('lon'))

  // Il giorno scelto cliccando una card, con la città a cui si riferisce (nome e coordinate); la data è null per "Oggi".
  // Se cambia la città, la scelta non vale più e si torna a "Oggi" (senza bisogno di un effetto)
  const [selezione, setSelezione] = useState({ chiaveCitta: null, date: null })
  const chiaveCitta = `${cityName}|${parametri.get('lat') ?? ''}|${parametri.get('lon') ?? ''}`
  const giornoSelezionato = selezione.chiaveCitta === chiaveCitta ? selezione.date : null

  // Salva il giorno scelto e porta la pagina in alto, dove si vedono i dati che cambiano.
  // Se chi usa il sito ha scelto "meno animazioni" lo scorrimento è immediato
  function selezionaGiorno(date) {
    setSelezione({ chiaveCitta, date })
    const menoAnimazioni = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: menoAnimazioni ? 'auto' : 'smooth' })
  }

  // Quando il caricamento è riuscito salva la città tra le ricerche recenti.
  // Le città inesistenti non arrivano mai qui, quindi non vengono salvate
  useEffect(() => {
    if (status === 'success') {
      aggiungiRicerca(weatherData.city.name)
    }
  }, [status, weatherData, aggiungiRicerca])

  // In caricamento: mostra il sole che gira
  if (status === 'loading') {
    return <Loader />
  }

  // La città non esiste
  if (status === 'notfound') {
    return <ErrorMessage message="Non abbiamo trovato questa città" />
  }

  // Problema di rete o dell'API
  if (status === 'error') {
    return <ErrorMessage message="Qualcosa è andato storto, riprova tra poco" />
  }

  // L'indice di qualità dell'aria (da 1 a 5): vale null se manca
  const airQualityIndex = weatherData.airQuality?.list[0].main.aqi ?? null

  // La card "Oggi", i 4 giorni completi e il giorno cliccato (undefined se è scelto "Oggi", che non è tra i prossimi giorni)
  const giornoOggi = ottieniGiornoOggi(weatherData.previsioniApi, weatherData.currentWeather)
  const prossimiGiorni = ottieniProssimiGiorni(weatherData.previsioniApi)
  const giornoScelto = prossimiGiorni.find((giorno) => giorno.date === giornoSelezionato)

  // Quello che le sezioni mostrano: se è scelto un giorno, i dati di quel giorno (nella stessa forma di quelli di adesso, quindi
  // WeatherSection e DetailsList funzionano uguale); altrimenti il meteo di adesso
  const meteoMostrato = giornoScelto
    ? ottieniMeteoDelGiorno(weatherData.previsioniApi, giornoScelto)
    : weatherData.currentWeather
  const colonneOrarie = giornoScelto
    ? ottieniColonneOrarieGiorno(weatherData.previsioniApi, weatherData.currentWeather, giornoScelto.date)
    : ottieniColonneOrarie(weatherData.previsioniApi, weatherData.currentWeather)
  const qualitaAriaMostrata = giornoScelto
    ? ottieniQualitaAriaGiorno(weatherData.airQualityForecast, weatherData.previsioniApi, giornoScelto.date)
    : airQualityIndex

  // In ordine: lo sfondo, cioè la foto della città ferma dietro a tutta la pagina (ignorata dai lettori di schermo: è solo decorazione;
  // se la foto manca si vede la sfumatura azzurra del sito); poi la sezione in alto della città (nome, paese, orologio e, in basso,
  // il meteo di adesso). Poi la parte bassa: riempie lo spazio fino in fondo alla pagina, con le sezioni in colonna,
  // lo stesso spazio tra una e l'altra e il testo bianco.
  // Dentro: il grafico orario (le colonne delle prossime 24 ore), l'elenco dei dettagli,
  // le previsioni dei prossimi giorni (i 4 giorni completi) e il piè di pagina (credito della foto e nome)
  return (
    <>
      <div className="sfondo-citta" aria-hidden="true">
        {/* Le immagini disponibili: la versione piccola (larga 640 px) e quella grande (1280 px), il browser sceglie;
            sugli schermi stretti (fino a 600px) conta come se l'immagine fosse larga 340px, così sul telefono sceglie la piccola;
            la foto si scarica per prima e la decodifica non blocca la pagina */}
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
        {/* Se è scelto un giorno, una riga sopra la barra dice quale (e che i valori sono quelli di metà giornata) */}
        {giornoScelto && (
          <p className="titolo-con-ombra fs-5 mb-2">Previsioni di {formattaGiorno(giornoScelto.date)} · valori di metà giornata</p>
        )}
        <WeatherSection currentWeather={meteoMostrato} />
      </CitySection>
      <div className="d-flex flex-column gap-4 pt-4 text-white flex-grow-1">
        {/* Finché il grafico non è arrivato mostra un riquadro vuoto alto uguale, così le sezioni sotto non saltano */}
        <Suspense fallback={<div className="contenuto-centrato" style={{ minHeight: '17rem' }} />}>
          <HourlyChart colonne={colonneOrarie} titolo={giornoScelto ? 'Ore del giorno' : 'Prossime ore'} />
        </Suspense>
        <DetailsList currentWeather={meteoMostrato} airQualityIndex={qualitaAriaMostrata} />
        <Forecast
          giornoOggi={giornoOggi}
          nextDays={prossimiGiorni}
          giornoSelezionato={giornoSelezionato}
          alSelezionare={selezionaGiorno}
        />
        <Footer cityPhoto={weatherData.cityPhoto} />
      </div>
    </>
  )
}

export default CityPage
