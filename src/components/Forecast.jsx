// L'immagine giusta per il codice dell'icona (es. "01d")
import { ottieniIconaMeteo } from '../utils/weatherIcons.js'
// Trasforma "2026-12-13" in "domenica 13 dicembre"
import { formattaGiorno } from '../utils/forecast.js'
// Lo stile delle card cliccabili
import './Forecast.css'

// Previsioni: una card per "Oggi" e una per ognuno dei prossimi giorni. Cliccando una card tutta la pagina mostra quel giorno.
// Riceve il giorno di oggi e i prossimi giorni, ognuno con { date, tempMin, tempMax, icon, description, rainProbability };
// la data scelta ("AAAA-MM-GG"), oppure null se è scelto "Oggi";
// e la funzione da chiamare con la data scelta (null per "Oggi")
function Forecast({ giornoOggi, nextDays, giornoSelezionato, alSelezionare }) {
  // Le card: prima Oggi, poi i prossimi giorni. Ognuna ha il titolo (etichetta) e la data da passare alla funzione di scelta
  const carte = [
    { ...giornoOggi, etichetta: 'Oggi', scelta: null },
    ...nextDays.map((day) => ({ ...day, etichetta: formattaGiorno(day.date), scelta: day.date })),
  ]

  // Le card stanno in una riga di Bootstrap: 2 per riga sul telefono e 5 affiancate dal tablet in su, con spazio in mezzo
  return (
    <section className="contenuto-centrato">
      <h2 className="h4 titolo-con-ombra">Previsioni</h2>
      <div className="row row-cols-2 row-cols-md-5 g-3">
        {carte.map((carta) => {
          // rainProbability va da 0 a 1: x 100 diventa percentuale (es. 0.4 x 100 = 40%)
          const probabilitaPioggia = Math.round(carta.rainProbability * 100)
          // Questa card è quella scelta ora (se la scelta è null, è "Oggi")
          const selezionata = carta.scelta === giornoSelezionato

          // La chiave serve a React per riconoscere ogni card; la data è unica per ogni giorno.
          // La card è un pulsante: si clicca anche con la tastiera e dice ai lettori di schermo se è quella scelta;
          // lo stile è nel file CSS e il resto è come le altre card
          return (
            <div className="col" key={carta.date}>
              <button
                type="button"
                className="carta-giorno vetro rounded-4 h-100 w-100 text-center p-3"
                aria-pressed={selezionata}
                onClick={() => alSelezionare(carta.scelta)}
              >
                {/* Ogni testo ha una riga a sé (dentro un pulsante non si possono usare i titoli) */}
                <span className="d-block fw-medium text-capitalize">{carta.etichetta}</span>
                <img
                  src={ottieniIconaMeteo(carta.icon)}
                  alt={carta.description}
                  width="80"
                  height="80"
                  className="mx-auto d-block"
                />
                <span className="d-block">
                  Min {Math.round(carta.tempMin)}° · Max {Math.round(carta.tempMax)}°
                </span>
                <span className="d-block">Pioggia {probabilitaPioggia}%</span>
              </button>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default Forecast
