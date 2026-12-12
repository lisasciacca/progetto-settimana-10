// Stile della sezione (sfondo di riserva e velo scuro)
import './CitySection.css'
// L'orologio con ora e data
import Clock from './Clock.jsx'

// Sezione in alto della pagina: foto della città con nome e paese in basso a sinistra e l'orologio in basso a destra.
// city = "città" (nome e paese), cityPhoto = "foto della città" (vale null se non c'è)
function CitySection({ city, cityPhoto }) {
  // section = sezione; position-relative permette di posizionare foto, velo e testi uno sopra l'altro;
  // d-flex flex-column justify-content-end = elementi in colonna, spinti in basso; text-white = testo bianco
  // pb-3 = spazio interno in basso: 1rem. In basso è meno perché sotto le lettere
  // c'è già un po' di spazio vuoto (line-height nel file CSS): così il nome sembra alla stessa distanza dal lato sinistro e dal bordo in basso;
  // lo spazio in alto è nel file CSS, perché l'header sta sopra la foto
  return (
    <section className="city-section position-relative d-flex flex-column justify-content-end text-white pb-3">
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

      {/* Riga in basso: nome della città a sinistra, orologio a destra. d-flex justify-content-between = uno a sinistra e uno a destra;
          align-items-end = allineati in basso; flex-wrap = su schermi stretti l'orologio va sotto il nome;
          position-relative = sta sopra foto e velo;
          contenuto-centrato = largo l'85% e centrato (vedi index.css) */}
      <div className="contenuto-centrato position-relative d-flex flex-wrap justify-content-between align-items-end gap-3">
        {/* Nome della città e paese (es. "Roma, IT") */}
        <h1 className="m-0">
          {city.name}, {city.country}
        </h1>
        {/* Orologio; ms-auto = "margine a sinistra automatico", lo tiene a destra anche quando va a capo */}
        <div className="ms-auto">
          <Clock />
        </div>
      </div>
    </section>
  )
}

export default CitySection
