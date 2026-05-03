# Quiz Patente B - Piattaforma Didattica

Piattaforma web per la spiegazione delle domande di teoria per la patente B italiana.
Strumento di visualizzazione per insegnanti con strumenti di insegnamento interattivi.

## 🚀 Deploy su Vercel

### Metodo 1: Tramite GitHub (Consigliato)

1. Crea un account su [github.com](https://github.com)
2. Crea un nuovo repository
3. Carica i file del progetto
4. Vai su [vercel.com](https://vercel.com) e accedi con GitHub
5. Clicca "Add New Project" → Seleziona il repository
6. Clicca "Deploy" e attendi

### Metodo 2: Tramite Vercel CLI

```bash
# Installa Vercel CLI
npm i -g vercel

# Accedi
vercel login

# Deploy
cd quiz-patente-b
vercel
```

## 📖 Struttura del Progetto

```
quiz-patente-b/
├── src/
│   ├── app/
│   │   ├── page.tsx          # Pagina principale
│   │   ├── layout.tsx        # Layout radice
│   │   └── globals.css       # Stili globali
│   ├── components/
│   │   ├── sidebar.tsx       # Barra laterale capitoli
│   │   ├── content-viewer.tsx # Visualizzatore domande
│   │   ├── canvas-overlay.tsx # Layer disegno (Canvas)
│   │   ├── pointer-overlay.tsx # Puntatore circolare
│   │   ├── highlight-manager.tsx # Evidenziatore testo
│   │   └── toolbar.tsx       # Barra strumenti
│   └── lib/
│       ├── types.ts          # Tipi TypeScript
│       └── store.ts          # Stato globale (Zustand)
├── public/
│   └── data/
│       ├── index.json        # Indice capitoli
│       └── chapters/         # Dati per capitolo (lazy loading)
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## 🛠️ Strumenti di Insegnamento

| Strumento | Scelta Rapida | Descrizione |
|-----------|--------------|-------------|
| 🔴 Puntatore | `1` | Cursore circolare per puntare |
| ✏️ Penna | `2` | Disegno libero (rosso/blu) |
| 🧹 Gomma | `3` | Cancella i tratti disegnati |
| 🖍️ Evidenzia | `4` | Evidenzia il testo selezionato |
| 🗑️ Cancella | — | Cancella tutto |
| `Esc` | — | Deseleziona lo strumento |

## 📊 Contenuto

- **25 Capitoli** completi
- **7.139 Domande** con risposte VERO/FALSO
- Organizzato per argomento

## 📝 Sviluppo Locale

```bash
# Installa dipendenze
npm install

# Avvia server di sviluppo
npm run dev

# Build produzione
npm run build

# Avvia server produzione
npm start
```

## 📄 Licenza

Progetto educativo per uso didattico.
