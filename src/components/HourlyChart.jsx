import { useCallback, useEffect, useRef, useState } from 'react'
// Il componente che disegna il grafico a linea
import { Line } from 'react-chartjs-2'
// Chart.js funziona a pezzi: bisogna "registrare" (dichiarare) solo quelli che usiamo, così il sito resta leggero.
// Servono un asse con le etichette (una per colonna), un asse con i numeri (le temperature),
// i punti e la linea della temperatura e chi gestisce la linea
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  LineController,
} from 'chart.js'
import { ottieniIconaMeteo, iconaAlba, iconaTramonto } from '../utils/weatherIcons.js'
import './HourlyChart.css'

// Da fare una volta sola, fuori dal componente
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, LineController)

// Quanto è larga almeno ogni colonna in pixel (se c'è spazio si allarga) e l'altezza del disegno della linea.
// Servono sia alle colonne sia al grafico, così i punti stanno esattamente sotto la propria colonna
const LARGHEZZA_MINIMA_COLONNA = 76
const ALTEZZA_LINEA = 160

// Dalla temperatura restituisce il colore della linea: freddo = azzurro, caldo = arancione, in mezzo il verde.
// La tonalità (l'angolo del colore in OKLCH) va da 240 (azzurro) a 55 (arancione)
function ottieniColoreTemperatura(temperature) {
  // Tiene la temperatura tra 0 e 30 gradi, poi la trasforma in un numero da 0 a 1
  const quantoCaldo = Math.min(Math.max(temperature, 0), 30) / 30
  const hue = 240 - quantoCaldo * 185
  return `oklch(0.8 0.15 ${hue})`
}

// Plugin nostro (un piccolo pezzo che si aggiunge a Chart.js): scrive la temperatura sopra ogni punto.
// Parte quando la linea è già disegnata
const etichetteTemperatura = {
  id: 'etichetteTemperatura',
  afterDatasetsDraw(grafico) {
    const { ctx } = grafico
    // La penna con cui si disegna sul canvas (la tela del grafico)
    ctx.save()
    // La font usata dal sito (il canvas non la prende da solo)
    ctx.font = `500 17px ${getComputedStyle(document.body).fontFamily}`
    ctx.textAlign = 'center'
    ctx.fillStyle = 'white'
    grafico.getDatasetMeta(0).data.forEach((punto, posizione) => {
      const temperatura = grafico.data.datasets[0].data[posizione]
      // Alba e tramonto non hanno la temperatura (null): niente scritta
      if (temperatura !== null) {
        ctx.fillText(`${temperatura}°`, punto.x, punto.y - 14)
      }
    })
    ctx.restore()
  },
}

// Grafico delle prossime 24 ore: colonne con ora, icona e probabilità di pioggia, e sotto la linea della temperatura.
// Riceve l'elenco delle colonne, ognuna con { tipo, orario, icon, temperature, rainProbability }, e il titolo della sezione
// (tipo: 'ora' = adesso, 'fascia' = ogni 3 ore, 'alba' e 'tramonto')
function HourlyChart({ colonne, titolo = 'Prossime ore' }) {
  // Serve per scorrere la fascia con le frecce
  const scorrevoleRef = useRef(null)
  // Se si può ancora scorrere indietro o avanti: le frecce compaiono solo quando servono
  const [puoScorrereIndietro, setPuoScorrereIndietro] = useState(false)
  const [puoScorrereAvanti, setPuoScorrereAvanti] = useState(false)
  // Quanto è largo lo spazio per le colonne in pixel (0 finché non si misura)
  const [larghezzaPannello, setLarghezzaPannello] = useState(0)

  // La larghezza di ogni colonna: la larghezza del pannello divisa per il numero di colonne (arrotondata per difetto),
  // ma mai meno del minimo. Se c'è spazio le colonne si allargano e riempiono il pannello, altrimenti restano strette e si scorre
  const larghezzaColonna = Math.max(LARGHEZZA_MINIMA_COLONNA, Math.floor(larghezzaPannello / colonne.length))

  // Misura la larghezza del pannello e guarda a che punto è lo scorrimento per mostrare o nascondere le frecce
  const aggiornaMisure = useCallback(() => {
    const scorrevole = scorrevoleRef.current
    setLarghezzaPannello(scorrevole.clientWidth)
    setPuoScorrereIndietro(scorrevole.scrollLeft > 0)
    // Si confronta la larghezza totale con quella visibile; -1 per i decimali
    setPuoScorrereAvanti(scorrevole.scrollLeft + scorrevole.clientWidth < scorrevole.scrollWidth - 1)
  }, [])

  // Avvisa quando la larghezza cambia (anche la prima volta),
  // così colonne e frecce restano giuste se si ridimensiona la finestra. Il return toglie l'osservatore quando il componente sparisce
  useEffect(() => {
    const osservatore = new ResizeObserver(aggiornaMisure)
    osservatore.observe(scorrevoleRef.current)
    return () => osservatore.disconnect()
  }, [aggiornaMisure])

  // Scorre di 3 colonne: -1 indietro, 1 avanti.
  // Se la persona ha chiesto meno animazioni lo scorrimento è immediato
  const scorri = (direzione) => {
    const menoAnimazioni = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    scorrevoleRef.current.scrollBy({
      left: direzione * larghezzaColonna * 3,
      behavior: menoAnimazioni ? 'auto' : 'smooth',
    })
  }

  // Solo i numeri dei punti; alba e tramonto restano null (nessun punto, la linea li attraversa)
  const temperature = colonne.map((colonna) =>
    colonna.temperature === null ? null : Math.round(colonna.temperature),
  )
  const valoriReali = temperature.filter((temperatura) => temperatura !== null)
  const minima = Math.min(...valoriReali)
  const massima = Math.max(...valoriReali)

  // I dati del grafico: una sola serie, la linea della temperatura
  const data = {
    labels: colonne.map((colonna) => colonna.orario),
    datasets: [
      {
        label: 'Temperatura (°C)',
        data: temperature,
        // La linea passa sopra alba e tramonto senza interrompersi
        spanGaps: true,
        borderWidth: 3,
        tension: 0.4,
        // Colora ogni pezzo di linea in base alla temperatura media dei suoi due punti
        segment: {
          borderColor: (tratto) =>
            ottieniColoreTemperatura((tratto.p0.parsed.y + tratto.p1.parsed.y) / 2),
        },
        // Di default Chart.js taglia il disegno ai bordi dell'area; 10 lascia 10px in più,
        // così i punti più alti e più bassi non restano tagliati a metà
        clip: 10,
        // Punti: cerchio bianco con il bordo scuro
        pointRadius: 4.5,
        pointBorderWidth: 2,
        pointBackgroundColor: 'white',
        pointBorderColor: 'oklch(0.15 0.02 250)',
      },
    ],
  }

  // Il grafico ha la larghezza che gli diamo noi (una colonna ogni tot pixel) e niente animazione;
  // gli assi sono nascosti perché ci sono le colonne.
  // I punti stanno al centro della loro colonna.
  // C'è spazio sopra per le scritte e sotto per i punti più bassi.
  // Se tutte le temperature sono uguali la linea sarebbe piatta, quindi la scala ha almeno 1 grado di altezza
  const options = {
    responsive: false,
    animation: false,
    layout: { padding: { top: 30, bottom: 14 } },
    // La legenda ("Temperatura") sta in basso, a sinistra
    plugins: { legend: { position: 'bottom', align: 'start' } },
    scales: {
      x: { display: false, offset: true },
      y: { display: false, min: minima, max: Math.max(massima, minima + 1) },
    },
  }

  // Il grafico ha una descrizione per chi usa lo screen reader (che non può leggere il disegno).
  // Il testo nascosto alla vista dice a voce temperatura e pioggia di ogni colonna.
  // La fascia si può raggiungere con la tastiera e scorrere con le frecce della tastiera
  return (
    <section className="contenuto-centrato">
      <h2 className="h4 titolo-con-ombra">{titolo}</h2>
      <div className="orario vetro position-relative rounded-4 py-2">
        {puoScorrereIndietro && (
          <button
            type="button"
            className="orario-freccia orario-freccia--indietro position-absolute btn rounded-circle p-0 d-flex align-items-center justify-content-center"
            aria-label="Ore precedenti"
            onClick={() => scorri(-1)}
          >
            <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
              <path
                fillRule="evenodd"
                d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0"
              />
            </svg>
          </button>
        )}
        {puoScorrereAvanti && (
          <button
            type="button"
            className="orario-freccia orario-freccia--avanti position-absolute btn rounded-circle p-0 d-flex align-items-center justify-content-center"
            aria-label="Ore successive"
            onClick={() => scorri(1)}
          >
            <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
              <path
                fillRule="evenodd"
                d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708"
              />
            </svg>
          </button>
        )}
        <div
          ref={scorrevoleRef}
          className="orario-scorrevole overflow-x-auto"
          onScroll={aggiornaMisure}
          tabIndex={0}
          role="region"
          aria-label="Meteo ora per ora, scorri per vedere le ore successive"
        >
          <div
            className="position-relative"
            style={{ width: `${colonne.length * larghezzaColonna}px` }}
          >
            <ol className="list-unstyled d-flex m-0 p-0">
              {colonne.map((colonna) => {
                // L'icona della colonna: alba e tramonto hanno la loro, le altre quella del meteo
                const immagine =
                  colonna.tipo === 'alba'
                    ? iconaAlba
                    : colonna.tipo === 'tramonto'
                      ? iconaTramonto
                      : ottieniIconaMeteo(colonna.icon)
                return (
                  <li
                    key={colonna.dataTime}
                    className="text-center"
                    style={{ width: `${larghezzaColonna}px` }}
                  >
                    <div className="orario-ora small">{colonna.orario}</div>
                    <img src={immagine} alt="" width="42" height="42" className="d-block mx-auto my-1" />
                    {/* Sotto l'icona: Alba / Tramonto, oppure la probabilità di pioggia se c'è (sopra lo 0) */}
                    <div className="orario-dettaglio">
                      {colonna.tipo === 'alba' && 'Alba'}
                      {colonna.tipo === 'tramonto' && 'Tramonto'}
                      {colonna.rainProbability > 0 && (
                        <>
                          <span className="visually-hidden">Probabilità di pioggia </span>
                          {Math.round(colonna.rainProbability * 100)}%
                        </>
                      )}
                      {colonna.temperature !== null && (
                        <span className="visually-hidden">, {Math.round(colonna.temperature)} gradi</span>
                      )}
                    </div>
                    {/* Spazio vuoto dove sotto passa la linea */}
                    <div style={{ height: `${ALTEZZA_LINEA}px` }} />
                  </li>
                )
              })}
            </ol>
            <Line
              key={larghezzaColonna}
              data={data}
              options={options}
              plugins={[etichetteTemperatura]}
              width={colonne.length * larghezzaColonna}
              height={ALTEZZA_LINEA}
              className="position-absolute bottom-0 start-0"
              role="img"
              aria-label={`Andamento della temperatura nelle prossime ore, da ${minima} a ${massima} gradi`}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default HourlyChart
