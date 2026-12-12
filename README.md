# <img src="https://raw.githubusercontent.com/lisasciacca/progetto-settimana-10/main/public/favicon.svg" alt="Logo Skyline" width="36" /> SKYLINE - Web app meteorologica

Questa repository contiene il codice sorgente di **Skyline**, una web app per consultare il meteo delle città di tutto il mondo, realizzata come progetto d'esame del corso di sviluppo web di Epicode. L'utente cerca una città e viene portato a una pagina di dettaglio con la foto della città, il tempo attuale, le informazioni principali, le previsioni dei prossimi giorni e il prospetto delle prossime ore. La foto della città fa da sfondo a tutta la pagina e le sezioni sono in vetro scuro.

🌐 **Sito online:** https://skyline-meteo-lisa.netlify.app

![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black) ![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white) ![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=flat-square&logo=bootstrap&logoColor=white) ![React Router](https://img.shields.io/badge/React_Router-7-CA4245?style=flat-square&logo=reactrouter&logoColor=white) ![Chart.js](https://img.shields.io/badge/Chart.js-4-FF6384?style=flat-square&logo=chartdotjs&logoColor=white) ![OpenWeatherMap API](https://img.shields.io/badge/OpenWeatherMap-API-EB6E4B?style=flat-square) ![Pixabay API](https://img.shields.io/badge/Pixabay-API-191B26?style=flat-square&logo=pixabay&logoColor=white) ![Google Fonts](https://img.shields.io/badge/Google_Fonts-Outfit_e_Josefin_Sans-4285F4?style=flat-square&logo=googlefonts&logoColor=white) ![Netlify](https://img.shields.io/badge/Netlify-00C7B7?style=flat-square&logo=netlify&logoColor=white)

---

> 🟢 **Stato del progetto:** funzionalità principali completate e funzionanti. Questo file viene aggiornato a mano a mano che il progetto viene rifinito.

## 📑 Indice

- [Funzionalità](#-funzionalità)
- [Tecnologie Utilizzate](#-tecnologie-utilizzate)
- [Come Eseguire il Progetto Locale](#-come-eseguire-il-progetto-locale)
- [Struttura del progetto](#-struttura-del-progetto)
- [Extra e dettagli](#-extra-e-dettagli)
- [Aggiornamenti](#-aggiornamenti)
- [Organizzazione del lavoro](#-organizzazione-del-lavoro)
- [Crediti](#-crediti)
- [Realizzato da](#-realizzato-da)

## ✨ Funzionalità

- **Ricerca per città**: Barra di ricerca nell'header (con pulsante a forma di lente) che porta alla pagina di dettaglio della città (`/citta/:nome`). La pagina di partenza mostra Roma.
- **Suggerimenti di ricerca**: Dopo 3 lettere, e una breve attesa dall'ultima digitata, compare un elenco di massimo 5 città con regione e paese (es. «Dragona, Lazio (IT)»). Si sceglie con il mouse o con le frecce, Invio ed Esc. La città scelta si apre con paese e coordinate nell'indirizzo (`?paese=…&lat=…&lon=…`), così le città con lo stesso nome non si confondono.
- **Ultime ricerche**: Le città cercate con successo vengono salvate nel `localStorage` (al massimo 4) e mostrate come pill accanto alla barra di ricerca; su mobile stanno in una riga a parte, centrate, sotto il nome e la barra.
- **Foto della città**: La foto di Pixabay (larga almeno 1280 px, e in una versione da 640 px che il browser sceglie sugli schermi stretti) è lo sfondo fisso di tutta la pagina, con un velo scuro al 50% per far leggere i testi. La ricerca usa il nome della città e il paese e accetta la prima foto che ha il nome tra i tag; se non c'è prende una foto del paese, e se manca anche quella resta una sfumatura azzurra.
- **Orologio**: Ora e data del computer dell'utente, aggiornate ogni secondo, in alto a destra con il nome della città e il paese.
- **Meteo attuale**: Barra di vetro compatta, allineata a sinistra sulla foto, con icona, temperatura e, in due righe, descrizione e minima, massima e temperatura percepita.
- **Prospetto orario**: Fascia scorrevole (con le frecce o con il dito) delle prossime 24 ore: ora della città, icona, probabilità di pioggia e, sotto, la linea della temperatura (Chart.js) con le temperature sopra i punti. La prima colonna è il meteo di adesso, e l'alba e il tramonto compaiono tra le ore, al loro posto.
- **Dettagli**: Vento (in km/h, con la direzione), umidità, pressione, visibilità, nuvolosità e qualità dell'aria, su due colonne con le icone.
- **Previsioni cliccabili**: Card per "Oggi" e per i prossimi 4 giorni, con giorno, icona, minima, massima e probabilità di pioggia. Cliccando una card tutta la pagina mostra quel giorno: barra del meteo, dettagli, qualità dell'aria e prospetto orario (valori di metà giornata). Cliccando "Oggi" si torna al meteo di adesso.
- **Aspetto**: Sezioni in vetro scuro (sfondo trasparente e sfocato) sulla foto, font Outfit (e Josefin Sans per il nome «SKYLINE» nell'header), titoli con una leggera ombra e contenuto centrato all'85% della larghezza. Anche la barra di ricerca e i pulsanti sono in vetro. Le icone del meteo sono Meteocons.
- **Prestazioni e SEO**: Il grafico orario si carica dopo il resto della pagina (`React.lazy`), così il JavaScript iniziale è più leggero; il font Josefin Sans scarica solo le lettere di «SKYLINE»; la pagina ha titolo e `meta description` in italiano e un file `robots.txt`. Punteggi misurati con Lighthouse sul build di produzione (`npm run preview`):

  ![Punteggi Lighthouse: Performance 99, Accessibility 100, Best Practices 100, SEO 100](https://raw.githubusercontent.com/lisasciacca/progetto-settimana-10/main/docs/lighthouse.png)
- **Footer**: Credito dell'autore della foto (con il link a Pixabay) e il nome di chi ha realizzato il sito, con il link al suo GitHub.
- **Gestione degli errori**: Pagina di errore con immagine dedicata, messaggio in una card di vetro e pulsante di vetro per tornare alla home, per città non trovata, pagina inesistente o problemi di connessione, con l'header sempre visibile per cercare di nuovo. Durante il caricamento compare un sole che gira.

## 🛠️ Tecnologie Utilizzate

- **React 19**: Libreria per costruire l'interfaccia a componenti.
- **Vite 8**: Strumento di sviluppo e di build.
- **Bootstrap 5.3**: Griglia, card e classi di utilità per il layout.
- **React Router 7**: Gestione delle route della pagina di partenza, del dettaglio città e degli errori.
- **Chart.js 4 e react-chartjs-2**: Grafico del prospetto orario.
- **OpenWeatherMap API**: Geocoding (anche per i suggerimenti di ricerca), meteo attuale, previsioni a 5 giorni con passo di 3 ore, qualità dell'aria attuale e previsioni della qualità dell'aria.
- **Pixabay API**: Foto delle città.
- **Meteocons**: Icone del meteo (stile "fill"), copiate nel progetto in `src/assets/icons/`.
- **Google Fonts**: Font Outfit e Josefin Sans.
- **Netlify**: Pubblicazione del sito. Il file `public/_redirects` fa funzionare i link diretti alle pagine delle città.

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
   Il file `.env` è nel `.gitignore` e non viene pubblicato. Nella versione online le due chiavi sono impostate nelle variabili d'ambiente di Netlify.

4. **Avvia il progetto**:
   ```bash
   npm run dev
   ```

---

## 📁 Struttura del progetto

```text
.
├── docs/
│   └── lighthouse.png             punteggi di Lighthouse mostrati nel README
├── public/
│   ├── _redirects                 regola di Netlify che fa aprire i link diretti alle città
│   ├── favicon.svg                icona della scheda del browser
│   └── robots.txt                 indicazioni per i motori di ricerca
├── src/
│   ├── assets/
│   │   ├── icons/                 icone del meteo (Meteocons) e la loro licenza
│   │   └── img/                   immagine della pagina di errore
│   ├── components/                sezioni della pagina di dettaglio
│   │   ├── CitySection            nome della città, paese e orologio, con il meteo in basso
│   │   ├── Clock                  ora e data del computer
│   │   ├── WeatherSection         barra di vetro con il meteo attuale
│   │   ├── DetailsList            vento, umidità, pressione, visibilità, nuvole, qualità dell'aria
│   │   ├── Forecast               card cliccabili di oggi e dei prossimi giorni
│   │   ├── HourlyChart            fascia scorrevole delle prossime 24 ore con la linea della temperatura
│   │   └── Footer                 credito della foto e nome di chi ha fatto il sito
│   ├── fixedComponents/           componenti sempre presenti
│   │   ├── Header                 nome, ultime ricerche e ricerca
│   │   ├── Logo                   logo di Skyline
│   │   ├── SearchBar              barra di ricerca con suggerimenti
│   │   ├── RecentSearches         pill delle ultime città
│   │   ├── Loader                 sole che gira durante il caricamento
│   │   └── ErrorMessage           pagina di errore in vetro
│   ├── hooks/
│   │   ├── useWeather.js          carica i dati meteo di una città
│   │   └── useRecentSearches.js   gestisce le ultime ricerche nel localStorage
│   ├── pages/
│   │   ├── CityPage.jsx           pagina di dettaglio della città
│   │   └── CityPage.css           foto di sfondo della pagina
│   ├── services/
│   │   └── api.js                 chiamate a OpenWeatherMap e Pixabay
│   ├── utils/
│   │   ├── forecast.js            raggruppa le previsioni per giorno, prepara i dati del giorno scelto e crea le colonne del grafico orario
│   │   └── weatherIcons.js        sceglie l'icona giusta dal codice di OpenWeatherMap
│   ├── App.jsx                    componente principale e route
│   ├── index.css                  font, sfondo di riserva, vetro scuro e larghezza del contenuto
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

## 💿 Extra e dettagli

- **Foto della città come sfondo** La foto di Pixabay, cercata con il nome della città e il paese, copre tutta la pagina; se non c'è, si usa una foto del paese. Gestito da `getCityPhoto` in `api.js` e da `CityPage`.
- **Suggerimenti di ricerca** Mentre scrivi compare un elenco di città con regione e paese, e la scelta porta alla città giusta anche se esistono città con lo stesso nome. Gestito da `SearchBar`.
- **Ultime ricerche** Le ultime 4 città cercate con successo restano salvate come pill. Gestito da `useRecentSearches` e `RecentSearches`.
- **Qualità dell'aria** Compare tra i dettagli della città. Gestito da `DetailsList`.
- **Prospetto orario** Colonne scorrevoli con la linea della temperatura, la probabilità di pioggia, l'alba e il tramonto. Gestito da `HourlyChart`.
- **Orologio con data** Ora e data del computer, aggiornate ogni secondo. Gestito da `Clock`.
- **Aspetto in vetro scuro** Sezioni trasparenti e sfocate sulla foto, font Outfit e Josefin Sans e icone Meteocons. Gestito da `index.css` e dai file di stile dei componenti.
- **Pagina di errore e sole di caricamento** Immagine dedicata con card di vetro, e un sole con i raggi che girano durante il caricamento. Gestito da `ErrorMessage` e `Loader`.
- **Footer con i crediti** Autore della foto con il link a Pixabay e nome di chi ha fatto il sito. Gestito da `Footer`.
- **Prestazioni e SEO** Grafico caricato dopo il resto, foto più leggera su mobile, titolo, `meta description` e `robots.txt`. Gestito da `CityPage`, `index.html` e `public/robots.txt`.

---

## 🔄 Aggiornamenti

| Versione | Descrizione |
| :--- | :--- |
| **ver. 0.0** | Commit iniziale e impostazione del progetto con Vite, React e Bootstrap |
| **ver. 1.0** | Router, chiamate alle API, hook del meteo e pagina di dettaglio |
| └─ **ver. 1.1** | Loader, pagina di errore e nomi in italiano |
| **ver. 2.0** | Header con ricerca e ultime ricerche, sezioni della città, meteo attuale, dettagli, previsioni, grafico orario, layout responsive e accessibilità |
| **ver. 3.0** | Nuova grafica: header e footer in vetro, icone Meteocons, grafico a colonne con alba e tramonto, font Outfit, contenuto all'85% |
| └─ **ver. 3.1** | Foto della città come sfondo di tutta la pagina e vetro scuro per le sezioni |
| **ver. 4.0** | Suggerimenti di ricerca, barra in vetro, header per mobile e pagina di errore in vetro |
| **ver. 5.0** | Prestazioni e SEO, README con i punteggi Lighthouse |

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
| Testing manuale con più città | ✅ |
| Verifica di responsive e accessibilità | ✅ |
| Verifica rispetto alla traccia | ✅ |
| Affinatura: prima gli extra (qualità dell'aria, grafico), poi la pulizia del codice | ✅ |
| README e consegna | ✅ |

---

## 🙏 Crediti

- Immagine della pagina di errore: foto satellitare di **Zelch Csaba** su [Pexels](https://www.pexels.com/it-it/foto/satellitare-30596313/).
- Foto delle città: [Pixabay](https://pixabay.com/).
- Dati meteo: [OpenWeatherMap](https://openweathermap.org/).
- Icone del meteo: [Meteocons](https://github.com/basmilius/meteocons-poc) di Bas Milius, licenza MIT (con la rotazione dei raggi del sole rallentata).
- Font: [Outfit](https://fonts.google.com/specimen/Outfit) e [Josefin Sans](https://fonts.google.com/specimen/Josefin+Sans) su Google Fonts.

---

## 👥 Realizzato da

| Persona | Ruolo |
| :--- | :--- |
| [Lisa Irene Sciacca](https://github.com/lisasciacca) | Sviluppo, README, layout |
