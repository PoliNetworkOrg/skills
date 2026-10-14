# Guida: installare e usare PoliNetwork Slides

PoliNetwork Slides è una **skill**: un pacchetto di istruzioni che insegna a Claude o a Codex a
creare le presentazioni delle assemblee con il tema PoliNetwork. Si installa **una volta sola**;
da quel momento basta chiedere "fammi la presentazione per l'assemblea" e l'assistente sa cosa fare.

Il risultato è un unico file `.html`: si apre con il browser, funziona anche senza internet e si
può esportare in PDF.

Scegli la sezione che corrisponde allo strumento che usi:

| Usi… | Vai a |
|---|---|
| Claude nel browser (claude.ai) o nell'app Claude per computer | [1. Claude (app e sito)](#1-claude-app-e-sito) |
| Claude Code (terminale, VS Code, scheda Code dell'app) | [2. Claude Code](#2-claude-code) |
| Codex (terminale, app, VS Code) | [3. Codex](#3-codex) |

---

## 1. Claude (app e sito)

**Serve:** un account Claude, anche gratuito, e il file `polinetwork-slides.zip`.

### Installazione

1. Apri [claude.ai](https://claude.ai) (oppure l'app Claude) e vai in **Settings → Capabilities**.
   Attiva **Code execution and file creation**: senza questa opzione le skill non funzionano.
2. Vai in **Customize → Skills**.
3. Premi **+**, poi **+ Create skill** → **Upload a skill**.
4. Scegli il file `polinetwork-slides.zip` (non serve estrarlo).
5. La skill compare nell'elenco: controlla che l'interruttore sia acceso.

Sui piani **Team ed Enterprise** chi l'ha caricata può condividerla con i colleghi o con tutta
l'organizzazione: gli altri la trovano già in **Customize → Skills** e non devono caricarla.

### Uso

Apri una nuova chat e chiedi, per esempio:

> Fammi la presentazione PoliNetwork per l'assemblea dei soci del 15 novembre in aula 3.1.

Allega anche appunti, verbali o documenti: Claude li usa come fonte dei contenuti. Per foto e
sticker, caricali nella chat e di' in quale slide vanno. Alla fine Claude ti dà il file `.html`
da scaricare (vedi [4. Come funziona](#4-come-funziona-una-volta-installata)).

**Limite:** nel sito e nell'app di solito non c'è un browser per il controllo automatico delle
slide. Claude te lo segnala: apri il file e dai un'occhiata prima di presentare.

---

## 2. Claude Code

**Serve:** [Claude Code](https://code.claude.com) installato, Git e **Python 3.10 o più recente**.
Per il controllo automatico delle slide serve anche **Google Chrome** o **Chromium**.

### Installazione

Apri il terminale ed esegui:

```bash
git clone https://github.com/PoliNetworkOrg/skills ~/polinetwork-skills
mkdir -p ~/.claude/skills
ln -s ~/polinetwork-skills/skills/polinetwork-slides ~/.claude/skills/polinetwork-slides
```

Su **Windows** (PowerShell), al posto delle ultime due righe:

```powershell
New-Item -ItemType Directory -Force "$HOME\.claude\skills"
Copy-Item -Recurse "$HOME\polinetwork-skills\skills\polinetwork-slides" "$HOME\.claude\skills\polinetwork-slides"
```

Su Windows la cartella è una copia: dopo ogni aggiornamento va ricopiata.

In alternativa, se hai Node.js, installala con un solo comando (senza clonare la repo):

```bash
npx skills add PoliNetworkOrg/skills --skill polinetwork-slides -a claude-code -g
```

Se usi già la skill su claude.ai con lo stesso account, l'app desktop di Claude Code può
caricarla anche da lì.

### Uso

Apri Claude Code nella cartella dove vuoi salvare la presentazione, per esempio:

```bash
mkdir -p ~/assemblee/2026-11 && cd ~/assemblee/2026-11
claude
```

Poi scrivi la richiesta in linguaggio normale:

> Fammi la presentazione per l'assemblea dei soci del 15 novembre, versione parlata, con i meme.
> I contenuti sono in appunti.md.

Oppure richiama la skill per nome con `/polinetwork-slides`, seguito dalla richiesta.

### Aggiornare

```bash
cd ~/polinetwork-skills && git pull
```

Se l'hai installata con `npx skills`: `npx skills update polinetwork-slides`.

---

## 3. Codex

**Serve:** [Codex](https://developers.openai.com/codex) installato e **Python 3.10 o più recente**.
Per il controllo automatico delle slide serve anche **Google Chrome** o **Chromium**.

### Installazione (metodo semplice)

Apri Codex e scrivi:

> $skill-installer installa la skill da https://github.com/PoliNetworkOrg/skills/tree/main/skills/polinetwork-slides

Poi chiudi e riapri Codex.

### Installazione (con Git, per aggiornarla con un comando)

```bash
git clone https://github.com/PoliNetworkOrg/skills ~/polinetwork-skills
mkdir -p ~/.agents/skills
ln -s ~/polinetwork-skills/skills/polinetwork-slides ~/.agents/skills/polinetwork-slides
```

Con Node.js, in alternativa: `npx skills add PoliNetworkOrg/skills --skill polinetwork-slides -a codex -g`.

Su Windows copia la cartella in `%USERPROFILE%\.agents\skills\polinetwork-slides`, come per
Claude Code. Poi chiudi e riapri Codex.

### Uso

Apri Codex nella cartella dove vuoi salvare la presentazione e scrivi la richiesta in linguaggio
normale:

> Fammi la presentazione per il General Meeting del 12 ottobre, versione parlata, essenziale, in inglese.

Oppure richiama la skill per nome con `$polinetwork-slides`, seguito dalla richiesta.

### Aggiornare

Con Git: `cd ~/polinetwork-skills && git pull`. Con `npx skills`: `npx skills update polinetwork-slides`. Con `$skill-installer`: cancella la cartella
`~/.codex/skills/polinetwork-slides` e reinstalla.

---

## 4. Come funziona, una volta installata

### Cosa ti chiede l'assistente

1. **Parlata o autoesplicativa?** Parlata: qualcuno la proietta e ci parla sopra. Autoesplicativa:
   si manda a chi non c'era o si legge in differita, e ogni slide si capisce da sola, con frasi
   complete, un riquadro "In breve" dove serve, una sintesi iniziale e il glossario delle sigle.
   Non c'è una versione breve e una lunga: le slide sono quante servono per i tuoi contenuti.
2. **Quanto densa?** Essenziale: poche parole per slide, solo i punti chiave (nell'autoesplicativa,
   una slide per argomento). Dettagliata: più contesto per slide (nell'autoesplicativa, ogni
   argomento con contesto, perché e risultati).
3. **Lingua:** italiano o inglese.
4. **Occasione:** che incontro è, data e luogo.
5. **Contenuti:** argomenti, numeri, persone, eventi, scadenze.
6. **Immagini:** foto, screenshot (delle app meglio in tema chiaro) e i documenti di cui parli
   (lo statuto, un regolamento, un volantino in PDF): invece di descriverli, la slide ne mostra la
   pagina. Per i link da aprire in sala l'assistente propone un QR.
7. **Con sticker meme o senza?** In tutte e due le versioni. Se li vuoi, l'assistente propone dove
   metterli e usa i tuoi oppure i gatti meme già pronti nella skill; se no, la presentazione non ne ha.
8. **Animazioni sulla slide?** Oltre agli ingressi, effetti che si muovono mentre la slide è aperta:
   fuochi d'artificio, coriandoli, cuori che escono dal telefono, numeri che contano, una luce che
   corre sui bordi delle card, persone che girano in cerchio… L'assistente propone quale effetto su
   quale slide. Nel PDF e nella finestra del presentatore restano ferme.
9. **Giochi dal vivo?** Con PoliNetwork Live il pubblico risponde dal telefono: domande con la
   nuvola di parole, sondaggi, «lo compreresti?», ruota della fortuna, lotteria, quiz (anche su una
   foto sfocata o coperta), stima di un numero e classifica a punti. Dici quali giochi, dove, le
   domande e le risposte giuste; l'assistente ti dà l'elenco delle attività da creare nell'admin.
10. **Struttura:** se vuoi l'indice, i divisori di sezione (con il numero della parte, 01, 02…) e il nome della sezione in
   alto a destra. Di default tutti e tre nella parlata, solo il nome della sezione
   nell'autoesplicativa.

**I contenuti li decidi tu.** L'assistente impagina e riformula, ma non inventa numeri, nomi o
argomenti. Gli unici dati che inserisce da solo sono il codice fiscale per il 5x1000, il sito e il
link al recruiting. Prima di creare le slide ti mostra la **scaletta**, cioè l'elenco delle slide
con il loro contenuto: controllala e correggila.

Se un dato non ce l'hai ancora (per esempio una cifra del bilancio), di' "lascialo da completare":
nella slide comparirà evidenziato in azzurro, tipo `[€]`.

### Versione da leggere a partire da una già fatta

Dopo l'assemblea puoi chiedere, nella stessa cartella:

> Fai la versione autoesplicativa di assemblea-2026-11-15.

L'assistente parte dalla presentazione proiettata, trasforma le note di chi ha parlato in testo
nelle slide e ti chiede, in un solo messaggio, le informazioni che mancano per spiegare tutto (per
esempio l'esito delle votazioni). Il risultato è un file separato, per esempio
`assemblea-2026-11-15-lettura.html`.

### I file che ottieni

| File | A cosa serve |
|---|---|
| `nome.html` | La presentazione: **si apre con Chrome, si proietta e si manda agli altri** |
| `nome.slides.html` | Il sorgente: serve all'assistente per fare modifiche |
| `img/` | Le immagini (foto, sticker). Se ne manca una, nella slide compare un riquadro con il nome del file da aggiungere |

Per modificare la presentazione, chiedi all'assistente nella stessa cartella, per esempio "nella
slide 5 cambia il titolo in…" oppure "ho aggiunto le foto in img/, ricompila".

Se hai ricevuto solo il file `.html` da qualcun altro, chiedi all'assistente di **estrarre il
sorgente**: ricrea `nome.slides.html` e le immagini.

### Presentare

Apri `nome.html` con **Google Chrome** (Edge e Brave vanno bene uguale).

| Tasto | Azione |
|---|---|
| → oppure Spazio | slide successiva |
| ← | slide precedente |
| **F** | schermo intero |
| **O** | panoramica di tutte le slide: clic su una per andarci |
| **P** oppure **Ctrl+P** (⌘P su Mac) | finestra del presentatore (note, timer, slide successiva): tienila sul tuo schermo e proietta l'altra |
| **S** | stampa / esporta in PDF |
| Home / Fine | prima / ultima slide |

Nelle slide di **votazione**, clic su Favorevoli, Contrari o Astenuti per aggiungere un voto;
**Maiusc + clic** per toglierlo.

### Giochi dal vivo (PoliNetwork Live)

Se la presentazione ha dei giochi:
1. **Prima dell'assemblea**, in [live.polinetwork.org/admin](https://live.polinetwork.org/admin)
   crea le attività dell'elenco che ti ha dato l'assistente (Activities: slug e tipo identici, la
   domanda, le scelte scritte come nelle slide, le risposte giuste, il numero vero delle stime).
   Se c'è la classifica, mettile tutte nella stessa presentazione (Presentations).
2. **In sala**, apri la presentazione e premi **Live** nella barra in basso a destra: server
   `https://live.polinetwork.org` e la chiave che trovi in Admin → API. Il pallino diventa verde.
   La chiave non viene salvata: se ricarichi la pagina, va inserita di nuovo.
3. Da lì basta cambiare slide: i giochi si aprono sui telefoni da soli e le slide dei risultati si
   aggiornano mentre arrivano le risposte. Sulle slide dei giochi ci sono i pulsanti **Gira**,
   **Estrai il numero**, **Rivela la risposta**, **Svela il numero**; chi vince compare in grande con
   i coriandoli. Il pubblico entra da **polinet.cc/live** (il QR sulle slide) con l'account PoliNetwork.
4. Per rifare un gioco: **Reset answers** sull'attività nell'admin.

Provalo prima con due telefoni. Nel PDF i giochi restano fermi con la domanda e il QR.

### Esportare in PDF

Premi **S** oppure il pulsante con la stampante nella barra in basso a destra (compare muovendo
il mouse). Ctrl+P non stampa: nelle presentazioni apre il presentatore.

Nella finestra di stampa:
- **Chrome / Edge / Brave:** Destinazione **Salva come PDF**, Margini **Nessuno**, spunta
  **Grafica di sfondo** → Salva.
- **Firefox:** Destinazione **Salva come PDF**, in **Altre impostazioni** Margini **Nessuno** e
  spunta **Stampa sfondi** → Salva.

Ogni slide diventa una pagina. Prima di aprire la stampa la presentazione si ferma un attimo:
porta ogni animazione al suo stato finale e aspetta che sfondo, vetro e foto siano pronti, così
puoi stampare anche mentre una slide sta ancora entrando. Senza "Grafica di sfondo" / "Stampa
sfondi" spariscono sfondo e card in vetro. Il PDF è verificato con Chrome e Firefox. Nel PDF
lo sfondo è fermo, le animazioni spente e le parole in gradiente hanno una tinta sola, così si
vedono in tutti i lettori PDF.

---

## 5. Problemi comuni

| Problema | Soluzione |
|---|---|
| L'assistente non usa la skill | Richiamala per nome: `/polinetwork-slides` in Claude Code, `$polinetwork-slides` in Codex. Su claude.ai controlla che sia accesa in Customize → Skills. Dopo l'installazione riavvia Claude Code o Codex. |
| Su claude.ai la skill non compare o non parte | Controlla che **Code execution and file creation** sia attivo in Settings → Capabilities. |
| "Chrome/Chromium non trovato" | Installa Google Chrome. Il controllo automatico è facoltativo: la presentazione funziona lo stesso, ma guardala prima di presentare. |
| `python3: command not found` | Installa Python 3.10 o più recente da [python.org](https://www.python.org/downloads/). Su Windows il comando può chiamarsi `python` o `py`. |
| In una slide c'è un riquadro tratteggiato | Manca un'immagine: mettila in `img/` con il nome indicato e chiedi di ricompilare. |
| Le animazioni scattano sul proiettore | Apri il file con `?static` in fondo all'indirizzo (es. `…/nome.html?static`): tutto resta fermo. |
