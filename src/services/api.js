// Funzioni per le chiamate alle API: OpenWeatherMap (meteo) e Pixabay (foto della città)

const OPENWEATHER_KEY = import.meta.env.VITE_OWM_KEY
const PIXABAY_KEY = import.meta.env.VITE_PIXABAY_KEY

const OPENWEATHER_URL = 'https://api.openweathermap.org'

// Fa la richiesta e restituisce il JSON; se la risposta non è ok lancia un errore
async function fetchJson(url) {
  const response = await fetch(url)

  if (!response.ok) {
    throw new Error(`Errore ${response.status} durante la richiesta`)
  }

  return response.json()
}

// Cerca una città per nome. Restituisce { name, latitude, longitude, country } oppure null se non esiste
export async function getCoordinates(cityName) {
  const encodedCityName = encodeURIComponent(cityName)
  const matchingCities = await fetchJson(
    `${OPENWEATHER_URL}/geo/1.0/direct?q=${encodedCityName}&limit=1&appid=${OPENWEATHER_KEY}`,
  )

  if (matchingCities.length === 0) {
    return null
  }

  const firstCity = matchingCities[0]

  return {
    // Se esiste, usa il nome in italiano
    name: firstCity.local_names?.it ?? firstCity.name,
    latitude: firstCity.lat,
    longitude: firstCity.lon,
    country: firstCity.country,
  }
}

// Meteo attuale
export function getCurrentWeather(latitude, longitude) {
  return fetchJson(
    `${OPENWEATHER_URL}/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&lang=it&appid=${OPENWEATHER_KEY}`,
  )
}

// Previsioni a 5 giorni, in slot da 3 ore
export function getForecast(latitude, longitude) {
  return fetchJson(
    `${OPENWEATHER_URL}/data/2.5/forecast?lat=${latitude}&lon=${longitude}&units=metric&lang=it&appid=${OPENWEATHER_KEY}`,
  )
}

// Qualità dell'aria (indice da 1 a 5)
export function getAirQuality(latitude, longitude) {
  return fetchJson(
    `${OPENWEATHER_URL}/data/2.5/air_pollution?lat=${latitude}&lon=${longitude}&appid=${OPENWEATHER_KEY}`,
  )
}

// Foto della città da Pixabay. Restituisce { url, author, pageUrl } oppure null se non ce ne sono
export async function getCityPhoto(cityName) {
  const encodedSearchText = encodeURIComponent(`${cityName} city`)
  const searchResults = await fetchJson(
    `https://pixabay.com/api/?key=${PIXABAY_KEY}&q=${encodedSearchText}&image_type=photo&orientation=horizontal&per_page=5&safesearch=true`,
  )

  if (searchResults.hits.length === 0) {
    return null
  }

  const firstPhoto = searchResults.hits[0]

  return {
    url: firstPhoto.largeImageURL,
    author: firstPhoto.user,
    pageUrl: firstPhoto.pageURL,
  }
}
