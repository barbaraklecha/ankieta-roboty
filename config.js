// =====================================================================
//  USTAWIENIA BADANIA – tylko ten plik (i teksty.js) musisz edytować
// =====================================================================

const CONFIG = {
  // 1. Wklej tutaj 12-znakowe ID eksperymentu z DataPipe (pipe.jspsych.org).
  //    Dopóki jest puste, strona działa w TRYBIE TESTOWYM (dane nie trafiają do OSF,
  //    tylko pobierają się na Twój komputer na końcu ankiety).
  DATAPIPE_ID: "wTRLr8JXSmri",

  // 2. Liczba warunków ustawiona w DataPipe ("Number of conditions"). Zostaw 8:
  //    2 grupy wyglądu (humanoid / maszyna) × 2 przypisania autonomii (dom autonomiczny
  //    albo pokaz autonomiczny) × 2 kolejności filmów. Do analizy liczą się 2 grupy.
  LICZBA_WARUNKOW: 8,

  // 3. Dane kontaktowe pokazywane w zgodzie i na końcu ankiety.
  BADACZ: "[Imię i nazwisko], student/ka [kierunek], [nazwa uczelni]",
  PROMOTOR: "[tytuł, imię i nazwisko promotora]",
  EMAIL: "[adres e-mail do kontaktu]",

  // 4. Słowo pokazywane na filmie testowym (filmy/test.mp4). Jeśli podmienisz film, zmień też słowo.
  SLOWO_TESTOWE: "LAS",

  // 5. Ile sekund uczestnik musi poczekać na stronie z opisem sytuacji, zanim zobaczy przycisk „Dalej”.
  MIN_CZAS_OPISU_S: 20,

  // 6. Folder z filmami. Nazwy plików: [dom|pokaz]_[auto|zdalny]_[humanoid|maszyna].mp4
  FOLDER_FILMOW: "filmy/",

  // 7. Czy blokować ponowne wypełnienie ankiety na tym samym urządzeniu (zwykła przeglądarka).
  BLOKUJ_PONOWNE: true,
};
