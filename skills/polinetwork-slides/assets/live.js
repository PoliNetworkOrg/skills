/*
  PoliNetwork Slides — giochi e domande dal vivo con PoliNetwork Live (live-audience)

  Il relatore preme "Live" nella barra in basso, scrive l'indirizzo del server e la chiave API
  (Admin → API): la chiave resta solo in memoria in questa scheda. Da lì ogni cambio di slide
  mette sui telefoni l'attività giusta, tramite il client ufficiale LiveAudience (live-audience.js,
  incluso da build.py):
    - data-live="slug"            l'attività va sul palco con le risposte aperte;
    - data-live-status="closed"   sul palco, risposte chiuse (la slide dei risultati);
    - data-live="clear" o niente  schermata d'attesa (i telefoni mostrano la classifica, se c'è).
  I giochi con un esito (quiz, stima, lotteria) restano chiusi quando hanno già un esito.

  Senza collegamento (PDF, ?static, ?check, lettura) ogni componente mostra lo stato scritto nel
  sorgente: la domanda con il QR, oppure l'esito (data-answer, data-winner, data-number; voci con
  data-n nella nuvola, nel sondaggio e nei prezzi; data-points nella classifica).
*/
(() => {
  const root = document.documentElement;
  const params = new URLSearchParams(location.search);
  if (params.has("presenter")) return;
  const STATIC = params.has("static") || params.has("check") || params.has("embed");
  const READ = root.classList.contains("read");
  const LANG = (root.lang || "it").slice(0, 2) === "en" ? "en" : "it";
  const NF = new Intl.NumberFormat(LANG === "en" ? "en-GB" : "it-IT");
  const fmt = (n) => NF.format(n);
  const plural = (n, one, many) => `${fmt(n)} ${n === 1 ? one : many}`;
  const T = {
    it: {
      people: (n) => plural(n, "partecipante", "partecipanti"),
      answers: (n) => plural(n, "risposta", "risposte"),
      voters: (n) => (n ? `${plural(n, "persona ha", "persone hanno")} votato` : "In attesa dei voti"),
      top: (n) => `, le ${n} voci più frequenti`,
      yesNo: (n, y, no) => `${plural(n, "risposta", "risposte")}: ${fmt(y)} sì, ${fmt(no)} no`,
      waiting: "In attesa delle risposte",
      winner: "Vince",
      noWinner: "Nessun vincitore",
      nobodyRight: "Nessuno ha indovinato",
      nobody: "Nessuno ha partecipato",
      answer: "La risposta: ",
      correct: (n) => `${plural(n, "risposta giusta", "risposte giuste")}`,
      real: "Il numero giusto: ",
      drawn: "Numero estratto: ",
      said: "Ha detto ",
      picked: "Ha scelto ",
      tie: (n) => `Pari merito tra ${n}: sorteggiato un vincitore`,
      drawing: "Chiudiamo le risposte ed estraiamo…",
      tieDraw: (n) => `Pari merito tra ${n}: sorteggiamo chi vince…`,
      spin: "Gira",
      draw: "Estrai il numero",
      reveal: "Rivela la risposta",
      revealNumber: "Svela il numero",
      needTwo: "Servono almeno due partecipanti.",
      no: "No",
      yes: "Sì, ",
      points: "punti",
      boardEmpty: "La classifica compare con i primi punti",
      prev: "Precedenti",
      next: "Successive",
      connect: "Live",
      title: "PoliNetwork Live",
      intro: "Indirizzo del server Live e chiave API (Admin → API). La chiave resta solo in questa scheda: dopo un ricaricamento va inserita di nuovo.",
      server: "Server Live",
      key: "Chiave API",
      submit: "Collega",
      off: "Scollega",
      cancel: "Annulla",
      connected: "Live collegato",
      disconnected: "Live scollegato",
      badUrl: "Indirizzo del server non valido.",
      notServer: "L'indirizzo deve essere quello del server Live (non un link abbreviato).",
      unreachable: "Server Live non raggiungibile.",
      timeout: "Il server Live non risponde.",
      missing: "Crea prima nell'admin: ",
      wrongType: (t) => `l'attività deve essere di tipo ${t}`,
      moved: "La slide è cambiata: torna sulla slide del gioco.",
      retry: "Premi Live per riprovare.",
    },
    en: {
      people: (n) => plural(n, "participant", "participants"),
      answers: (n) => plural(n, "answer", "answers"),
      voters: (n) => (n ? `${plural(n, "person has", "people have")} voted` : "Waiting for votes"),
      top: (n) => `, the ${n} most frequent`,
      yesNo: (n, y, no) => `${plural(n, "answer", "answers")}: ${fmt(y)} yes, ${fmt(no)} no`,
      waiting: "Waiting for answers",
      winner: "Winner",
      noWinner: "No winner",
      nobodyRight: "Nobody got it right",
      nobody: "Nobody took part",
      answer: "The answer: ",
      correct: (n) => `${plural(n, "right answer", "right answers")}`,
      real: "The real number: ",
      drawn: "Number drawn: ",
      said: "Guessed ",
      picked: "Picked ",
      tie: (n) => `A tie between ${n}: one winner drawn`,
      drawing: "Closing answers and drawing…",
      tieDraw: (n) => `A tie between ${n}: drawing the winner…`,
      spin: "Spin",
      draw: "Draw the number",
      reveal: "Reveal the answer",
      revealNumber: "Reveal the number",
      needTwo: "At least two participants are needed.",
      no: "No",
      yes: "Yes, ",
      points: "points",
      boardEmpty: "The leaderboard appears with the first points",
      prev: "Previous",
      next: "Next",
      connect: "Live",
      title: "PoliNetwork Live",
      intro: "Live server address and API key (Admin → API). The key stays in this tab only: enter it again after a reload.",
      server: "Live server",
      key: "API key",
      submit: "Connect",
      off: "Disconnect",
      cancel: "Cancel",
      connected: "Live connected",
      disconnected: "Live disconnected",
      badUrl: "Invalid server address.",
      notServer: "Use the address of the Live server itself (not a short link).",
      unreachable: "Live server unreachable.",
      timeout: "The Live server is not answering.",
      missing: "Create these in the admin first: ",
      wrongType: (t) => `the activity must be a ${t}`,
      moved: "The slide changed: go back to the game slide.",
      retry: "Press Live to try again.",
    },
  }[LANG];
  // nome dei tipi come nell'admin di live-audience
  const LABEL = {
    poll: "Poll",
    "word-cloud": "Word cloud",
    "purchase-interest": "Purchase interest",
    wheel: "Wheel of fortune",
    "number-lottery": "Number lottery",
    "memory-quiz": "Memory quiz",
    "number-estimate": "Guess the real number",
  };

  const slides = [...document.querySelectorAll("#stage > .slide")];
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  };
  const norm = (s) => String(s ?? "").normalize("NFKC").toLowerCase().replace(/\s+/g, " ").trim().replace(/[.!?]+$/, "");
  const num = (v) => (v === undefined || v === "" ? null : Number(String(v).replace(/[^\d.-]/g, "")));
  const fx = (node, name) => node.dispatchEvent(new CustomEvent("pn:fx", { bubbles: true, detail: name }));
  const svgShapes = {
    hoodie: '<path d="M70 36Q100 12 130 36L160 56 182 122 160 128 148 88V182H52V88L40 128 18 122 40 56Z"/><path class="detail" d="M78 40Q100 64 122 40M74 140H126V164H74Z"/><text x="100" y="128">?</text>',
    tshirt: '<path d="M62 32 86 22Q100 38 114 22L138 32 176 62 156 88 140 78V182H60V78L44 88 24 62Z"/><text x="100" y="132">?</text>',
    cap: '<path d="M30 128Q30 52 100 48Q170 52 170 128Z"/><path d="M24 128H186Q190 146 160 146H24Z"/><path class="detail" d="M100 50V126"/><text x="100" y="116">?</text>',
    more: '<text x="100" y="160">?</text>',
  };

  /* ---------- esito: chi vince, risposta, numero ---------- */
  // lines: [[testo, grassetto], …]
  function outcome(comp, { winner, none, lines = [] }) {
    const box = comp.querySelector(".live-outcome");
    if (!box) return false;
    const sig = JSON.stringify([winner, none, lines]);
    if (box.dataset.sig === sig) return false;
    box.dataset.sig = sig;
    box.replaceChildren();
    if (winner) {
      box.append(el("span", "label", T.winner), el("strong", winner.length > 24 ? "long" : "", winner));
    } else if (none) box.append(el("p", "none", none));
    for (const [text, bold] of lines) {
      const p = el("p", "", text);
      if (bold !== undefined) p.append(el("b", "", bold));
      box.append(p);
    }
    box.classList.remove("new");
    if (winner || none) {
      void box.offsetWidth;
      box.classList.add("new");
    }
    return true;
  }
  function clearOutcome(comp) {
    const box = comp.querySelector(".live-outcome");
    if (!box) return;
    box.replaceChildren();
    delete box.dataset.sig;
    box.classList.remove("new");
  }
  // coriandoli una volta per esito (drawnAt), solo se c'è un vincitore
  function celebrate(comp, key) {
    if (!key || comp._celebrated === key) return;
    comp._celebrated = key;
    fx(comp, "confetti");
  }

  /* ---------- pannello per partecipare ---------- */
  function joinPanel(comp, actionLabel) {
    const panel = comp.querySelector(":scope > .live-join") || comp;
    const count = el("p", "live-count");
    count.setAttribute("aria-live", "polite");
    panel.append(count);
    let action = null;
    if (actionLabel) {
      action = el("button", "live-action", actionLabel);
      action.type = "button";
      action.hidden = true;
      action.addEventListener("click", (e) => e.currentTarget.blur());
      panel.append(action);
    }
    const box = el("div", "live-outcome");
    box.setAttribute("aria-live", "polite");
    panel.append(box);
    return { count, action };
  }
  const visualOf = (comp) => [...comp.children].find((c) => !c.matches(".live-join, .prize"));

  /* ---------- componenti ---------- */
  const BUILD = {
    // quiz: testo libero, scelte (ul.choices), ordine (ol.order), foto (.live-photo: blur, after, .hide)
    "live-quiz"(comp) {
      const { count, action } = joinPanel(comp, T.reveal);
      const photo = comp.querySelector(".live-photo");
      // senza immagine: il punto di domanda; a quiz risolto l'esito va al centro (live-text)
      if (!visualOf(comp)) comp.classList.add("live-text");
      if (!visualOf(comp) || photo?.classList.contains("after")) comp.prepend(el("div", "live-mystery", "?"));
      comp.querySelector(".live-mystery")?.setAttribute("aria-hidden", "true");
      if (photo?.classList.contains("blur")) photo.append(Object.assign(el("span", "q", "?"), { ariaHidden: "true" }));
      photo?.querySelectorAll(".hide").forEach((h) => h.textContent.trim() || (h.textContent = "?"));
      const choices = comp.querySelector(".choices");
      const order = comp.querySelector(".order");
      const items = order ? [...order.children] : [];
      const label = (li) => (li.querySelector("span")?.textContent ?? li.textContent).trim();
      const render = (draw) => {
        const solved = Boolean(draw);
        comp.classList.toggle("live-solved", solved);
        if (solved) comp.classList.remove("live-revealing");
        choices?.querySelectorAll(":scope > li").forEach((li) => li.classList.toggle("right", solved && norm(label(li)) === norm(draw.answer)));
        if (order) {
          if (solved) {
            const want = draw.answer.split("→").map(norm);
            const sorted = [...items].sort((a, b) => (want.indexOf(norm(label(a))) + 1 || 99) - (want.indexOf(norm(label(b))) + 1 || 99));
            order.append(...sorted);
          } else order.append(...items);
        }
        if (!solved) return clearOutcome(comp);
        const lines = [];
        if (!choices && !order) lines.push([T.answer, draw.answer]);
        if (typeof draw.correct === "number") lines.push([T.correct(draw.correct)]);
        outcome(comp, draw.winner ? { winner: draw.winner.name, lines } : { none: T.nobodyRight, lines });
      };
      const c = {
        type: "memory-quiz",
        decided: true,
        busy: false,
        update({ results }) {
          count.textContent = T.people(results.totalParticipants);
          render(results.draw);
          action.disabled = c.busy || Boolean(results.draw);
          if (results.draw?.winner) celebrate(comp, results.draw.drawnAt);
        },
        connect(api) {
          c.api = api;
          action.hidden = false;
          if (photo?.classList.contains("blur") && !comp.classList.contains("live-solved")) comp.classList.add("live-revealing");
        },
        disconnect() {
          c.api = null;
          action.hidden = true;
          comp.classList.remove("live-revealing");
        },
      };
      action.addEventListener("click", async () => {
        if (c.busy || !c.api) return;
        c.busy = action.disabled = true;
        try {
          const data = await c.api.draw();
          c.busy = false;
          c.update(data);
        } catch (e) {
          c.busy = action.disabled = false;
          count.textContent = e.message;
        }
      });
      const answer = comp.dataset.answer;
      if (answer !== undefined) render({ answer, winner: comp.dataset.winner ? { name: comp.dataset.winner } : null });
      return c;
    },

    // stima del numero vero: il gettone con il numero, oppure il numero in un bollo sulla foto
    "live-estimate"(comp) {
      const { count, action } = joinPanel(comp, T.revealNumber);
      const photo = comp.querySelector(".live-photo");
      if (photo) photo.append(el("b", "live-number", "?"));
      else {
        const coin = el("div", "live-coin");
        coin.setAttribute("aria-hidden", "true");
        const rim = Array.from({ length: 13 }, (_, i) => `<i style="--z:${(i - 6) * 2}px"></i>`).join("");
        coin.innerHTML = `<div class="spin"><div class="rim">${rim}</div><div class="face"><span>N°</span><b>?</b></div><div class="face back"><span>N°</span><b>?</b></div></div>`;
        comp.prepend(coin);
      }
      const faces = [...comp.querySelectorAll(".live-coin .face > b, .live-photo > .live-number")];
      const setNumber = (v) => faces.forEach((f) => {
        const t = v === null ? "?" : fmt(v);
        f.textContent = t;
        if (!photo) f.style.setProperty("--size", t.length > 3 ? `${Math.min(120, 380 / t.length)}px` : "160px");
      });
      const render = (draw) => {
        comp.classList.toggle("live-solved", Boolean(draw));
        setNumber(draw ? draw.number : null);
        if (!draw) return clearOutcome(comp);
        const lines = [[T.real, fmt(draw.number)]];
        if (draw.winner?.number !== undefined) lines.push([T.said, fmt(draw.winner.number)]);
        if (draw.tied > 1) lines.push([T.tie(draw.tied)]);
        outcome(comp, draw.winner ? { winner: draw.winner.name, lines } : { none: T.nobody, lines });
      };
      const c = {
        type: "number-estimate",
        decided: true,
        update({ results }) {
          count.textContent = T.people(results.totalParticipants);
          render(results.draw);
          action.disabled = c.busy || Boolean(results.draw);
          if (results.draw?.winner) celebrate(comp, results.draw.drawnAt);
        },
        connect(api) {
          c.api = api;
          action.hidden = false;
        },
        disconnect() {
          c.api = null;
          action.hidden = true;
        },
      };
      action.addEventListener("click", async () => {
        if (c.busy || !c.api) return;
        c.busy = action.disabled = true;
        try {
          const data = await c.api.draw();
          c.busy = false;
          c.update(data);
        } catch (e) {
          c.busy = action.disabled = false;
          count.textContent = e.message;
        }
      });
      const n = num(comp.dataset.number);
      if (n !== null) render({ number: n, winner: comp.dataset.winner ? { name: comp.dataset.winner } : null });
      return c;
    },

    // lotteria 0–100: la sfera trema mentre il server estrae, poi mostra il numero
    "live-lotto"(comp) {
      const { count, action } = joinPanel(comp, T.draw);
      const sphere = el("div", "live-sphere");
      sphere.innerHTML = '<div class="aura" aria-hidden="true"></div><div class="drum"><div class="smoke" aria-hidden="true"><i></i><i></i><i></i></div><div class="stars" aria-hidden="true">✦ <span>✧</span> ✦</div><div class="number" aria-live="polite">?</div></div><div class="base" aria-hidden="true"></div>';
      comp.prepend(sphere);
      const number = sphere.querySelector(".number");
      const render = (draw) => {
        comp.classList.toggle("live-solved", Boolean(draw));
        sphere.classList.toggle("revealed", Boolean(draw));
        number.textContent = draw ? fmt(draw.number) : "?";
        if (!draw) return clearOutcome(comp);
        const w = draw.winners?.[0];
        const lines = [[T.drawn, fmt(draw.number)]];
        if (w?.number !== undefined) lines.push([T.picked, fmt(w.number)]);
        if (draw.closest?.length > 1) lines.push([T.tie(draw.closest.length)]);
        outcome(comp, w ? { winner: w.name, lines } : { none: T.noWinner, lines });
      };
      let latest = null;
      const c = {
        type: "number-lottery",
        decided: true,
        update(data) {
          latest = data.results;
          if (c.busy) return;
          count.textContent = T.people(latest.totalParticipants);
          render(latest.draw);
          action.disabled = !latest.totalParticipants || Boolean(latest.draw);
          if (latest.draw?.winners?.length) celebrate(comp, latest.draw.drawnAt);
        },
        connect(api) {
          c.api = api;
          action.hidden = false;
        },
        disconnect() {
          c.api = null;
          action.hidden = true;
        },
      };
      action.addEventListener("click", async () => {
        if (c.busy || !c.api || latest?.draw) return;
        c.busy = action.disabled = true;
        count.textContent = T.drawing;
        try {
          const data = await c.api.draw();
          latest = data.results;
          // l'esito è già salvato sul server: la scossa è solo scena
          sphere.classList.remove("revealed");
          sphere.classList.add("drawing");
          await new Promise((r) => setTimeout(r, matchMedia("(prefers-reduced-motion: reduce)").matches ? 300 : 2400));
          sphere.classList.remove("drawing");
          sphere.classList.add("revealed");
          number.textContent = fmt(latest.draw.number);
          if (latest.draw.closest?.length > 1) {
            count.textContent = T.tieDraw(latest.draw.closest.length);
            await new Promise((r) => setTimeout(r, 2000));
          }
        } catch (e) {
          sphere.classList.remove("drawing");
          count.textContent = e.message;
          c.busy = action.disabled = false;
          return;
        }
        c.busy = false;
        c.update({ results: latest });
      });
      const n = num(comp.dataset.number);
      if (n !== null) render({ number: n, winners: comp.dataset.winner ? [{ name: comp.dataset.winner }] : [] });
      return c;
    },

    // ruota della fortuna: si iscrive chi è collegato; Gira chiude le iscrizioni e sceglie
    "live-wheel"(comp) {
      const { count } = joinPanel(comp);
      const stage = el("div", "live-wheel-stage");
      stage.innerHTML = '<canvas width="1040" height="1040"></canvas><span class="pointer" aria-hidden="true"></span>';
      const action = el("button", "live-action", T.spin);
      action.type = "button";
      action.hidden = true;
      stage.append(action);
      comp.prepend(stage);
      const canvas = stage.querySelector("canvas");
      const ctx = canvas.getContext("2d");
      const size = canvas.width, r = size / 2;
      const colors = ["#1156ae", "#1d6fe0", "#0e9fb3", "#5b5bd6", "#0369a1", "#38bdf8"];
      let names = [], angle = 0, spinning = false;
      const draw = () => {
        const list = names.length ? names : Array(8).fill("?");
        const n = list.length, step = (Math.PI * 2) / n;
        ctx.clearRect(0, 0, size, size);
        list.forEach((name, i) => {
          const a0 = angle + i * step - Math.PI / 2;
          ctx.beginPath();
          ctx.moveTo(r, r);
          ctx.arc(r, r, r - 4, a0, a0 + step);
          ctx.closePath();
          ctx.fillStyle = colors[i % colors.length];
          ctx.fill();
          ctx.strokeStyle = "rgb(255 255 255 / 0.6)";
          ctx.lineWidth = 4;
          ctx.stroke();
          ctx.save();
          ctx.translate(r, r);
          const mid = a0 + step / 2;
          // sulla metà sinistra il nome si gira, così si legge sempre dritto
          const flip = Math.cos(mid) < 0;
          ctx.rotate(flip ? mid + Math.PI : mid);
          ctx.fillStyle = "#fff";
          ctx.textAlign = flip ? "left" : "right";
          ctx.textBaseline = "middle";
          ctx.font = `600 ${Math.max(22, Math.min(46, (step * r) / 2.4))}px Poppins, sans-serif`;
          ctx.fillText(name.length > 18 ? `${name.slice(0, 17)}…` : name, flip ? -(r - 36) : r - 36, 0);
          ctx.restore();
        });
      };
      const c = {
        type: "wheel",
        update({ results }) {
          if (spinning) return;
          count.textContent = T.people(results.totalParticipants);
          if (JSON.stringify(results.names) !== JSON.stringify(names)) {
            names = [...results.names];
            comp.classList.remove("live-solved");
            clearOutcome(comp);
            draw();
          }
          action.disabled = names.length < 2;
        },
        connect(api) {
          c.api = api;
          action.hidden = false;
          action.disabled = names.length < 2;
        },
        disconnect() {
          c.api = null;
          action.hidden = true;
        },
      };
      action.addEventListener("click", async (e) => {
        e.currentTarget.blur();
        if (spinning || !c.api) return;
        spinning = action.disabled = true;
        let list;
        try {
          list = await c.api.names();
          if (list.length < 2) throw new Error(T.needTwo);
        } catch (err) {
          spinning = false;
          action.disabled = names.length < 2;
          count.textContent = err.message;
          return;
        }
        names = [...list];
        comp.classList.remove("live-solved");
        clearOutcome(comp);
        count.textContent = T.people(list.length);
        const n = list.length, step = (Math.PI * 2) / n;
        const rnd = new Uint32Array(1), limit = 4294967296 - (4294967296 % n);
        do crypto.getRandomValues(rnd);
        while (rnd[0] >= limit);
        const pick = rnd[0] % n;
        // il centro della fetta scelta finisce sotto la freccia, in alto
        const target = -(pick * step + step / 2), from = angle;
        const to = from + (6 + Math.floor(Math.random() * 3)) * Math.PI * 2 + ((((target - from) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2));
        const t0 = performance.now(), dur = matchMedia("(prefers-reduced-motion: reduce)").matches ? 600 : 6000;
        const frame = (now) => {
          const t = Math.min(1, (now - t0) / dur);
          angle = from + (to - from) * (1 - (1 - t) ** 4);
          draw();
          if (t < 1) return requestAnimationFrame(frame);
          angle = to % (Math.PI * 2);
          spinning = false;
          action.disabled = false;
          comp.classList.add("live-solved");
          outcome(comp, { winner: list[pick] });
          celebrate(comp, `${performance.now()}`);
        };
        requestAnimationFrame(frame);
      });
      draw();
      document.fonts?.ready.then(draw);
      if (comp.dataset.winner) {
        comp.classList.add("live-solved");
        outcome(comp, { winner: comp.dataset.winner });
      }
      return c;
    },

    // nuvola di parole: più grandi quelle ripetute da più persone, sparse senza sovrapporsi
    "live-cloud"(comp) {
      const total = el("p", "live-total");
      comp.after(total);
      const statics = [...comp.querySelectorAll(":scope > [data-n]")].map((s) => ({ text: s.textContent.trim(), count: num(s.dataset.n) || 1 }));
      const layout = (words, respondents) => {
        const max = words.reduce((m, w) => Math.max(m, w.count), 1);
        const entries = [...words].sort((a, b) => b.count - a.count || a.text.localeCompare(b.text)).slice(0, 40);
        const width = comp.clientWidth, height = comp.clientHeight, gap = 28;
        let shown = 0;
        for (const scale of [1, 0.82, 0.64, 0.48]) {
          comp.replaceChildren();
          const placed = [];
          for (const { text, count } of entries) {
            const w = el("span", "", text);
            w.style.setProperty("--size", `${Math.round(22 + (74 * count * scale) / max)}px`);
            w.style.maxWidth = `${Math.max(1, width - gap * 2)}px`;
            comp.append(w);
            const ww = w.offsetWidth, hh = w.offsetHeight;
            if (ww > width - gap * 2 || hh > height - gap * 2) {
              w.remove();
              continue;
            }
            // posizioni deterministiche su tutta l'area, scartando quelle che si sovrappongono
            let hash = 2166136261;
            for (const ch of text) hash = Math.imul(hash ^ ch.codePointAt(0), 16777619) >>> 0;
            const seed = hash / 4294967296;
            let best = null;
            for (let i = 0; i < 240; i++) {
              const x = gap + ((seed + i * 0.61803398875) % 1) * (width - ww - gap * 2);
              const y = gap + ((seed * 7 + i * 0.41421356237) % 1) * (height - hh - gap * 2);
              if (placed.some((p) => x < p.x + p.w + gap && x + ww + gap > p.x && y < p.y + p.h + gap && y + hh + gap > p.y)) continue;
              const score = placed.length ? Math.min(...placed.map((p) => ((x + ww / 2 - p.x - p.w / 2) / width) ** 2 + ((y + hh / 2 - p.y - p.h / 2) / height) ** 2)) : -i;
              if (!best || score > best.score) best = { x, y, score };
            }
            if (!best) {
              w.remove();
              continue;
            }
            if (entries.length === 1) best = { x: (width - ww) / 2, y: (height - hh) / 2 };
            w.style.left = `${best.x}px`;
            w.style.top = `${best.y}px`;
            placed.push({ x: best.x, y: best.y, w: ww, h: hh });
          }
          shown = placed.length;
          if (shown === entries.length) break;
        }
        if (!words.length) comp.append(el("p", "empty", T.waiting));
        total.textContent = respondents === null ? "" : T.answers(respondents) + (words.length > shown ? T.top(shown) : "");
      };
      const c = {
        type: "word-cloud",
        update({ results }) {
          layout(results.words, results.totalRespondents);
        },
      };
      const first = () => (statics.length ? layout(statics, num(comp.dataset.total)) : layout([], null));
      document.fonts.ready.then(first);
      return c;
    },

    // sondaggio: barre che crescono mentre arrivano i voti
    "live-poll"(comp) {
      const statics = [...comp.querySelectorAll(":scope > [data-n]")].map((s) => ({ label: s.textContent.trim(), votes: num(s.dataset.n) || 0, text: s.dataset.label }));
      comp.replaceChildren();
      const bars = el("div", "bars glass");
      bars.dataset.scale = "max";
      const total = el("p", "live-total");
      comp.append(bars, total);
      const render = (options, voters) => {
        const max = Math.max(1, ...options.map((o) => o.votes));
        options.forEach((o, i) => {
          let bar = bars.children[i];
          if (!bar) {
            bar = el("div", "bar");
            bar.append(el("span"), el("i"));
            bar.lastChild.append(el("em"));
            bars.append(bar);
          }
          bar.firstChild.textContent = o.label;
          bar.style.setProperty("--v", (o.votes / max) * 100);
          bar.querySelector("em").textContent = o.text || (o.percent !== undefined ? `${fmt(o.percent)}%` : fmt(o.votes));
        });
        while (bars.children.length > options.length) bars.lastChild.remove();
        total.textContent = voters === null ? "" : T.voters(voters);
      };
      const c = {
        type: "poll",
        update({ results }) {
          render(results.options, results.totalVoters);
        },
      };
      render(statics, num(comp.dataset.total));
      return c;
    },

    // disposti a comprare: tutti i No in una colonna, poi le fasce di prezzo dei Sì, 7 per pagina
    "live-price"(comp) {
      const statics = [...comp.querySelectorAll(":scope > [data-n]")];
      comp.replaceChildren();
      const cols = el("div", "cols");
      const pages = el("div", "pages");
      pages.hidden = true;
      const prev = el("button", "", "←"), next = el("button", "", "→"), info = el("span");
      prev.type = next.type = "button";
      prev.ariaLabel = T.prev;
      next.ariaLabel = T.next;
      pages.append(prev, info, next);
      const total = el("p", "live-total");
      comp.append(cols, pages, total);
      let latest = null, page = 0;
      const render = () => {
        if (!latest) return;
        const n = Math.max(1, Math.ceil(latest.bands.length / 7));
        page = Math.min(page, n - 1);
        pages.hidden = n === 1;
        info.textContent = `${page + 1} / ${n}`;
        prev.disabled = page === 0;
        next.disabled = page === n - 1;
        total.textContent = latest.totalRespondents === null ? "" : T.yesNo(latest.totalRespondents, latest.yes, latest.no);
        cols.replaceChildren();
        if (!latest.totalRespondents && !latest.static) return void cols.append(el("p", "empty", T.waiting));
        const shown = [{ label: T.no, count: latest.no, no: true }, ...latest.bands.slice(page * 7, page * 7 + 7).map((b) => ({ label: latest.static ? b.label : T.yes + b.label, count: b.count }))];
        const max = Math.max(1, latest.no, ...latest.bands.map((b) => b.count));
        for (const s of shown) {
          const col = el("div", `col${s.no ? " no" : ""}`);
          col.style.setProperty("--h", (s.count / max) * 100);
          col.append(el("b", "", fmt(s.count)), el("i"), el("span", "", s.label));
          cols.append(col);
        }
      };
      prev.onclick = () => (page--, render());
      next.onclick = () => (page++, render());
      const c = {
        type: "purchase-interest",
        update({ results }) {
          latest = results;
          render();
        },
      };
      if (statics.length) {
        const no = statics.find((s) => s.classList.contains("no"));
        const bands = statics.filter((s) => s !== no).map((s) => ({ label: s.textContent.trim(), count: num(s.dataset.n) || 0 }));
        const nNo = no ? num(no.dataset.n) || 0 : 0, yes = bands.reduce((a, b) => a + b.count, 0);
        latest = { static: true, no: nNo, yes, bands, totalRespondents: comp.dataset.total ? num(comp.dataset.total) : null };
        if (latest.totalRespondents === null) total.hidden = true;
        render();
      } else cols.append(el("p", "empty", T.waiting));
      return c;
    },

    // classifica della presentazione in corso: podio e righe
    "live-board"(comp) {
      const statics = [...comp.querySelectorAll(":scope > li")].map((li, i) => ({ rank: i + 1, name: li.textContent.trim(), points: num(li.dataset.points) }));
      const render = (rows) => {
        comp.replaceChildren();
        if (!rows.length) return void comp.append(el("p", "empty", T.boardEmpty));
        rows.slice(0, 8).forEach((r) => {
          const li = el("li");
          li.append(el("span", "pos", String(r.rank)), el("span", "name", r.name));
          if (r.points !== null && r.points !== undefined) li.append(el("span", "points", `${fmt(r.points)} ${T.points}`));
          comp.append(li);
        });
      };
      render(statics);
      return {
        board: true,
        presentation: comp.dataset.presentation,
        leaderboard(data) {
          if (comp.dataset.presentation && data.slug && data.slug !== comp.dataset.presentation) return;
          render(data.leaderboard || []);
        },
      };
    },

    // domanda con QR (sondaggio, nuvola, prezzi): sotto, quante risposte sono arrivate
    "live-ask"(comp) {
      const count = el("p", "live-count");
      count.setAttribute("aria-live", "polite");
      comp.append(count);
      return {
        update({ results }) {
          const n = results.totalVoters ?? results.totalRespondents ?? results.totalParticipants;
          if (typeof n === "number") count.textContent = T.answers(n);
        },
        disconnect() {
          count.textContent = "";
        },
      };
    },
  };

  // prodotti misteriosi: le sagome (data-shape) con il punto di domanda
  document.querySelectorAll(".teaser > figure").forEach((f) => {
    if (f.querySelector("svg")) return;
    f.insertAdjacentHTML("afterbegin", `<svg viewBox="0 0 200 200" aria-hidden="true">${svgShapes[f.dataset.shape] || svgShapes.more}</svg>`);
  });

  const perSlide = new Map();
  for (const slide of slides) {
    const list = [];
    for (const [cls, build] of Object.entries(BUILD)) {
      slide.querySelectorAll(`.${cls}`).forEach((comp) => {
        const c = build(comp);
        c.comp = comp;
        list.push(c);
      });
    }
    // sui giochi, punti di domanda leggeri sullo sfondo
    if (slide.querySelector(".live-quiz, .live-estimate, .live-lotto, .live-wheel")) {
      const amb = el("div", "live-ambience");
      amb.setAttribute("aria-hidden", "true");
      amb.innerHTML = "<i>?</i>".repeat(6);
      slide.append(amb);
    }
    if (list.length) perSlide.set(slide, list);
  }

  /* ---------- collegamento ---------- */
  const usesLive = slides.some((s) => s.dataset.live || s.querySelector(".live-board"));
  if (STATIC || READ || !usesLive || typeof window.LiveAudience !== "function") return;

  // attività richieste: slug → tipo, dai componenti delle slide (o da data-live-type)
  const required = new Map();
  for (const s of slides) {
    const slug = s.dataset.live;
    if (!slug || slug === "clear") continue;
    const type = s.dataset.liveType || perSlide.get(s)?.find((c) => c.type)?.type;
    if (type) required.set(slug, type);
    else if (!required.has(slug)) required.set(slug, null);
  }

  const nav = document.querySelector("nav.ui");
  const button = el("button", "live-connect", T.connect);
  button.type = "button";
  button.title = T.title;
  const status = el("span", "live-status");
  status.setAttribute("role", "status");
  nav.append(button, status);
  let statusTimer;
  const say = (text, error = false) => {
    clearTimeout(statusTimer);
    status.textContent = text;
    status.classList.toggle("error", error);
    if (!error) statusTimer = setTimeout(() => (status.textContent = ""), 3500);
  };

  const dialog = el("dialog", "live-dialog");
  dialog.innerHTML = `<form method="dialog">
    <h2></h2><p></p>
    <label><span></span><input name="server" type="url" required placeholder="https://live.polinetwork.org"></label>
    <label><span></span><input name="key" type="password" required autocomplete="off"></label>
    <div class="actions"><button type="submit"></button><button type="button" data-off hidden></button><button type="button" data-cancel></button></div>
  </form>`;
  const form = dialog.querySelector("form");
  form.querySelector("h2").textContent = T.title;
  form.querySelector("p").textContent = T.intro;
  const [lServer, lKey] = form.querySelectorAll("label > span");
  lServer.textContent = T.server;
  lKey.textContent = T.key;
  const serverInput = form.elements.namedItem("server");
  const keyInput = form.elements.namedItem("key");
  const submit = form.querySelector('[type="submit"]');
  const offButton = form.querySelector("[data-off]");
  submit.textContent = T.submit;
  offButton.textContent = T.off;
  form.querySelector("[data-cancel]").textContent = T.cancel;
  serverInput.value = document.querySelector('meta[name="pn-live"]')?.content || "https://live.polinetwork.org";
  document.body.append(dialog);
  // i tasti nella finestra non fanno avanzare le slide
  dialog.addEventListener("keydown", (e) => e.stopPropagation());
  dialog.addEventListener("close", () => (keyInput.value = ""));
  button.onclick = () => {
    offButton.hidden = !live;
    dialog.showModal();
  };
  form.querySelector("[data-cancel]").onclick = () => dialog.close();

  let live = null, gen = 0, stops = [], queue = Promise.resolve();
  const timed = (p) => Promise.race([p, new Promise((_, no) => setTimeout(() => no(new Error(T.timeout)), 10000))]);
  const friendly = (e) => (e instanceof TypeError ? T.unreachable : e.message.replace(/^LiveAudience: /, ""));
  const all = () => [...perSlide.values()].flat();
  const active = () => slides.find((s) => s.classList.contains("active"));

  function stop() {
    gen++;
    stops.forEach((f) => f());
    stops = [];
    all().forEach((c) => c.disconnect?.());
  }

  function sync(slide) {
    if (!live || !slide) return;
    stop();
    const g = gen, client = live;
    const slug = slide.dataset.live;
    const list = perSlide.get(slide) || [];
    queue = queue.catch(() => {}).then(async () => {
      if (g !== gen) return;
      try {
        if (!slug || slug === "clear") await timed(client.clear());
        else {
          let closed = slide.dataset.liveStatus === "closed";
          // un gioco che ha già un esito resta chiuso
          if (!closed && list.some((c) => c.decided)) closed = Boolean((await timed(client.results(slug))).results?.draw);
          if (g !== gen) return;
          await timed(closed ? client.show(slug) : client.open(slug));
        }
        if (g !== gen) return;
        const guard = (data) => {
          if (g !== gen) throw new Error(T.moved);
          return data;
        };
        const api = {
          draw: async () => guard(await timed(client.draw(slug))),
          names: async () => {
            await timed(client.show(slug));
            const data = guard(await timed(client.results(slug)));
            if (data.type !== "wheel") throw new Error(`${slug}: ${T.wrongType(LABEL.wheel)}`);
            return data.results.names;
          },
        };
        list.forEach((c) => c.connect?.(api));
        if (slug && slug !== "clear" && list.some((c) => c.update)) {
          stops.push(client.onResults(slug, (data) => {
            if (g !== gen) return;
            for (const c of list) {
              if (!c.update) continue;
              if (c.type && data.type !== c.type) return say(`${slug}: ${T.wrongType(LABEL[c.type])}`, true);
              try {
                c.update(data);
              } catch (e) {
                say(e.message, true);
              }
            }
          }));
        }
        for (const b of list.filter((c) => c.board)) {
          if (b.presentation) b.leaderboard(guard(await timed(client.leaderboard(b.presentation))));
          stops.push(client.onLeaderboard((data) => g === gen && b.leaderboard(data)));
        }
        say(T.connected);
      } catch (e) {
        if (g === gen) say(`Live: ${friendly(e)}. ${T.retry}`, true);
      }
    });
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    submit.disabled = true;
    try {
      let url;
      try {
        url = new URL(serverInput.value.trim());
      } catch {
        throw new Error(T.badUrl);
      }
      if (!["http:", "https:"].includes(url.protocol) || url.username || url.password || url.search || url.hash) throw new Error(T.badUrl);
      const client = new window.LiveAudience({ url: url.href.replace(/\/+$/, ""), key: keyInput.value.trim() });
      const activities = await timed(client.activities());
      if (!Array.isArray(activities)) throw new Error(T.notServer);
      const missing = [...required].filter(([slug, type]) => !activities.some((a) => a.slug === slug && (!type || a.type === type)));
      if (missing.length) throw new Error(T.missing + missing.map(([slug, type]) => `${slug}${type ? ` (${LABEL[type]})` : ""}`).join(", "));
      if (!dialog.open) return;
      stop();
      live = client;
      button.classList.add("on");
      dialog.close();
      sync(active());
    } catch (err) {
      say(`Live: ${friendly(err)}`, true);
    } finally {
      submit.disabled = false;
    }
  });
  offButton.onclick = () => {
    stop();
    live = null;
    button.classList.remove("on");
    dialog.close();
    say(T.disconnected);
  };
  document.addEventListener("pn:slide", (e) => sync(e.detail.slide));
  addEventListener("pagehide", stop, { once: true });
})();
