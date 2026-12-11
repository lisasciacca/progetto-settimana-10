import { useParams } from 'react-router-dom'
import useWeather from '../hooks/useWeather.js'
import Loader from '../fixedComponents/Loader.jsx'
import ErrorMessage from '../fixedComponents/ErrorMessage.jsx'
import { getHourlySlots, getNextDays } from '../utils/forecast.js'

// Pagina di dettaglio della città. Provvisoria: per ora mostra i dati grezzi, senza grafica.
function CityPage({ defaultCity }) {
  const { nome } = useParams()
  const cityName = nome ?? defaultCity
  const { status, weatherData } = useWeather(cityName)

  if (status === 'loading') {
    return <Loader />
  }

  if (status === 'notfound') {
    return <ErrorMessage message="Non abbiamo trovato questa città" />
  }

  if (status === 'error') {
    return <ErrorMessage message="Qualcosa è andato storto, riprova tra poco" />
  }

  const summary = {
    city: weatherData.city,
    currentWeather: weatherData.currentWeather,
    nextDays: getNextDays(weatherData.forecast),
    hourly: getHourlySlots(weatherData.forecast),
    airQualityIndex: weatherData.airQuality?.list[0].main.aqi ?? null,
    cityPhoto: weatherData.cityPhoto,
  }

  return <pre>{JSON.stringify(summary, null, 2)}</pre>
}

export default CityPage
