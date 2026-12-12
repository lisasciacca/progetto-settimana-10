// L'immagine giusta per il codice dell'icona (es. "01d")
import { ottieniIconaMeteo } from '../utils/weatherIcons.js'
// formattaGiorno = "formatta il giorno": da "2026-12-13" a "domenica 13 dicembre"
import { formattaGiorno } from '../utils/forecast.js'
// Lo stile delle card cliccabili
import './Forecast.css'

// Previsioni: una card per "Oggi" e una per ognuno dei prossimi giorni. Cliccando una card tutta la pagina mostra quel giorno.
// giornoOggi = "giorno di oggi" e nextDays = "prossimi giorni": ognuno con { date, tempMin, tempMax, icon, description, rainProbability };
// giornoSelezionato = la data scelta ("AAAA-MM-GG") oppure null se è scelto "Oggi";
// alSelezionare = "al selezionare": la funzione da chiamare con la data scelta (null per "Oggi")
function Forecast({ giornoOggi, nextDays, giornoSelezionato, alSelezionare }) {
  // carte = "le card": prima Oggi, poi i prossimi giorni. etichetta = il titolo della card; scelta = la data da passare a alSelezionare
  const carte = [
    { ...giornoOggi, etichetta: 'Oggi', scelta: null },
    ...nextDays.map((day) => ({ ...day, etichetta: formattaGiorno(day.date), scelta: day.date })),
  ]

  // section = sezione; row = riga di Bootstrap; row-cols-2 = 2 card per riga sul telefono, row-cols-md-5 = 5 affiancate
  // dal tablet in su; g-3 = spazio tra le card
  return (
    <section className="contenuto-centrato">
      <h2 className="h4 titolo-con-ombra">Previsioni</h2>
      <div className="row row-cols-2 row-cols-md-5 g-3">
        {carte.map((carta) => {
          // rainProbability va da 0 a 1: x 100 diventa percentuale (es. 0.4 x 100 = 40%)
          const probabilitaPioggia = Math.round(carta.rainProbability * 100)
          // selezionata = questa card è quella scelta ora (se la scelta è null, è "Oggi")
          const selezionata = carta.scelta === giornoSelezionato

          // key = "chiave": serve a React per riconoscere ogni card; la data è unica per ogni giorno.
          // button = pulsante: si clicca anche con la tastiera; aria-pressed = dice ai lettori di schermo se è la card scelta;
          // carta-giorno = lo stile nel file CSS; vetro rounded-4 h-100 w-100 text-center p-3 = come le altre card
          return (
            <div className="col" key={carta.date}>
              <button
                type="button"
                className="carta-giorno vetro rounded-4 h-100 w-100 text-center p-3"
                aria-pressed={selezionata}
                onClick={() => alSelezionare(carta.scelta)}
              >
                {/* span d-block = una riga a sé (dentro un pulsante non si possono usare i titoli) */}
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
