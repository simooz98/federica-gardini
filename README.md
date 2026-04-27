# Sito Biglietto da Visita — Prof.ssa Federica Gardini

Sito web professionale a singola pagina (one-page) realizzato come biglietto da visita digitale per la **Prof.ssa Federica Gardini**: medico specialista in Nefrologia e Medicina Interna, esperta in Bioetica, docente universitaria e consulente in cure palliative.

## Caratteristiche

- **Design elegante e sobrio** — palette navy + oro su sfondo crema, ispirata all'estetica medico-accademica classica
- **Tipografia raffinata** — Cormorant Garamond (serif) per i titoli + Inter (sans-serif) per il testo
- **Completamente responsive** — ottimizzato per desktop, tablet e mobile
- **Animazioni fluide** — fade-in al scroll, contatori animati, hover effects
- **Navigazione smooth scroll** con menu attivo dinamico
- **Menu mobile** a scomparsa
- **Accessibile e semantico** — HTML5 corretto, ARIA labels
- **Pronto per la stampa** — stili di stampa ottimizzati
- **Zero dipendenze** — solo HTML, CSS e JavaScript vanilla

## Struttura

```
Federica Gardini/
├── index.html              # Pagina principale
├── styles.css              # Tutti gli stili
├── script.js               # Interattività
├── FedericaGardini_CV-1.pdf # CV originale (sorgente dati)
└── README.md               # Questo file
```

## Sezioni del sito

1. **Hero** — Presentazione con statistiche chiave (45+ anni di esperienza, 200+ tesi, 4 specializzazioni)
2. **Profilo** — Descrizione biografica con citazione e card riassuntiva
3. **Qualifiche** — Timeline cronologica della formazione accademica
4. **Esperienza** — Griglia di card con i ruoli istituzionali
5. **Docenze** — Corsi universitari, master e formazione extrauniversitaria
6. **Impegno** — Volontariato (AVIS, AIDO) e selezione di interventi a convegni
7. **Contatti** — Sezione finale con scheda biglietto da visita

## Come visualizzare il sito

### Opzione 1 — Apri direttamente
Fai doppio click su `index.html`: si aprirà nel browser predefinito.

### Opzione 2 — Server locale (consigliato)
Per evitare possibili limitazioni dei browser sui file locali:

```bash
# Con Python 3
cd "Federica Gardini"
python3 -m http.server 8000

# Poi apri http://localhost:8000 nel browser
```

Oppure con Node.js:

```bash
npx serve .
```

## Personalizzazione

### Aggiungere i contatti reali
Apri `index.html` e cerca la sezione **CONTATTI** (riga ~285 circa). Sostituisci `Su richiesta` con email, telefono e indirizzo reali. Esempio:

```html
<a href="mailto:federica.gardini@example.it" class="contatto-item">
    ...
    <span class="contatto-value">federica.gardini@example.it</span>
</a>
```

### Aggiungere una foto
Per inserire una foto profilo nella sezione hero o profilo:
1. Salva la foto nella cartella (es. `foto-gardini.jpg`)
2. Aggiungi nell'HTML: `<img src="foto-gardini.jpg" alt="Prof.ssa Federica Gardini">`
3. Stilizza in `styles.css`

### Modificare i colori
In `styles.css`, all'inizio del file, troverai le **CSS variables**:

```css
--color-navy: #0f2942;     /* blu scuro principale */
--color-gold: #c9a44c;     /* oro accento */
--color-cream: #faf7f2;    /* crema sfondo */
```

Modifica questi valori per cambiare istantaneamente la palette.

### Aggiungere/Modificare contenuti
Tutto il testo è direttamente in `index.html`. Cerca la sezione che ti interessa (es. `<!-- ESPERIENZA -->`) e modifica il contenuto.

## Browser supportati

- Chrome / Edge (ultime 2 versioni)
- Firefox (ultime 2 versioni)
- Safari (ultime 2 versioni)
- Mobile: iOS Safari, Chrome Android

## Pubblicazione online

Per pubblicare il sito su internet, alcune opzioni gratuite:

- **GitHub Pages** — carica i file in un repo e attiva Pages nelle impostazioni
- **Netlify Drop** — trascina la cartella su https://app.netlify.com/drop
- **Vercel** — comando `vercel` nella cartella

## Note

I dati sono stati estratti dal CV ufficiale fornito (`FedericaGardini_CV-1.pdf`). Eventuali correzioni o aggiornamenti possono essere effettuati direttamente nell'`index.html`.

---

© Prof.ssa Federica Gardini. Tutti i diritti riservati.
