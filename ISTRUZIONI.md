# Pubblicare Meowlingo su GitHub Pages

Il risultato è un indirizzo tipo `https://TUO-NOME.github.io/meowlingo/` che Valeria apre su iPhone e aggiunge alla schermata Home.

## Cosa c'è nella cartella

| File | A cosa serve |
|---|---|
| `index.html` | L'app intera (lezioni, esercizi, pronuncia) |
| `manifest.webmanifest` | Nome, colori e icona quando si installa sulla Home |
| `sw.js` | Fa funzionare l'app anche senza internet (tranne la pronuncia) |
| `icons/` | Icona con Micio |
| `fonts/` | I caratteri dell'app, inclusi per funzionare senza internet (con le loro licenze OFL) |
| `.nojekyll` | Dice a GitHub di pubblicare i file così come sono (è un file vuoto e nascosto: va caricato anche lui) |
| `ISTRUZIONI.md` | Questo file: non serve all'app, puoi caricarlo o no |

## Pubblicare (dal sito di GitHub, senza programmi)

1. Accedi su github.com, poi in alto a destra premi **+** › **New repository**.
2. Nome: `meowlingo`. Scegli **Public** (GitHub Pages gratis funziona solo con repository pubblici sui piani gratuiti). Premi **Create repository**.
3. Nella pagina del repository vuoto premi **uploading an existing file**.
4. Trascina dentro **tutto il contenuto** della cartella `D:\Documenti\Claude\app-valeria` (non la cartella stessa): `index.html`, `manifest.webmanifest`, `sw.js`, `.nojekyll` e le cartelle `icons` e `fonts`.
   - Esplora risorse nasconde `.nojekyll`: in Visualizza attiva "Elementi nascosti", oppure crealo dopo da GitHub con **Add file › Create new file**, nome `.nojekyll`, contenuto vuoto.
5. Premi **Commit changes**.
6. Vai su **Settings › Pages**. In "Build and deployment" scegli Source **Deploy from a branch**, branch **main**, cartella **/ (root)**, poi **Save**.
7. Dopo 1-2 minuti, in cima alla stessa pagina compare l'indirizzo del sito.

Nota: il repository è pubblico, quindi chiunque può vedere il codice e aprire l'app. I progressi di Valeria invece restano solo sul suo telefono e non sono visibili a nessuno.

## Installarla sull'iPhone di Valeria

1. Apri l'indirizzo con **Safari** (non Chrome).
2. Tasto **Condividi** › **Aggiungi alla schermata Home** › **Aggiungi**.
3. Per la pronuncia la prima volta iOS chiede il permesso del microfono e del riconoscimento vocale: rispondere **Consenti**.

## Senza internet

- La **prima volta** l'app va aperta con internet, **dall'icona sulla Home** (su iPhone l'app installata ha una memoria separata da Safari). Da lì in poi lezioni, voce che legge, ripasso e progressi funzionano offline.
- La **pronuncia** dipende dal riconoscimento vocale di iOS: senza internet può funzionare o no, non lo decide l'app. Se non funziona, l'app se ne accorge e mette al suo posto esercizi di dettato, senza contare errori.

## Se la pronuncia non funziona

- Controllare che **Dettatura** sia attiva: Impostazioni › Generali › Tastiera › Abilita Dettatura.
- Microfono per Safari: Impostazioni › App › Safari › Microfono › Consenti (o "Chiedi").
- Se dall'icona sulla Home dà errore ma da Safari funziona, è un limite di iOS sulle app installate: usarla da Safari per gli esercizi di pronuncia.
- Se non va proprio, nell'esercizio c'è "Non posso parlare adesso", oppure si spengono dalle Impostazioni.

## Aggiornare l'app in futuro

1. Su GitHub, nel repository, **Add file › Upload files** e carica il nuovo `index.html` (sovrascrive il vecchio).
2. Apri `sw.js` su GitHub (icona matita) e cambia `const VERSION = 'v1';` in `'v2'` (poi `v3`, ecc.). Senza questo passaggio il telefono potrebbe tenere la versione vecchia più a lungo.
3. Su iPhone: chiudere e riaprire l'app, a volte due volte.

## I progressi

Stanno solo sul telefono (memoria del browser). Se si cancella la cronologia di Safari o si cambia telefono si perdono. In Impostazioni dell'app c'è **Salva copia** (scarica un file) e **Ripristina**: conviene farlo ogni tanto.

I progressi fatti nella versione di prova su Claude non passano automaticamente in questa: si riparte da zero (si può usare "Tutto sbloccato" per saltare le unità già fatte).

## I tre corsi (v23)
In alto nella home ci sono tre schede: **Corso** (le unità A2 e B1), **1000 parole** (circa 1150 parole di base divise in 30 temi) e **Infermieri** (parole e frasi mediche, più le tre unità di dialoghi in reparto, con i progressi già fatti).
Nei corsi di parole: "Parole nuove" (10 per volta), "Ripasso" e "Coppie". L'obiettivo di parole nuove al giorno (30 all'inizio) si cambia nelle Impostazioni.
