// Le icone del meteo (Meteocons, stile "fill"): ogni file è un'immagine SVG che Vite ci dà come indirizzo (url)
import serenoGiorno from '../assets/icons/clear-day.svg'
import serenoNotte from '../assets/icons/clear-night.svg'
import pocoNuvolosoGiorno from '../assets/icons/partly-cloudy-day.svg'
import pocoNuvolosoNotte from '../assets/icons/partly-cloudy-night.svg'
import nuvoloso from '../assets/icons/cloudy.svg'
import moltoNuvolosoGiorno from '../assets/icons/overcast-day.svg'
import moltoNuvolosoNotte from '../assets/icons/overcast-night.svg'
import acquazzone from '../assets/icons/rain.svg'
import pioggiaGiorno from '../assets/icons/partly-cloudy-day-rain.svg'
import pioggiaNotte from '../assets/icons/partly-cloudy-night-rain.svg'
import temporaleGiorno from '../assets/icons/thunderstorms-day.svg'
import temporaleNotte from '../assets/icons/thunderstorms-night.svg'
import neve from '../assets/icons/snow.svg'
import nebbiaGiorno from '../assets/icons/fog-day.svg'
import nebbiaNotte from '../assets/icons/fog-night.svg'
import albaIcona from '../assets/icons/sunrise.svg'
import tramontoIcona from '../assets/icons/sunset.svg'

// ICONE_PER_CODICE = "icone per codice": a ogni codice di OpenWeatherMap (es. "01d" = sereno di giorno, "10n" = pioggia di notte)
// associa l'immagine giusta. La "d" finale = giorno, la "n" = notte
const ICONE_PER_CODICE = {
  '01d': serenoGiorno,
  '01n': serenoNotte,
  '02d': pocoNuvolosoGiorno,
  '02n': pocoNuvolosoNotte,
  '03d': nuvoloso,
  '03n': nuvoloso,
  '04d': moltoNuvolosoGiorno,
  '04n': moltoNuvolosoNotte,
  '09d': acquazzone,
  '09n': acquazzone,
  '10d': pioggiaGiorno,
  '10n': pioggiaNotte,
  '11d': temporaleGiorno,
  '11n': temporaleNotte,
  '13d': neve,
  '13n': neve,
  '50d': nebbiaGiorno,
  '50n': nebbiaNotte,
}

// Dal codice dell'icona di OpenWeatherMap restituisce l'immagine da mostrare.
// ?? nuvoloso = se il codice non è nell'elenco usa l'icona "nuvoloso"
export function ottieniIconaMeteo(codiceIcona) {
  return ICONE_PER_CODICE[codiceIcona] ?? nuvoloso
}

// Le icone dell'alba e del tramonto, per il grafico delle ore
export const iconaAlba = albaIcona
export const iconaTramonto = tramontoIcona
