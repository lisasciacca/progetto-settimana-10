// Stile della sezione (sfondo di riserva e velo scuro)
import './CitySection.css'
// L'orologio con ora e data
import Clock from './Clock.jsx'

// Sezione in alto della pagina: foto della città con nome e paese in basso a sinistra.
// city = "città" (nome e paese), cityPhoto = "foto della città" (vale null se non c'è)
function CitySection({ city, cityPhoto }) {
  // section = sezione; position-relative permette di posizionare foto, velo e testi uno sopra l'altro;
  // d-flex flex-column justify-content-end = elementi in colonna, spinti in basso; text-white = testo bianco
  // px-4 pt-4 pb-5 = spazio interno, più grande in basso così il nome non finisce sotto il credito della foto
  return (
    <section className="city-section position-relative d-flex flex-column justify-content-end text-white px-4 pt-4 pb-5">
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

      {/* Orologio, in alto a destra */}
      <div className="position-absolute top-0 end-0 m-3">
        <Clock />
      </div>

      {/* Nome della città e paese (es. "Roma, IT"), in basso a sinistra */}
      <h1 className="position-relative m-0">
        {city.name}, {city.country}
      </h1>

      {/* Credito della foto (richiesto da Pixabay): in basso a destra, in piccolo */}
      {cityPhoto && (
        <p className="position-absolute bottom-0 end-0 m-2 small">
          <a href={cityPhoto.pageUrl} className="text-white" target="_blank" rel="noreferrer">
            Foto di {cityPhoto.author}
          </a>{' '}
          su{' '}
          <a href="https://pixabay.com" className="text-white" target="_blank" rel="noreferrer">
            Pixabay
          </a>
        </p>
      )}
    </section>
  )
}

export default CitySection
