// NOMI_DIREZIONI = le 8 direzioni da cui può soffiare il vento, in ordine, ogni 45 gradi (0° = Nord, 90° = Est...)
const NOMI_DIREZIONI = ['Nord', 'Nord-Est', 'Est', 'Sud-Est', 'Sud', 'Sud-Ovest', 'Ovest', 'Nord-Ovest']

// NOMI_QUALITA_ARIA = i nomi dell'indice di qualità dell'aria: l'indice 1 è "Buona", il 5 è "Pessima".
// Il primo posto è vuoto perché l'indice parte da 1 e le posizioni dell'elenco partono da 0
const NOMI_QUALITA_ARIA = ['', 'Buona', 'Discreta', 'Moderata', 'Scadente', 'Pessima']

// Elenco dei dettagli del meteo di adesso: vento, umidità, pressione, visibilità, nuvolosità, qualità dell'aria.
// currentWeather = "meteo attuale", airQualityIndex = "indice di qualità dell'aria" (da 1 a 5, oppure null se manca)
function DetailsList({ currentWeather, airQualityIndex }) {
  // main = umidità e pressione; wind = vento; clouds = nuvole; visibility = visibilità (in metri)
  const { main, wind, clouds, visibility } = currentWeather

  // La velocità arriva in metri al secondo: x 3,6 diventa km/h (es. 5 m/s x 3,6 = 18 km/h)
  const ventoKmh = Math.round(wind.speed * 3.6)
  // wind.deg = da dove soffia il vento, in gradi (es. 315). Diviso 45 dà la posizione nell'elenco (315 / 45 = 7).
  // % 8 = "resto della divisione per 8": 360° (= 8) torna a 0, cioè Nord
  const direzioneVento = NOMI_DIREZIONI[Math.round(wind.deg / 45) % 8]
  // La visibilità arriva in metri: diviso 1000 diventa km (es. 10000 m = 10 km)
  const visibilitaKm = Math.round(visibility / 1000)

  // ul = elenco puntato (senza punti: list-unstyled); ogni li = una riga, con l'etichetta a sinistra e il valore a destra
  // (d-flex justify-content-between = uno a un'estremità e l'altro all'estremità opposta)
  return (
    <ul className="list-unstyled px-4">
      <li className="d-flex justify-content-between">
        <span>Vento</span>
        <span>
          {ventoKmh} km/h da {direzioneVento}
        </span>
      </li>
      <li className="d-flex justify-content-between">
        <span>Umidità</span>
        <span>{main.humidity}%</span>
      </li>
      <li className="d-flex justify-content-between">
        <span>Pressione</span>
        <span>{main.pressure} hPa</span>
      </li>
      <li className="d-flex justify-content-between">
        <span>Visibilità</span>
        <span>{visibilitaKm} km</span>
      </li>
      <li className="d-flex justify-content-between">
        <span>Nuvolosità</span>
        <span>{clouds.all}%</span>
      </li>
      {/* La riga della qualità dell'aria si mostra solo se il dato c'è ("&&" = "e": se è null non mostra niente) */}
      {airQualityIndex && (
        <li className="d-flex justify-content-between">
          <span>Qualità dell&apos;aria</span>
          <span>{NOMI_QUALITA_ARIA[airQualityIndex]}</span>
        </li>
      )}
    </ul>
  )
}

export default DetailsList
