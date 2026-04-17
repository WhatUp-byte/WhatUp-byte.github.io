const STORAGE_KEYS = {
  fallbackUsers: "stadtszene_fallback_users_v2",
  fallbackSession: "stadtszene_fallback_session_v2",
  fallbackEvents: "stadtszene_fallback_events_v2",
  apiSessionToken: "stadtszene_api_session_token_v1",
};

const CITY_COORDINATES = {
  Muenster: { lat: 51.9607, lon: 7.6261 },
};

const CATEGORY_LABELS = [
  "Alle Arten",
  "Ausstellungen",
  "Konzerte",
  "Lesungen & Talks",
  "Maerkte",
  "Theater & Tanz",
  "Familie",
  "Sport",
];

const FALLBACK_EVENTS = [
  {
    id: "muenster-monte-christo-2026-04-17",
    title: "Der Graf von Monte Christo",
    city: "Muenster",
    category: "Theater & Tanz",
    startsAt: "2026-04-17T19:30:00+02:00",
    venue: "Theater Muenster",
    address: "Neubrueckenstrasse 63",
    description:
      "Musical in zwei Akten von Frank Wildhorn nach Alexandre Dumas. Kraftvoll, romantisch und sehr buhnentauglich.",
    organizer: "Theater Muenster",
    source: "official",
    sourceName: "Muenster Veranstaltungskalender",
    sourceUrl:
      "https://www.muenster.de/veranstaltungskalender/scripts/frontend/kommunikation/top-veranstaltung.php?id=278485",
  },
  {
    id: "muenster-schatzinsel-2026-04-17",
    title: "Die Schatzinsel",
    city: "Muenster",
    category: "Theater & Tanz",
    startsAt: "2026-04-17T20:00:00+02:00",
    venue: "Planetarium im LWL-Museum fuer Naturkunde",
    address: "Sentruper Strasse 285",
    description:
      "Live-Hoerspiel im Planetarium mit Christoph Tiemann und Theater ex Libris. Abenteuerklassiker unter der Kuppel.",
    organizer: "LWL-Museum fuer Naturkunde",
    source: "official",
    sourceName: "Muenster Veranstaltungskalender",
    sourceUrl:
      "https://www.muenster.de/veranstaltungskalender/scripts/frontend/top-veranstaltung.php?id=282643",
  },
  {
    id: "muenster-schatzinsel-2026-04-18",
    title: "Die Schatzinsel",
    city: "Muenster",
    category: "Theater & Tanz",
    startsAt: "2026-04-18T20:00:00+02:00",
    venue: "Planetarium im LWL-Museum fuer Naturkunde",
    address: "Sentruper Strasse 285",
    description:
      "Zweite Auffuehrung des Live-Hoerspiels im Planetarium. Klassischer Abenteuerstoff mit Live-Musik und Bildprojektionen.",
    organizer: "LWL-Museum fuer Naturkunde",
    source: "official",
    sourceName: "Muenster Veranstaltungskalender",
    sourceUrl:
      "https://www.muenster.de/veranstaltungskalender/scripts/frontend/top-veranstaltung.php?id=282643",
  },
  {
    id: "muenster-smash-into-pieces-2026-04-18",
    title: "Smash Into Pieces",
    city: "Muenster",
    category: "Konzerte",
    startsAt: "2026-04-18T20:00:00+02:00",
    venue: "Skaters Palace",
    address: "Dahlweg 126",
    description:
      "Rockshow der Europe-2026-Tour im Skaters Palace. Offizieller Venue-Termin fuer den 18. April 2026.",
    organizer: "Skaters Palace",
    source: "official",
    sourceName: "Skaters Palace",
    sourceUrl: "https://www.skaters-palace.de/veranstaltungsort/europe-2026/",
  },
  {
    id: "muenster-fruehlingsmarkt-cibaria-2026-04-19",
    title: "Fruehlingsmarkt bei cibaria",
    city: "Muenster",
    category: "Maerkte",
    startsAt: "2026-04-19T12:00:00+02:00",
    endsAt: "2026-04-19T17:00:00+02:00",
    venue: "cibaria BioVollkornbaeckerei",
    address: "Am Mittelhafen 46",
    description:
      "Blick hinter die Kulissen der Backstube, Essen, Getraenke und Programm fuer Gross und Klein. Eintritt frei.",
    organizer: "cibaria",
    source: "official",
    sourceName: "Muenster Veranstaltungskalender",
    sourceUrl:
      "https://www.muenster.de/veranstaltungskalender/scripts/frontend/top-veranstaltung.php?id=282425",
  },
  {
    id: "muenster-gala-des-sports-2026-04-19",
    title: "Gala des Sports 2026",
    city: "Muenster",
    category: "Sport",
    startsAt: "2026-04-19T18:00:00+02:00",
    venue: "Theater Muenster",
    address: "Neubrueckenstrasse 63",
    description:
      "Gala-Abend im Grossen Haus mit Fokus auf den Sport in und um Muenster.",
    organizer: "Theater Muenster",
    source: "official",
    sourceName: "Theater Muenster",
    sourceUrl: "https://www.theater-muenster.com/produktionen/gala-des-sports-2026-1130.html",
  },
  {
    id: "muenster-an-der-arche-2026-04-19",
    title: "An der Arche um acht",
    city: "Muenster",
    category: "Familie",
    startsAt: "2026-04-19T15:00:00+02:00",
    venue: "Theater Muenster",
    address: "Neubrueckenstrasse 63",
    description:
      "Humorvolles Junges Theater ueber drei Pinguine, die zu dritt auf die Arche wollen. Geeignet ab 7 Jahren.",
    organizer: "Theater Muenster",
    source: "official",
    sourceName: "Theater Muenster",
    sourceUrl: "https://www.theater-muenster.com/produktionen/an-der-arche-um-acht-910.html",
  },
  {
    id: "muenster-nest-eydis-evensen-2026-04-21",
    title: "NEST mit Eydis Evensen",
    city: "Muenster",
    category: "Konzerte",
    startsAt: "2026-04-21T20:15:00+02:00",
    venue: "LWL-Museum fuer Kunst und Kultur",
    address: "Domplatz 10",
    description:
      "Neoklassik-Konzert der PIANEO-Reihe mit der islaendischen Komponistin und Pianistin Eydis Evensen.",
    organizer: "PIANEO / LWL-Museum fuer Kunst und Kultur",
    source: "official",
    sourceName: "LWL-Museum fuer Kunst und Kultur",
    sourceUrl:
      "https://www.lwl-museum-kunst-kultur.de/de/touren-workshops/termine-und-veranstaltungen/?id=1099506",
  },
  {
    id: "muenster-koerperwelten-2026",
    title: "KOERPERWELTEN - VITAL",
    city: "Muenster",
    category: "Ausstellungen",
    startsAt: "2026-04-24T09:00:00+02:00",
    endsAt: "2026-09-06T18:00:00+02:00",
    venue: "Messe und Congress Centrum Halle Muensterland",
    address: "Albersloher Weg 32",
    description:
      "Die aktuelle KOERPERWELTEN-Themenausstellung ueber Gesundheit, Bewegung und Vitalitaet kommt erstmals nach Muenster.",
    organizer: "MCC Halle Muensterland",
    source: "official",
    sourceName: "Muenster Veranstaltungskalender",
    sourceUrl:
      "https://www.muenster.de/veranstaltungskalender/scripts/frontend/tourismus/top-veranstaltung.php?guestID=101&id=280586",
  },
  {
    id: "muenster-a-midsummer-nights-dream-2026-04-24",
    title: "A Midsummer Night's Dream",
    city: "Muenster",
    category: "Theater & Tanz",
    startsAt: "2026-04-24T19:30:00+02:00",
    venue: "Theater Muenster",
    address: "Neubrueckenstrasse 63",
    description:
      "Benjamin Brittens Oper nach Shakespeare in englischer Originalsprache mit deutschen Uebertiteln.",
    organizer: "Theater Muenster",
    source: "official",
    sourceName: "Theater Muenster",
    sourceUrl:
      "https://www.theater-muenster.com/produktionen/a-midsummer-night-s-dream-ein-sommernachtstraum-906.html",
  },
  {
    id: "muenster-lucienne-renaudin-vary-2026-04-25",
    title: "Lucienne Renaudin Vary",
    city: "Muenster",
    category: "Konzerte",
    startsAt: "2026-04-25T20:00:00+02:00",
    venue: "Grosses Haus, Theater Muenster",
    address: "Neubrueckenstrasse 63",
    description:
      "Schoneberg Konzert mit einem Programm zwischen Klassik und Jazz, von Bach bis Beatles.",
    organizer: "Theater Muenster",
    source: "official",
    sourceName: "Theater Muenster",
    sourceUrl:
      "https://www.theater-muenster.com/produktionen/schoneberg-konzert-lucienne-renaudin-vary-1017.html",
  },
  {
    id: "muenster-die-seltenste-frucht-2026-04-28",
    title: "Die seltenste Frucht",
    city: "Muenster",
    category: "Lesungen & Talks",
    startsAt: "2026-04-28T19:00:00+02:00",
    venue: "Stadtbuecherei Muenster",
    address: "Alter Steinweg 11",
    description:
      "Lesung und Gespraech mit Gaeelle Belem ueber Edmond Albius, Vanille und koloniale Geschichte. Frei, Spenden erwuenscht.",
    organizer: "Stadtbuecherei Muenster",
    source: "official",
    sourceName: "Muenster Veranstaltungskalender",
    sourceUrl:
      "https://www.muenster.de/veranstaltungskalender/scripts/frontend/kommunikation/top-veranstaltung.php?id=281834",
  },
  {
    id: "muenster-science-slam-2026-04-28",
    title: "Science Slam",
    city: "Muenster",
    category: "Lesungen & Talks",
    startsAt: "2026-04-28T19:30:00+02:00",
    venue: "Grosses Haus, Theater Muenster",
    address: "Neubrueckenstrasse 63",
    description:
      "Das Rockkonzert der Wissenschaft: Nachwuchsforschende praesentieren ihre Themen kreativ und verstaendlich.",
    organizer: "Theater Muenster",
    source: "official",
    sourceName: "Theater Muenster",
    sourceUrl: "https://www.theater-muenster.com/produktionen/science-slam-765.html",
  },
  {
    id: "muenster-christo-unrealisiert-2026",
    title: "Christo und Jeanne-Claude: un/realisiert",
    city: "Muenster",
    category: "Ausstellungen",
    startsAt: "2026-04-04T10:00:00+02:00",
    endsAt: "2026-06-28T18:00:00+02:00",
    venue: "Kunstmuseum Pablo Picasso Muenster",
    address: "Picassoplatz 1",
    description:
      "Ausstellung ueber nicht realisierte Projekte des Kuenstlerpaares Christo und Jeanne-Claude.",
    organizer: "Kunstmuseum Pablo Picasso Muenster",
    source: "official",
    sourceName: "Muenster Veranstaltungskalender",
    sourceUrl:
      "https://www.muenster.de/veranstaltungskalender/scripts/frontend/top-veranstaltung.php?id=280071",
  },
  {
    id: "muenster-reiselustig-felix-2026",
    title: "Reiselustig. Unterwegs mit dem Hasen Felix",
    city: "Muenster",
    category: "Ausstellungen",
    startsAt: "2026-03-28T10:00:00+01:00",
    endsAt: "2026-09-13T18:00:00+02:00",
    venue: "LWL-Museum fuer Kunst und Kultur",
    address: "Domplatz 10",
    description:
      "Familienausstellung mit dem Hasen Felix, Kunstwerken, Installationen und Mitmachstationen.",
    organizer: "LWL-Museum fuer Kunst und Kultur",
    source: "official",
    sourceName: "Muenster Veranstaltungskalender",
    sourceUrl:
      "https://www.muenster.de/veranstaltungskalender/scripts/frontend/kommunikation/top-veranstaltung.php?id=281139",
  },
];

const state = {
  city: "Muenster",
  time: "all",
  category: "Alle Arten",
  search: "",
  authMode: "register",
  backendMode: window.location.protocol.startsWith("http"),
  loading: true,
  events: [],
  currentUser: null,
  sessionToken: loadStoredString(STORAGE_KEYS.apiSessionToken),
  fallbackUsers: loadStoredArray(STORAGE_KEYS.fallbackUsers),
  fallbackSession: loadStoredObject(STORAGE_KEYS.fallbackSession),
  fallbackCustomEvents: loadStoredArray(STORAGE_KEYS.fallbackEvents),
};

const ui = {
  cityFilter: document.querySelector("#cityFilter"),
  timeFilter: document.querySelector("#timeFilter"),
  categoryFilter: document.querySelector("#categoryFilter"),
  searchInput: document.querySelector("#searchInput"),
  categoryStrip: document.querySelector("#categoryStrip"),
  eventsWrapper: document.querySelector("#eventsWrapper"),
  filterSummary: document.querySelector("#filterSummary"),
  visibleEventCount: document.querySelector("#visibleEventCount"),
  cityCount: document.querySelector("#cityCount"),
  nextEventText: document.querySelector("#nextEventText"),
  locationStatus: document.querySelector("#locationStatus"),
  detectLocationButton: document.querySelector("#detectLocationButton"),
  registerForm: document.querySelector("#registerForm"),
  loginForm: document.querySelector("#loginForm"),
  registerTab: document.querySelector("#registerTab"),
  loginTab: document.querySelector("#loginTab"),
  authFeedback: document.querySelector("#authFeedback"),
  authStatusCard: document.querySelector("#authStatusCard"),
  currentUserName: document.querySelector("#currentUserName"),
  logoutButton: document.querySelector("#logoutButton"),
  eventForm: document.querySelector("#eventForm"),
  submitEventButton: document.querySelector("#submitEventButton"),
  eventFeedback: document.querySelector("#eventFeedback"),
  eventCardTemplate: document.querySelector("#eventCardTemplate"),
  eventCity: document.querySelector("#eventCity"),
  eventCategory: document.querySelector("#eventCategory"),
  registerName: document.querySelector("#registerName"),
  registerEmail: document.querySelector("#registerEmail"),
  registerPassword: document.querySelector("#registerPassword"),
  loginEmail: document.querySelector("#loginEmail"),
  loginPassword: document.querySelector("#loginPassword"),
  eventDate: document.querySelector("#eventDate"),
  eventTime: document.querySelector("#eventTime"),
};

bootstrap().catch((error) => {
  console.error(error);
  state.backendMode = false;
  state.events = getFallbackEvents();
  state.currentUser = currentFallbackUser();
  state.loading = false;
  renderAuth();
  renderDiscovery();
  setFeedback(
    ui.eventFeedback,
    "Backend gerade nicht erreichbar. Die Webseite laeuft mit lokalem Fallback weiter.",
    true
  );
});

async function bootstrap() {
  populateSelects();
  bindEvents();
  seedDefaultDateTime();
  await initializeData();
  renderAuth();
  renderDiscovery();
}

function populateSelects() {
  const cityOptions = ["Alle Staedte", ...Object.keys(CITY_COORDINATES)];
  ui.cityFilter.innerHTML = cityOptions
    .map((city) => `<option value="${city}">${city}</option>`)
    .join("");

  ui.eventCity.innerHTML = Object.keys(CITY_COORDINATES)
    .map((city) => `<option value="${city}">${city}</option>`)
    .join("");

  ui.categoryFilter.innerHTML = CATEGORY_LABELS
    .map((label) => `<option value="${label}">${label}</option>`)
    .join("");

  ui.eventCategory.innerHTML = CATEGORY_LABELS.filter((label) => label !== "Alle Arten")
    .map((label) => `<option value="${label}">${label}</option>`)
    .join("");

  ui.cityFilter.value = state.city;
  ui.categoryFilter.value = state.category;
  ui.eventCity.value = "Muenster";
}

function bindEvents() {
  ui.cityFilter.addEventListener("change", (event) => {
    state.city = event.target.value;
    renderDiscovery();
  });

  ui.timeFilter.addEventListener("change", (event) => {
    state.time = event.target.value;
    renderDiscovery();
  });

  ui.categoryFilter.addEventListener("change", (event) => {
    state.category = event.target.value;
    renderDiscovery();
  });

  ui.searchInput.addEventListener("input", (event) => {
    state.search = event.target.value.trim().toLowerCase();
    renderDiscovery();
  });

  ui.detectLocationButton.addEventListener("click", detectNearestCity);
  ui.registerTab.addEventListener("click", () => switchAuthMode("register"));
  ui.loginTab.addEventListener("click", () => switchAuthMode("login"));
  ui.logoutButton.addEventListener("click", logout);
  ui.registerForm.addEventListener("submit", registerUser);
  ui.loginForm.addEventListener("submit", loginUser);
  ui.eventForm.addEventListener("submit", createEvent);
}

async function initializeData() {
  if (state.backendMode) {
    try {
      await hydrateFromApi();
      return;
    } catch (error) {
      console.warn("API unavailable, falling back to local mode", error);
      state.backendMode = false;
    }
  }

  state.events = getFallbackEvents();
  state.currentUser = currentFallbackUser();
  state.loading = false;
  ui.locationStatus.textContent = "Muenster lokal geladen";
}

async function hydrateFromApi() {
  if (state.sessionToken) {
    try {
      state.currentUser = await fetchSessionUser();
    } catch (error) {
      clearApiSession();
    }
  }

  state.events = await fetchEventsFromApi();
  state.loading = false;
  ui.locationStatus.textContent = "Muenster live";
}

function renderDiscovery() {
  if (state.loading) {
    ui.eventsWrapper.innerHTML =
      '<div class="empty-state">Echte Muenster-Events werden gerade geladen...</div>';
    return;
  }

  const visibleEvents = getVisibleEvents();
  const grouped = groupEventsByDay(visibleEvents);

  renderSummary(visibleEvents);
  renderCategoryStrip();

  if (!visibleEvents.length) {
    ui.eventsWrapper.innerHTML =
      '<div class="empty-state">Keine passenden Muenster-Events fuer diesen Filter gefunden.</div>';
    return;
  }

  ui.eventsWrapper.innerHTML = "";
  grouped.forEach(([groupKey, events]) => {
    const groupCard = document.createElement("section");
    groupCard.className = "group-card";

    const header = document.createElement("div");
    header.className = "group-header";

    const title = document.createElement("h3");
    title.className = "group-title";
    title.textContent = formatGroupLabel(groupKey);

    const count = document.createElement("span");
    count.className = "group-count";
    count.textContent = `${events.length} Event${events.length === 1 ? "" : "s"}`;

    header.append(title, count);

    const list = document.createElement("div");
    list.className = "group-events";
    events.forEach((event) => list.append(createEventCard(event)));

    groupCard.append(header, list);
    ui.eventsWrapper.append(groupCard);
  });
}

function renderSummary(visibleEvents) {
  const activeCities = new Set(allEvents().map((event) => event.city));
  ui.visibleEventCount.textContent = String(visibleEvents.length);
  ui.cityCount.textContent = String(activeCities.size);

  if (visibleEvents.length) {
    const firstEvent = visibleEvents[0];
    ui.nextEventText.textContent = `${formatRelativeDate(new Date(firstEvent.startsAt))}, ${firstEvent.title}`;
  } else {
    ui.nextEventText.textContent = "Keine Treffer";
  }

  const cityCopy = state.city === "Alle Staedte" ? "alle Staedte" : state.city;
  const categoryCopy = state.category === "Alle Arten" ? "alle Kategorien" : state.category;
  const timeCopy = {
    all: "alle aktuellen Termine",
    today: "nur heute",
    tomorrow: "nur morgen",
    weekend: "dieses Wochenende",
    week: "diese Woche",
  }[state.time];

  ui.filterSummary.textContent = `${cityCopy}, ${categoryCopy} und ${timeCopy}.`;
}

function renderCategoryStrip() {
  const categories = CATEGORY_LABELS.filter((label) => label !== "Alle Arten");
  ui.categoryStrip.innerHTML = "";

  ui.categoryStrip.append(createCategoryChip("Alle Arten"));
  categories.forEach((category) => ui.categoryStrip.append(createCategoryChip(category)));
}

function createCategoryChip(label) {
  const chip = document.createElement("button");
  chip.type = "button";
  chip.className = `category-chip${state.category === label ? " active" : ""}`;
  chip.textContent = label;
  chip.addEventListener("click", () => {
    state.category = label;
    ui.categoryFilter.value = label;
    renderDiscovery();
  });
  return chip;
}

function createEventCard(event) {
  const node = ui.eventCardTemplate.content.firstElementChild.cloneNode(true);
  const timebox = buildTimebox(event);

  node.querySelector(".event-day").textContent = timebox.label;
  node.querySelector(".event-time").textContent = timebox.value;
  node.querySelector(".category-pill").textContent = event.category;
  node.querySelector(".event-city").textContent = event.city;
  node.querySelector(".event-title").textContent = event.title;
  node.querySelector(".event-description").textContent = event.description;
  node.querySelector(".event-schedule").textContent = `Termin: ${formatEventSchedule(event)}`;
  node.querySelector(".event-venue").textContent = `Ort: ${event.venue}`;

  const sourceLink = node.querySelector(".event-source");
  if (event.sourceUrl) {
    sourceLink.href = event.sourceUrl;
    sourceLink.textContent = event.sourceName || "Quelle";
    sourceLink.hidden = false;
  } else {
    sourceLink.hidden = true;
  }

  if (event.source === "community") {
    const pill = document.createElement("span");
    pill.className = "event-city";
    pill.textContent = `Von ${event.organizer}`;
    node.querySelector(".event-meta").append(pill);
  }

  return node;
}

function renderAuth() {
  const loggedIn = Boolean(state.currentUser);

  ui.authStatusCard.classList.toggle("hidden", !loggedIn);
  ui.currentUserName.textContent = state.currentUser?.name ?? "";
  ui.registerForm.classList.toggle("hidden", loggedIn || state.authMode !== "register");
  ui.loginForm.classList.toggle("hidden", loggedIn || state.authMode !== "login");
  ui.registerTab.classList.toggle("hidden", loggedIn);
  ui.loginTab.classList.toggle("hidden", loggedIn);
  ui.registerTab.classList.toggle("active", state.authMode === "register");
  ui.loginTab.classList.toggle("active", state.authMode === "login");

  ui.submitEventButton.disabled = !loggedIn;
  ui.submitEventButton.textContent = loggedIn ? "Event speichern" : "Bitte zuerst einloggen";
}

function switchAuthMode(mode) {
  state.authMode = mode;
  setFeedback(ui.authFeedback, "");
  renderAuth();
}

async function registerUser(event) {
  event.preventDefault();

  const name = ui.registerName.value.trim();
  const email = ui.registerEmail.value.trim().toLowerCase();
  const password = ui.registerPassword.value.trim();

  if (password.length < 8) {
    setFeedback(ui.authFeedback, "Bitte mindestens 8 Zeichen fuer das Passwort verwenden.", true);
    return;
  }

  if (state.backendMode) {
    try {
      const payload = await requestJson("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({ name, email, password }),
      });
      state.sessionToken = payload.token;
      saveApiSession(payload.token);
      state.currentUser = payload.user;
      ui.registerForm.reset();
      setFeedback(ui.authFeedback, "Konto erstellt. Du kannst jetzt echte Events ergaenzen.");
      renderAuth();
      return;
    } catch (error) {
      setFeedback(ui.authFeedback, error.message, true);
      return;
    }
  }

  if (state.fallbackUsers.some((user) => user.email === email)) {
    setFeedback(ui.authFeedback, "Zu dieser E-Mail existiert bereits ein Konto.", true);
    return;
  }

  const fallbackUser = { id: crypto.randomUUID(), name, email, password };
  state.fallbackUsers.push(fallbackUser);
  state.fallbackSession = { userId: fallbackUser.id };
  state.currentUser = { id: fallbackUser.id, name: fallbackUser.name, email: fallbackUser.email };
  persistFallbackState();
  ui.registerForm.reset();
  setFeedback(ui.authFeedback, "Lokales Konto erstellt.");
  renderAuth();
}

async function loginUser(event) {
  event.preventDefault();

  const email = ui.loginEmail.value.trim().toLowerCase();
  const password = ui.loginPassword.value.trim();

  if (state.backendMode) {
    try {
      const payload = await requestJson("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      state.sessionToken = payload.token;
      saveApiSession(payload.token);
      state.currentUser = payload.user;
      ui.loginForm.reset();
      setFeedback(ui.authFeedback, "Erfolgreich eingeloggt.");
      renderAuth();
      return;
    } catch (error) {
      setFeedback(ui.authFeedback, error.message, true);
      return;
    }
  }

  const fallbackUser = state.fallbackUsers.find(
    (entry) => entry.email === email && entry.password === password
  );

  if (!fallbackUser) {
    setFeedback(ui.authFeedback, "Login fehlgeschlagen. Bitte Daten pruefen.", true);
    return;
  }

  state.fallbackSession = { userId: fallbackUser.id };
  state.currentUser = { id: fallbackUser.id, name: fallbackUser.name, email: fallbackUser.email };
  persistFallbackState();
  ui.loginForm.reset();
  setFeedback(ui.authFeedback, "Erfolgreich eingeloggt.");
  renderAuth();
}

async function logout() {
  if (state.backendMode && state.sessionToken) {
    try {
      await requestJson("/api/auth/logout", { method: "POST" });
    } catch (error) {
      console.warn(error);
    }
    clearApiSession();
    state.currentUser = null;
    setFeedback(ui.authFeedback, "Du wurdest abgemeldet.");
    renderAuth();
    return;
  }

  state.fallbackSession = null;
  state.currentUser = null;
  persistFallbackState();
  setFeedback(ui.authFeedback, "Du wurdest abgemeldet.");
  renderAuth();
}

async function createEvent(event) {
  event.preventDefault();

  if (!state.currentUser) {
    setFeedback(ui.eventFeedback, "Zum Eintragen brauchst du zuerst ein Konto.", true);
    return;
  }

  const title = document.querySelector("#eventTitle").value.trim();
  const city = ui.eventCity.value;
  const category = ui.eventCategory.value;
  const dateValue = ui.eventDate.value;
  const timeValue = ui.eventTime.value;
  const venue = document.querySelector("#eventVenue").value.trim();
  const description = document.querySelector("#eventDescription").value.trim();
  const startsAt = new Date(`${dateValue}T${timeValue}`);

  if (Number.isNaN(startsAt.getTime())) {
    setFeedback(ui.eventFeedback, "Bitte Datum und Uhrzeit korrekt angeben.", true);
    return;
  }

  if (startsAt < startOfToday()) {
    setFeedback(ui.eventFeedback, "Das Event sollte heute oder spaeter stattfinden.", true);
    return;
  }

  if (state.backendMode) {
    try {
      const payload = await requestJson("/api/events", {
        method: "POST",
        body: JSON.stringify({
          title,
          city,
          category,
          startsAt: startsAt.toISOString(),
          venue,
          address: "",
          description,
        }),
      });
      state.events = sortEvents([...state.events, payload.event]);
      ui.eventForm.reset();
      seedDefaultDateTime();
      setFeedback(ui.eventFeedback, "Event gespeichert und direkt veroeffentlicht.");
      renderDiscovery();
      return;
    } catch (error) {
      setFeedback(ui.eventFeedback, error.message, true);
      return;
    }
  }

  state.fallbackCustomEvents.push({
    id: crypto.randomUUID(),
    title,
    city,
    category,
    startsAt: startsAt.toISOString(),
    venue,
    address: "",
    description,
    organizer: state.currentUser.name,
    source: "community",
  });
  persistFallbackState();
  ui.eventForm.reset();
  seedDefaultDateTime();
  setFeedback(ui.eventFeedback, "Lokales Event gespeichert.");
  renderDiscovery();
}

function detectNearestCity() {
  if (!navigator.geolocation) {
    ui.locationStatus.textContent = "Standortzugriff nicht verfuegbar";
    return;
  }

  ui.locationStatus.textContent = "Standort wird gesucht...";

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const nearestCity = getNearestCity(position.coords.latitude, position.coords.longitude);
      state.city = nearestCity;
      ui.cityFilter.value = nearestCity;
      ui.locationStatus.textContent = `In der Naehe von ${nearestCity}`;
      renderDiscovery();
    },
    () => {
      ui.locationStatus.textContent = "Standortfreigabe nicht moeglich";
    },
    { enableHighAccuracy: true, timeout: 6000 }
  );
}

function getVisibleEvents() {
  return allEvents()
    .filter((event) => isCurrentOrUpcoming(event))
    .filter((event) => (state.city === "Alle Staedte" ? true : event.city === state.city))
    .filter((event) => (state.category === "Alle Arten" ? true : event.category === state.category))
    .filter((event) => matchesTimeFilter(event, state.time))
    .filter((event) => matchesSearch(event, state.search))
    .sort(sortEventComparator);
}

function matchesTimeFilter(event, filter) {
  if (filter === "all") return true;

  const today = startOfToday();
  const tomorrow = addDays(today, 1);
  const dayAfterTomorrow = addDays(today, 2);
  const nextWeek = addDays(today, 7);

  if (filter === "today") return eventOverlapsRange(event, today, tomorrow);
  if (filter === "tomorrow") return eventOverlapsRange(event, tomorrow, dayAfterTomorrow);

  if (filter === "week") return eventOverlapsRange(event, today, nextWeek);

  if (filter === "weekend") {
    for (let offset = 0; offset < 7; offset += 1) {
      const candidate = addDays(today, offset);
      if (candidate.getDay() === 6 || candidate.getDay() === 0) {
        const nextDay = addDays(candidate, 1);
        if (eventOverlapsRange(event, candidate, nextDay)) {
          return true;
        }
      }
    }
    return false;
  }

  return true;
}

function matchesSearch(event, query) {
  if (!query) return true;

  const haystack = `${event.title} ${event.description} ${event.venue} ${event.city} ${event.category}`.toLowerCase();
  return haystack.includes(query);
}

function groupEventsByDay(events) {
  const groups = new Map();

  events.forEach((event) => {
    const key = buildGroupKey(event);
    if (!groups.has(key)) {
      groups.set(key, []);
    }
    groups.get(key).push(event);
  });

  return [...groups.entries()];
}

function allEvents() {
  return state.backendMode ? state.events : getFallbackEvents();
}

function getFallbackEvents() {
  return sortEvents([...FALLBACK_EVENTS, ...state.fallbackCustomEvents]);
}

function currentFallbackUser() {
  if (!state.fallbackSession?.userId) return null;
  const user = state.fallbackUsers.find((entry) => entry.id === state.fallbackSession.userId);
  return user ? { id: user.id, name: user.name, email: user.email } : null;
}

function persistFallbackState() {
  localStorage.setItem(STORAGE_KEYS.fallbackUsers, JSON.stringify(state.fallbackUsers));
  localStorage.setItem(STORAGE_KEYS.fallbackEvents, JSON.stringify(state.fallbackCustomEvents));

  if (state.fallbackSession) {
    localStorage.setItem(STORAGE_KEYS.fallbackSession, JSON.stringify(state.fallbackSession));
  } else {
    localStorage.removeItem(STORAGE_KEYS.fallbackSession);
  }
}

function loadStoredArray(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    return [];
  }
}

function loadStoredObject(key) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    return null;
  }
}

function loadStoredString(key) {
  try {
    return localStorage.getItem(key);
  } catch (error) {
    return null;
  }
}

function saveApiSession(token) {
  state.sessionToken = token;
  localStorage.setItem(STORAGE_KEYS.apiSessionToken, token);
}

function clearApiSession() {
  state.sessionToken = null;
  state.currentUser = null;
  localStorage.removeItem(STORAGE_KEYS.apiSessionToken);
}

async function fetchEventsFromApi() {
  const payload = await requestJson("/api/events");
  return sortEvents(payload.events);
}

async function fetchSessionUser() {
  const payload = await requestJson("/api/auth/session");
  return payload.user;
}

async function requestJson(path, options = {}) {
  const response = await fetch(path, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(state.sessionToken ? { Authorization: `Bearer ${state.sessionToken}` } : {}),
      ...(options.headers || {}),
    },
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(payload.error || "Anfrage fehlgeschlagen.");
  }

  return payload;
}

function setFeedback(node, text, isError = false) {
  node.textContent = text;
  node.classList.toggle("error", Boolean(text) && isError);
  node.classList.toggle("success", Boolean(text) && !isError);
}

function seedDefaultDateTime() {
  const defaultDate = addDays(startOfToday(), 1);
  ui.eventDate.min = toDateInputValue(startOfToday());
  ui.eventDate.value = toDateInputValue(defaultDate);
  ui.eventTime.value = "18:30";
}

function buildGroupKey(event) {
  if (isOngoingEvent(event)) {
    return "ongoing";
  }
  return formatDayKey(new Date(event.startsAt));
}

function formatGroupLabel(key) {
  if (key === "ongoing") {
    return "Laufend";
  }

  const [year, month, day] = key.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  const relative = formatRelativeDate(date);
  const absolute = new Intl.DateTimeFormat("de-DE", {
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(date);
  return `${relative} · ${absolute}`;
}

function buildTimebox(event) {
  if (isOngoingEvent(event)) {
    return {
      label: "Laeuft",
      value: formatCompactDate(new Date(event.endsAt || event.startsAt)),
    };
  }

  return {
    label: weekdayShort(new Date(event.startsAt)),
    value: formatTime(new Date(event.startsAt)),
  };
}

function formatEventSchedule(event) {
  const start = new Date(event.startsAt);
  const end = event.endsAt ? new Date(event.endsAt) : null;

  if (end && !isSameDay(start, end)) {
    return `${formatCompactDate(start)} bis ${formatCompactDate(end)}`;
  }

  if (end && isSameDay(start, end)) {
    return `${formatCompactDate(start)}, ${formatTime(start)}-${formatTime(end)} Uhr`;
  }

  return `${formatCompactDate(start)}, ${formatTime(start)} Uhr`;
}

function formatRelativeDate(date) {
  const today = startOfToday();
  const tomorrow = addDays(today, 1);
  const inTwoDays = addDays(today, 2);

  if (isSameDay(date, today)) return "Heute";
  if (isSameDay(date, tomorrow)) return "Morgen";
  if (isSameDay(date, inTwoDays)) return "Uebermorgen";
  return new Intl.DateTimeFormat("de-DE", { weekday: "long" }).format(date);
}

function formatCompactDate(date) {
  return new Intl.DateTimeFormat("de-DE", {
    day: "2-digit",
    month: "2-digit",
  }).format(date);
}

function weekdayShort(date) {
  return new Intl.DateTimeFormat("de-DE", { weekday: "short" }).format(date);
}

function formatTime(date) {
  return new Intl.DateTimeFormat("de-DE", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function toDateInputValue(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDayKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(
    date.getDate()
  ).padStart(2, "0")}`;
}

function startOfToday() {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  return date;
}

function addDays(date, amount) {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + amount);
  return copy;
}

function isSameDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function isCurrentOrUpcoming(event) {
  const end = new Date(event.endsAt || event.startsAt);
  return end >= startOfToday();
}

function isOngoingEvent(event) {
  if (!event.endsAt) return false;
  const today = startOfToday();
  const start = new Date(event.startsAt);
  const end = new Date(event.endsAt);
  return start < today && end >= today;
}

function eventOverlapsRange(event, rangeStart, rangeEnd) {
  const start = new Date(event.startsAt);
  const end = new Date(event.endsAt || event.startsAt);
  return start < rangeEnd && end >= rangeStart;
}

function sortEvents(events) {
  return [...events].sort(sortEventComparator);
}

function sortEventComparator(a, b) {
  const aStart = new Date(a.startsAt).getTime();
  const bStart = new Date(b.startsAt).getTime();
  const aOngoing = isOngoingEvent(a);
  const bOngoing = isOngoingEvent(b);

  if (aOngoing && !bOngoing) return 1;
  if (!aOngoing && bOngoing) return -1;
  return aStart - bStart;
}

function getNearestCity(lat, lon) {
  return Object.entries(CITY_COORDINATES)
    .map(([city, coordinates]) => ({
      city,
      distance: haversineDistance(lat, lon, coordinates.lat, coordinates.lon),
    }))
    .sort((a, b) => a.distance - b.distance)[0].city;
}

function haversineDistance(lat1, lon1, lat2, lon2) {
  const earthRadiusKm = 6371;
  const dLat = degreesToRadians(lat2 - lat1);
  const dLon = degreesToRadians(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(degreesToRadians(lat1)) *
      Math.cos(degreesToRadians(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return earthRadiusKm * c;
}

function degreesToRadians(degrees) {
  return degrees * (Math.PI / 180);
}
