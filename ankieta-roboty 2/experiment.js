// =====================================================================
//  LOGIKA ANKIETY (nie musisz tu nic zmieniać – ustawienia są w config.js,
//  a treści w teksty.js / w edytorze narzedzia/edytor.html)
// =====================================================================

(function () {
  const params = new URLSearchParams(window.location.search);
  const TRYB_TEST = !CONFIG.DATAPIPE_ID || params.get("tryb") === "test";
  const SZYBKO = TRYB_TEST && params.get("szybko") === "1";
  const PODGLAD = params.get("podglad") === "1";
  const KLUCZ_UKONCZONO = "ankieta_roboty_ukonczona";
  const KLUCZ_SZKIC = "ankieta_roboty_szkic";

  // podgląd szkicu z edytora (tylko w trybie testowym)
  let szkicWczytany = false;
  if (TRYB_TEST && PODGLAD) {
    try {
      const szkic = JSON.parse(localStorage.getItem(KLUCZ_SZKIC) || "null");
      if (szkic && szkic.ogolne) {
        const oryg = JSON.parse(JSON.stringify(TRESCI));
        Object.keys(TRESCI).forEach((k) => delete TRESCI[k]);
        Object.assign(TRESCI, oryg, szkic);
        szkicWczytany = true;
      }
    } catch (e) {}
  }
  const T = TRESCI, O = T.ogolne, SK = T.skale, PF = T.po_filmach;

  // ---------- formatowanie tekstów z edytora ----------
  const escHtml = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const escAttr = (s) => escHtml(s).replace(/"/g, "&quot;");
  function wstaw(s) {
    return String(s == null ? "" : s)
      .replace(/\{BADACZ\}/g, CONFIG.BADACZ).replace(/\{PROMOTOR\}/g, CONFIG.PROMOTOR).replace(/\{EMAIL\}/g, CONFIG.EMAIL);
  }
  function linia(s) {
    return escHtml(wstaw(s)).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>");
  }
  function tekst(s) {
    return String(s == null ? "" : s).trim().split(/\n\s*\n/).map((blok) => {
      blok = blok.trim();
      if (blok.startsWith("## ")) return `<h3>${linia(blok.slice(3))}</h3>`;
      if (blok.startsWith("# ")) return `<h2>${linia(blok.slice(2))}</h2>`;
      if (blok.startsWith("> ")) return `<p class="maly">${linia(blok.slice(2))}</p>`;
      return blok ? `<p>${linia(blok)}</p>` : "";
    }).join("");
  }

  if (TRYB_TEST) {
    const b = document.createElement("div");
    b.className = "baner-test";
    b.textContent = szkicWczytany
      ? "PODGLĄD SZKICU Z EDYTORA – odpowiedzi nie są nigdzie zapisywane"
      : CONFIG.DATAPIPE_ID
        ? "TRYB TESTOWY – odpowiedzi nie trafią do OSF, pobiorą się na końcu jako plik CSV"
        : "TRYB TESTOWY – brak ID DataPipe w config.js. Odpowiedzi pobiorą się na końcu jako plik CSV";
    document.body.prepend(b);
  }

  // ---------- blokada ponownego wypełnienia ----------
  let juzWypelniono = false;
  try { juzWypelniono = !TRYB_TEST && CONFIG.BLOKUJ_PONOWNE && localStorage.getItem(KLUCZ_UKONCZONO) === "1"; } catch (e) {}
  if (juzWypelniono) {
    document.getElementById("jspsych-target").innerHTML = `<div class="jspsych-content">${tekst(O.juz_wypelniono)}</div>`;
    return;
  }

  const ostrzezenie = (e) => { e.preventDefault(); e.returnValue = ""; };
  if (!TRYB_TEST) window.addEventListener("beforeunload", ostrzezenie);

  const jsPsych = initJsPsych({
    display_element: "jspsych-target",
    show_progress_bar: true,
    auto_update_progress_bar: true,
    message_progress_bar: "Postęp",
  });
  const R = jsPsych.randomization;
  const idUczestnika = R.randomID(10);
  const DALEJ = O.przycisk_dalej || "Dalej";

  // ---------- warunek eksperymentalny (ustalany po zgodzie i teście wideo) ----------
  // Schemat mieszany: WYGLĄD robota losowany między grupami (humanoid / maszyna),
  // AUTONOMIA zmienia się w obrębie osoby (jeden film z robotem autonomicznym, drugi ze sterowanym zdalnie).
  // DataPipe zwraca kolejne liczby 0..7 (pełne zrównoważenie):
  //   wyglad          = warunek parzysty ? humanoid : maszyna
  //   autonomia w domu = (warunek div 2) parzyste ? auto : zdalny   (na pokazie odwrotnie)
  //   kolejność filmów = warunek < 4 ? najpierw dom : najpierw pokaz
  const S = { warunek: null, wyglad: null, autonomia_dom: null, autonomia_pokaz: null, kolejnosc: null, zrodlo_warunku: null };
  function ustawWarunek(n, zrodlo) {
    S.warunek = n;
    S.wyglad = n % 2 === 0 ? "humanoid" : "maszyna";
    S.autonomia_dom = Math.floor(n / 2) % 2 === 0 ? "auto" : "zdalny";
    S.autonomia_pokaz = S.autonomia_dom === "auto" ? "zdalny" : "auto";
    S.kolejnosc = n < 4 ? "dom_pierwszy" : "pokaz_pierwszy";
    S.zrodlo_warunku = zrodlo;
    jsPsych.data.addProperties({ ...S });
  }

  const pobierzWarunek = {
    type: jsPsychCallFunction,
    async: true,
    func: (done) => {
      const N = CONFIG.LICZBA_WARUNKOW || 8;
      if (TRYB_TEST && params.has("warunek")) { ustawWarunek(parseInt(params.get("warunek"), 10) % N, "parametr URL"); return done(S.warunek); }
      if (TRYB_TEST) { ustawWarunek(R.randomInt(0, N - 1), "losowy (tryb testowy)"); return done(S.warunek); }
      jsPsychPipe.getCondition(CONFIG.DATAPIPE_ID)
        .then((c) => {
          if (Number.isInteger(c)) ustawWarunek(c % N, "DataPipe");
          else ustawWarunek(R.randomInt(0, N - 1), "losowy (błąd DataPipe)");
          done(S.warunek);
        })
        .catch(() => { ustawWarunek(R.randomInt(0, N - 1), "losowy (błąd DataPipe)"); done(S.warunek); });
    },
    data: { task: "warunek" },
  };

  const film = (k) => {
    const a = S[`autonomia_${k}`];
    const f = (T[k].filmy || {})[`${a}_${S.wyglad}`] || `${k}_${a}_${S.wyglad}.mp4`;
    return /^https?:\/\//.test(f) ? f : CONFIG.FOLDER_FILMOW + f;
  };

  // ---------- pomocnicze generatory stron ----------
  function skalaHtml(item, points, minLab, maxLab) {
    let opts = "";
    for (let v = 1; v <= points; v++) {
      opts += `<label class="opcja"><input type="radio" name="${escAttr(item.name)}" value="${v}" required><span>${v}</span></label>`;
    }
    return `<fieldset class="pyt"><legend>${linia(item.tekst || "")}</legend>
      <div class="skala">${opts}</div>
      <div class="koncowki"><span>${linia(minLab)}</span><span>${linia(maxLab)}</span></div></fieldset>`;
  }

  // strona ze skalami 1–7 (lub 1–5); extra = pytania kontrolne wstawiane w losowe miejsce
  function skalaStrona({ task, wstep, items, points = 7, min = SK.zgoda_min, max = SK.zgoda_max, losuj = true, extra = [] }) {
    return {
      type: jsPsychSurveyHtmlForm,
      preamble: () => tekst(wstep),
      html: () => {
        const lista = losuj ? R.shuffle(items().slice()) : items().slice();
        extra.forEach((e) => lista.splice(R.randomInt(1, Math.max(1, lista.length - 1)), 0, e));
        return lista.map((it) => skalaHtml(it, points, it.min || min, it.max || max)).join("");
      },
      button_label: DALEJ,
      data: { task },
    };
  }

  function wyborHtml(q, losuj) {
    let opcje = q.opcje.slice();
    if (losuj) {
      const stale = opcje.filter((o) => o.stala);
      opcje = R.shuffle(opcje.filter((o) => !o.stala)).concat(stale);
    }
    const html = opcje.map((o) =>
      `<label class="wybor"><input type="radio" name="${escAttr(q.name)}" value="${escAttr(o.value)}" required><span>${linia(o.label)}</span></label>`
    ).join("");
    return `<fieldset class="pyt"><legend>${linia(q.tekst)}</legend><div class="wybory">${html}</div></fieldset>`;
  }

  function wyborStrona({ task, wstep = "", pytania, losuj = true, on_finish }) {
    return {
      type: jsPsychSurveyHtmlForm,
      preamble: () => tekst(wstep),
      html: () => pytania().map((q) => wyborHtml(q, q.losuj === undefined ? losuj : q.losuj)).join(""),
      button_label: DALEJ,
      data: { task },
      on_finish,
    };
  }

  // wymusza dotknięcie każdego suwaka przed odblokowaniem przycisku
  function obsluzSuwaki() {
    const btn = document.getElementById("jspsych-survey-html-form-next");
    const suwaki = Array.from(document.querySelectorAll('input[type="range"]'));
    const hint = document.getElementById("podpowiedz");
    btn.disabled = true;
    const sprawdz = () => {
      const ok = suwaki.every((s) => s.dataset.touched === "1");
      btn.disabled = !ok;
      if (hint) hint.style.visibility = ok ? "hidden" : "visible";
    };
    suwaki.forEach((s) => {
      const out = document.getElementById(s.id + "_wart");
      const dotknij = () => {
        s.dataset.touched = "1";
        s.classList.remove("nietkniety");
        if (out) out.textContent = s.value + (s.dataset.jednostka || "");
        sprawdz();
      };
      ["input", "change", "pointerdown", "touchstart", "keydown"].forEach((ev) => s.addEventListener(ev, dotknij));
    });
    if (hint) hint.textContent = O.suwaki_podpowiedz;
    sprawdz();
  }

  function suwakHtml(name, label, minLab, maxLab, jednostka = "") {
    return `<div class="suwak">
      <label for="${name}">${linia(label)}</label>
      <div class="suwak-wiersz">
        <span class="kraniec">${minLab}</span>
        <input type="range" class="nietkniety" min="0" max="100" step="1" value="50" id="${name}" name="${name}" data-touched="0" data-jednostka="${jednostka}">
        <span class="kraniec">${maxLab}</span>
        <output id="${name}_wart" class="wartosc">–</output>
      </div></div>`;
  }

  // ---------- bloki dla kontekstu (dom / pokaz) ----------
  function blok(k) {
    const C = () => T[k];
    const tl = [];

    // 1. opis sytuacji
    tl.push({
      type: jsPsychHtmlButtonResponse,
      stimulus: () => `<div class="tekst">${tekst(C().opis_poczatek)}${tekst(C()[S[`autonomia_${k}`] === "auto" ? "opis_auto" : "opis_zdalny"])}${tekst(C().opis_koniec)}</div>`,
      choices: [DALEJ],
      enable_button_after: SZYBKO ? 0 : CONFIG.MIN_CZAS_OPISU_S * 1000,
      data: { task: `${k}_opis` },
    });

    // 2. film
    tl.push({
      type: jsPsychVideoGate,
      src: () => film(k),
      prompt: () => tekst(O.film_polecenie),
      play_label: () => O.przycisk_odtworz,
      next_label: DALEJ,
      allow_skip: SZYBKO,
      data: { task: `${k}_film` },
    });

    // 3. pytania o treść filmu
    tl.push(wyborStrona({
      task: `${k}_wiedza`,
      wstep: O.wiedza_naglowek,
      pytania: () => C().wiedza.map((q) => ({
        name: q.name, tekst: q.tekst,
        opcje: [q.poprawna].concat(q.bledne || []).filter((o) => String(o).trim() !== "").map((o) => ({ value: o, label: o })),
      })),
      on_finish: (d) => {
        let wynik = 0;
        C().wiedza.forEach((q) => { if (d.response[q.name] === q.poprawna) wynik++; });
        d.wiedza_wynik = wynik;
      },
    }));

    // 4. odpowiedzialność – osobne suwaki 0–100
    let kolejnosc = null;
    tl.push({
      type: jsPsychSurveyHtmlForm,
      preamble: () => tekst(C().odpowiedzialnosc_wstep),
      html: () => {
        const lista = R.shuffle(C().podmioty.slice());
        kolejnosc = lista.map((p) => p.key).join(",");
        return lista.map((p) => suwakHtml(`${k}_odp_${p.key}`, p.label, "0", "100")).join("") +
          `<p id="podpowiedz" class="podpowiedz"></p>`;
      },
      button_label: DALEJ,
      on_load: obsluzSuwaki,
      data: { task: `${k}_odpowiedzialnosc` },
      on_finish: (d) => { d.kolejnosc_podmiotow = kolejnosc; },
    });

    // 5. podział 100 punktów
    tl.push({
      type: jsPsychSurveyHtmlForm,
      preamble: () => tekst(C().punkty_wstep),
      html: () => R.shuffle(C().podmioty.slice()).map((p) => `<div class="punkty"><label for="${k}_pkt_${p.key}">${linia(p.label)}</label>
            <input type="number" inputmode="numeric" min="0" max="100" step="1" id="${k}_pkt_${p.key}" name="${k}_pkt_${p.key}" placeholder="0"></div>`).join("") +
          `<p class="suma">Suma: <b id="suma-wart">0</b> / 100</p><p id="podpowiedz" class="podpowiedz">${linia(O.suma_podpowiedz)}</p>`,
      button_label: DALEJ,
      on_load: () => {
        const btn = document.getElementById("jspsych-survey-html-form-next");
        const pola = Array.from(document.querySelectorAll('input[type="number"]'));
        const sumaEl = document.getElementById("suma-wart");
        const hint = document.getElementById("podpowiedz");
        const licz = () => {
          let suma = 0, poprawne = true;
          pola.forEach((p) => {
            const v = p.value === "" ? 0 : Number(p.value);
            if (!Number.isInteger(v) || v < 0 || v > 100) poprawne = false;
            suma += isFinite(v) ? v : 0;
          });
          sumaEl.textContent = suma;
          const ok = poprawne && suma === 100;
          btn.disabled = !ok;
          sumaEl.className = ok ? "ok" : "zle";
          hint.style.visibility = ok ? "hidden" : "visible";
        };
        pola.forEach((p) => p.addEventListener("input", licz));
        licz();
      },
      data: { task: `${k}_punkty` },
    });

    // 6. wina (1–7)
    tl.push(skalaStrona({ task: `${k}_wina`, wstep: O.wina_naglowek, items: () => C().wina, min: SK.wina_min, max: SK.wina_max }));

    // 7. intencjonalność, przewidywalność (+ pytanie kontrolne uwagi w bloku „dom”)
    tl.push(skalaStrona({
      task: `${k}_ocena`, wstep: O.ocena_naglowek, items: () => C().ocena,
      extra: k === "dom" ? [T.uwaga.uwaga_1] : [],
    }));

    // 8. odszkodowanie i konsekwencje dla robota
    tl.push(wyborStrona({
      task: `${k}_odszkodowanie`,
      pytania: () => [
        {
          name: `${k}_platnik`, tekst: C().platnik_pytanie,
          opcje: C().podmioty.filter((p) => p.key !== "poszkodowany" && p.key !== "robot")
            .map((p) => ({ value: p.key, label: p.label }))
            .concat([{ value: "po_rowno", label: C().platnik_po_rowno, stala: true }]),
        },
        { name: `${k}_konsekwencje`, tekst: C().konsekwencje_pytanie, losuj: false, opcje: C().konsekwencje_opcje },
      ],
    }));

    // 9. przyczynienie się poszkodowanego (art. 362 KC)
    tl.push({
      type: jsPsychSurveyHtmlForm,
      preamble: () => tekst(C().przyczynienie_wstep),
      html: () => suwakHtml(`${k}_przyczynienie`, C().przyczynienie_etykieta, "0%", "100%", "%") + `<p id="podpowiedz" class="podpowiedz"></p>`,
      button_label: DALEJ,
      on_load: obsluzSuwaki,
      data: { task: `${k}_przyczynienie` },
    });

    // 10. sprawdzenie manipulacji autonomii (dla tego nagrania)
    tl.push({
      type: jsPsychSurveyHtmlForm,
      preamble: () => tekst(T.manipulacja.wstep),
      html: () => wyborHtml({ name: `${k}_manip_kto`, tekst: T.manipulacja.pytanie, opcje: T.manipulacja.opcje }, false) +
        skalaHtml({ name: `${k}_manip_samodzielny`, tekst: T.manipulacja.skala }, 7, SK.zgoda_min, SK.zgoda_max),
      button_label: DALEJ,
      data: { task: `${k}_manipulacja` },
    });

    return tl;
  }

  // ---------- test wideo (z jedną powtórką) ----------
  let testProby = 0, testOk = false;
  const testWideo = {
    timeline: [
      {
        type: jsPsychVideoGate,
        src: CONFIG.FOLDER_FILMOW + "test.mp4",
        prompt: () => (testProby > 0 ? `<div class="blad">${tekst(O.test_blad)}</div>` : "") + tekst(O.test_opis),
        play_label: () => O.przycisk_odtworz,
        next_label: DALEJ,
        allow_skip: SZYBKO,
        data: { task: "test_film" },
      },
      {
        type: jsPsychSurveyHtmlForm,
        html: () => `<fieldset class="pyt"><legend>${linia(O.test_pytanie)}</legend>
          <input type="text" name="test_slowo" required autocomplete="off" class="pole-tekst"></fieldset>`,
        button_label: DALEJ,
        data: { task: "test_slowo" },
        on_finish: (d) => {
          const norm = (s) => String(s || "").trim().toLowerCase();
          testOk = norm(d.response.test_slowo) === norm(CONFIG.SLOWO_TESTOWE);
          d.test_ok = testOk;
          testProby++;
        },
      },
    ],
    loop_function: () => !testOk && testProby < 2,
  };

  // ---------- podsumowanie: jeden wiersz z wszystkimi zmiennymi uczestnika ----------
  function liczba(v) {
    if (typeof v === "string" && v.trim() !== "" && !isNaN(Number(v))) return Number(v);
    return v;
  }
  function podsumowanie() {
    const s = {
      id: idUczestnika, tryb: TRYB_TEST ? "test" : "badanie",
      warunek: S.warunek, wyglad: S.wyglad, autonomia_dom: S.autonomia_dom, autonomia_pokaz: S.autonomia_pokaz,
      kolejnosc: S.kolejnosc, zrodlo_warunku: S.zrodlo_warunku,
    };
    jsPsych.data.get().values().forEach((t) => {
      if (!t.task || t.task === "podsumowanie") return;
      if (t.response && typeof t.response === "object" && !Array.isArray(t.response)) {
        Object.entries(t.response).forEach(([k, v]) => { s[k] = liczba(v); });
      }
      if (t.trial_type === "video-gate") {
        s[`${t.task}_obejrzany`] = t.obejrzany_do_konca ? 1 : 0;
        s[`${t.task}_ukryto_razy`] = t.ukryto_razy;
        s[`${t.task}_czas_s`] = Math.round(t.rt / 100) / 10;
        s[`${t.task}_dlugosc_s`] = t.dlugosc_filmu_s;
        s[`${t.task}_blad`] = t.blad_filmu || "";
      }
      if (t.wiedza_wynik !== undefined) s[`${t.task}_wynik`] = t.wiedza_wynik;
      if (t.kolejnosc_podmiotow) s[`${t.task}_kolejnosc`] = t.kolejnosc_podmiotow;
      if (/_opis$/.test(t.task)) s[`${t.task}_czas_s`] = Math.round(t.rt / 100) / 10;
    });
    ["dom", "pokaz"].forEach((k) => {
      T[k].podmioty.forEach((p) => {
        const kl = `${k}_pkt_${p.key}`;
        if (s[kl] === "" || s[kl] === undefined) s[kl] = 0;
      });
    });
    // te same zmienne ułożone według autonomii (do analizy w obrębie osoby):
    // np. auto_odp_robot = odpowiedź z filmu z robotem autonomicznym, zdalny_odp_robot = z filmu ze sterowanym
    ["dom", "pokaz"].forEach((k) => {
      const inny = k === "dom" ? "pokaz" : "dom";
      const a = S[`autonomia_${k}`];
      Object.keys(s).forEach((klucz) => {
        if (!klucz.startsWith(k + "_")) return;
        const reszta = klucz.slice(k.length + 1);
        if (typeof s[klucz] === "number" && (inny + "_" + reszta) in s) s[`${a}_${reszta}`] = s[klucz];
      });
    });
    s.test_wideo_ok = testOk ? 1 : 0;
    s.test_wideo_proby = testProby;
    s.uwaga_1_ok = s[T.uwaga.uwaga_1.name] === Number(T.uwaga.uwaga_1.poprawna) ? 1 : 0;
    s.uwaga_2_ok = s[T.uwaga.uwaga_2.name] === Number(T.uwaga.uwaga_2.poprawna) ? 1 : 0;
    s.rzetelnosc_ok = s[PF.rzetelnosc.name] === "tak" ? 1 : 0;
    s.opuszczenia_karty = jsPsych.data.getInteractionData().filter({ event: "blur" }).count();
    s.czas_calkowity_s = Math.round(jsPsych.getTotalTime() / 1000);
    s.zrodlo = params.get("zrodlo") || "";
    s.urzadzenie = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? "telefon/tablet" : "komputer";
    s.ekran = `${window.screen.width}x${window.screen.height}`;
    s.data_wypelnienia = new Date().toISOString();
    return s;
  }

  // ---------- oś czasu ----------
  const timeline = [];

  timeline.push({
    type: jsPsychHtmlButtonResponse,
    stimulus: () => `<div class="tekst">${tekst(O.zgoda)}</div>`,
    choices: () => [O.przycisk_zgoda, O.przycisk_brak_zgody],
    button_layout: "flex",
    data: { task: "zgoda" },
    on_finish: (d) => {
      if (d.response === 1) {
        window.removeEventListener("beforeunload", ostrzezenie);
        jsPsych.abortExperiment(`<div class="tekst">${tekst(O.brak_zgody)}</div>`);
      }
    },
  });

  timeline.push(testWideo);
  timeline.push(pobierzWarunek);

  timeline.push({ timeline: blok("dom"), conditional_function: () => S.kolejnosc === "dom_pierwszy" });
  timeline.push({ timeline: blok("pokaz") });
  timeline.push({ timeline: blok("dom"), conditional_function: () => S.kolejnosc === "pokaz_pierwszy" });

  // postrzeganie robota
  timeline.push(skalaStrona({ task: "antropomorfizm", wstep: PF.antropomorfizm_wstep, items: () => PF.antropomorfizm, points: 5, losuj: false }));
  timeline.push(skalaStrona({ task: "sprawczosc", wstep: PF.sprawczosc_wstep, items: () => PF.sprawczosc }));

  // sprawdzenie manipulacji
  timeline.push({
    type: jsPsychSurveyHtmlForm,
    preamble: () => tekst(PF.manipulacja_wstep),
    html: () => PF.manipulacja_skale.map((it) => skalaHtml(it, 7, SK.zgoda_min, SK.zgoda_max)).join(""),
    button_label: DALEJ,
    data: { task: "manipulacja" },
  });

  // pytanie otwarte
  timeline.push({
    type: jsPsychSurveyHtmlForm,
    html: () => `<fieldset class="pyt"><legend>${linia(PF.otwarte)}</legend>
      <textarea name="otwarte" rows="5" required minlength="10" class="pole-tekst"></textarea></fieldset>`,
    button_label: DALEJ,
    data: { task: "otwarte" },
  });

  // moduł regulacyjny (+ drugie pytanie kontrolne)
  timeline.push(skalaStrona({ task: "regulacje", wstep: PF.regulacje_wstep, items: () => PF.regulacje, extra: [T.uwaga.uwaga_2] }));

  // NARS – pomijane, dopóki lista jest pusta
  timeline.push({
    timeline: [skalaStrona({ task: "nars", wstep: PF.nars_wstep, items: () => PF.nars })],
    conditional_function: () => PF.nars.length > 0,
  });

  // metryczka
  timeline.push({
    type: jsPsychSurveyHtmlForm,
    preamble: () => tekst(PF.metryczka_wstep),
    html: () => PF.metryczka.map((q) => {
      if (q.typ === "liczba") {
        return `<fieldset class="pyt"><legend>${linia(q.tekst)}</legend>
          <input type="number" name="${escAttr(q.name)}" min="${Number(q.min) || 0}" max="${Number(q.max) || 999}" required inputmode="numeric" class="pole-liczba"></fieldset>`;
      }
      if (q.typ === "skala") return skalaHtml(q, 7, q.skala_min || SK.zgoda_min, q.skala_max || SK.zgoda_max);
      if (q.typ === "tekst") {
        return `<fieldset class="pyt"><legend>${linia(q.tekst)}</legend><input type="text" name="${escAttr(q.name)}" class="pole-tekst"></fieldset>`;
      }
      return wyborHtml(q, false);
    }).join(""),
    button_label: DALEJ,
    data: { task: "metryczka" },
  });

  // pytanie o rzetelność
  timeline.push(wyborStrona({ task: "rzetelnosc", losuj: false, pytania: () => [PF.rzetelnosc] }));

  // podsumowanie (jeden wiersz z wszystkimi zmiennymi)
  timeline.push({
    type: jsPsychCallFunction,
    func: podsumowanie,
    data: { task: "podsumowanie" },
    on_finish: (d) => { Object.assign(d, d.value); delete d.value; },
  });

  // zapis danych
  if (TRYB_TEST) {
    timeline.push({
      type: jsPsychCallFunction,
      func: () => { if (!szkicWczytany) { try { jsPsych.data.get().localSave("csv", `test_${idUczestnika}.csv`); } catch (e) {} } },
      data: { task: "zapis_lokalny" },
    });
  } else {
    let proby = 0;
    const ostatniOk = () => {
      const z = jsPsych.data.get().filter({ trial_type: "pipe" }).last(1).values()[0];
      return z && z.success;
    };
    timeline.push({
      timeline: [
        {
          type: jsPsychPipe,
          action: "save",
          experiment_id: CONFIG.DATAPIPE_ID,
          filename: () => `${idUczestnika}${proby > 0 ? "_proba" + proby : ""}.csv`,
          data_string: () => jsPsych.data.get().csv(),
          wait_message: () => tekst(O.zapisywanie),
          on_finish: () => { proby++; },
        },
        {
          timeline: [{ type: jsPsychHtmlButtonResponse, stimulus: () => tekst(O.blad_zapisu), choices: ["Spróbuj ponownie"] }],
          conditional_function: () => !ostatniOk() && proby < 3,
        },
      ],
      loop_function: () => !ostatniOk() && proby < 3,
    });
  }

  // koniec
  timeline.push({
    type: jsPsychHtmlButtonResponse,
    stimulus: () => {
      window.removeEventListener("beforeunload", ostrzezenie);
      try { if (!TRYB_TEST) localStorage.setItem(KLUCZ_UKONCZONO, "1"); } catch (e) {}
      let html = `<div class="tekst">${tekst(O.debriefing)}</div>`;
      const zapisy = jsPsych.data.get().filter({ trial_type: "pipe" }).values();
      if (!TRYB_TEST && zapisy.length && !zapisy[zapisy.length - 1].success) {
        html += `<div class="tekst awaria"><p><b>Nie udało się automatycznie zapisać Twoich odpowiedzi.</b>
          Jeśli możesz, pobierz plik i wyślij go na adres ${escHtml(CONFIG.EMAIL)}. Dziękuję!</p>
          <button class="jspsych-btn" onclick="window.__pobierzDane()">Pobierz plik z odpowiedziami</button></div>`;
        window.__pobierzDane = () => jsPsych.data.get().localSave("csv", `${idUczestnika}.csv`);
      }
      if (TRYB_TEST) {
        const p = jsPsych.data.get().filter({ task: "podsumowanie" }).values()[0] || {};
        html += `<details open class="tekst"><summary><b>Tryb testowy: zapisane zmienne (${Object.keys(p).length})</b></summary>
          <table class="podglad">${Object.entries(p).map(([k, v]) => `<tr><td>${escHtml(k)}</td><td>${escHtml(v)}</td></tr>`).join("")}</table></details>`;
      }
      return html;
    },
    choices: [],
    data: { task: "koniec" },
  });

  jsPsych.run(timeline);
})();
