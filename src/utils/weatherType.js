// TIPI_PER_CODICE = "tipi per codice": le prime due cifre dell'icona di OpenWeatherMap dicono che tempo fa
// (es. "01d" = sereno, "10n" = pioggia). La "d" finale = giorno, la "n" = notte
const TIPI_PER_CODICE = {
  '01': 'sereno',
  '02': 'nuvoloso',
  '03': 'nuvoloso',
  '04': 'nuvoloso',
  '09': 'pioggia',
  '10': 'pioggia',
  '11': 'temporale',
  '13': 'neve',
  '50': 'nebbia',
}

// Dal codice dell'icona (es. "01d") restituisce { tipo, momento }: tipo = che tempo fa (sereno, nuvoloso, pioggia,
// temporale, neve, nebbia), momento = 'giorno' oppure 'notte'
export function ottieniTipoMeteo(icon) {
  return {
    // slice(0, 2) = prime due cifre; ?? 'nuvoloso' = se il codice non è nell'elenco usa nuvoloso
    tipo: TIPI_PER_CODICE[icon.slice(0, 2)] ?? 'nuvoloso',
    // endsWith('n') = "finisce con n": è notte
    momento: icon.endsWith('n') ? 'notte' : 'giorno',
  }
}
