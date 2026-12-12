// Stile dello sfondo: colori e luci per ogni tipo di tempo
import './WeatherBackground.css'
// Dal codice dell'icona ricava che tempo fa e se è giorno o notte
import { ottieniTipoMeteo } from '../utils/weatherType.js'

// Sfondo del meteo di adesso: una sfumatura di colore che cambia col tempo, con due macchie di luce sfocate che si muovono piano.
// Avvolge la sezione del meteo attuale.
// icon = "icona": il codice dell'icona del meteo attuale; children = "figli": tutto quello che sta dentro
function WeatherBackground({ icon, children }) {
  // tipo = che tempo fa, momento = giorno o notte
  const { tipo, momento } = ottieniTipoMeteo(icon)
  // Neve e nebbia di giorno hanno lo sfondo chiaro: lì il testo deve essere scuro, altrimenti bianco
  const testoScuro = (tipo === 'neve' || tipo === 'nebbia') && momento === 'giorno'

  // position-relative = permette di mettere lo sfondo dietro;
  // overflow-hidden = ciò che esce dallo sfondo viene tagliato; text-dark / text-white = colore del testo
  return (
    <div
      className={`weather-background weather-background--${tipo}-${momento} position-relative overflow-hidden ${testoScuro ? 'text-dark' : 'text-white'}`}
    >
      {/* Strato delle luci: aria-hidden = lo screen reader lo ignora (è solo decorazione); sta dietro al contenuto.
          luce-a e luce-b = le due macchie di luce */}
      <div className="position-absolute top-0 start-0 w-100 h-100" aria-hidden="true">
        <span className="luce luce-a"></span>
        <span className="luce luce-b"></span>
      </div>
      {/* Il contenuto, sopra lo sfondo */}
      <div className="position-relative">{children}</div>
    </div>
  )
}

export default WeatherBackground
