// L'immagine giusta per il codice dell'icona (es. "01d")
import { ottieniIconaMeteo } from '../utils/weatherIcons.js'

// Previsioni dei prossimi giorni: una card per ogni giorno.
// nextDays = "prossimi giorni": l'elenco dei giorni, ognuno con { date, tempMin, tempMax, icon, description, rainProbability }
function Forecast({ nextDays }) {
  // section = sezione; row = riga di Bootstrap; row-cols-1 = 1 card per riga sul telefono, row-cols-md-4 = 4 affiancate
  // dal tablet in su; g-3 = spazio tra le card
  return (
    <section className="contenuto-centrato">
      <h2 className="h4 titolo-con-ombra">Prossimi giorni</h2>
      <div className="row row-cols-1 row-cols-md-4 g-3">
        {nextDays.map((day) => {
          // date = "AAAA-MM-GG" (es. "2026-12-13"). Si aggiunge T12:00:00Z (mezzogiorno UTC) così il giorno non cambia
          // per via del fuso orario del PC
          const giorno = new Date(`${day.date}T12:00:00Z`)
          // toLocaleDateString = "data in formato locale": weekday = giorno della settimana, day = giorno, month = mese;
          // es. "sabato 13 dicembre". timeZone: 'UTC' = non spostare la data in base al fuso del PC
          const etichettaGiorno = giorno.toLocaleDateString('it-IT', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
            timeZone: 'UTC',
          })
          // rainProbability va da 0 a 1: x 100 diventa percentuale (es. 0.4 x 100 = 40%)
          const probabilitaPioggia = Math.round(day.rainProbability * 100)

          // key = "chiave": serve a React per riconoscere ogni card; la data è unica per ogni giorno
          return (
            <div className="col" key={day.date}>
              <article className="vetro rounded-4 h-100 text-center p-3">
                <h3 className="h6 text-capitalize">{etichettaGiorno}</h3>
                <img
                  src={ottieniIconaMeteo(day.icon)}
                  alt={day.description}
                  width="80"
                  height="80"
                  className="mx-auto"
                />
                <p className="m-0">
                  Min {Math.round(day.tempMin)}° · Max {Math.round(day.tempMax)}°
                </p>
                <p className="m-0">Pioggia {probabilitaPioggia}%</p>
              </article>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default Forecast
