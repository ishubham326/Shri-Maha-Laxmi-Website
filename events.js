/*=============== MONTHLY CALENDAR ===============*/
const calendar = document.getElementById("calendar");
const container = document.getElementById("calendar-container");
const picker = document.getElementById("picker");
const dates = document.getElementById("dates");
const yearPicker = document.getElementById("calendar-year");
const searchInput = document.getElementById("searchInput");
const calendarStatus = document.getElementById("calendar-status");

const weekdayFormat = new Intl.DateTimeFormat("en-CA", { weekday: "short" });

function weekday(year, month, day) {
  return weekdayFormat.format(new Date(year, month, day));
}

function renderMonthlyCalendar(events, year) {
  const months = Object.keys(events);
  months.forEach((name, i) => picker.add(new Option(name + " " + year, i)));
  const prev = calendar.querySelector(".prev");
  const next = calendar.querySelector(".next");
  function showMonth(index) {
    picker.value = index;
    prev.disabled = index === 0;
    next.disabled = index === months.length - 1;
    const days = new Map();
    events[months[index]].forEach(({ date, event, important }) => {
      if (!days.has(date)) days.set(date, []);
      days.get(date).push({ event, important });
    });
    dates.replaceChildren();
    days.forEach((names, day) => {
      const row = document.createElement("div");
      row.innerHTML =
        "<strong>" +
        String(day).padStart(2, "0") +
        "</strong><small>" +
        weekday(year, index, day) +
        "</small><span></span>";
      const eventContainer = row.querySelector("span");
      names.forEach(({ event, important }, nameIndex) => {
        if (nameIndex) eventContainer.append(document.createTextNode(" · "));
        if (important) {
          const strong = document.createElement("strong");
          strong.textContent = event;
          eventContainer.append(strong);
        } else {
          eventContainer.append(document.createTextNode(event));
        }
      });
      dates.append(row);
    });
  }
  picker.addEventListener("change", () => showMonth(picker.selectedIndex));
  prev.addEventListener("click", () => showMonth(picker.selectedIndex - 1));
  next.addEventListener("click", () => showMonth(picker.selectedIndex + 1));
  const now = new Date();
  showMonth(now.getFullYear() === year ? now.getMonth() : 0);
}

/*=============== FULL YEAR CALENDAR ===============*/
function renderCalendar(events) {
  Object.entries(events).forEach(([month, items], index) => {
    const monthDiv = document.createElement("div");
    monthDiv.className = "month-rec";
    const lines = items.map(({ date, event, important }) => {
      const title = important ? `<strong>${event}</strong>` : event;
      const day = String(date).padStart(2, "0");
      const name = weekday(container.dataset.year, index, date);
      return `<p><span class="day">${day}</span> <small>${name}</small> <span>${title}</span></p>`;
    });
    monthDiv.innerHTML =
      "<h2>" + month + '</h2><div class="dates">' + lines.join("") + "</div>";
    container.append(monthDiv);
  });
  search();
}

function search() {
  const filter = searchInput.value.trim().toLowerCase();
  let results = 0;
  container.querySelectorAll(".month-rec").forEach((month) => {
    const matchMonth = month
      .querySelector("h2")
      .textContent.toLowerCase()
      .includes(filter);
    const rows = month.querySelectorAll(".dates p");
    rows.forEach((row) => {
      row.hidden =
        !matchMonth && !row.textContent.toLowerCase().includes(filter);
    });
    month.hidden = !month.querySelector("p:not([hidden])");
    if (!month.hidden) results++;
  });
  calendarStatus.hidden = results > 0;
  calendarStatus.textContent =
    "No matching events. Try a different name or month.";
}

if (container) {
  // Add each new calendar here once for the year menu on all calendar pages.
  const years = [2027, 2026, 2025, 2024, 2023, 2022];
  years.forEach((year) => yearPicker.add(new Option(year, year)));
  yearPicker.value = container.dataset.year;
  yearPicker.addEventListener(
    "change",
    () => (location.href = "/" + yearPicker.value + "-calendar.html"),
  );
  const compact = matchMedia("(max-width: 740px)");
  function updateSearchHint() {
    searchInput.placeholder = compact.matches ? "Search events" : "Search for an event...";
  }
  updateSearchHint();
  compact.addEventListener("change", updateSearchHint);
  searchInput.addEventListener("input", search);
  // Earlier calendars already have all dates in HTML. Keep the original entries.
  container.querySelectorAll(".dates p").forEach((row) => {
    row.innerHTML = row.innerHTML
      .trim()
      .replace(
        /^([\d -]+)\.+(.*)$/,
        "<span class='day'>$1</span><span>$2</span>",
      );
  });
}

// The homepage and the full calendar use the same year file.
async function loadCalendar() {
  const year = Number((calendar || container).dataset.year);
  if (container && container.querySelector(".month-rec")) return;
  try {
    const response = await fetch("/" + year + "-events.json");
    if (!response.ok) throw new Error("Calendar unavailable");
    const events = await response.json();
    if (calendar) renderMonthlyCalendar(events, year);
    else renderCalendar(events);
  } catch (error) {
    if (calendar) {
      calendar.querySelector(".month-head").hidden = true;
      dates.textContent = "Please use the full calendar below.";
    } else {
      searchInput.disabled = true;
      calendarStatus.hidden = false;
      calendarStatus.textContent =
        "We couldn’t load this calendar. Please refresh the page.";
    }
  }
}
loadCalendar();
