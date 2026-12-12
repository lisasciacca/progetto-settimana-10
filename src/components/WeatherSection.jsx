// L'immagine giusta per il codice dell'icona (es. "01d")
import { ottieniIconaMeteo } from '../utils/weatherIcons.js'
// Lo stile della barra di vetro
import './WeatherSection.css'

// Barra di vetro del meteo di adesso, sta in basso sulla foto: temperatura, icona, descrizione, minima, massima e percepita.
// currentWeather è la risposta di OpenWeatherMap per il momento presente
function WeatherSection({ currentWeather }) {
  // I valori principali (le temperature) e la descrizione del tempo (la prima dell'elenco)
  const { main, weather } = currentWeather
  // Il codice dell'immagine (es. "01d" = sole di giorno) e la descrizione (es. "cielo sereno")
  const { icon, description } = weather[0]

  // La descrizione con la prima lettera maiuscola: si prende la prima lettera, la si mette in maiuscolo e si aggiunge il resto del testo.
  // Esempio: "nubi sparse" diventa "Nubi sparse"
  const descrizioneMaiuscola = description.charAt(0).toUpperCase() + description.slice(1)

  // Le temperature arrotondate: 12.4 diventa 12, 12.6 diventa 13
  const temperatura = Math.round(main.temp)
  const temperaturaMinima = Math.round(main.temp_min)
  const temperaturaMassima = Math.round(main.temp_max)
  const temperaturaPercepita = Math.round(main.feels_like)

  // La barra è di vetro scuro (stile nel file index.css) ed è larga quanto il suo contenuto (non a tutta larghezza);
  // icona e testi stanno in riga, allineati in verticale, e su schermi stretti vanno a capo
  return (
    <section className="vetro d-inline-flex flex-wrap align-items-center gap-3 rounded-4 px-4 py-3">
      {/* Icona del tempo (Meteocons); l'alt è vuoto perché la descrizione
          è già scritta qui accanto e lo screen reader non deve leggerla due volte */}
      <img src={ottieniIconaMeteo(icon)} alt="" width="64" height="64" />
      {/* Temperatura attuale in grande */}
      <p className="display-4 fw-normal m-0">{temperatura}°</p>
      {/* Descrizione del tempo (sopra) e minima, massima e percepita di oggi (sotto), una sopra l'altra */}
      <div>
        <p className="fs-5 m-0">{descrizioneMaiuscola}</p>
        <p className="weather-bar-stat m-0">
          Min {temperaturaMinima}° · Max {temperaturaMassima}° · Percepita {temperaturaPercepita}°
        </p>
      </div>
    </section>
  )
}

export default WeatherSection
