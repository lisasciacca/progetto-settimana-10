import { useParams } from 'react-router-dom'

// Pagina di dettaglio della città. Provvisoria: per ora mostra solo il nome della città.
function CityPage({ defaultCity }) {
  const { nome } = useParams()
  const city = nome ?? defaultCity

  return <h1>{city}</h1>
}

export default CityPage
