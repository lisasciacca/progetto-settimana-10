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
// oppure null se non esiste nessuna città con quel nome.
export async function ottieniCoordinate(cityName) {
  // Rende il nome sicuro da inserire in un indirizzo (spazi e accenti)
  const encodedCityName = encodeURIComponent(cityName)
  // L'elenco delle città trovate
  const matchingCities = await fetchJson(
    `${OPENWEATHER_URL}/geo/1.0/direct?q=${encodedCityName}&limit=1&appid=${OPENWEATHER_KEY}`,
  )

  // Se l'elenco è vuoto, la città non esiste
  if (matchingCities.length === 0) {
    return null
  }

  // La prima dell'elenco
  const firstCity = matchingCities[0]

  return {
    // Usa il nome in italiano se c'è (es. "Roma"), altrimenti quello originale
    name: firstCity.local_names?.it ?? firstCity.name,
    latitude: firstCity.lat,
    longitude: firstCity.lon,
    country: firstCity.country,
  }
}

// Cerca fino a 5 città con quel nome (Geocoding) per i suggerimenti della barra di ricerca.
// Restituisce un elenco di { nome, regione, paese, latitudine, longitudine }
export async function cercaSuggerimentiCitta(testo) {
  // Le città trovate (al massimo 5)
  const elencoCitta = await fetchJson(
    `${OPENWEATHER_URL}/geo/1.0/direct?q=${encodeURIComponent(testo)}&limit=5&appid=${OPENWEATHER_KEY}`,
  )

  // Per ogni città tiene solo i dati che servono (nome in italiano se c'è, regione e paese)
  return elencoCitta.map((citta) => ({
    nome: citta.local_names?.it ?? citta.name,
    regione: citta.state,
    paese: citta.country,
    latitudine: citta.lat,
    longitudine: citta.lon,
  }))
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

// Qualità dell'aria attuale. L'indice va da 1 (buona) a 5 (molto scarsa)
export function getAirQuality(latitude, longitude) {
  return fetchJson(
    `${OPENWEATHER_URL}/data/2.5/air_pollution?lat=${latitude}&lon=${longitude}&appid=${OPENWEATHER_KEY}`,
  )
}

// Previsioni della qualità dell'aria (una per ogni ora dei prossimi giorni): servono quando si sceglie un giorno futuro.
// Ogni voce ha il momento (dt) e l'indice da 1 (buona) a 5 (molto scarsa)
export function getAirQualityForecast(latitude, longitude) {
  return fetchJson(
    `${OPENWEATHER_URL}/data/2.5/air_pollution/forecast?lat=${latitude}&lon=${longitude}&appid=${OPENWEATHER_KEY}`,
  )
}

// Cerca su Pixabay le foto per un testo e restituisce l'elenco dei risultati (fino a 20).
// Pixabay scarta le foto larghe meno di 1280 pixel, così lo sfondo non risulta sgranato.
async function cercaFotoPixabay(searchText) {
  // Il testo di ricerca codificato: per esempio "Roma Italy"
  const encodedSearchText = encodeURIComponent(searchText)
  const searchResults = await fetchJson(
    `https://pixabay.com/api/?key=${PIXABAY_KEY}&q=${encodedSearchText}&image_type=photo&orientation=horizontal&min_width=1280&per_page=20&safesearch=true`,
  )

  return searchResults.hits
}

// Rende un testo minuscolo e senza accenti, per confrontare i nomi (es. "Vinné" diventa "vinne").
// normalize('NFD') separa le lettere dagli accenti, il replace toglie gli accenti
function normalizzaTesto(testo) {
  return testo.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
}

// Dal risultato di Pixabay costruisce la foto che usiamo: { url, smallUrl, author, pageUrl }
// (la versione grande è da 1280 px, quella piccola da 640 px per gli schermi stretti; l'indirizzo della pagina serve per citare l'autore)
function creaFoto(risultato) {
  return {
    url: risultato.largeImageURL,
    smallUrl: risultato.webformatURL,
    author: risultato.user,
    pageUrl: risultato.pageURL,
  }
}

// Cerca una foto della città, dati il nome e il codice del paese (es. "IT").
// 1) cerca "città + paese" e prende la prima foto che ha il nome della città tra i tag;
// 2) se non c'è, prende la prima foto del paese; 3) se non c'è niente, restituisce null (si vede la sfumatura azzurra)
export async function getCityPhoto(cityName, countryCode) {
  // Trasforma il codice in nome del paese in inglese (es. "IT" diventa "Italy")
  const countryName = new Intl.DisplayNames(['en'], { type: 'region' }).of(countryCode)

  const cityPhotos = await cercaFotoPixabay(`${cityName} ${countryName}`)
  // Le etichette della foto, scritte da chi l'ha caricata (es. "amsterdam, canal, houses")
  const rightPhoto = cityPhotos.find((photo) => normalizzaTesto(photo.tags).includes(normalizzaTesto(cityName)))
  if (rightPhoto) {
    return creaFoto(rightPhoto)
  }

  const countryPhotos = await cercaFotoPixabay(`${countryName} cityscape`)
  if (countryPhotos.length === 0) {
    return null
  }

  return creaFoto(countryPhotos[0])
}
