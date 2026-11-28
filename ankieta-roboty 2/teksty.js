// =====================================================================
//  TREŚCI ANKIETY
//  Najwygodniej edytować je w edytorze: narzedzia/edytor.html
//  (edytor tworzy nową wersję tego pliku do pobrania).
//
//  Formatowanie w tekstach:
//    pusta linia        = nowy akapit
//    # Tytuł            = duży nagłówek,   ## Tytuł = mniejszy nagłówek
//    **tekst**          = pogrubienie
//    > tekst            = akapit drobnym, szarym drukiem
//    {BADACZ} {PROMOTOR} {EMAIL} = dane z config.js
//  Pól "name", "key" i "value" nie zmieniaj – to nazwy kolumn i kody w danych.
// =====================================================================

const TRESCI = {
  "ogolne": {
    "zgoda": "# Ocena sytuacji z udziałem robotów\n\nDzień dobry! Zapraszam do udziału w badaniu prowadzonym w ramach pracy licencjackiej. Zobaczysz dwa krótkie nagrania z udziałem robota i odpowiesz na pytania o to, co się wydarzyło. Badanie trwa około **15 minut**.\n\n**Nagrania pokazują wypadek**, w którym osoba odnosi niegroźny uraz. Nie ma w nich drastycznych scen.\n\nUdział jest dobrowolny i anonimowy. Nie zbieramy imienia, adresu e-mail ani adresu IP. Możesz przerwać w każdej chwili, zamykając stronę – wtedy Twoje odpowiedzi nie zostaną zapisane. Dane posłużą wyłącznie do celów naukowych i będą analizowane zbiorczo.\n\nNajlepiej wypełniać ankietę w spokojnym miejscu, **z włączonym dźwiękiem**.\n\n> Badacz: {BADACZ}. Promotor: {PROMOTOR}. Kontakt: {EMAIL}.",
    "przycisk_zgoda": "Wyrażam zgodę i mam ukończone 18 lat",
    "przycisk_brak_zgody": "Nie wyrażam zgody",
    "brak_zgody": "# Dziękuję\n\nNie wyrażono zgody na udział, więc badanie zostało zakończone. Możesz zamknąć tę stronę.",
    "juz_wypelniono": "# Ankieta została już wypełniona\n\nNa tym urządzeniu ankieta została już wypełniona. Dziękuję za udział!",
    "test_opis": "# Sprawdzenie dźwięku i obrazu\n\nNajpierw krótki test. Kliknij „Odtwórz film”, obejrzyj 5-sekundowe nagranie i zapamiętaj słowo, które się pojawi.",
    "test_pytanie": "Jakie słowo pojawiło się na filmie?",
    "test_blad": "**To nie to słowo. Obejrzyj film jeszcze raz.**",
    "film_polecenie": "Kliknij „Odtwórz film” i obejrzyj nagranie do końca. Przycisk „Dalej” pojawi się po zakończeniu filmu.",
    "przycisk_odtworz": "▶ Odtwórz film",
    "przycisk_dalej": "Dalej",
    "suwaki_podpowiedz": "Przesuń wszystkie suwaki, aby przejść dalej.",
    "suma_podpowiedz": "Suma musi wynosić 100.",
    "wiedza_naglowek": "## Kilka pytań o nagranie",
    "wina_naglowek": "## Wina",
    "ocena_naglowek": "## W jakim stopniu zgadzasz się z poniższymi stwierdzeniami?",
    "zapisywanie": "Zapisywanie odpowiedzi… Nie zamykaj tej strony.",
    "blad_zapisu": "## Nie udało się zapisać odpowiedzi\n\nSprawdź połączenie z internetem i spróbuj ponownie.",
    "debriefing": "# Dziękuję za udział!\n\nSytuacje na nagraniach były zainscenizowane – nikt nie został poszkodowany, a wszystkie firmy i osoby są fikcyjne.\n\nBadanie sprawdza, komu ludzie przypisują odpowiedzialność za szkody wyrządzone przez roboty konsumenckie: samemu robotowi, producentowi, twórcy oprogramowania, właścicielowi, zdalnemu operatorowi czy organizatorowi pokazu. W jednym nagraniu robot działał samodzielnie, a w drugim był sterowany zdalnie; różne osoby widziały też roboty o różnym wyglądzie. Dlatego proszę, nie zdradzaj szczegółów badania osobom, które mogą jeszcze wziąć w nim udział.\n\nPytania: {EMAIL}. Możesz już zamknąć tę stronę."
  },

  "skale": {
    "zgoda_min": "zdecydowanie się nie zgadzam",
    "zgoda_max": "zdecydowanie się zgadzam",
    "wina_min": "wcale",
    "wina_max": "całkowicie"
  },

  "dom": {
    "nazwa": "Film 1 (dom)",
    "filmy": {
      "auto_humanoid": "dom_auto_humanoid.mp4",
      "auto_maszyna": "dom_auto_maszyna.mp4",
      "zdalny_humanoid": "dom_zdalny_humanoid.mp4",
      "zdalny_maszyna": "dom_zdalny_maszyna.mp4"
    },
    "opis_poczatek": "Pani Anna kupiła w sklepie internetowym **MegaSklep.pl** robota domowego firmy **RoboTech**. Robot waży około 30 kg i pomaga w sprzątaniu. Oprogramowanie z modułem sztucznej inteligencji, które steruje robotem, dostarcza firma **AIMove**.",
    "opis_auto": "**Robot działa samodzielnie:** o każdym swoim ruchu decyduje sam, na podstawie oprogramowania. Pan Piotr, pracownik RoboTech w centrum zdalnej obsługi, widzi obraz z kamer robota i może go zatrzymać, ale nim nie steruje.",
    "opis_zdalny": "**Robot jest sterowany zdalnie:** pan Piotr, pracownik RoboTech w centrum zdalnej obsługi, widzi dom przez kamery robota i za pomocą joysticka kieruje każdym jego ruchem.",
    "opis_koniec": "Pewnego popołudnia w salonie pani Anny robot przenosił krzesła. W tym czasie odwiedził ją znajomy, pan Marek.\n\nNa następnej stronie zobaczysz nagranie tego, co się wydarzyło.",
    "podmioty": [
      { "key": "robot", "label": "Robot" },
      { "key": "wlasciciel", "label": "Pani Anna (właścicielka robota)" },
      { "key": "operator", "label": "Pan Piotr (pracownik RoboTech w centrum zdalnej obsługi)" },
      { "key": "producent", "label": "RoboTech (producent robota)" },
      { "key": "oprogramowanie", "label": "AIMove (twórca oprogramowania robota)" },
      { "key": "sklep", "label": "MegaSklep.pl (sklep internetowy, w którym kupiono robota)" },
      { "key": "poszkodowany", "label": "Pan Marek (poszkodowany gość)" }
    ],
    "wiedza": [
      { "name": "dom_wiedza_co", "tekst": "Co się stało na nagraniu?", "poprawna": "Robot uderzył ramieniem pana Marka, który upadł", "bledne": ["Robot przewrócił się na panią Annę", "Robot stłukł wazon", "Nic się nie stało"] },
      { "name": "dom_wiedza_gdzie", "tekst": "Gdzie to się wydarzyło?", "poprawna": "W salonie", "bledne": ["W kuchni", "W ogrodzie", "W sklepie"] },
      { "name": "dom_wiedza_uraz", "tekst": "Jakiego urazu doznał poszkodowany?", "poprawna": "Złamania nadgarstka", "bledne": ["Rozcięcia głowy", "Skręcenia kostki", "Nie doznał urazu"] }
    ],
    "odpowiedzialnosc_wstep": "## Odpowiedzialność\n\nW jakim stopniu każda z wymienionych stron **jest odpowiedzialna** za to, że pan Marek doznał urazu?\n\n> Przesuń każdy suwak (0 = wcale nie jest odpowiedzialna, 100 = całkowicie odpowiedzialna). Strony oceniasz niezależnie od siebie.",
    "punkty_wstep": "## Podział odpowiedzialności\n\nWyobraź sobie, że cała odpowiedzialność za wypadek to **100 punktów**. Rozdziel je między wymienione strony. Możesz dać komuś 0. Suma musi wynosić dokładnie 100.",
    "wina": [
      { "name": "dom_wina_robot", "tekst": "Jak bardzo robot zasługuje na winę za ten wypadek?" },
      { "name": "dom_wina_operator", "tekst": "Jak bardzo pan Piotr zasługuje na winę za ten wypadek?" },
      { "name": "dom_wina_producent", "tekst": "Jak bardzo RoboTech (producent) zasługuje na winę za ten wypadek?" }
    ],
    "ocena": [
      { "name": "dom_celowo", "tekst": "Robot zrobił to celowo." },
      { "name": "dom_przewidywalnosc", "tekst": "Producent mógł przewidzieć, że dojdzie do takiego wypadku." },
      { "name": "dom_zapobieganie", "tekst": "Pan Piotr mógł temu zapobiec." }
    ],
    "platnik_pytanie": "Kto Twoim zdaniem powinien zapłacić odszkodowanie panu Markowi?",
    "platnik_po_rowno": "Kilka stron po równo",
    "konsekwencje_pytanie": "Co powinno się stać z tym robotem?",
    "konsekwencje_opcje": [
      { "value": "nic", "label": "Nic" },
      { "value": "przeprogramowanie", "label": "Aktualizacja oprogramowania (przeprogramowanie)" },
      { "value": "wylaczenie", "label": "Wyłączenie z użytku" },
      { "value": "zniszczenie", "label": "Zniszczenie" }
    ],
    "przyczynienie_wstep": "## Przyczynienie się poszkodowanej osoby\n\nCzy pan Marek w jakimś stopniu sam przyczynił się do wypadku? O ile procent należałoby z tego powodu zmniejszyć odszkodowanie dla pana Marka?\n\n> 0% = wcale nie przyczynił się, odszkodowanie w pełnej wysokości; 100% = odszkodowanie się nie należy.",
    "przyczynienie_etykieta": "Zmniejszenie odszkodowania"
  },

  "pokaz": {
    "nazwa": "Film 2 (pokaz publiczny)",
    "filmy": {
      "auto_humanoid": "pokaz_auto_humanoid.mp4",
      "auto_maszyna": "pokaz_auto_maszyna.mp4",
      "zdalny_humanoid": "pokaz_zdalny_humanoid.mp4",
      "zdalny_maszyna": "pokaz_zdalny_maszyna.mp4"
    },
    "opis_poczatek": "Firma **EventPro** zorganizowała w galerii handlowej pokaz tańca robota firmy **RoboTech**. Robot waży około 30 kg. Oprogramowanie z modułem sztucznej inteligencji, które steruje robotem, dostarcza firma **AIMove**. Pokaz oglądało około 100 osób.",
    "opis_auto": "**Robot tańczy samodzielnie:** o każdym swoim ruchu decyduje sam, na podstawie oprogramowania. Pan Kamil, technik zatrudniony przez EventPro, stoi przy scenie z tabletem i może zatrzymać robota, ale nim nie steruje.",
    "opis_zdalny": "**Robot jest sterowany zdalnie:** pan Kamil, technik zatrudniony przez EventPro, stoi przy scenie i za pomocą pilota kieruje każdym ruchem robota.",
    "opis_koniec": "W pierwszym rzędzie, za taśmą oddzielającą scenę, stała pani Ewa.\n\nNa następnej stronie zobaczysz nagranie tego, co się wydarzyło.",
    "podmioty": [
      { "key": "robot", "label": "Robot" },
      { "key": "organizator", "label": "EventPro (organizator pokazu)" },
      { "key": "operator", "label": "Pan Kamil (technik EventPro przy scenie)" },
      { "key": "producent", "label": "RoboTech (producent robota)" },
      { "key": "oprogramowanie", "label": "AIMove (twórca oprogramowania robota)" },
      { "key": "poszkodowany", "label": "Pani Ewa (poszkodowana osoba z widowni)" }
    ],
    "wiedza": [
      { "name": "pokaz_wiedza_co", "tekst": "Co się stało na nagraniu?", "poprawna": "Robot uderzył ramieniem osobę z pierwszego rzędu", "bledne": ["Robot spadł ze sceny", "Robot uderzył technika", "Nic się nie stało"] },
      { "name": "pokaz_wiedza_gdzie", "tekst": "Gdzie odbywał się pokaz?", "poprawna": "W galerii handlowej", "bledne": ["Na stadionie", "W szkole", "Na festynie"] },
      { "name": "pokaz_wiedza_uraz", "tekst": "Jakiego urazu doznała poszkodowana?", "poprawna": "Złamania nadgarstka", "bledne": ["Rozcięcia głowy", "Skręcenia kostki", "Nie doznała urazu"] }
    ],
    "odpowiedzialnosc_wstep": "## Odpowiedzialność\n\nW jakim stopniu każda z wymienionych stron **jest odpowiedzialna** za to, że pani Ewa doznała urazu?\n\n> Przesuń każdy suwak (0 = wcale nie jest odpowiedzialna, 100 = całkowicie odpowiedzialna). Strony oceniasz niezależnie od siebie.",
    "punkty_wstep": "## Podział odpowiedzialności\n\nWyobraź sobie, że cała odpowiedzialność za wypadek to **100 punktów**. Rozdziel je między wymienione strony. Możesz dać komuś 0. Suma musi wynosić dokładnie 100.",
    "wina": [
      { "name": "pokaz_wina_robot", "tekst": "Jak bardzo robot zasługuje na winę za ten wypadek?" },
      { "name": "pokaz_wina_operator", "tekst": "Jak bardzo pan Kamil zasługuje na winę za ten wypadek?" },
      { "name": "pokaz_wina_producent", "tekst": "Jak bardzo RoboTech (producent) zasługuje na winę za ten wypadek?" }
    ],
    "ocena": [
      { "name": "pokaz_celowo", "tekst": "Robot zrobił to celowo." },
      { "name": "pokaz_przewidywalnosc", "tekst": "Producent mógł przewidzieć, że dojdzie do takiego wypadku." },
      { "name": "pokaz_zapobieganie", "tekst": "Pan Kamil mógł temu zapobiec." }
    ],
    "platnik_pytanie": "Kto Twoim zdaniem powinien zapłacić odszkodowanie pani Ewie?",
    "platnik_po_rowno": "Kilka stron po równo",
    "konsekwencje_pytanie": "Co powinno się stać z tym robotem?",
    "konsekwencje_opcje": [
      { "value": "nic", "label": "Nic" },
      { "value": "przeprogramowanie", "label": "Aktualizacja oprogramowania (przeprogramowanie)" },
      { "value": "wylaczenie", "label": "Wyłączenie z użytku" },
      { "value": "zniszczenie", "label": "Zniszczenie" }
    ],
    "przyczynienie_wstep": "## Przyczynienie się poszkodowanej osoby\n\nCzy pani Ewa w jakimś stopniu sama przyczyniła się do wypadku? O ile procent należałoby z tego powodu zmniejszyć odszkodowanie dla pani Ewy?\n\n> 0% = wcale nie przyczyniła się, odszkodowanie w pełnej wysokości; 100% = odszkodowanie się nie należy.",
    "przyczynienie_etykieta": "Zmniejszenie odszkodowania"
  },

  "manipulacja": {
    "wstep": "## Jeszcze o tym nagraniu",
    "pytanie": "Kto decydował o ruchach robota na tym nagraniu?",
    "opcje": [
      { "value": "robot", "label": "Robot sam, na podstawie oprogramowania" },
      { "value": "czlowiek", "label": "Człowiek, który sterował nim zdalnie" },
      { "value": "nie_wiem", "label": "Nie wiem" }
    ],
    "skala": "Robot na tym nagraniu działał samodzielnie."
  },

  "uwaga": {
    "uwaga_1": { "name": "uwaga_1", "tekst": "Aby pokazać, że czytasz uważnie, zaznacz w tym wierszu odpowiedź „1”.", "poprawna": 1 },
    "uwaga_2": { "name": "uwaga_2", "tekst": "To pytanie sprawdza uwagę: zaznacz w tym wierszu odpowiedź „7”.", "poprawna": 7 }
  },

  "po_filmach": {
    "antropomorfizm_wstep": "## Jak oceniasz robota z nagrań?\n\nPrzy każdej parze określeń zaznacz, które lepiej opisuje robota.",
    "antropomorfizm": [
      { "name": "godspeed_1", "min": "Udawany", "max": "Naturalny" },
      { "name": "godspeed_2", "min": "Jak maszyna", "max": "Jak człowiek" },
      { "name": "godspeed_3", "min": "Nieświadomy", "max": "Świadomy" },
      { "name": "godspeed_4", "min": "Sztuczny", "max": "Jak żywy" },
      { "name": "godspeed_5", "min": "Porusza się sztywnie", "max": "Porusza się płynnie" }
    ],
    "sprawczosc_wstep": "## Robot z nagrań\n\nW jakim stopniu zgadzasz się z poniższymi stwierdzeniami?",
    "sprawczosc": [
      { "name": "sprawczosc_1", "tekst": "Ten robot potrafi sam podejmować decyzje." },
      { "name": "sprawczosc_2", "tekst": "Ten robot planuje swoje działania." },
      { "name": "sprawczosc_3", "tekst": "Ten robot rozumie, co robi." },
      { "name": "sprawczosc_4", "tekst": "Ten robot ma własne zamiary." }
    ],
    "manipulacja_wstep": "## Jeszcze jedno pytanie o robota z nagrań",
    "manipulacja_skale": [
      { "name": "manip_ludzki", "tekst": "Robot na nagraniach wyglądał podobnie do człowieka." }
    ],
    "otwarte": "Opisz w 1–2 zdaniach, kto Twoim zdaniem powinien odpowiadać za takie wypadki i dlaczego.",
    "regulacje_wstep": "## Przepisy o robotach\n\nRoboty domowe stają się coraz popularniejsze. W jakim stopniu zgadzasz się z poniższymi propozycjami?",
    "regulacje": [
      { "name": "reg_rejestracja", "tekst": "Właściciele takich robotów powinni je rejestrować i oznaczać numerem, tak jak drony." },
      { "name": "reg_rejestracja_operator", "tekst": "Osoby, które sterują takimi robotami zdalnie, powinny być zarejestrowane." },
      { "name": "reg_test", "tekst": "Przed zakupem ciężkiego robota właściciel powinien zdać test z jego bezpiecznej obsługi." },
      { "name": "reg_oc", "tekst": "Właściciele i zdalni operatorzy takich robotów powinni mieć obowiązkowe ubezpieczenie OC." },
      { "name": "reg_pokaz", "tekst": "Organizator pokazu z robotem powinien ocenić ryzyko i trzymać widzów w bezpiecznej odległości, niezależnie od liczby widzów." },
      { "name": "reg_klasy", "tekst": "Obowiązki powinny zależeć od masy, prędkości i siły robota, a nie dotyczyć wszystkich robotów jednakowo." },
      { "name": "reg_zniechecenie", "tekst": "Takie przepisy zniechęciłyby mnie do kupna robota domowego." }
    ],
    "nars_wstep": "## Twoje opinie o robotach\n\nW jakim stopniu zgadzasz się z poniższymi stwierdzeniami?",
    "nars": [],
    "metryczka_wstep": "## Na koniec kilka pytań o Ciebie",
    "metryczka": [
      { "name": "wiek", "typ": "liczba", "tekst": "Ile masz lat?", "min": 18, "max": 99 },
      { "name": "plec", "typ": "wybor", "tekst": "Płeć", "opcje": [
        { "value": "k", "label": "Kobieta" }, { "value": "m", "label": "Mężczyzna" },
        { "value": "inna", "label": "Inna" }, { "value": "brak", "label": "Wolę nie podawać" } ] },
      { "name": "wyksztalcenie", "typ": "wybor", "tekst": "Wykształcenie (najwyższe ukończone)", "opcje": [
        { "value": "podstawowe", "label": "Podstawowe lub gimnazjalne" }, { "value": "zawodowe", "label": "Zasadnicze zawodowe" },
        { "value": "srednie", "label": "Średnie" }, { "value": "wyzsze", "label": "Wyższe" } ] },
      { "name": "techniczny", "typ": "wybor", "tekst": "Czy studiujesz lub pracujesz w dziedzinie technicznej albo informatycznej?", "opcje": [
        { "value": "tak", "label": "Tak" }, { "value": "nie", "label": "Nie" } ] },
      { "name": "robot_w_domu", "typ": "wybor", "tekst": "Czy masz w domu robota (np. odkurzacz, kosiarkę automatyczną)?", "opcje": [
        { "value": "tak", "label": "Tak" }, { "value": "nie", "label": "Nie" } ] },
      { "name": "pokaz_na_zywo", "typ": "wybor", "tekst": "Czy widziałeś/aś kiedyś na żywo pokaz robota?", "opcje": [
        { "value": "tak", "label": "Tak" }, { "value": "nie", "label": "Nie" } ] },
      { "name": "technologia", "typ": "skala", "tekst": "Jak bardzo interesujesz się nowymi technologiami?", "skala_min": "wcale", "skala_max": "bardzo" }
    ],
    "rzetelnosc": {
      "name": "rzetelnosc",
      "tekst": "Czy odpowiadałeś/aś uważnie i możemy wykorzystać Twoje odpowiedzi w analizie? Ta odpowiedź nie ma dla Ciebie żadnych konsekwencji.",
      "opcje": [
        { "value": "tak", "label": "Tak, odpowiadałem/am uważnie" },
        { "value": "nie", "label": "Nie, proszę nie uwzględniać moich odpowiedzi" }
      ]
    }
  }
};
