// Funzioni per le chiamate alle API: OpenWeatherMap (meteo) e Pixabay (foto della città)

const OWM_KEY = import.meta.env.VITE_OWM_KEY
const PIXABAY_KEY = import.meta.env.VITE_PIXABAY_KEY

const OWM_URL = 'https://api.openweathermap.org'

// Fa la richiesta e restituisce il JSON; se la risposta non è ok lancia un errore
async function fetchJson(url) {
  const response = await fetch(url)

  if (!response.ok) {
    throw new Error(`Errore ${response.status} durante la richiesta`)
  }

  return response.json()
}

// Cerca una città per nome. Restituisce { name, lat, lon, country } oppure null se non esiste
export async function getCoordinates(cityName) {
  const query = encodeURIComponent(cityName)
  const data = await fetchJson(`${OWM_URL}/geo/1.0/direct?q=${query}&limit=1&appid=${OWM_KEY}`)

  if (data.length === 0) {
    return null
  }

  const city = data[0]

  return {
    // Se esiste, usa il nome in italiano
    name: city.local_names?.it ?? city.name,
    lat: city.lat,
    lon: city.lon,
    country: city.country,
  }
}

// Meteo attuale
export function getCurrentWeather(lat, lon) {
  return fetchJson(`${OWM_URL}/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&lang=it&appid=${OWM_KEY}`)
}

// Previsioni a 5 giorni, in slot da 3 ore
export function getForecast(lat, lon) {
  return fetchJson(`${OWM_URL}/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&lang=it&appid=${OWM_KEY}`)
}

// Qualità dell'aria (indice da 1 a 5)
export function getAirQuality(lat, lon) {
  return fetchJson(`${OWM_URL}/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${OWM_KEY}`)
}

// Foto della città da Pixabay. Restituisce { url, author, pageUrl } oppure null se non ce ne sono
export async function getCityPhoto(cityName) {
  const query = encodeURIComponent(`${cityName} city`)
  const data = await fetchJson(
    `https://pixabay.com/api/?key=${PIXABAY_KEY}&q=${query}&image_type=photo&orientation=horizontal&per_page=5&safesearch=true`,
  )

  if (data.hits.length === 0) {
    return null
  }

  const photo = data.hits[0]

  return {
    url: photo.largeImageURL,
    author: photo.user,
    pageUrl: photo.pageURL,
  }
}
