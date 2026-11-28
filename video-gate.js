// Własna wtyczka jsPsych: film uruchamiany kliknięciem, bez możliwości przewijania,
// przycisk „Dalej” dopiero po obejrzeniu całości. Zapisuje, czy film obejrzano do końca
// i ile razy uczestnik przełączył kartę/aplikację w trakcie oglądania.
var jsPsychVideoGate = (function (jspsych) {
  "use strict";

  const info = {
    name: "video-gate",
    version: "1.0.0",
    parameters: {
      src: { type: jspsych.ParameterType.STRING, default: undefined },
      prompt: { type: jspsych.ParameterType.HTML_STRING, default: "" },
      play_label: { type: jspsych.ParameterType.STRING, default: "▶ Odtwórz film" },
      next_label: { type: jspsych.ParameterType.STRING, default: "Dalej" },
      // tryb szybkiego testu: przycisk „Dalej” od razu
      allow_skip: { type: jspsych.ParameterType.BOOL, default: false },
    },
    data: {
      video: { type: jspsych.ParameterType.STRING },
      obejrzany_do_konca: { type: jspsych.ParameterType.BOOL },
      odtworzen: { type: jspsych.ParameterType.INT },
      ukryto_razy: { type: jspsych.ParameterType.INT },
      ukryto_ms: { type: jspsych.ParameterType.INT },
      dlugosc_filmu_s: { type: jspsych.ParameterType.FLOAT },
      blad_filmu: { type: jspsych.ParameterType.STRING },
      rt: { type: jspsych.ParameterType.INT },
    },
  };

  class VideoGatePlugin {
    constructor(jsPsych) {
      this.jsPsych = jsPsych;
    }

    trial(display_element, trial) {
      const start = performance.now();
      let ended = false;
      let plays = 0;
      let hiddenCount = 0;
      let hiddenMs = 0;
      let hiddenSince = null;
      let playing = false;
      let error = "";

      display_element.innerHTML = `
        <div class="film">
          ${trial.prompt}
          <div class="film-ramka">
            <video id="vg-video" playsinline webkit-playsinline preload="auto" disablepictureinpicture
                   controlslist="nodownload noplaybackrate noremoteplayback" src="${trial.src}"></video>
            <button id="vg-play" class="jspsych-btn duzy">${trial.play_label}</button>
          </div>
          <p id="vg-status" class="maly"></p>
          <button id="vg-next" class="jspsych-btn" style="visibility:hidden">${trial.next_label}</button>
        </div>`;

      const video = display_element.querySelector("#vg-video");
      const playBtn = display_element.querySelector("#vg-play");
      const nextBtn = display_element.querySelector("#vg-next");
      const status = display_element.querySelector("#vg-status");

      const showNext = () => { nextBtn.style.visibility = "visible"; };
      if (trial.allow_skip) showNext();

      const onVisibility = () => {
        if (!playing) return;
        if (document.hidden) {
          hiddenCount++;
          hiddenSince = performance.now();
          video.pause();
        } else if (hiddenSince !== null) {
          hiddenMs += performance.now() - hiddenSince;
          hiddenSince = null;
          playBtn.textContent = "▶ Wznów film";
          playBtn.style.display = "block";
        }
      };
      document.addEventListener("visibilitychange", onVisibility);

      playBtn.addEventListener("click", () => {
        const p = video.play();
        playBtn.style.display = "none";
        plays++;
        if (p && p.catch) {
          p.catch((e) => {
            error = "play: " + (e && e.name ? e.name : "nieznany");
            playBtn.style.display = "block";
            status.textContent = "Nie udało się uruchomić filmu. Spróbuj kliknąć jeszcze raz.";
          });
        }
      });
      video.addEventListener("playing", () => { playing = true; status.textContent = ""; });
      video.addEventListener("pause", () => { playing = video.ended ? false : playing; });
      video.addEventListener("ended", () => {
        ended = true;
        playing = false;
        status.textContent = "Film się zakończył.";
        showNext();
      });
      video.addEventListener("error", () => {
        error = "ładowanie";
        playBtn.style.display = "none";
        status.innerHTML = "Film nie może się załadować. Odśwież stronę lub spróbuj w innej przeglądarce. " +
          "Jeśli problem się powtarza, kliknij „Dalej”.";
        showNext();
      });

      nextBtn.addEventListener("click", () => {
        document.removeEventListener("visibilitychange", onVisibility);
        video.pause();
        const data = {
          video: trial.src,
          obejrzany_do_konca: ended,
          odtworzen: plays,
          ukryto_razy: hiddenCount,
          ukryto_ms: Math.round(hiddenMs),
          dlugosc_filmu_s: isFinite(video.duration) ? Math.round(video.duration * 10) / 10 : null,
          blad_filmu: error,
          rt: Math.round(performance.now() - start),
        };
        display_element.innerHTML = "";
        this.jsPsych.finishTrial(data);
      });
    }
  }
  VideoGatePlugin.info = info;
  return VideoGatePlugin;
})(jsPsychModule);
