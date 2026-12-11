import { useParams } from 'react-router-dom'
import useWeather from '../hooks/useWeather.js'
import { getHourlySlots, getNextDays } from '../utils/forecast.js'

// Pagina di dettaglio della città. Provvisoria: per ora mostra i dati grezzi, senza grafica.
function CityPage({ defaultCity }) {
  const { nome } = useParams()
  const cityName = nome ?? defaultCity
  const { status, data } = useWeather(cityName)

  if (status === 'loading') {
    return <p>Caricamento...</p>
  }

  if (status === 'notfound') {
    return <p>Città non trovata: {cityName}</p>
  }

  if (status === 'error') {
    return <p>Errore nel caricamento dei dati</p>
  }

  const summary = {
    city: data.city,
    current: data.current,
    nextDays: getNextDays(data.forecast),
    hourly: getHourlySlots(data.forecast),
    airQualityIndex: data.air?.list[0].main.aqi ?? null,
    photo: data.photo,
  }

  return <pre>{JSON.stringify(summary, null, 2)}</pre>
}

export default CityPage
