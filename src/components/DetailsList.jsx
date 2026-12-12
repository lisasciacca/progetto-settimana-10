// Stile dell'elenco (le due colonne)
import './DetailsList.css'

// NOMI_DIREZIONI = le 8 direzioni da cui può soffiare il vento, in ordine, ogni 45 gradi (0° = Nord, 90° = Est...)
const NOMI_DIREZIONI = ['Nord', 'Nord-Est', 'Est', 'Sud-Est', 'Sud', 'Sud-Ovest', 'Ovest', 'Nord-Ovest']

// NOMI_QUALITA_ARIA = i nomi dell'indice di qualità dell'aria: l'indice 1 è "Buona", il 5 è "Pessima".
// Il primo posto è vuoto perché l'indice parte da 1 e le posizioni dell'elenco partono da 0
const NOMI_QUALITA_ARIA = ['', 'Buona', 'Discreta', 'Moderata', 'Scadente', 'Pessima']

// ICONE = i disegni delle icone (da Bootstrap Icons, licenza MIT). Ogni icona è fatta di una o più linee (path).
// Il nome a sinistra (es. "vento") è quello che si usa in Riga
const ICONE = {
  // wind
  vento: (
    <>
      <path d="M12.5 2A2.5 2.5 0 0 0 10 4.5a.5.5 0 0 1-1 0A3.5 3.5 0 1 1 12.5 8H.5a.5.5 0 0 1 0-1h12a2.5 2.5 0 0 0 0-5m-7 1a1 1 0 0 0-1 1 .5.5 0 0 1-1 0 2 2 0 1 1 2 2h-5a.5.5 0 0 1 0-1h5a1 1 0 0 0 0-2M0 9.5A.5.5 0 0 1 .5 9h10.042a3 3 0 1 1-3 3 .5.5 0 0 1 1 0 2 2 0 1 0 2-2H.5a.5.5 0 0 1-.5-.5" />
    </>
  ),
  // droplet
  umidita: (
    <>
      <path fillRule="evenodd" d="M7.21.8C7.69.295 8 0 8 0q.164.544.371 1.038c.812 1.946 2.073 3.35 3.197 4.6C12.878 7.096 14 8.345 14 10a6 6 0 0 1-12 0C2 6.668 5.58 2.517 7.21.8m.413 1.021A31 31 0 0 0 5.794 3.99c-.726.95-1.436 2.008-1.96 3.07C3.304 8.133 3 9.138 3 10a5 5 0 0 0 10 0c0-1.201-.796-2.157-2.181-3.7l-.03-.032C9.75 5.11 8.5 3.72 7.623 1.82z" />
      <path fillRule="evenodd" d="M4.553 7.776c.82-1.641 1.717-2.753 2.093-3.13l.708.708c-.29.29-1.128 1.311-1.907 2.87z" />
    </>
  ),
  // speedometer2
  pressione: (
    <>
      <path d="M8 4a.5.5 0 0 1 .5.5V6a.5.5 0 0 1-1 0V4.5A.5.5 0 0 1 8 4M3.732 5.732a.5.5 0 0 1 .707 0l.915.914a.5.5 0 1 1-.708.708l-.914-.915a.5.5 0 0 1 0-.707M2 10a.5.5 0 0 1 .5-.5h1.586a.5.5 0 0 1 0 1H2.5A.5.5 0 0 1 2 10m9.5 0a.5.5 0 0 1 .5-.5h1.5a.5.5 0 0 1 0 1H12a.5.5 0 0 1-.5-.5m.754-4.246a.39.39 0 0 0-.527-.02L7.547 9.31a.91.91 0 1 0 1.302 1.258l3.434-4.297a.39.39 0 0 0-.029-.518z" />
      <path fillRule="evenodd" d="M0 10a8 8 0 1 1 15.547 2.661c-.442 1.253-1.845 1.602-2.932 1.25C11.309 13.488 9.475 13 8 13c-1.474 0-3.31.488-4.615.911-1.087.352-2.49.003-2.932-1.25A8 8 0 0 1 0 10m8-7a7 7 0 0 0-6.603 9.329c.203.575.923.876 1.68.63C4.397 12.533 6.358 12 8 12s3.604.532 4.923.96c.757.245 1.477-.056 1.68-.631A7 7 0 0 0 8 3" />
    </>
  ),
  // eye
  visibilita: (
    <>
      <path d="M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8M1.173 8a13 13 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5s3.879 1.168 5.168 2.457A13 13 0 0 1 14.828 8q-.086.13-.195.288c-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5s-3.879-1.168-5.168-2.457A13 13 0 0 1 1.172 8z" />
      <path d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5M4.5 8a3.5 3.5 0 1 1 7 0 3.5 3.5 0 0 1-7 0" />
    </>
  ),
  // cloud
  nuvolosita: (
    <>
      <path d="M4.406 3.342A5.53 5.53 0 0 1 8 2c2.69 0 4.923 2 5.166 4.579C14.758 6.804 16 8.137 16 9.773 16 11.569 14.502 13 12.687 13H3.781C1.708 13 0 11.366 0 9.318c0-1.763 1.266-3.223 2.942-3.593.143-.863.698-1.723 1.464-2.383m.653.757c-.757.653-1.153 1.44-1.153 2.056v.448l-.445.049C2.064 6.805 1 7.952 1 9.318 1 10.785 2.23 12 3.781 12h8.906C13.98 12 15 10.988 15 9.773c0-1.216-1.02-2.228-2.313-2.228h-.5v-.5C12.188 4.825 10.328 3 8 3a4.53 4.53 0 0 0-2.941 1.1z" />
    </>
  ),
  // lungs
  aria: (
    <>
      <path d="M8.5 1.5a.5.5 0 1 0-1 0v5.243L7 7.1V4.72C7 3.77 6.23 3 5.28 3c-.524 0-1.023.27-1.443.592-.431.332-.847.773-1.216 1.229-.736.908-1.347 1.946-1.58 2.48-.176.405-.393 1.16-.556 2.011-.165.857-.283 1.857-.241 2.759.04.867.233 1.79.838 2.33.67.6 1.622.556 2.741-.004l1.795-.897A2.5 2.5 0 0 0 7 11.264V10.5a.5.5 0 0 0-1 0v.764a1.5 1.5 0 0 1-.83 1.342l-1.794.897c-.978.489-1.415.343-1.628.152-.28-.25-.467-.801-.505-1.63-.037-.795.068-1.71.224-2.525.157-.82.357-1.491.491-1.8.19-.438.75-1.4 1.44-2.25.342-.422.703-.799 1.049-1.065.358-.276.639-.385.833-.385a.72.72 0 0 1 .72.72v3.094l-1.79 1.28a.5.5 0 0 0 .58.813L8 7.614l3.21 2.293a.5.5 0 1 0 .58-.814L10 7.814V4.72a.72.72 0 0 1 .72-.72c.194 0 .475.11.833.385.346.266.706.643 1.05 1.066.688.85 1.248 1.811 1.439 2.249.134.309.334.98.491 1.8.156.814.26 1.73.224 2.525-.038.829-.224 1.38-.505 1.63-.213.19-.65.337-1.628-.152l-1.795-.897A1.5 1.5 0 0 1 10 11.264V10.5a.5.5 0 0 0-1 0v.764a2.5 2.5 0 0 0 1.382 2.236l1.795.897c1.12.56 2.07.603 2.741.004.605-.54.798-1.463.838-2.33.042-.902-.076-1.902-.24-2.759-.164-.852-.38-1.606-.558-2.012-.232-.533-.843-1.571-1.579-2.479-.37-.456-.785-.897-1.216-1.229C11.743 3.27 11.244 3 10.72 3 9.77 3 9 3.77 9 4.72V7.1l-.5-.357z" />
    </>
  ),
}

// Un'icona: svg = disegno; viewBox = la misura del disegno originale (16 x 16), width/height = la misura a schermo;
// fill="currentColor" = prende il colore del testo; aria-hidden = i lettori di schermo la ignorano (c'è già il testo)
function Icona({ nome }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className="flex-shrink-0"
    >{ICONE[nome]}</svg>
  )
}

// Una riga dell'elenco: a sinistra icona ed etichetta, a destra il valore.
// icona = nome dell'icona, etichetta = cosa misura (es. "Vento"), valore = il dato (es. "11 km/h")
function Riga({ icona, etichetta, valore }) {
  // d-flex justify-content-between = uno a sinistra e uno a destra; align-items-center = allineati in verticale;
  // gap-3 = spazio minimo tra i due; py-2 = spazio sopra e sotto
  return (
    <li className="d-flex justify-content-between align-items-center gap-3 py-2">
      <span className="d-flex align-items-center gap-2">
        <Icona nome={icona} />
        {etichetta}
      </span>
      <span>{valore}</span>
    </li>
  )
}

// Elenco dei dettagli del meteo di adesso su due colonne: vento, umidità, pressione, visibilità, nuvolosità, qualità dell'aria.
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

  // section = sezione con il titolo (h2 h4 = stesso stile degli altri titoli); contenuto-centrato = largo l'85% e centrato (vedi index.css).
  // ul = elenco (list-unstyled = senza puntini); details-list = le due colonne, nel file CSS;
  // bg-white rounded-4 shadow-sm = riquadro bianco con angoli arrotondati e ombra leggera, come le altre card;
  // px-4 py-2 = spazio interno; m-0 = senza margini
  return (
    <section className="contenuto-centrato">
      <h2 className="h4">Dettagli</h2>
      <ul className="details-list list-unstyled bg-white rounded-4 shadow-sm px-4 py-2 m-0">
        <Riga icona="vento" etichetta="Vento" valore={`${ventoKmh} km/h da ${direzioneVento}`} />
        <Riga icona="umidita" etichetta="Umidità" valore={`${main.humidity}%`} />
        <Riga icona="pressione" etichetta="Pressione" valore={`${main.pressure} hPa`} />
        <Riga icona="visibilita" etichetta="Visibilità" valore={`${visibilitaKm} km`} />
        <Riga icona="nuvolosita" etichetta="Nuvolosità" valore={`${clouds.all}%`} />
        {/* La riga della qualità dell'aria si mostra solo se il dato c'è ("&&" = "e": se è null non mostra niente) */}
        {airQualityIndex && (
          <Riga icona="aria" etichetta="Qualità dell'aria" valore={NOMI_QUALITA_ARIA[airQualityIndex]} />
        )}
      </ul>
    </section>
  )
}

export default DetailsList
