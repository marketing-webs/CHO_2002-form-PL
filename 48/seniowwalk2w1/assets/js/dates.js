// Dostępne klasy i formaty:
// "current-date" - dzisiejsza data, format xx.xx.xxxx
// "date-minus-X" - data X dni wstecz, format xx.xx.xxxx (np. "date-minus-3")
// "date-with-day" - dzisiejsza data, format poniedziałek xx.xx.xxxx
// "date-with-day-minus-X" - data X dni wstecz z dniem tygodnia, format poniedziałek xx.xx.xxxx (np. "date-with-day-minus-3")
// "copyright-year" - bieżący rok, format xxxx
//
// Ustaw tag języka dla wszystkich dynamicznych dat:
const LANGUAGE_TAG = "pl";

const LOCALE = [
  "pl", // Polska
  "cs", // Czechy
  "sk", // Słowacja
  "bg", // Bułgaria
  "hr", // Chorwacja
  "sl", // Słowenia
  "de", // Niemcy
  "it", // Włochy
  "ro", // Rumunia
  "bs", // Bośnia i Hercegowina
  "sr", // Serbia
  "dech", // Szwajcaria (niemiecki)
  "hu", // Węgry
  "lt", // Litwa
  "lv", // Łotwa
  "el", // Grecja
  "et", // Estonia
];

const ACTIVE_LOCALE = LOCALE.includes(LANGUAGE_TAG) ? LANGUAGE_TAG : "pl";

const WEEKDAYS = {
  pl: ["Niedziela", "Poniedziałek", "Wtorek", "Środa", "Czwartek", "Piątek", "Sobota"],
  cs: ["Neděle", "Pondělí", "Úterý", "Středa", "Čtvrtek", "Pátek", "Sobota"],
  sk: ["Nedeľa", "Pondelok", "Utorok", "Streda", "Štvrtok", "Piatok", "Sobota"],
  bg: ["Неделя", "Понеделник", "Вторник", "Сряда", "Четвъртък", "Петък", "Събота"],
  hr: ["Nedjelja", "Ponedjeljak", "Utorak", "Srijeda", "Četvrtak", "Petak", "Subota"],
  sl: ["Nedelja", "Ponedeljek", "Torek", "Sreda", "Četrtek", "Petek", "Sobota"],
  de: ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"],
  it: ["Domenica", "Lunedì", "Martedì", "Mercoledì", "Giovedì", "Venerdì", "Sabato"],
  ro: ["Duminică", "Luni", "Marți", "Miercuri", "Joi", "Vineri", "Sâmbătă"],
  bs: ["Nedjelja", "Ponedjeljak", "Utorak", "Srijeda", "Četvrtak", "Petak", "Subota"],
  sr: ["Nedelja", "Ponedeljak", "Utorak", "Sreda", "Četvrtak", "Petak", "Subota"],
  dech: ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"],
  hu: ["Vasárnap", "Hétfő", "Kedd", "Szerda", "Csütörtök", "Péntek", "Szombat"],
  lt: ["Sekmadienis", "Pirmadienis", "Antradienis", "Trečiadienis", "Ketvirtadienis", "Penktadienis", "Šeštadienis"],
  lv: ["Svētdiena", "Pirmdiena", "Otrdiena", "Trešdiena", "Ceturtdiena", "Piektdiena", "Sestdiena"],
  el: ["Κυριακή", "Δευτέρα", "Τρίτη", "Τετάρτη", "Πέμπτη", "Παρασκευή", "Σάββατο"],
  et: ["Pühapäev", "Esmaspäev", "Teisipäev", "Kolmapäev", "Neljapäev", "Reede", "Laupäev"],
};

// Zwraca nazwę dnia tygodnia dla aktywnego języka.
function getWeekdayName(date) {
  const weekdays = WEEKDAYS[ACTIVE_LOCALE] || WEEKDAYS.pl;
  return weekdays[date.getDay()];
}

// Formatuje datę jako dd.mm.rrrr, opcjonalnie z nazwą dnia tygodnia.
function formatDate(date, withDay = false) {
  const day = date.getDate().toString().padStart(2, "0");
  const month = (date.getMonth() + 1).toString().padStart(2, "0");
  const year = date.getFullYear();
  let result = `${day}.${month}.${year}`;

  if (withDay) {
    const weekday = getWeekdayName(date);
    result = `${weekday} ${result}`;
  }

  return result;
}

// Zwraca datę przesuniętą o określoną liczbę dni wstecz.
function getDateByOffset(offset, cache) {
  if (!cache[offset]) {
    const date = new Date(cache[0]);
    date.setDate(date.getDate() - offset);
    cache[offset] = date;
  }

  return cache[offset];
}

// Odczytuje liczbę dni z klasy o podanym prefiksie.
function getOffsetFromClass(classList, prefix) {
  const className = Array.from(classList).find((item) =>
    item.startsWith(prefix)
  );
  if (!className) return null;

  const offset = Number(className.slice(prefix.length));
  return Number.isInteger(offset) && offset >= 1 && offset <= 14
    ? offset
    : null;
}

// Renderuje wszystkie dynamiczne daty i rok praw autorskich jednym przebiegiem.
function renderDynamicDates() {
  const elements = document.querySelectorAll(
    ".current-date, .date-with-day, .copyright-year, [class*='date-minus-'], [class*='date-with-day-minus-']"
  );
  const dateCache = { 0: new Date() };
  const currentYear = dateCache[0].getFullYear();

  elements.forEach((el) => {
    if (el.classList.contains("copyright-year")) {
      el.innerText = currentYear;
      return;
    }

    const withDayOffset = getOffsetFromClass(
      el.classList,
      "date-with-day-minus-"
    );
    if (withDayOffset !== null) {
      el.innerText = formatDate(
        getDateByOffset(withDayOffset, dateCache),
        true
      );
      return;
    }

    const plainOffset = getOffsetFromClass(el.classList, "date-minus-");
    if (plainOffset !== null) {
      el.innerText = formatDate(getDateByOffset(plainOffset, dateCache), false);
      return;
    }

    if (el.classList.contains("date-with-day")) {
      el.innerText = formatDate(getDateByOffset(0, dateCache), true);
      return;
    }

    if (el.classList.contains("current-date")) {
      el.innerText = formatDate(getDateByOffset(0, dateCache), false);
    }
  });
}

window.renderDynamicDates = renderDynamicDates;

renderDynamicDates();
