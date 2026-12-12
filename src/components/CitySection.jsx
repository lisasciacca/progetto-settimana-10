// Stile della sezione (sfondo di riserva e velo scuro)
import './CitySection.css'
// L'orologio con ora e data
import Clock from './Clock.jsx'

// Sezione in alto della pagina: foto della città con nome e paese in alto a sinistra, l'orologio in alto a destra
// e in basso il meteo attuale (children = "figli": quello che sta dentro, cioè la barra di WeatherSection).
// city = "città" (nome e paese), cityPhoto = "foto della città" (vale null se non c'è)
function CitySection({ city, cityPhoto, children }) {
  // section = sezione; position-relative permette di posizionare foto, velo e testi uno sopra l'altro;
  // d-flex flex-column justify-content-between = elementi in colonna: la riga del nome in alto e il meteo in basso;
  // text-white = testo bianco; pb-3 = spazio interno in basso: 1rem;
  // lo spazio in alto è nel file CSS, perché l'header sta sopra la foto
  return (
    <section className="city-section position-relative d-flex flex-column justify-content-between text-white pb-3">
      {/* Se la foto esiste la mostriamo come sfondo: alt="" perché è solo decorativa;
          object-fit-cover = la foto riempie tutto lo spazio senza deformarsi */}
      {cityPhoto && (
        <img
          src={cityPhoto.url}
          alt=""
          className="position-absolute top-0 start-0 w-100 h-100 object-fit-cover"
        />
      )}
      {/* Velo scuro trasparente sopra la foto, per far leggere il testo */}
      <div className="city-section-veil position-absolute top-0 start-0 w-100 h-100"></div>

      {/* Riga in alto: nome della città a sinistra, orologio a destra. d-flex justify-content-between = uno a sinistra e uno a destra;
          align-items-start = allineati in alto; flex-wrap = su schermi stretti l'orologio va sotto il nome;
          position-relative = sta sopra foto e velo;
          contenuto-centrato = largo l'85% e centrato (vedi index.css) */}
      <div className="contenuto-centrato position-relative d-flex flex-wrap justify-content-between align-items-start gap-3">
        {/* Nome della città e paese (es. "Roma, IT") */}
        <h1 className="m-0">
          {city.name}, {city.country}
        </h1>
        {/* Orologio; ms-auto = "margine a sinistra automatico", lo tiene a destra anche quando va a capo */}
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
