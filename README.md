# APP METEO - Web app meteorologica

Questa repository contiene il codice sorgente di **App Meteo**, una web app per consultare il meteo delle città di tutto il mondo, realizzata come progetto d'esame del corso di sviluppo web di Epicode. L'utente cerca una città e viene portato a una pagina di dettaglio con il tempo attuale, il prospetto delle prossime ore, le informazioni principali e le previsioni dei prossimi giorni, con la foto della città come sfondo.

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black) ![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white) ![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=flat-square&logo=bootstrap&logoColor=white) ![React Bootstrap](https://img.shields.io/badge/React_Bootstrap-2.10-41E0FD?style=flat-square&logo=reactbootstrap&logoColor=black) ![React Router](https://img.shields.io/badge/React_Router-7-CA4245?style=flat-square&logo=reactrouter&logoColor=white) ![Chart.js](https://img.shields.io/badge/Chart.js-4-FF6384?style=flat-square&logo=chartdotjs&logoColor=white) ![OpenWeatherMap API](https://img.shields.io/badge/OpenWeatherMap-API-EB6E4B?style=flat-square) ![Pixabay API](https://img.shields.io/badge/Pixabay-API-191B26?style=flat-square&logo=pixabay&logoColor=white)

---

> 🟡 **Stato del progetto:** in sviluppo. Questo file viene aggiornato a mano a mano che il progetto viene realizzato.

## 📑 Indice

- [Funzionalità previste](#-funzionalità-previste)
- [Tecnologie Utilizzate](#-tecnologie-utilizzate)
- [Come Eseguire il Progetto Locale](#-come-eseguire-il-progetto-locale)
- [Struttura del progetto](#-struttura-del-progetto)
- [Organizzazione del lavoro](#-organizzazione-del-lavoro)
- [Crediti](#-crediti)
- [Realizzato da](#-realizzato-da)

## ✨ Funzionalità previste

Le funzionalità qui sotto sono quelle pianificate: l'elenco verrà verificato e aggiornato quando il progetto sarà completato.

- **Ricerca per città**: Barra di ricerca nell'header che porta alla pagina di dettaglio della città (`/citta/:nome`). La pagina di partenza mostra Roma.
- **Ultime ricerche**: Le città cercate con successo vengono salvate nel `localStorage` e mostrate come pills accanto alla barra di ricerca.
- **Foto della città**: Sfondo della sezione città con la foto fornita da Pixabay, con effetto a dissolvenza verso la sezione del meteo.
- **Meteo attuale**: Temperatura, descrizione, data odierna, ora del computer dell'utente e orari di alba e tramonto, con uno sfondo animato in CSS.
- **Prospetto orario**: Grafico Chart.js con la temperatura a passi di 3 ore.
- **Informazioni sul meteo**: Lista su due colonne con icone, con i dati forniti dalle API (per esempio vento, umidità, pressione, visibilità e qualità dell'aria).
- **Previsioni dei prossimi 4 giorni**: Card con icona e dati essenziali per ogni giorno.
- **Gestione degli errori**: Pagina di errore con immagine dedicata per città non trovata, pagina inesistente o problemi di connessione, con l'header sempre visibile per cercare di nuovo.

## 🛠️ Tecnologie Utilizzate

- **React 19**: Libreria per costruire l'interfaccia a componenti.
- **Vite 8**: Strumento di sviluppo e di build.
- **Bootstrap 5.3 e React-Bootstrap 2.10**: Griglia, navbar e componenti di layout.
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

La struttura delle cartelle in `src` è quella pianificata e verrà completata con lo sviluppo.

```text
.
├── public/
│   └── favicon.svg                icona della scheda del browser
├── src/
│   ├── assets/                    immagini del progetto (per esempio quella della pagina di errore)
│   ├── components/                sezioni della pagina di dettaglio (città, meteo, grafico, informazioni, previsioni)
│   ├── fixedComponents/           componenti sempre presenti (header, ricerca, ultime ricerche, caricamento, errori)
│   ├── hooks/                     hook personalizzati (dati meteo, ultime ricerche)
│   ├── pages/                     pagine collegate alle route
│   ├── services/                  chiamate alle API
│   ├── utils/                     funzioni di supporto (per esempio il raggruppamento delle previsioni per giorno)
│   ├── App.jsx                    componente principale
│   └── main.jsx                   punto di ingresso dell'applicazione
├── .env.example                   esempio delle variabili d'ambiente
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
| Setup tecnico (Vite, Bootstrap, React Router, `.env` e `.gitignore`) | ⬜ |
| Scrittura dei componenti di base | ⬜ |
| Scrittura delle funzioni (chiamate alle API) | ⬜ |
| Definizione del layout | ⬜ |
| Gestione degli errori e degli stati di caricamento | ⬜ |
| Salvataggio delle ultime ricerche (`localStorage`) | ⬜ |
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
