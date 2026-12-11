// Stile dello sfondo: colori e animazioni per ogni tipo di tempo
import './WeatherBackground.css'

// TIPI_PER_CODICE = "tipi per codice": le prime due cifre dell'icona di OpenWeatherMap dicono che tempo fa
// (es. "01d" = sereno, "10n" = pioggia). La "d" finale = giorno, la "n" = notte
const TIPI_PER_CODICE = {
  '01': 'sereno',
  '02': 'nuvoloso',
  '03': 'nuvoloso',
  '04': 'nuvoloso',
  '09': 'pioggia',
  '10': 'pioggia',
  '11': 'temporale',
  '13': 'neve',
  '50': 'nebbia',
}

// NUMERO_ELEMENTI = quante gocce o quanti fiocchi disegnare
const NUMERO_ELEMENTI = 24

// ELEMENTI = "elementi": l'elenco [0, 1, 2, ... 23], serve per disegnare tanti elementi uguali
const ELEMENTI = Array.from({ length: NUMERO_ELEMENTI }, (_, indice) => indice)

// Stile di ogni goccia o fiocco, deciso dal suo numero (indice) così sono sparsi e non cadono tutti insieme.
// left = distanza da sinistra: indice x 37, diviso 100 e preso il resto (%), dà posizioni che sembrano casuali.
// animationDelay = "ritardo dell'animazione": negativo, così l'animazione è già in corso quando la pagina si apre
function stileElemento(indice) {
  return {
    left: `${(indice * 37) % 100}%`,
    animationDelay: `-${((indice * 0.43) % 3).toFixed(2)}s`,
  }
}

// Sfondo animato che cambia col tempo di adesso. Avvolge il contenuto della pagina.
// icon = "icona": il codice dell'icona del meteo attuale; children = "figli": tutto quello che sta dentro
function WeatherBackground({ icon, children }) {
  // slice(0, 2) = prime due cifre; ?? 'nuvoloso' = se il codice non è nell'elenco usa nuvoloso
  const tipo = TIPI_PER_CODICE[icon.slice(0, 2)] ?? 'nuvoloso'
  // endsWith('n') = "finisce con n": è notte
  const momento = icon.endsWith('n') ? 'notte' : 'giorno'
  // Neve e nebbia di giorno hanno lo sfondo chiaro: lì il testo deve essere scuro, altrimenti bianco
  const testoScuro = (tipo === 'neve' || tipo === 'nebbia') && momento === 'giorno'

  // position-relative = permette di mettere lo sfondo dietro; flex-grow-1 = riempie lo spazio sotto l'intestazione;
  // overflow-hidden = ciò che esce dallo sfondo viene tagliato; text-dark / text-white = colore del testo
  return (
    <div
      className={`weather-background weather-background--${tipo}-${momento} position-relative flex-grow-1 overflow-hidden ${testoScuro ? 'text-dark' : 'text-white'}`}
    >
      {/* Strato dello sfondo: aria-hidden = lo screen reader lo ignora (è solo decorazione); sta dietro al contenuto */}
      <div className="weather-background-layer position-absolute top-0 start-0 w-100 h-100" aria-hidden="true">
        {/* Gocce: pioggia e temporale */}
        {(tipo === 'pioggia' || tipo === 'temporale') &&
          ELEMENTI.map((indice) => <span key={indice} className="goccia" style={stileElemento(indice)}></span>)}
        {/* Lampo: solo temporale */}
        {tipo === 'temporale' && <span className="lampo"></span>}
        {/* Fiocchi: neve */}
        {tipo === 'neve' &&
          ELEMENTI.map((indice) => <span key={indice} className="fiocco" style={stileElemento(indice)}></span>)}
        {/* Nuvole che scorrono: nuvoloso */}
        {tipo === 'nuvoloso' && [0, 1, 2].map((indice) => <span key={indice} className="nuvola"></span>)}
        {/* Strisce di nebbia: nebbia */}
        {tipo === 'nebbia' && [0, 1, 2].map((indice) => <span key={indice} className="banco-nebbia"></span>)}
      </div>
      {/* Il contenuto della pagina, sopra lo sfondo */}
      <div className="position-relative">{children}</div>
    </div>
  )
}

export default WeatherBackground
