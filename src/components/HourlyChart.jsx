// Chart = "grafico" di react-chartjs-2: il componente che disegna il grafico
import { Chart } from 'react-chartjs-2'
// Chart.js funziona a pezzi: bisogna "registrare" (dichiarare) solo quelli che usiamo, così il sito resta leggero.
// CategoryScale = asse con le etichette (le ore), LinearScale = asse con i numeri (temperature e percentuali),
// PointElement e LineElement = punti e linea della temperatura, BarElement = le barre della pioggia,
// LineController e BarController = chi gestisce linea e barre, Tooltip = il riquadro che compare passando sopra,
// Legend = la legenda con i nomi delle serie
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  LineController,
  BarController,
  Tooltip,
  Legend,
} from 'chart.js'

// register = "registra": da fare una volta sola, fuori dal componente
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  LineController,
  BarController,
  Tooltip,
  Legend,
)

// Grafico delle prossime ore: linea per la temperatura, barre per la probabilità di pioggia.
// hourly = "orario": l'elenco delle fasce da 3 ore, ognuna con { hour, temperature, rainProbability }
function HourlyChart({ hourly }) {
  // labels = "etichette": l'ora sotto ogni punto. padStart(2, '0') = "riempi a 2 cifre con 0": 9 diventa "09"
  const labels = hourly.map((fascia) => `${String(fascia.hour).padStart(2, '0')}:00`)

  // data = "dati" del grafico: datasets = "serie di dati", una per la linea e una per le barre
  const data = {
    labels,
    datasets: [
      {
        // type = "tipo": line = linea; yAxisID = su quale asse verticale si legge ('temperatura' = quello a sinistra)
        type: 'line',
        label: 'Temperatura (°C)',
        data: hourly.map((fascia) => Math.round(fascia.temperature)),
        yAxisID: 'temperatura',
        borderColor: 'oklch(0.65 0.18 40)',
        backgroundColor: 'oklch(0.65 0.18 40)',
        tension: 0.3,
        // order = "ordine": il numero più basso si disegna sopra, così la linea sta sopra le barre
        order: 1,
      },
      {
        // bar = barre; rainProbability va da 0 a 1: x 100 diventa percentuale
        type: 'bar',
        label: 'Probabilità di pioggia (%)',
        data: hourly.map((fascia) => Math.round(fascia.rainProbability * 100)),
        yAxisID: 'pioggia',
        backgroundColor: 'oklch(0.7 0.1 235 / 0.5)',
        order: 2,
      },
    ],
  }

  // options = "opzioni": maintainAspectRatio false = il grafico prende l'altezza del contenitore (vedi sotto)
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    scales: {
      // Asse a sinistra: temperature
      temperatura: { type: 'linear', position: 'left' },
      // Asse a destra: da 0 a 100 %; drawOnChartArea false = non ripete le righe della griglia
      pioggia: {
        type: 'linear',
        position: 'right',
        min: 0,
        max: 100,
        grid: { drawOnChartArea: false },
      },
    },
  }

  // role="img" e aria-label = descrizione del grafico per chi usa lo screen reader (che non può leggere il disegno)
  // Il contenitore ha un'altezza fissa (300px) perché il grafico la usa per disegnarsi;
  // bg-white = sfondo bianco, p-2 = spazio interno: così le scritte del grafico si leggono su qualsiasi sfondo
  return (
    <section className="px-4 pb-4">
      <h2 className="h4">Prossime ore</h2>
      <div className="bg-white rounded p-2" style={{ height: '300px' }}>
        <Chart
          type="bar"
          data={data}
          options={options}
          role="img"
          aria-label="Grafico della temperatura e della probabilità di pioggia nelle prossime ore"
        />
      </div>
    </section>
  )
}

export default HourlyChart
