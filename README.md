# ![Logo Skyline](https://raw.githubusercontent.com/lisasciacca/progetto-settimana-10/main/public/favicon.svg) SKYLINE - Web app meteorologica

Questa repository contiene il codice sorgente di **Skyline**, una web app per consultare il meteo delle città di tutto il mondo, realizzata come progetto d'esame del corso di sviluppo web di Epicode. L'utente cerca una città e viene portato a una pagina di dettaglio con la foto della città, il tempo attuale, le informazioni principali, le previsioni dei prossimi giorni e il prospetto delle prossime ore, con uno sfondo animato che cambia in base al tempo.

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black) ![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white) ![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=flat-square&logo=bootstrap&logoColor=white) ![React Router](https://img.shields.io/badge/React_Router-7-CA4245?style=flat-square&logo=reactrouter&logoColor=white) ![Chart.js](https://img.shields.io/badge/Chart.js-4-FF6384?style=flat-square&logo=chartdotjs&logoColor=white) ![OpenWeatherMap API](https://img.shields.io/badge/OpenWeatherMap-API-EB6E4B?style=flat-square) ![Pixabay API](https://img.shields.io/badge/Pixabay-API-191B26?style=flat-square&logo=pixabay&logoColor=white)

---

> 🟢 **Stato del progetto:** funzionalità principali completate e funzionanti. Questo file viene aggiornato a mano a mano che il progetto viene rifinito.

## 📑 Indice

- [Funzionalità](#-funzionalità)
- [Tecnologie Utilizzate](#-tecnologie-utilizzate)
- [Come Eseguire il Progetto Locale](#-come-eseguire-il-progetto-locale)
- [Struttura del progetto](#-struttura-del-progetto)
- [Organizzazione del lavoro](#-organizzazione-del-lavoro)
- [Crediti](#-crediti)
- [Realizzato da](#-realizzato-da)

## ✨ Funzionalità

- **Ricerca per città**: Barra di ricerca nell'header che porta alla pagina di dettaglio della città (`/citta/:nome`). La pagina di partenza mostra Roma.
- **Ultime ricerche**: Le città cercate con successo vengono salvate nel `localStorage` (al massimo 5) e mostrate come pill accanto alla barra di ricerca.
- **Foto della città**: Sezione in alto con la foto fornita da Pixabay, il nome della città con il paese e il credito all'autore. Se la foto non c'è, resta uno sfondo azzurro.
- **Orologio**: Ora e data del computer dell'utente, aggiornate ogni secondo.
- **Meteo attuale**: Temperatura, icona, descrizione, minima, massima e temperatura percepita.
- **Dettagli**: Vento (in km/h, con la direzione), umidità, pressione, visibilità, nuvolosità e qualità dell'aria.
- **Previsioni dei prossimi 4 giorni**: Card con giorno, icona, minima, massima e probabilità di pioggia.
- **Prospetto orario**: Grafico Chart.js con la temperatura (linea) e la probabilità di pioggia (barre) a passi di 3 ore, con l'ora della città.
- **Sfondo animato**: Sei sfondi in CSS (sereno, nuvoloso, pioggia, temporale, neve, nebbia), di giorno e di notte, scelti dal codice dell'icona del meteo attuale. Con "riduci movimento" attivo nel sistema le animazioni si fermano.
- **Gestione degli errori**: Pagina di errore con immagine dedicata per città non trovata, pagina inesistente o problemi di connessione, con l'header sempre visibile per cercare di nuovo. Durante il caricamento compare un sole che gira.

## 🛠️ Tecnologie Utilizzate

- **React 19**: Libreria per costruire l'interfaccia a componenti.
- **Vite 8**: Strumento di sviluppo e di build.
- **Bootstrap 5.3**: Griglia, card e classi di utilità per il layout.
- **React Router 7**: Gestione delle route della pagina di partenza, del dettaglio città e degli errori.
- **Chart.js 4 e react-chartjs-2**: Grafico del prospetto orario.
- **OpenWeatherMap API**: Geocoding, meteo attuale, previsioni a 5 giorni con passo di 3 ore e qualità dell'aria.
- **Pixabay API**: Foto delle città.

## 🚀 Come Eseguire il Progetto Locale

1. **Clona il repository**:
   ```bash
   git clone https://github.com/lisasciacca/progetto-settimana-10
   cd progetto-settimana-10
   ```

2. **Installa le dipendenze**:
   ```bash
   npm install
   ```

3. **Configura le chiavi delle API**:
   Copia il file `.env.example` in un nuovo file `.env` e inserisci le tue chiavi (si ottengono con un account gratuito su OpenWeatherMap e su Pixabay):
   ```text
   VITE_OWM_KEY=la_tua_chiave_openweathermap
   VITE_PIXABAY_KEY=la_tua_chiave_pixabay
   ```
   Il file `.env` è nel `.gitignore` e non viene pubblicato.

4. **Avvia il progetto**:
   ```bash
   npm run dev
   ```

---

## 📁 Struttura del progetto

```text
.
├── public/
│   └── favicon.svg                icona della scheda del browser
├── src/
│   ├── assets/
│   │   └── img/                   immagine della pagina di errore
│   ├── components/                sezioni della pagina di dettaglio
│   │   ├── CitySection            foto della città, nome, paese e credito (con l'orologio)
│   │   ├── Clock                  ora e data del computer
│   │   ├── WeatherSection         meteo attuale
│   │   ├── DetailsList            vento, umidità, pressione, visibilità, nuvole, qualità dell'aria
│   │   ├── Forecast               card dei prossimi giorni
│   │   ├── HourlyChart            grafico delle prossime ore
│   │   └── WeatherBackground      sfondo animato in base al tempo
│   ├── fixedComponents/           componenti sempre presenti
│   │   ├── Header                 logo, nome, ultime ricerche e ricerca
│   │   ├── Logo                   logo di Skyline
│   │   ├── SearchBar              barra di ricerca
│   │   ├── RecentSearches         pill delle ultime città
│   │   ├── Loader                 sole che gira durante il caricamento
│   │   └── ErrorMessage           pagina di errore
│   ├── hooks/
│   │   ├── useWeather.js          carica i dati meteo di una città
│   │   └── useRecentSearches.js   gestisce le ultime ricerche nel localStorage
│   ├── pages/
│   │   └── CityPage.jsx           pagina di dettaglio della città
│   ├── services/
│   │   └── api.js                 chiamate a OpenWeatherMap e Pixabay
│   ├── utils/
│   │   └── forecast.js            raggruppa le previsioni per giorno e per fascia oraria
│   ├── App.jsx                    componente principale e route
│   └── main.jsx                   punto di ingresso dell'applicazione
├── .env.example                   esempio delle variabili d'ambiente
├── .gitignore                     file esclusi da Git (compreso `.env`)
├── .oxlintrc.json                 configurazione di oxlint
├── index.html                     pagina HTML di base
├── package.json                   dipendenze e script del progetto
├── vite.config.js                 configurazione di Vite
└── README.md                      documentazione del progetto
```

---

## 🗂️ Organizzazione del lavoro

Il lavoro è stato diviso in fasi, seguite in quest'ordine. La tabella mostra a che punto è il progetto.

| Fase | Stato |
| :--- | :---: |
| Analizzare il materiale ricevuto | ✅ |
| Analizzare le API | ✅ |
| Definire lo scheletro del progetto | ✅ |
| Valutare extra, API e librerie esterne | ✅ |
| Definire l'architettura | ✅ |
| Creazione del repository | ✅ |
| Setup tecnico (Vite, Bootstrap, React Router, `.env` e `.gitignore`) | ✅ |
| Scrittura dei componenti di base | ✅ |
| Scrittura delle funzioni (chiamate alle API) | ✅ |
| Definizione del layout | ✅ |
| Gestione degli errori e degli stati di caricamento | ✅ |
| Salvataggio delle ultime ricerche (`localStorage`) | ✅ |
| Testing manuale con più città | ⬜ |
| Verifica di responsive e accessibilità | ⬜ |
| Verifica rispetto alla traccia | ⬜ |
| Affinatura: prima gli extra (sfondo animato, qualità dell'aria, grafico), poi la pulizia del codice | ⬜ |
| README e consegna | ⬜ |

---

## 🙏 Crediti

- Immagine della pagina di errore: foto satellitare di **Zelch Csaba** su [Pexels](https://www.pexels.com/it-it/foto/satellitare-30596313/).
- Foto delle città: [Pixabay](https://pixabay.com/).
- Dati meteo: [OpenWeatherMap](https://openweathermap.org/).

---

## 👥 Realizzato da

| Persona | Ruolo |
| :--- | :--- |
| [Lisa Irene Sciacca](https://github.com/lisasciacca) | Sviluppo, README, layout |
