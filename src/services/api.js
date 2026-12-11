// Funzioni per chiamare le API di OpenWeatherMap (meteo) e di Pixabay (foto della città).

const OPENWEATHER_KEY = import.meta.env.VITE_OWM_KEY
const PIXABAY_KEY = import.meta.env.VITE_PIXABAY_KEY

const OPENWEATHER_URL = 'https://api.openweathermap.org'

// Fa la richiesta all'indirizzo dato e restituisce la risposta già convertita da JSON.
// Se il server risponde con un errore (response.ok è false) lancia un errore
async function fetchJson(url) {
  const response = await fetch(url)

  if (!response.ok) {
    throw new Error(`Errore ${response.status} durante la richiesta`)
  }

  return response.json()
}

// Cerca una città per nome (Geocoding). Restituisce { name, latitude, longitude, country }
// oppure null se non esiste nessuna città con quel nome. cityName = "nome della città"
export async function ottieniCoordinate(cityName) {
  // encoded = "codificato": rende il nome sicuro da inserire in un indirizzo (spazi e accenti)
  const encodedCityName = encodeURIComponent(cityName)
  // matchingCities = "città corrispondenti": l'elenco delle città trovate
  const matchingCities = await fetchJson(
    `${OPENWEATHER_URL}/geo/1.0/direct?q=${encodedCityName}&limit=1&appid=${OPENWEATHER_KEY}`,
  )

  // Se l'elenco è vuoto, la città non esiste
  if (matchingCities.length === 0) {
    return null
  }

  // firstCity = "prima città": la prima dell'elenco
  const firstCity = matchingCities[0]

  return {
    // Usa il nome in italiano se c'è (es. "Roma"), altrimenti quello originale
    name: firstCity.local_names?.it ?? firstCity.name,
    latitude: firstCity.lat,
    longitude: firstCity.lon,
    country: firstCity.country,
  }
}

// Meteo attuale della località con le coordinate date, in gradi Celsius e in italiano
export function getCurrentWeather(latitude, longitude) {
  return fetchJson(
    `${OPENWEATHER_URL}/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&lang=it&appid=${OPENWEATHER_KEY}`,
  )
}

// Previsioni dei prossimi 5 giorni, divise in fasce da 3 ore, in gradi Celsius e in italiano
export function ottieniPrevisioni(latitude, longitude) {
  return fetchJson(
    `${OPENWEATHER_URL}/data/2.5/forecast?lat=${latitude}&lon=${longitude}&units=metric&lang=it&appid=${OPENWEATHER_KEY}`,
  )
}

// Qualità dell'aria attuale (air quality). L'indice va da 1 (buona) a 5 (molto scarsa)
export function getAirQuality(latitude, longitude) {
  return fetchJson(
    `${OPENWEATHER_URL}/data/2.5/air_pollution?lat=${latitude}&lon=${longitude}&appid=${OPENWEATHER_KEY}`,
  )
}

// Cerca su Pixabay una foto della città (city photo). Restituisce la prima trovata come
// { url, author, pageUrl } (pageUrl serve per citare l'autore) oppure null se non ce ne sono
export async function getCityPhoto(cityName) {
  // encodedSearchText = "testo di ricerca codificato": per esempio "Roma city"
  const encodedSearchText = encodeURIComponent(`${cityName} city`)
  // searchResults = "risultati della ricerca"
  const searchResults = await fetchJson(
    `https://pixabay.com/api/?key=${PIXABAY_KEY}&q=${encodedSearchText}&image_type=photo&orientation=horizontal&per_page=5&safesearch=true`,
  )

  // hits = "risultati trovati": se non ce ne sono, non c'è nessuna foto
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
