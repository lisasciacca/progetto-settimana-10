// Stile del footer (la linea sopra)
import './Footer.css'

// Footer = "piè di pagina": in fondo alla pagina, tutto allineato a sinistra: il credito della foto e il nome di chi ha fatto il sito.
// cityPhoto = "foto della città" (vale null se non c'è: in quel caso non si mostra il credito)
function Footer({ cityPhoto }) {
  // footer = piè di pagina; d-flex = gli elementi uno accanto all'altro, partendo da sinistra;
  // column-gap-4 = spazio tra gli elementi in orizzontale, row-gap-1 = in verticale quando vanno a capo;
  // flex-wrap = su schermi stretti vanno uno sotto l'altro; contenuto-centrato = stessa larghezza e centratura del resto della pagina;
  // text-reset = i link prendono il colore del testo (bianco o scuro, come lo sfondo); text-decoration-none = senza sottolineatura;
  // small = testo piccolo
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
