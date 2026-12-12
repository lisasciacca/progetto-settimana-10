// L'immagine giusta per il codice dell'icona (es. "01d")
import { ottieniIconaMeteo } from '../utils/weatherIcons.js'
// Lo stile della barra di vetro
import './WeatherSection.css'

// Barra di vetro del meteo di adesso, sta in basso sulla foto: temperatura, icona, descrizione, minima, massima e percepita.
// currentWeather = "meteo attuale": la risposta di OpenWeatherMap per il momento presente
function WeatherSection({ currentWeather }) {
  // main = i valori principali (le temperature); weather[0] = la descrizione del tempo (la prima dell'elenco)
  const { main, weather } = currentWeather
  // icon = "icona": il codice dell'immagine (es. "01d" = sole di giorno); description = "descrizione" (es. "cielo sereno")
  const { icon, description } = weather[0]

  // descrizioneMaiuscola = la descrizione con la prima lettera maiuscola: charAt(0) = "carattere in posizione 0" (la prima lettera),
  // toUpperCase = "in maiuscolo", slice(1) = "il resto del testo dalla seconda lettera". Esempio: "nubi sparse" diventa "Nubi sparse"
  const descrizioneMaiuscola = description.charAt(0).toUpperCase() + description.slice(1)

  // Math.round = "arrotonda": 12.4 diventa 12, 12.6 diventa 13
  const temperatura = Math.round(main.temp)
  const temperaturaMinima = Math.round(main.temp_min)
  const temperaturaMassima = Math.round(main.temp_max)
  const temperaturaPercepita = Math.round(main.feels_like)

  // section = sezione; vetro = la barra di vetro scuro (nel file index.css); d-flex flex-wrap align-items-center = icona e testi in riga,
  // allineati in verticale, e su schermi stretti vanno a capo; gap-3 = spazio tra gli elementi;
  // rounded-4 = angoli arrotondati; px-3 py-2 = spazio interno
  return (
    <section className="vetro d-flex flex-wrap align-items-center gap-3 rounded-4 px-3 py-2">
      {/* Icona del tempo (Meteocons); alt="" = vuoto, perché la descrizione
          è già scritta qui accanto e lo screen reader non deve leggerla due volte */}
      <img src={ottieniIconaMeteo(icon)} alt="" width="64" height="64" />
      {/* Temperatura attuale in grande */}
      <p className="display-4 fw-normal m-0">{temperatura}°</p>
      {/* Descrizione del tempo */}
      <p className="fs-5 m-0">{descrizioneMaiuscola}</p>
      {/* Minima, massima e percepita di oggi; ms-auto = "margine a sinistra automatico", le spinge a destra */}
      <p className="weather-bar-stat ms-auto m-0">
        Min {temperaturaMinima}° · Max {temperaturaMassima}° · Percepita {temperaturaPercepita}°
      </p>
    </section>
  )
}

export default WeatherSection
