import { useCallback, useEffect, useRef, useState } from 'react'
// Line = "linea" di react-chartjs-2: il componente che disegna il grafico a linea
import { Line } from 'react-chartjs-2'
// Chart.js funziona a pezzi: bisogna "registrare" (dichiarare) solo quelli che usiamo, così il sito resta leggero.
// CategoryScale = asse con le etichette (una per colonna), LinearScale = asse con i numeri (le temperature),
// PointElement e LineElement = punti e linea della temperatura, LineController = chi gestisce la linea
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

// register = "registra": da fare una volta sola, fuori dal componente
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, LineController)

// LARGHEZZA_COLONNA = quanto è larga ogni colonna in pixel. ALTEZZA_LINEA = l'altezza del disegno della linea.
// Servono sia alle colonne sia al grafico, così i punti stanno esattamente sotto la propria colonna
const LARGHEZZA_COLONNA = 76
const ALTEZZA_LINEA = 160

// Dalla temperatura restituisce il colore della linea: freddo = azzurro, caldo = arancione, in mezzo il verde.
// hue = "tonalità" (l'angolo del colore in OKLCH): da 240 (azzurro) a 55 (arancione)
function ottieniColoreTemperatura(temperature) {
  // Tiene la temperatura tra 0 e 30 gradi, poi la trasforma in un numero da 0 a 1
  const quantoCaldo = Math.min(Math.max(temperature, 0), 30) / 30
  const hue = 240 - quantoCaldo * 185
  return `oklch(0.68 0.15 ${hue})`
}

// Plugin nostro (un piccolo pezzo che si aggiunge a Chart.js): scrive la temperatura sopra ogni punto.
// afterDatasetsDraw = "dopo aver disegnato i dati": parte quando la linea è già disegnata
const etichetteTemperatura = {
  id: 'etichetteTemperatura',
  afterDatasetsDraw(grafico) {
    const { ctx } = grafico
    // ctx = "contesto": la penna con cui si disegna sul canvas (la tela del grafico)
    ctx.save()
    // getComputedStyle(document.body).fontFamily = la font usata dal sito (il canvas non la prende da solo)
    ctx.font = `500 17px ${getComputedStyle(document.body).fontFamily}`
    ctx.textAlign = 'center'
    ctx.fillStyle = 'oklch(0.32 0.04 250)'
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
// colonne = l'elenco delle colonne, ognuna con { tipo, orario, icon, temperature, rainProbability }
// (tipo: 'ora' = adesso, 'fascia' = ogni 3 ore, 'alba' e 'tramonto')
function HourlyChart({ colonne }) {
  // scorrevoleRef = "riferimento allo scorrevole": ci serve per scorrere la fascia con le frecce
  const scorrevoleRef = useRef(null)
  // Se si può ancora scorrere indietro o avanti: le frecce compaiono solo quando servono
  const [puoScorrereIndietro, setPuoScorrereIndietro] = useState(false)
  const [puoScorrereAvanti, setPuoScorrereAvanti] = useState(false)

  // aggiornaFrecce = "aggiorna le frecce": guarda a che punto è lo scorrimento (scrollLeft = quanto abbiamo scorso)
  const aggiornaFrecce = useCallback(() => {
    const scorrevole = scorrevoleRef.current
    setPuoScorrereIndietro(scorrevole.scrollLeft > 0)
    // scrollWidth = larghezza totale, clientWidth = larghezza visibile; -1 per i decimali
    setPuoScorrereAvanti(scorrevole.scrollLeft + scorrevole.clientWidth < scorrevole.scrollWidth - 1)
  }, [])

  // ResizeObserver = "osservatore delle dimensioni": avvisa quando la larghezza cambia (anche la prima volta),
  // così le frecce restano giuste se si ridimensiona la finestra. Il return toglie l'osservatore quando il componente sparisce
  useEffect(() => {
    const osservatore = new ResizeObserver(aggiornaFrecce)
    osservatore.observe(scorrevoleRef.current)
    return () => osservatore.disconnect()
  }, [aggiornaFrecce])

  // scorri = scorre di 3 colonne. direzione = -1 indietro, 1 avanti.
  // Se la persona ha chiesto meno animazioni (prefers-reduced-motion) lo scorrimento è immediato
  const scorri = (direzione) => {
    const menoAnimazioni = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    scorrevoleRef.current.scrollBy({
      left: direzione * LARGHEZZA_COLONNA * 3,
      behavior: menoAnimazioni ? 'auto' : 'smooth',
    })
  }

  // temperature = solo i numeri dei punti; alba e tramonto restano null (nessun punto, la linea li attraversa)
  const temperature = colonne.map((colonna) =>
    colonna.temperature === null ? null : Math.round(colonna.temperature),
  )
  const valoriReali = temperature.filter((temperatura) => temperatura !== null)
  const minima = Math.min(...valoriReali)
  const massima = Math.max(...valoriReali)

  // data = "dati" del grafico: una sola serie, la linea della temperatura
  const data = {
    labels: colonne.map((colonna) => colonna.orario),
    datasets: [
      {
        label: 'Temperatura (°C)',
        data: temperature,
        // spanGaps = "salta i buchi": la linea passa sopra alba e tramonto senza interrompersi
        spanGaps: true,
        borderWidth: 3,
        tension: 0.4,
        // segment = "tratto": colora ogni pezzo di linea in base alla temperatura media dei suoi due punti
        segment: {
          borderColor: (tratto) =>
            ottieniColoreTemperatura((tratto.p0.parsed.y + tratto.p1.parsed.y) / 2),
        },
        // clip = "taglia": di default Chart.js taglia il disegno ai bordi dell'area; 10 lascia 10px in più,
        // così i punti più alti e più bassi non restano tagliati a metà
        clip: 10,
        // Punti: cerchio bianco con il bordo scuro
        pointRadius: 4.5,
        pointBorderWidth: 2,
        pointBackgroundColor: 'white',
        pointBorderColor: 'oklch(0.32 0.04 250)',
      },
    ],
  }

  // options = "opzioni": responsive false = il grafico ha la larghezza che gli diamo noi (una colonna ogni 76px);
  // animation false = niente animazione; gli assi sono nascosti (display false) perché ci sono le colonne.
  // offset true = i punti stanno al centro della loro colonna.
  // layout.padding = spazio sopra per le scritte e sotto per i punti più bassi.
  // y min/max: se tutte le temperature sono uguali la linea sarebbe piatta, quindi la scala ha almeno 1 grado di altezza
  const options = {
    responsive: false,
    animation: false,
    layout: { padding: { top: 30, bottom: 14 } },
    // plugins.legend = la legenda ("Temperatura"): position bottom = in basso, align start = a sinistra
    plugins: { legend: { position: 'bottom', align: 'start' } },
    scales: {
      x: { display: false, offset: true },
      y: { display: false, min: minima, max: Math.max(massima, minima + 1) },
    },
  }

  // role="img" e aria-label = descrizione del grafico per chi usa lo screen reader (che non può leggere il disegno).
  // Il testo con "visually-hidden" (nascosto alla vista) dice a voce temperatura e pioggia di ogni colonna.
  // tabIndex=0 = si può raggiungere con la tastiera e scorrere con le frecce della tastiera
  return (
    <section className="contenuto-centrato pt-4 pb-4">
      <h2 className="h4">Prossime ore</h2>
      <div className="orario position-relative bg-white rounded-4 py-2">
        {puoScorrereIndietro && (
          <button
            type="button"
            className="orario-freccia orario-freccia--indietro position-absolute btn bg-white rounded-circle p-0 d-flex align-items-center justify-content-center"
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
            className="orario-freccia orario-freccia--avanti position-absolute btn bg-white rounded-circle p-0 d-flex align-items-center justify-content-center"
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
          onScroll={aggiornaFrecce}
          tabIndex={0}
          role="region"
          aria-label="Meteo ora per ora, scorri per vedere le ore successive"
        >
          <div
            className="position-relative"
            style={{ width: `${colonne.length * LARGHEZZA_COLONNA}px` }}
          >
            <ol className="list-unstyled d-flex m-0 p-0">
              {colonne.map((colonna) => {
                // immagine = l'icona della colonna: alba e tramonto hanno la loro, le altre quella del meteo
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
                    style={{ width: `${LARGHEZZA_COLONNA}px` }}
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
              data={data}
              options={options}
              plugins={[etichetteTemperatura]}
              width={colonne.length * LARGHEZZA_COLONNA}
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
