// Stile del footer (la linea sopra)
import './Footer.css'

// Piè di pagina, in fondo alla pagina e tutto allineato a sinistra: il credito della foto e il nome di chi ha fatto il sito.
// Se la foto non c'è (cityPhoto vale null) non si mostra il credito
function Footer({ cityPhoto }) {
  // Gli elementi stanno uno accanto all'altro, partendo da sinistra, e su schermi stretti vanno uno sotto l'altro;
  // larghezza e centratura sono quelle del resto della pagina; i link prendono il colore del testo
  // (bianco o scuro, come lo sfondo) e non sono sottolineati
  return (
    <footer className="footer-line d-flex flex-wrap align-items-center column-gap-4 row-gap-1 contenuto-centrato py-3 small">
      {/* Credito della foto (richiesto da Pixabay): si mostra solo se la foto c'è */}
      {cityPhoto && (
        <p className="m-0">
          Foto di{' '}
          <a href={cityPhoto.pageUrl} className="text-reset text-decoration-none" target="_blank" rel="noreferrer">
            {cityPhoto.author}
          </a>{' '}
          su{' '}
          <a href="https://pixabay.com" className="text-reset text-decoration-none" target="_blank" rel="noreferrer">
            Pixabay
          </a>
        </p>
      )}
      {/* Nome con il simbolo del copyright (©): porta al profilo GitHub */}
      <a href="https://github.com/lisasciacca" className="text-reset text-decoration-none" target="_blank" rel="noreferrer">
        © Lisa Irene Sciacca
      </a>
    </footer>
  )
}

export default Footer
