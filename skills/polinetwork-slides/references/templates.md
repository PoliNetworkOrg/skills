# Inventario dei due template

`templates/parlata.slides.html` e `templates/autoesplicativa.slides.html` contengono gli stessi
89 layout, nello stesso ordine e con gli stessi `id` / `data-layout`. La prima versione è
il template **presentato**; la seconda usa `mode: lettura`. Il template è un catalogo da cui
scegliere: copia le slide pertinenti, elimina le altre, sostituisci testo, numeri e immagini.
Gli ID permettono di trovare il componente nel sorgente senza dipendere dai titoli lorem ipsum.
Tutti i testi hanno già lo stile finale; nessuna `.todo`, nessuna immagine mancante.

## Densità e riferimento visivo

Quantità ricavate dai sorgenti forniti dall'utente:

- Assemblea (`assemlea-2026-10-25/assemblea-2026-10-15.slides.html`, 42 slide): titoli con
  mediana 3 parole (90° percentile 5, massimo 6); paragrafi con mediana 6 parole
  (90° percentile 12). Le note del relatore sono escluse.
- E-group (`egroup/egroup-lettura.slides.html`, 11 slide): titoli con mediana 5 parole
  (90° percentile 8, massimo 9); paragrafi con mediana 14,5 parole (90° percentile 23).
  È un riferimento di quantità, non di impaginazione.
- Design (`progetto-fhci/C1/presentazione/presentazione_animata.html`): palco 16:9, margini
  ampi e condivisi, gerarchia titolo/corpo, colonne e blocchi allineati, numero e titolo dei
  divisori in basso a sinistra. Questi tratti sono già presenti nel tema della skill.
  Colori, logo, font e icone restano quelli PoliNetwork.

Parlata: titoli 3–5 parole, righe semplici di 4–8 parole, descrizioni brevi, 3–4 elementi
per slide. Lettura: titoli fino a 8–10 parole, descrizioni di ~19 parole, paragrafi di
~40 parole quando servono contesto e spiegazione. I layout con immagini o dati possono
restare brevi anche in lettura. Un componente non è un invito a riempirlo al limite.

## Uso e proporzioni

Copia anche `templates/img/` nella cartella `img/` accanto al nuovo sorgente. I segnaposto
neutri sono asset SVG locali: la build li incorpora e le anteprime funzionano offline.
Per la presentazione reale sostituiscili con foto o screenshot e rimuovi gli asset non usati.

| Asset | Proporzione | Uso |
|---|---|---|
| `foto-4x3.svg` | 4:3 | Testo e foto, gallerie, evento |
| `foto-16x9.svg` | 16:9 | Immagine a tutto schermo |
| `foto-2x1.svg` | 2:1 | Profilo di una persona |
| `ritratto.svg` | 1:1 | Foto team e referenti, ritaglio circolare |
| `web-16x10.svg` | 16:10 | Schermo del MacBook |
| `app-1.svg`, `app-2.svg`, `app-3.svg` | 9:19,2 | iPhone, tre schermate distinguibili |
| `tablet-4x3.svg` | 4:3 | iPad orizzontale |
| `documento-a4.svg` | A4 verticale | Statuto, regolamento, documento |
| `web-lunga.svg` | 16:28 | Pagina intera che scorre nel MacBook (`laptop scroll`) |
| `oggetto.svg` | scontornato | Premio dei giochi Live (`img.prize`), oggetto in `.media` |
| `qr-live.png` | 1:1 | QR vero di `https://polinet.cc/live`: si usa così com'è nei giochi Live |

Indice e divisore sono presenti in entrambe le librerie per garantire la copertura richiesta.
In una presentazione autoesplicativa rimangono facoltativi secondo la skill. I contatori della
votazione sono interattivi nella parlata e fermi con l'esito nella lettura. Numeri, date, nomi
lorem ipsum e dati di bilancio sono esempi, non fatti riferiti all'associazione. Logo, contatti
standard e 5×1000 seguono invece `brand.md`. Nessuno sticker facoltativo è preinserito.

**Giochi Live.** Nella parlata ogni caso ha il suo `data-live` con uno slug d'esempio (`lorem-…`):
`build.py` stampa l'elenco delle attività, utile per provarle su un server di prova. Nuvola,
sondaggio, prezzi e classifica mostrano dati d'esempio (`data-n`, `data-points`) finché Live non è
collegato. Nell'autoesplicativa non c'è `data-live` e i giochi mostrano l'esito (`data-answer`,
`data-number`, `data-winner`). Ogni gioco c'è senza immagini e con immagini (foto, scelte con
foto, premio scontornato).

## Slide presenti in entrambi i template

| N. | ID del layout | Tipologia |
|---|---|---|
| 00 | `attesa` | Slide d'attesa con QR (numerata 00) |
| 01 | `copertina` | Copertina |
| 02 | `indice` | Agenda / indice |
| 03 | `divisore` | Divisore di sezione |
| 04 | `paragrafo` | Titolo + paragrafo |
| 05 | `elenco` | Elenco puntato |
| 06 | `due-colonne` | Due colonne |
| 07 | `citazione` | Citazione |
| 08 | `testo-immagine-destra` | Testo + immagine a destra |
| 09 | `testo-immagine-sinistra` | Testo + immagine a sinistra |
| 10 | `statistica` | Numero grande / statistica singola |
| 11 | `kpi-3` | Griglia di 3 KPI |
| 12 | `kpi-4` | Griglia di 4 KPI |
| 13 | `grafico` | Grafico a colonne |
| 14 | `tabella` | Tabella a quattro colonne |
| 15 | `tabella-ricca` | Tabella da leggere per riga |
| 16 | `timeline` | Timeline con quattro tappe |
| 17 | `confronto` | Confronto prima / dopo, opzione A / B |
| 18 | `team-foto` | Griglia team con foto |
| 19 | `persona-bio` | Singola persona con bio |
| 20 | `persone-primo-piano` | Persone: clic per il primo piano |
| 21 | `immagine-intera` | Immagine a tutto schermo |
| 22 | `galleria` | Galleria di tre immagini |
| 23 | `galleria-mosaico` | Galleria a mosaico, quattro immagini |
| 24 | `galleria-didascalie` | Galleria con didascalie sotto e pillole |
| 25 | `foto-etichette` | Foto o screenshot con etichette |
| 26 | `macbook` | Solo MacBook, sito web |
| 27 | `macbook-scroll` | MacBook con la pagina che scorre |
| 28 | `macbook-iphone` | MacBook + iPhone |
| 29 | `iphone` | Solo iPhone |
| 30 | `iphone-2` | 2 iPhone affiancati |
| 31 | `iphone-3` | 3 iPhone affiancati |
| 32 | `ipad` | Solo iPad, interfaccia orizzontale |
| 33 | `card` | Tre card di contenuto |
| 34 | `card-gruppi` | Card per priorità / categoria |
| 35 | `tabella-stato` | Tabella di stato dei progetti |
| 36 | `righe-icona` | Quattro righe con icona |
| 37 | `sintesi` | Sintesi / punti chiave |
| 38 | `spiegazione` | Tre colonne, sintesi e prossimo passo |
| 39 | `scheda-evento` | Scheda evento con foto |
| 40 | `team-panorama` | Panoramica dei team |
| 41 | `team-dettaglio` | Dettaglio team con referenti |
| 42 | `documento` | Documento A4 con spiegazioni |
| 43 | `bilancio` | Bilancio con entrate, uscite e saldo |
| 44 | `votazione` | Votazione live / esito definitivo |
| 45 | `cinque-per-mille` | 5×1000, testo standard PoliNetwork |
| 46 | `avanzamento` | Barre di avanzamento |
| 47 | `crescita` | Crescita singola con immagine |
| 48 | `nuvola` | Nuvola di parole |
| 49 | `recap-foto` | Riepilogo con mosaico di quattro foto |
| 50 | `pannello-citazione` | Pannello di punti + citazione |
| 51 | `mappa` | Mappa di relazioni |
| 52 | `percorso` | Percorso senza date |
| 53 | `interfaccia` | Interfaccia web ricostruita |
| 54 | `banner` | Banner / avviso di interfaccia |
| 55 | `terminale` | Terminale che si scrive da solo |
| 56 | `messaggio` | Frase a effetto |
| 57 | `live-domanda` | Live: domanda con QR, senza immagini |
| 58 | `live-domanda-foto` | Live: domanda con QR e foto |
| 59 | `live-nuvola` | Live: nuvola di parole |
| 60 | `live-sondaggio` | Live: sondaggio, domanda con le opzioni |
| 61 | `live-sondaggio-foto` | Live: sondaggio con opzioni illustrate |
| 62 | `live-sondaggio-risultati` | Live: risultati del sondaggio |
| 63 | `live-domanda-risultati` | Live: domanda e risultati insieme |
| 64 | `live-prezzo` | Live: lo compreresti? Prodotti misteriosi |
| 65 | `live-prezzo-foto` | Live: lo compreresti? Con le foto |
| 66 | `live-prezzo-risultati` | Live: risultati, quanto pagheresti |
| 67 | `live-ruota` | Live: ruota della fortuna |
| 68 | `live-ruota-premio` | Live: ruota con il premio |
| 69 | `live-lotteria` | Live: lotteria, scegli un numero |
| 70 | `live-lotteria-premio` | Live: lotteria con il premio |
| 71 | `live-quiz` | Live: quiz a risposta libera, senza immagine |
| 72 | `live-quiz-foto` | Live: quiz su una foto |
| 73 | `live-quiz-sfocata` | Live: chi è? Foto che si mette a fuoco |
| 74 | `live-quiz-coperta` | Live: cosa c'è sotto? Foto con una parte coperta |
| 75 | `live-quiz-dopo` | Live: ti ricordi? La foto compare con la soluzione |
| 76 | `live-vero-falso` | Live: vero o falso |
| 77 | `live-quiz-scelte` | Live: quiz a scelta multipla |
| 78 | `live-quiz-scelte-foto` | Live: quiz a scelta con le foto |
| 79 | `live-quiz-ordine` | Live: rimetti in ordine |
| 80 | `live-stima` | Live: indovina il numero vero |
| 81 | `live-stima-foto` | Live: quanti sono? Stima su una foto |
| 82 | `live-esito` | Live: esito di un gioco già fatto |
| 83 | `live-classifica` | Live: classifica con il podio |
| 84 | `glossario` | Glossario |
| 85 | `fonti` | Fonti e rimandi |
| 86 | `azioni` | Azioni / come contribuire |
| 87 | `contatti` | Chiusura / contatti |
| 88 | `solo-brand` | Apertura / chiusura solo brand |

## Compilazione

Dalla radice del repository, con gli script esistenti:

```bash
python3 skills/polinetwork-slides/scripts/build.py skills/polinetwork-slides/templates/parlata.slides.html -o dist/parlata.html
python3 skills/polinetwork-slides/scripts/build.py skills/polinetwork-slides/templates/autoesplicativa.slides.html -o dist/autoesplicativa.html
python3 skills/polinetwork-slides/scripts/check.py dist/parlata.html --shots shots/parlata
python3 skills/polinetwork-slides/scripts/check.py dist/autoesplicativa.html --shots shots/lettura --pdf dist/autoesplicativa.pdf
python3 skills/polinetwork-slides/scripts/package.py
```

Il controllo verifica geometria e font. Guardare anche i fogli riassuntivi e le slide più dense,
i dispositivi e il PDF: nessun testo fuori dai contenitori, nessun componente vuoto, nessun
mockup deformato. Nelle presentazioni reali verificare anche la sostituzione del lorem ipsum.
