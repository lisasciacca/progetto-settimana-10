// Stile della sezione (sfondo di riserva e velo scuro)
import './CitySection.css'
// L'orologio con ora e data
import Clock from './Clock.jsx'

// Sezione in alto della pagina (la foto della città è lo sfondo di tutta la pagina, vedi CityPage): nome e paese in alto a sinistra, l'orologio in alto a destra
// e in basso il meteo attuale (la barra di WeatherSection, che arriva da fuori).
function CitySection({ city, children }) {
  // Gli elementi stanno in colonna: la riga del nome in alto e il meteo in basso;
  // lo spazio in alto è nel file CSS, perché l'header sta sopra
  return (
    <section className="city-section position-relative d-flex flex-column justify-content-between text-white pb-3">
      {/* Riga in alto: nome della città a sinistra, orologio a destra; su schermi stretti l'orologio va sotto il nome.
          La larghezza è quella dei contenuti (vedi index.css) */}
      <div className="contenuto-centrato position-relative d-flex flex-wrap justify-content-between align-items-start gap-3">
        {/* Nome della città e paese (es. "Roma, IT") */}
        <h1 className="m-0">
          {city.name}, {city.country}
        </h1>
        {/* Orologio: resta a destra anche quando va a capo */}
        <div className="ms-auto">
          <Clock />
        </div>
      </div>

      {/* In basso: il meteo attuale (la barra di vetro) */}
      <div className="contenuto-centrato position-relative">{children}</div>
    </section>
  )
}

export default CitySection
