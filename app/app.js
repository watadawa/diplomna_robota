(function () {
  "use strict";

  const STORE_KEY = "eventflow.mass-events.v2";

  const ui = {
    view: "events",
    eventFilter: "all",
    selectedEventId: "",
    orgTab: "overview",
    editingEventId: "",
    activeEventId: "",
    search: "",
    participantSearch: "",
    participantStatusFilter: "all",
    checkinCode: "",
    checkinResult: null,
    userMenuOpen: false,
    citySuggestionsOpen: false,
  };

  const $ = (selector) => document.querySelector(selector);

  const UKRAINE_CITIES = [
    { name: "Київ", aliases: ["kyiv", "kiev", "київ", "киев"] },
    { name: "Харків", aliases: ["kharkiv", "харків", "харьков"] },
    { name: "Одеса", aliases: ["odesa", "odessa", "одеса", "одесса"] },
    { name: "Дніпро", aliases: ["dnipro", "dnepr", "дніпро", "днепр"] },
    { name: "Львів", aliases: ["lviv", "lvov", "львів", "львов"] },
    { name: "Запоріжжя", aliases: ["zaporizhzhia", "запоріжжя", "запорожье"] },
    { name: "Вінниця", aliases: ["vinnytsia", "vinnitsa", "вінниця", "винница"] },
    { name: "Івано-Франківськ", aliases: ["ivano-frankivsk", "франківськ"] },
    { name: "Тернопіль", aliases: ["ternopil", "тернопіль"] },
    { name: "Чернівці", aliases: ["chernivtsi", "чернівці", "черновцы"] },
    { name: "Полтава", aliases: ["poltava", "полтава"] },
    { name: "Черкаси", aliases: ["cherkasy", "черкаси"] },
    { name: "Рівне", aliases: ["rivne", "ровно", "рівне"] },
    { name: "Ужгород", aliases: ["uzhhorod", "ужгород"] },
    { name: "Миколаїв", aliases: ["mykolaiv", "nikolaev", "миколаїв", "николаев"] },
    { name: "Кропивницький", aliases: ["kropyvnytskyi", "кропивницький"] },
    { name: "Чернігів", aliases: ["chernihiv", "chernigov", "чернігів"] },
    { name: "Суми", aliases: ["sumy", "суми"] },
    { name: "Житомир", aliases: ["zhytomyr", "житомир"] },
    { name: "Хмельницький", aliases: ["khmelnytskyi", "хмельницький"] },
  ];

  const ROLE_RULES = [
    ["guest", "перегляд опублікованих подій"],
    ["participant", "реєстрація на події та перегляд власних квитків"],
    ["organizer", "створення подій, учасники, розсилки та аналітика"],
    ["venue_admin", "контроль місткості та перевірка квитків на вході"],
    ["system_admin", "користувачі, ролі, категорії та системні налаштування"],
  ];

  function seedData() {
    const events = [
      {
        id: "e-conference",
        organizerId: "u-organizer",
        title: "Tech Conference Odesa 2026",
        category: "Конференція",
        startsAt: "2026-06-18T10:00",
        endsAt: "2026-06-18T18:30",
        location: "Одеса, конференц-центр Морський",
        capacity: 420,
        price: 800,
        status: "published",
        tone: "gold",
        description:
          "Одноденна технологічна конференція для студентів, розробників і локальних IT-команд. У програмі keynote, практичні воркшопи, панельна дискусія та зона партнерів.",
        sessions: [
          { start: "10:00", end: "10:30", title: "Opening та реєстрація учасників", speaker: "Олена Коваль", hall: "Хол" },
          { start: "11:00", end: "12:00", title: "Keynote: архітектура сучасних вебзастосунків", speaker: "Андрій Денисенко", hall: "Головна зала" },
          { start: "13:00", end: "14:30", title: "Workshop з безпеки REST API", speaker: "Ірина Мельник", hall: "Зала B" },
          { start: "16:30", end: "17:30", title: "Panel discussion з роботодавцями", speaker: "Команда партнерів", hall: "Головна зала" },
        ],
      },
      {
        id: "e-festival",
        organizerId: "u-organizer",
        title: "Urban Culture Festival",
        category: "Фестиваль",
        startsAt: "2026-07-05T12:00",
        endsAt: "2026-07-05T22:00",
        location: "Одеса, парк Шевченка",
        capacity: 1200,
        price: 0,
        status: "published",
        tone: "brick",
        description:
          "Відкрита міська подія з музичною сценою, майстер-класами, фудкортом і дитячою програмою. Реєстрація потрібна для контролю місткості зон.",
        sessions: [
          { start: "12:00", end: "12:30", title: "Відкриття фестивального містечка", speaker: "Міська команда", hall: "Вхідна зона" },
          { start: "14:00", end: "15:30", title: "Workshop для сімей", speaker: "Культурний центр", hall: "Освітній шатер" },
          { start: "18:00", end: "20:00", title: "Концерт локальних гуртів", speaker: "Urban Stage", hall: "Сцена" },
          { start: "21:30", end: "22:00", title: "Закриття фестивалю", speaker: "Оргкомітет", hall: "Сцена" },
        ],
      },
      {
        id: "e-career",
        organizerId: "u-second-organizer",
        title: "Student Career Forum",
        category: "Форум",
        startsAt: "2026-09-10T09:30",
        endsAt: "2026-09-10T17:00",
        location: "Київ, молодіжний центр",
        capacity: 260,
        price: 0,
        status: "published",
        tone: "teal",
        description:
          "Кар'єрний форум для студентів з презентаціями компаній, консультаціями з CV, менторськими сесіями та попередньою електронною реєстрацією.",
        sessions: [
          { start: "09:30", end: "10:00", title: "Opening та знайомство з партнерами", speaker: "Career Center", hall: "Хол" },
          { start: "10:30", end: "11:30", title: "Keynote: перша робота в IT", speaker: "HR Lead", hall: "Зала 1" },
          { start: "12:00", end: "13:30", title: "Workshop з підготовки CV", speaker: "Recruiting Team", hall: "Зала 2" },
          { start: "15:00", end: "16:00", title: "Panel discussion зі студентами-випускниками", speaker: "Alumni Club", hall: "Зала 1" },
        ],
      },
      {
        id: "e-sport",
        organizerId: "u-organizer",
        title: "Charity Sport Day",
        category: "Спорт",
        startsAt: "2026-08-22T09:00",
        endsAt: "2026-08-22T15:00",
        location: "Львів, траса здоров'я",
        capacity: 650,
        price: 350,
        status: "closed",
        tone: "sage",
        description:
          "Благодійний спортивний день із забігом на 5 км, сімейними активностями, контрольними пунктами та електронними квитками учасників.",
        sessions: [
          { start: "09:00", end: "10:00", title: "Видача стартових пакетів", speaker: "Волонтерська команда", hall: "Стартова зона" },
          { start: "10:30", end: "11:30", title: "Charity run 5 км", speaker: "Sport Team", hall: "Траса" },
          { start: "12:00", end: "13:00", title: "Family workout", speaker: "Фітнес-тренер", hall: "Зелена зона" },
          { start: "14:00", end: "14:30", title: "Нагородження", speaker: "Оргкомітет", hall: "Фінішна зона" },
        ],
      },
    ];

    const users = [
      { id: "u-guest", fullName: "Гість системи", email: "guest@eventflow.local", role: "guest" },
      { id: "u-denys", fullName: "Денис Логвін", email: "denys@example.com", role: "participant" },
      { id: "u-yana", fullName: "Яна Савчук", email: "yana@example.com", role: "participant" },
      { id: "u-roman", fullName: "Роман Бондар", email: "roman@example.com", role: "participant" },
      { id: "u-organizer", fullName: "Олена Коваль", email: "olena@eventflow.local", role: "organizer" },
      { id: "u-second-organizer", fullName: "Ірина Мельник", email: "iryna@eventflow.local", role: "organizer" },
      { id: "u-venue", fullName: "Марина Стадник", email: "venue@eventflow.local", role: "venue_admin" },
      { id: "u-admin", fullName: "Андрій Денисенко", email: "admin@eventflow.local", role: "system_admin" },
    ];

    return {
      currentUserId: "u-organizer",
      users,
      events,
      registrations: [
        createRegistration({ eventId: "e-conference", userId: "u-denys", status: "confirmed", fullName: "Денис Логвін", email: "denys@example.com", phone: "+380501112233", ticketType: "student", createdAt: "2026-05-18T11:12:00", suffix: "001" }),
        createRegistration({ eventId: "e-conference", userId: "u-yana", status: "checked_in", fullName: "Яна Савчук", email: "yana@example.com", phone: "+380672223344", ticketType: "standard", createdAt: "2026-05-18T14:30:00", suffix: "002" }),
        createRegistration({ eventId: "e-conference", userId: "u-roman", status: "cancelled", fullName: "Роман Бондар", email: "roman@example.com", phone: "+380931234567", ticketType: "standard", createdAt: "2026-05-19T09:05:00", suffix: "003" }),
        createRegistration({ eventId: "e-festival", userId: "u-denys", status: "confirmed", fullName: "Денис Логвін", email: "denys@example.com", phone: "+380501112233", ticketType: "standard", createdAt: "2026-05-19T12:15:00", suffix: "004" }),
        createRegistration({ eventId: "e-festival", userId: "u-yana", status: "pending", fullName: "Яна Савчук", email: "yana@example.com", phone: "+380672223344", ticketType: "standard", createdAt: "2026-05-20T10:45:00", suffix: "005" }),
        createRegistration({ eventId: "e-career", userId: "u-roman", status: "confirmed", fullName: "Роман Бондар", email: "roman@example.com", phone: "+380931234567", ticketType: "student", createdAt: "2026-05-20T13:10:00", suffix: "006" }),
        createRegistration({ eventId: "e-sport", userId: "u-yana", status: "checked_in", fullName: "Яна Савчук", email: "yana@example.com", phone: "+380672223344", ticketType: "standard", createdAt: "2026-05-20T16:00:00", suffix: "007" }),
      ],
      notifications: [
        { id: id("n"), eventId: "e-conference", userId: "u-denys", subject: "Реєстрацію підтверджено", message: "Ваш квиток на Tech Conference Odesa 2026 готовий.", status: "sent", createdAt: "2026-05-18T11:13:00" },
        { id: id("n"), eventId: "e-festival", userId: "u-yana", subject: "Заявку отримано", message: "Організатор переглядає вашу заявку.", status: "sent", createdAt: "2026-05-20T10:46:00" },
      ],
      audit: [{ id: id("a"), createdAt: new Date().toISOString(), message: "Створено демо-дані EventFlow" }],
    };
  }

  function createRegistration(input) {
    return {
      id: id("r"),
      eventId: input.eventId,
      userId: input.userId,
      status: input.status,
      ticketType: input.ticketType || "standard",
      fullName: input.fullName,
      email: input.email,
      phone: input.phone || "",
      note: input.note || "",
      createdAt: input.createdAt || new Date().toISOString(),
      ticketCode: makeTicketCode(input.eventId, input.userId, input.suffix),
      checkedInAt: input.status === "checked_in" ? input.checkedInAt || new Date().toISOString() : "",
    };
  }

  function id(prefix) {
    return prefix + "-" + Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-4);
  }

  function makeTicketCode(eventId, userId, suffix) {
    const eventPart = eventId.replace("e-", "").slice(0, 3).toUpperCase();
    const userPart = userId.replace("u-", "").slice(0, 3).toUpperCase();
    return `EF-${eventPart}-${userPart}-${suffix || Math.random().toString(36).slice(2, 6).toUpperCase()}`;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return seedData();
      const parsed = JSON.parse(raw);
      if (!parsed.events || !parsed.users || !parsed.registrations) return seedData();
      return parsed;
    } catch (error) {
      return seedData();
    }
  }

  let state = loadState();
  const screenshotParams = new URLSearchParams(window.location.search);

  function applyUrlState() {
    if (screenshotParams.get("reset") === "1") state = seedData();
    const user = screenshotParams.get("user");
    const view = screenshotParams.get("view");
    const orgTab = screenshotParams.get("orgTab");
    const eventId = screenshotParams.get("event");
    const search = screenshotParams.get("search");

    if (user && state.users.some((item) => item.id === user)) state.currentUserId = user;
    if (view) ui.view = view;
    if (orgTab) ui.orgTab = orgTab;
    if (eventId) {
      ui.selectedEventId = eventId;
      ui.activeEventId = eventId;
      ui.editingEventId = eventId;
    }
    if (search) {
      ui.search = search;
      ui.citySuggestionsOpen = true;
    }
    if (screenshotParams.get("menu") === "1") ui.userMenuOpen = true;
    save();
  }

  function save() {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
  }

  function resetDemo() {
    state = seedData();
    ui.view = "events";
    ui.eventFilter = "all";
    ui.selectedEventId = state.events.find((event) => event.status === "published")?.id || state.events[0]?.id || "";
    ui.activeEventId = ui.selectedEventId;
    ui.search = "";
    ui.participantSearch = "";
    ui.participantStatusFilter = "all";
    ui.checkinResult = null;
    ui.userMenuOpen = false;
    ui.citySuggestionsOpen = false;
    save();
    render();
    toast("Демо-дані відновлено");
  }

  function currentUser() {
    return state.users.find((user) => user.id === state.currentUserId) || state.users[0];
  }

  function canOrganize(user = currentUser()) {
    return user.role === "organizer" || user.role === "system_admin" || user.role === "admin";
  }

  function canAdmin(user = currentUser()) {
    return user.role === "system_admin" || user.role === "admin";
  }

  function canManage(event, user = currentUser()) {
    return canAdmin(user) || event.organizerId === user.id;
  }

  function canCheckIn(event, user = currentUser()) {
    return canManage(event, user) || user.role === "venue_admin";
  }

  function canRegister(user = currentUser()) {
    return user.role !== "guest" && user.role !== "system_admin" && user.role !== "admin" && user.role !== "venue_admin";
  }

  function labelRole(role) {
    const labels = {
      guest: "Гість",
      participant: "Учасник",
      organizer: "Організатор",
      venue_admin: "Адміністратор локації",
      system_admin: "Системний адміністратор",
      admin: "Системний адміністратор",
    };
    return labels[role] || role;
  }

  function labelStatus(status) {
    const labels = {
      draft: "чернетка",
      published: "опубліковано",
      closed: "закрито",
      archived: "архів",
      pending: "очікує",
      confirmed: "підтверджено",
      checked_in: "check-in",
      cancelled: "скасовано",
      sent: "надіслано",
      active: "активний",
    };
    return labels[status] || status;
  }

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;",
    })[char]);
  }

  function formatDate(value) {
    return new Intl.DateTimeFormat("uk-UA", { day: "2-digit", month: "long", year: "numeric" }).format(new Date(value));
  }

  function formatDateTime(value) {
    return new Intl.DateTimeFormat("uk-UA", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }).format(new Date(value));
  }

  function formatShortDate(value) {
    const date = new Date(value);
    return {
      day: new Intl.DateTimeFormat("uk-UA", { day: "2-digit" }).format(date),
      month: new Intl.DateTimeFormat("uk-UA", { month: "short" }).format(date),
    };
  }

  function dateRange(event) {
    return `${formatDateTime(event.startsAt)} - ${formatDateTime(event.endsAt)}`;
  }

  function registrationsFor(eventId) {
    return state.registrations.filter((registration) => registration.eventId === eventId);
  }

  function activeRegistrations(eventId) {
    return registrationsFor(eventId).filter((registration) => registration.status !== "cancelled");
  }

  function checkedInRegistrations(eventId) {
    return registrationsFor(eventId).filter((registration) => registration.status === "checked_in");
  }

  function seatsLeft(event) {
    return Math.max(0, event.capacity - activeRegistrations(event.id).length);
  }

  function capacityPercent(event) {
    return Math.min(100, Math.round((activeRegistrations(event.id).length / event.capacity) * 100));
  }

  function currentRegistration(eventId) {
    return state.registrations.find((registration) => registration.eventId === eventId && registration.userId === state.currentUserId);
  }

  function visibleOrganizerEvents() {
    const user = currentUser();
    if (canAdmin(user) || user.role === "venue_admin") return state.events;
    return state.events.filter((event) => event.organizerId === user.id);
  }

  function ensureUiDefaults() {
    if (!state.events.some((event) => event.id === ui.selectedEventId)) {
      ui.selectedEventId = state.events.find((event) => event.status === "published")?.id || state.events[0]?.id || "";
    }

    const organizerEvents = visibleOrganizerEvents();
    if (!organizerEvents.some((event) => event.id === ui.activeEventId)) {
      ui.activeEventId = organizerEvents[0]?.id || state.events[0]?.id || "";
    }
  }

  function filteredEvents() {
    const query = ui.search.trim().toLowerCase();
    return state.events.filter((event) => {
      const matchesFilter = ui.eventFilter === "all" || event.status === ui.eventFilter || event.category === ui.eventFilter;
      const matchesSearch =
        !query ||
        [event.title, event.category, event.location, event.description].some((value) => value.toLowerCase().includes(query));
      return matchesFilter && matchesSearch;
    });
  }

  function render() {
    ensureUiDefaults();
    renderUserSelect();
    renderNav();
    renderMetrics();
    renderCitySuggestions();

    $("#globalSearch").value = ui.search;
    $("#userMenuPanel").hidden = !ui.userMenuOpen;
    $("#userMenuButton").setAttribute("aria-expanded", String(ui.userMenuOpen));
    $("#activeRole").textContent = `${labelRole(currentUser().role)}: ${currentUser().fullName}`;

    const view = $("#view");
    if (ui.view === "events") view.innerHTML = renderEvents();
    if (ui.view === "tickets") view.innerHTML = renderTickets();
    if (ui.view === "organizer") view.innerHTML = renderOrganizer();
    if (ui.view === "admin") view.innerHTML = renderAdmin();
  }

  function renderUserSelect() {
    $("#userSelect").innerHTML = state.users
      .map((user) => `<option value="${user.id}" ${user.id === state.currentUserId ? "selected" : ""}>${escapeHtml(user.fullName)} · ${escapeHtml(labelRole(user.role))}</option>`)
      .join("");
  }

  function renderNav() {
    const user = currentUser();
    const items = [
      { view: "events", label: "Events", show: true },
      { view: "tickets", label: "My Tickets", show: user.role !== "guest" },
      { view: "organizer", label: "Organizer", show: canOrganize(user) || user.role === "venue_admin" },
      { view: "admin", label: "Admin", show: canAdmin(user) },
    ];

    const visibleItems = items.filter((item) => item.show);
    if (!visibleItems.some((item) => item.view === ui.view)) ui.view = "events";

    $("#mainNav").innerHTML = visibleItems
      .map((item) => `<button class="nav-button ${ui.view === item.view ? "active" : ""}" data-action="set-view" data-view="${item.view}" type="button">${item.label}</button>`)
      .join("");
  }

  function renderMetrics() {
    const published = state.events.filter((event) => event.status === "published").length;
    const totalRegistrations = state.registrations.length;
    const checkedIn = state.registrations.filter((registration) => registration.status === "checked_in").length;
    const averageCapacity = Math.round(state.events.reduce((sum, event) => sum + capacityPercent(event), 0) / state.events.length);

    $("#metricGrid").innerHTML = [
      ["Опубліковані події", published],
      ["Реєстрації", totalRegistrations],
      ["Check-in", checkedIn],
      ["Середнє заповнення", `${averageCapacity}%`],
    ]
      .map(([label, value]) => `<article class="metric"><span>${label}</span><strong>${value}</strong></article>`)
      .join("");
  }

  function renderCitySuggestions() {
    const box = $("#citySuggestions");
    const query = ui.search.trim().toLowerCase();
    if (!ui.citySuggestionsOpen || !query) {
      box.hidden = true;
      box.innerHTML = "";
      return;
    }

    const matches = UKRAINE_CITIES.filter((city) => [city.name, ...city.aliases].some((value) => value.toLowerCase().startsWith(query))).slice(0, 7);
    if (!matches.length) {
      box.hidden = true;
      box.innerHTML = "";
      return;
    }

    box.hidden = false;
    box.innerHTML = `<strong>Основні міста України</strong>${matches
      .map((city) => `<button class="city-suggestion" data-action="select-city" data-city="${escapeHtml(city.name)}" type="button">${escapeHtml(city.name)}</button>`)
      .join("")}`;
  }

  function renderEvents() {
    const events = filteredEvents();
    const selected = events.find((event) => event.id === ui.selectedEventId) || events[0] || state.events[0];
    if (selected) ui.selectedEventId = selected.id;
    const categories = Array.from(new Set(state.events.map((event) => event.category)));

    return `
      <div class="section-head">
        <div>
          <h2>Каталог подій</h2>
          <p>Публічний перегляд подій, місткості, статусу реєстрації та програми заходу.</p>
        </div>
        <div class="toolbar">
          ${["all", "published", "closed", "draft"].map((filter) => renderFilterButton(filter, filter === "all" ? "Усі" : labelStatus(filter))).join("")}
          ${categories.map((category) => renderFilterButton(category, category)).join("")}
        </div>
      </div>
      <div class="events-layout">
        <div class="cards">
          ${events.length ? events.map(renderEventCard).join("") : renderEmpty("Подій не знайдено", "Змініть пошук або фільтр, щоб побачити доступні заходи.")}
        </div>
        ${selected ? renderEventDetail(selected) : ""}
      </div>
    `;
  }

  function renderFilterButton(filter, label) {
    return `<button class="chip ${ui.eventFilter === filter ? "active" : ""}" data-action="set-event-filter" data-filter="${escapeHtml(filter)}" type="button">${escapeHtml(label)}</button>`;
  }

  function renderEventCard(event) {
    const date = formatShortDate(event.startsAt);
    const registration = currentRegistration(event.id);
    const remaining = seatsLeft(event);
    const canRegisterNow = event.status === "published" && remaining > 0 && !registration && canRegister();

    return `
      <article class="event-card tone-${event.tone || "teal"}">
        <div class="event-strip">
          <time class="event-date"><span>${date.month}</span>${date.day}</time>
        </div>
        <div class="event-body">
          <div class="meta-row">
            <span class="status ${event.status}">${labelStatus(event.status)}</span>
            <span>${escapeHtml(event.category)}</span>
          </div>
          <h3>${escapeHtml(event.title)}</h3>
          <p>${escapeHtml(event.description)}</p>
          <div class="meta-row">
            <span>${escapeHtml(formatDateTime(event.startsAt))}</span>
            <span>${escapeHtml(event.location)}</span>
          </div>
          <div class="capacity">
            <span>${remaining} місць доступно з ${event.capacity}</span>
            <div class="bar"><i style="--value:${capacityPercent(event)}%"></i></div>
          </div>
          <div class="card-actions">
            <button data-action="select-event" data-event-id="${event.id}" type="button">Деталі</button>
            <button class="secondary" data-action="open-register" data-event-id="${event.id}" type="button" ${canRegisterNow ? "" : "disabled"}>${registration ? "Вже зареєстровано" : "Реєстрація"}</button>
            ${canManage(event) ? `<button class="ghost" data-action="edit-event" data-event-id="${event.id}" type="button">Редагувати</button>` : ""}
          </div>
        </div>
      </article>
    `;
  }

  function renderEventDetail(event) {
    const registration = currentRegistration(event.id);
    const remaining = seatsLeft(event);
    const canRegisterNow = event.status === "published" && remaining > 0 && !registration && canRegister();

    return `
      <aside class="panel detail-panel event-detail-panel">
        <div class="event-detail-hero tone-${event.tone || "teal"}">
          <span class="status ${event.status}">${labelStatus(event.status)}</span>
          <h2>${escapeHtml(event.title)}</h2>
          <p>${escapeHtml(event.description)}</p>
        </div>
        <dl class="detail-list">
          <div><dt>Дата і час</dt><dd>${escapeHtml(dateRange(event))}</dd></div>
          <div><dt>Локація</dt><dd>${escapeHtml(event.location)}</dd></div>
          <div><dt>Категорія</dt><dd>${escapeHtml(event.category)}</dd></div>
          <div><dt>Місткість</dt><dd>${event.capacity} місць</dd></div>
          <div><dt>Залишок</dt><dd>${remaining} місць</dd></div>
          <div><dt>Статус реєстрації</dt><dd>${registration ? labelStatus(registration.status) : event.status === "published" ? "доступна" : "закрита"}</dd></div>
        </dl>
        <div class="capacity">
          <span>Заповнення події: ${capacityPercent(event)}%</span>
          <div class="bar"><i style="--value:${capacityPercent(event)}%"></i></div>
        </div>
        <div>
          <h3>Програма заходу</h3>
          <div class="session-timeline">${event.sessions.map(renderSession).join("")}</div>
        </div>
        <div class="card-actions">
          <button data-action="open-register" data-event-id="${event.id}" type="button" ${canRegisterNow ? "" : "disabled"}>${registration ? "Квиток сформовано" : "Зареєструватися"}</button>
          ${registration ? `<button class="secondary" data-action="set-view" data-view="tickets" type="button">Переглянути квиток</button>` : ""}
          ${canManage(event) ? `<button class="ghost" data-action="edit-event" data-event-id="${event.id}" type="button">Відкрити редактор</button>` : ""}
        </div>
      </aside>
    `;
  }

  function renderSession(session) {
    return `
      <article class="session-card">
        <time>${escapeHtml(session.start)} - ${escapeHtml(session.end)}</time>
        <div>
          <strong>${escapeHtml(session.title)}</strong>
          <span>${escapeHtml(session.speaker)} · ${escapeHtml(session.hall)}</span>
        </div>
      </article>
    `;
  }

  function renderTickets() {
    const tickets = state.registrations.filter((registration) => registration.userId === state.currentUserId);
    return `
      <div class="section-head">
        <div>
          <h2>Мої квитки</h2>
          <p>Електронні квитки з кодом перевірки та статусом входу на подію.</p>
        </div>
      </div>
      <div class="ticket-grid">
        ${tickets.length ? tickets.map(renderTicketCard).join("") : renderEmpty("Квитків ще немає", "Зареєструйтеся на подію, щоб побачити електронний квиток.")}
      </div>
    `;
  }

  function renderTicketCard(registration) {
    const event = state.events.find((item) => item.id === registration.eventId);
    const status = registration.status === "confirmed" ? "active" : registration.status;
    return `
      <article class="ticket-card">
        <div>
          <span class="status ${registration.status}">${labelStatus(status)}</span>
          <h3>${escapeHtml(event?.title || "Подія")}</h3>
          <p><strong>Учасник:</strong> ${escapeHtml(registration.fullName)}</p>
          <p><strong>Код:</strong> <code>${escapeHtml(registration.ticketCode)}</code></p>
          <p><strong>Дата:</strong> ${event ? escapeHtml(formatDate(event.startsAt)) : "-"}</p>
          <p><strong>Локація:</strong> ${escapeHtml(event?.location || "-")}</p>
          <div class="ticket-actions">
            <button class="secondary" data-action="print-ticket" data-registration-id="${registration.id}" type="button">Print ticket</button>
            <button class="ghost" data-action="download-ticket" data-registration-id="${registration.id}" type="button">Download ticket</button>
            ${registration.status !== "cancelled" ? `<button class="danger" data-action="cancel-registration" data-registration-id="${registration.id}" type="button">Скасувати</button>` : ""}
          </div>
        </div>
        ${qr(registration.ticketCode)}
      </article>
    `;
  }

  function qr(code) {
    const bits = Array.from({ length: 81 }, (_, index) => {
      const charCode = code.charCodeAt(index % code.length);
      return (charCode + index * 7) % 3 === 0;
    });
    return `<div class="qr" aria-label="QR placeholder">${bits.map((dark) => `<i class="${dark ? "dark" : ""}"></i>`).join("")}</div>`;
  }

  function renderOrganizer() {
    const tabs = [
      ["overview", "Dashboard"],
      ["events", "Events"],
      ["editor", "Event Editor"],
      ["participants", "Participants"],
      ["checkin", "Check-in"],
      ["analytics", "Analytics"],
      ["messages", "Notifications"],
    ];
    const user = currentUser();
    const allowedTabs = user.role === "venue_admin" ? tabs.filter(([key]) => ["overview", "participants", "checkin", "analytics"].includes(key)) : tabs;
    if (!allowedTabs.some(([key]) => key === ui.orgTab)) ui.orgTab = allowedTabs[0][0];

    return `
      <div class="section-head">
        <div>
          <h2>Organizer Dashboard</h2>
          <p>Центр керування подіями, учасниками, check-in та аналітикою.</p>
        </div>
        <div class="tabs">
          ${allowedTabs.map(([key, label]) => `<button class="tab-button ${ui.orgTab === key ? "active" : ""}" data-action="set-org-tab" data-tab="${key}" type="button">${label}</button>`).join("")}
        </div>
      </div>
      ${renderOrganizerTab()}
    `;
  }

  function renderOrganizerTab() {
    if (ui.orgTab === "overview") return renderOrgOverview();
    if (ui.orgTab === "events") return renderOrgEvents();
    if (ui.orgTab === "editor") return renderEventEditor();
    if (ui.orgTab === "participants") return renderParticipants();
    if (ui.orgTab === "checkin") return renderCheckin();
    if (ui.orgTab === "analytics") return renderAnalytics();
    return renderNotifications();
  }

  function renderOrgOverview() {
    const events = visibleOrganizerEvents();
    const registrations = events.flatMap((event) => registrationsFor(event.id));
    const checkedIn = registrations.filter((registration) => registration.status === "checked_in").length;
    const remaining = events.reduce((sum, event) => sum + seatsLeft(event), 0);
    const capacity = events.reduce((sum, event) => sum + event.capacity, 0);
    const used = capacity ? Math.round(((capacity - remaining) / capacity) * 100) : 0;

    return `
      <div class="kpi-grid">
        <article class="kpi"><span>Registered</span><strong>${registrations.length}</strong></article>
        <article class="kpi"><span>Checked-in</span><strong>${checkedIn}</strong></article>
        <article class="kpi"><span>Remaining seats</span><strong>${remaining}</strong></article>
        <article class="kpi"><span>Capacity used</span><strong>${used}%</strong></article>
      </div>
      <div class="two-col">
        <section class="panel">
          <div class="panel-title-row">
            <div>
              <h2>Події організатора</h2>
              <p>Короткий список подій із швидкими діями для захисту ключових сценаріїв.</p>
            </div>
            ${canOrganize() ? `<button data-action="create-event" type="button">Create event</button>` : ""}
          </div>
          <div class="management-list">${events.map(renderManagementEvent).join("") || renderEmpty("Подій немає", "Створіть першу подію в редакторі.")}</div>
        </section>
        <section class="panel">
          <h2>Заповнення подій</h2>
          <div class="chart">${events.map((event) => renderChartRow(event.title, capacityPercent(event), `${capacityPercent(event)}%`)).join("")}</div>
        </section>
      </div>
    `;
  }

  function renderManagementEvent(event) {
    return `
      <article class="management-item">
        <div>
          <span class="status ${event.status}">${labelStatus(event.status)}</span>
          <h3>${escapeHtml(event.title)}</h3>
          <p>${escapeHtml(formatDateTime(event.startsAt))} · ${escapeHtml(event.location)}</p>
        </div>
        <div class="quick-actions">
          <button class="secondary" data-action="edit-event" data-event-id="${event.id}" type="button">Edit event</button>
          <button class="secondary" data-action="open-participants" data-event-id="${event.id}" type="button">View participants</button>
          <button class="secondary" data-action="open-analytics" data-event-id="${event.id}" type="button">Open analytics</button>
        </div>
      </article>
    `;
  }

  function renderOrgEvents() {
    const events = visibleOrganizerEvents();
    return `
      <section class="panel">
        <div class="panel-title-row">
          <div>
            <h2>Список подій</h2>
            <p>Чернетки, опубліковані, закриті та архівні події.</p>
          </div>
          ${canOrganize() ? `<button data-action="create-event" type="button">Create event</button>` : ""}
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Подія</th><th>Статус</th><th>Дата</th><th>Місткість</th><th>Заявки</th><th>Дії</th></tr></thead>
            <tbody>
              ${events.map((event) => `
                <tr>
                  <td><strong>${escapeHtml(event.title)}</strong><br><span>${escapeHtml(event.category)}</span></td>
                  <td><span class="status ${event.status}">${labelStatus(event.status)}</span></td>
                  <td>${escapeHtml(formatDateTime(event.startsAt))}</td>
                  <td>${event.capacity}</td>
                  <td>${activeRegistrations(event.id).length}</td>
                  <td class="table-actions">
                    <button class="secondary" data-action="edit-event" data-event-id="${event.id}" type="button">Редагувати</button>
                    <button class="ghost" data-action="publish-event" data-event-id="${event.id}" type="button" ${event.status === "published" ? "disabled" : ""}>Publish</button>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </section>
    `;
  }

  function renderEventSelector(label = "Подія") {
    const events = visibleOrganizerEvents();
    return `
      <label class="event-selector">
        <span>${label}</span>
        <select data-action="select-active-event">
          ${events.map((event) => `<option value="${event.id}" ${event.id === ui.activeEventId ? "selected" : ""}>${escapeHtml(event.title)}</option>`).join("")}
        </select>
      </label>
    `;
  }

  function renderEventEditor() {
    const event = state.events.find((item) => item.id === ui.editingEventId);
    const blank = {
      id: "",
      title: "",
      description: "",
      category: "Конференція",
      location: "Одеса, конференц-центр Морський",
      startsAt: "2026-10-01T10:00",
      endsAt: "2026-10-01T18:00",
      capacity: 100,
      status: "draft",
      sessions: [{ start: "10:00", end: "10:30", title: "Opening", speaker: "Організатор", hall: "Головна зала" }],
    };
    const model = event || blank;

    return `
      <section class="panel">
        <div class="panel-title-row">
          <div>
            <h2>${event ? "Редагування події" : "Нова подія"}</h2>
            <p>Форма містить ключові поля MVP: опис, локацію, місткість, статус і програму заходу.</p>
          </div>
          <button class="secondary" data-action="create-event" type="button">Очистити форму</button>
        </div>
        <form id="eventEditorForm" class="form-grid">
          <input type="hidden" name="eventId" value="${escapeHtml(model.id)}" />
          <div id="eventEditorNotice" class="notice wide" hidden></div>
          <label><span>Назва</span><input name="title" required value="${escapeHtml(model.title)}" placeholder="Назва події" /></label>
          <label><span>Категорія</span><input name="category" required value="${escapeHtml(model.category)}" /></label>
          <label class="wide"><span>Опис</span><textarea name="description" rows="4" required>${escapeHtml(model.description)}</textarea></label>
          <label><span>Локація</span><input name="location" required value="${escapeHtml(model.location)}" /></label>
          <label><span>Місткість</span><input name="capacity" type="number" min="1" required value="${model.capacity}" /></label>
          <label><span>Початок</span><input name="startsAt" type="datetime-local" required value="${escapeHtml(model.startsAt)}" /></label>
          <label><span>Завершення</span><input name="endsAt" type="datetime-local" required value="${escapeHtml(model.endsAt)}" /></label>
          <label><span>Статус</span>
            <select name="status">
              ${["draft", "published", "closed", "archived"].map((status) => `<option value="${status}" ${model.status === status ? "selected" : ""}>${labelStatus(status)}</option>`).join("")}
            </select>
          </label>
          <label class="wide">
            <span>Sessions: час | назва | спікер | зала</span>
            <textarea name="sessions" rows="5">${escapeHtml(model.sessions.map((session) => `${session.start}-${session.end} | ${session.title} | ${session.speaker} | ${session.hall}`).join("\n"))}</textarea>
          </label>
          <div class="form-actions wide">
            <button type="submit">Save event</button>
            <button class="secondary" data-action="submit-event-publish" type="button">Publish event</button>
          </div>
        </form>
      </section>
    `;
  }

  function renderParticipants() {
    const event = state.events.find((item) => item.id === ui.activeEventId) || visibleOrganizerEvents()[0];
    if (!event) return renderEmpty("Подій немає", "Для таблиці учасників потрібна хоча б одна подія.");
    const query = ui.participantSearch.trim().toLowerCase();
    const registrations = registrationsFor(event.id).filter((registration) => {
      const matchesStatus = ui.participantStatusFilter === "all" || registration.status === ui.participantStatusFilter;
      const matchesSearch =
        !query ||
        [registration.fullName, registration.email, registration.ticketCode].some((value) => value.toLowerCase().includes(query));
      return matchesStatus && matchesSearch;
    });

    return `
      <section class="panel">
        <div class="panel-title-row">
          <div>
            <h2>Таблиця учасників</h2>
            <p>Пошук, фільтр статусу, check-in та експорт CSV для організатора.</p>
          </div>
          <button class="secondary" data-action="export-participants" data-event-id="${event.id}" type="button">Export CSV</button>
        </div>
        <div class="filters-row">
          ${renderEventSelector("Подія")}
          <label><span>Пошук</span><input id="participantSearch" value="${escapeHtml(ui.participantSearch)}" placeholder="Ім'я, email або код квитка" /></label>
          <label><span>Статус</span>
            <select id="participantStatusFilter">
              ${["all", "pending", "confirmed", "checked_in", "cancelled"].map((status) => `<option value="${status}" ${ui.participantStatusFilter === status ? "selected" : ""}>${status === "all" ? "усі" : labelStatus(status)}</option>`).join("")}
            </select>
          </label>
        </div>
        ${registrations.length ? renderParticipantsTable(registrations) : renderEmpty("Учасників не знайдено", "Змініть пошук або статусний фільтр.")}
      </section>
    `;
  }

  function renderParticipantsTable(registrations) {
    return `
      <div class="table-wrap">
        <table>
          <thead><tr><th>Attendee name</th><th>Email</th><th>Registration status</th><th>Ticket code</th><th>Checked-in status</th><th>Registered at</th><th>Actions</th></tr></thead>
          <tbody>
            ${registrations.map((registration) => `
              <tr>
                <td><strong>${escapeHtml(registration.fullName)}</strong></td>
                <td>${escapeHtml(registration.email)}</td>
                <td><span class="status ${registration.status}">${labelStatus(registration.status)}</span></td>
                <td><code>${escapeHtml(registration.ticketCode)}</code></td>
                <td>${registration.checkedInAt ? `Так, ${escapeHtml(formatDateTime(registration.checkedInAt))}` : "Ні"}</td>
                <td>${escapeHtml(formatDateTime(registration.createdAt))}</td>
                <td class="table-actions">
                  <button class="secondary" data-action="check-in-registration" data-registration-id="${registration.id}" type="button" ${registration.status === "cancelled" || registration.status === "checked_in" ? "disabled" : ""}>Check-in</button>
                  <button class="ghost" data-action="cancel-registration" data-registration-id="${registration.id}" type="button" ${registration.status === "cancelled" ? "disabled" : ""}>Cancel</button>
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  function renderCheckin() {
    const event = state.events.find((item) => item.id === ui.activeEventId) || visibleOrganizerEvents()[0];
    if (!event) return renderEmpty("Подій немає", "Для check-in потрібна подія з квитками.");
    return `
      <div class="two-col">
        <section class="panel checkin-panel">
          <div>
            <h2>Перевірка квитка</h2>
            <p>Контроль входу виконується за кодом квитка; скасовані та вже використані квитки мають окремі стани.</p>
          </div>
          ${renderEventSelector("Подія")}
          <form id="checkinForm" class="checkin-form">
            <label>
              <span>Ticket code</span>
              <input name="ticketCode" value="${escapeHtml(ui.checkinCode)}" placeholder="EF-CON-DEN-001" autocomplete="off" />
            </label>
            <button type="submit">Check ticket</button>
          </form>
          ${ui.checkinResult ? renderCheckinResult(ui.checkinResult) : `<div class="notice">Введіть код квитка або натисніть check-in у таблиці учасників.</div>`}
        </section>
        <section class="panel">
          <h2>Останні квитки події</h2>
          <div class="audit-log">
            ${registrationsFor(event.id).map((registration) => `
              <article class="audit-item">
                <time>${escapeHtml(registration.ticketCode)}</time>
                <strong>${escapeHtml(registration.fullName)}</strong>
                <p><span class="status ${registration.status}">${labelStatus(registration.status)}</span></p>
              </article>
            `).join("")}
          </div>
        </section>
      </div>
    `;
  }

  function renderCheckinResult(result) {
    return `
      <article class="checkin-result ${result.type}">
        <strong>${escapeHtml(result.title)}</strong>
        <p>${escapeHtml(result.message)}</p>
        ${result.registration ? `<code>${escapeHtml(result.registration.ticketCode)}</code>` : ""}
      </article>
    `;
  }

  function renderAnalytics() {
    const event = state.events.find((item) => item.id === ui.activeEventId) || visibleOrganizerEvents()[0];
    if (!event) return renderEmpty("Аналітика недоступна", "Для аналітики потрібна хоча б одна подія.");
    const registrations = registrationsFor(event.id);
    const byStatus = countBy(registrations, "status");
    const total = registrations.length;
    const confirmed = byStatus.confirmed || 0;
    const checkedIn = byStatus.checked_in || 0;
    const cancelled = byStatus.cancelled || 0;
    const pending = byStatus.pending || 0;
    const usage = capacityPercent(event);

    return `
      <section class="panel">
        <div class="panel-title-row">
          <div>
            <h2>Аналітика події</h2>
            <p>Базові показники MVP: реєстрації, check-in, скасування та використання місткості.</p>
          </div>
          ${renderEventSelector("Подія")}
        </div>
        <div class="kpi-grid">
          <article class="kpi"><span>Total registrations</span><strong>${total}</strong></article>
          <article class="kpi"><span>Confirmed</span><strong>${confirmed}</strong></article>
          <article class="kpi"><span>Checked-in</span><strong>${checkedIn}</strong></article>
          <article class="kpi"><span>Cancelled</span><strong>${cancelled}</strong></article>
        </div>
        <div class="analytics-grid">
          <div>
            <h3>Capacity usage: ${usage}%</h3>
            <div class="bar large"><i style="--value:${usage}%"></i></div>
            <p>${seatsLeft(event)} місць залишилося з ${event.capacity}.</p>
          </div>
          <div class="chart">
            ${renderChartRow("pending", total ? Math.round((pending / total) * 100) : 0, pending)}
            ${renderChartRow("confirmed", total ? Math.round((confirmed / total) * 100) : 0, confirmed)}
            ${renderChartRow("checked-in", total ? Math.round((checkedIn / total) * 100) : 0, checkedIn)}
            ${renderChartRow("cancelled", total ? Math.round((cancelled / total) * 100) : 0, cancelled)}
          </div>
        </div>
      </section>
    `;
  }

  function renderChartRow(label, percent, value) {
    return `<div class="chart-row"><span>${escapeHtml(label)}</span><div class="chart-track"><i style="--value:${percent}%"></i></div><strong>${value}</strong></div>`;
  }

  function renderNotifications() {
    const events = visibleOrganizerEvents();
    const notifications = state.notifications.filter((notification) => events.some((event) => event.id === notification.eventId));
    return `
      <div class="two-col">
        <section class="panel">
          <h2>Розсилки</h2>
          <form id="notificationForm" class="form-grid">
            <label><span>Подія</span><select name="eventId">${events.map((event) => `<option value="${event.id}">${escapeHtml(event.title)}</option>`).join("")}</select></label>
            <label><span>Тема</span><input name="subject" required placeholder="Оновлення програми" /></label>
            <label class="wide"><span>Повідомлення</span><textarea name="message" rows="4" required></textarea></label>
            <div class="form-actions wide"><button type="submit">Надіслати демо-повідомлення</button></div>
          </form>
        </section>
        <section class="panel">
          <h2>Останні повідомлення</h2>
          <div class="audit-log">
            ${notifications.map((item) => `<article class="audit-item"><time>${escapeHtml(formatDateTime(item.createdAt))}</time><strong>${escapeHtml(item.subject)}</strong><p>${escapeHtml(item.message)}</p></article>`).join("") || renderEmpty("Повідомлень немає", "Після відправлення вони з'являться тут.")}
          </div>
        </section>
      </div>
    `;
  }

  function renderAdmin() {
    return `
      <div class="two-col">
        <section class="panel">
          <div class="panel-title-row">
            <div>
              <h2>Admin / Users</h2>
              <p>Керування ролями користувачів і демонстрація role-based access control.</p>
            </div>
            <button data-action="open-user-modal" data-role="participant" type="button">Додати користувача</button>
          </div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Користувач</th><th>Email</th><th>Роль</th><th>Права</th></tr></thead>
              <tbody>
                ${state.users.map((user) => `
                  <tr>
                    <td><strong>${escapeHtml(user.fullName)}</strong></td>
                    <td>${escapeHtml(user.email)}</td>
                    <td>
                      <select data-action="change-role" data-user-id="${user.id}">
                        ${["guest", "participant", "organizer", "venue_admin", "system_admin"].map((role) => `<option value="${role}" ${user.role === role ? "selected" : ""}>${labelRole(role)}</option>`).join("")}
                      </select>
                    </td>
                    <td>${escapeHtml(ROLE_RULES.find(([role]) => role === user.role)?.[1] || "індивідуальні права")}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </section>
        <section class="panel">
          <h2>Системні дії</h2>
          <div class="action-grid">
            <button class="secondary" data-action="export-json" type="button">Export JSON</button>
            <button class="secondary" data-action="import-json" type="button">Import JSON</button>
            <button class="danger" data-action="reset-demo" type="button">Reset demo</button>
          </div>
          <h3>Журнал аудиту</h3>
          <div class="audit-log">${state.audit.slice().reverse().map((item) => `<article class="audit-item"><time>${escapeHtml(formatDateTime(item.createdAt))}</time>${escapeHtml(item.message)}</article>`).join("")}</div>
        </section>
      </div>
    `;
  }

  function renderEmpty(title, message) {
    return `<div class="empty-state"><strong>${escapeHtml(title)}</strong><span>${escapeHtml(message)}</span></div>`;
  }

  function countBy(items, key) {
    return items.reduce((acc, item) => {
      acc[item[key]] = (acc[item[key]] || 0) + 1;
      return acc;
    }, {});
  }

  function openRegistration(eventId) {
    const event = state.events.find((item) => item.id === eventId);
    if (!event) return;
    const user = currentUser();
    const modal = $("#registrationModal");
    const form = $("#registrationForm");
    const notice = $("#registrationNotice");
    const submit = $("#registrationSubmit");
    const registration = currentRegistration(eventId);
    const remaining = seatsLeft(event);

    form.reset();
    form.eventId.value = event.id;
    form.fullName.value = user.role === "guest" ? "" : user.fullName;
    form.email.value = user.role === "guest" ? "" : user.email;
    $("#registrationTitle").textContent = event.title;
    notice.hidden = true;
    notice.className = "notice wide";
    submit.disabled = false;
    submit.textContent = "Зареєструватися";

    if (!canRegister(user)) {
      setRegistrationNotice("Для реєстрації потрібно обрати учасника або організатора у верхньому меню.", "warning");
      submit.disabled = true;
    } else if (registration) {
      setRegistrationNotice(`Ви вже маєте заявку зі статусом "${labelStatus(registration.status)}".`, "warning");
      submit.disabled = true;
    } else if (event.status !== "published") {
      setRegistrationNotice("Реєстрація на цю подію закрита.", "warning");
      submit.disabled = true;
    } else if (remaining <= 0) {
      setRegistrationNotice("Вільних місць немає. Контроль місткості виконується на стороні сервера.", "warning");
      submit.disabled = true;
    }

    modal.hidden = false;
  }

  function setRegistrationNotice(message, type = "info") {
    const notice = $("#registrationNotice");
    notice.textContent = message;
    notice.className = `notice wide ${type}`;
    notice.hidden = false;
  }

  function closeRegistration() {
    $("#registrationModal").hidden = true;
  }

  function openUserModal(role) {
    const modal = $("#userModal");
    const form = $("#quickUserForm");
    form.reset();
    form.role.value = role || "participant";
    $("#userModalTitle").textContent = role === "organizer" ? "Новий організатор" : "Новий учасник";
    modal.hidden = false;
    ui.userMenuOpen = false;
    render();
  }

  function closeUserModal() {
    $("#userModal").hidden = true;
  }

  function submitRegistration(event) {
    event.preventDefault();
    const form = event.target;
    const submit = $("#registrationSubmit");
    const eventItem = state.events.find((item) => item.id === form.eventId.value);
    if (!eventItem) return;

    if (!form.fullName.value.trim() || !form.email.value.trim() || !form.phone.value.trim()) {
      setRegistrationNotice("Заповніть ім'я, email і телефон.", "warning");
      return;
    }

    if (currentRegistration(eventItem.id)) {
      setRegistrationNotice("Повторна реєстрація на одну подію заборонена.", "warning");
      return;
    }

    if (eventItem.status !== "published") {
      setRegistrationNotice("Реєстрація закрита для цієї події.", "warning");
      return;
    }

    if (seatsLeft(eventItem) <= 0) {
      setRegistrationNotice("Ліміт місткості перевищено. Заявку відхилено.", "warning");
      return;
    }

    submit.disabled = true;
    submit.textContent = "Збереження...";

    window.setTimeout(() => {
      const registration = createRegistration({
        eventId: eventItem.id,
        userId: state.currentUserId,
        status: "confirmed",
        ticketType: form.ticketType.value,
        fullName: form.fullName.value.trim(),
        email: form.email.value.trim(),
        phone: form.phone.value.trim(),
        note: form.note.value.trim(),
      });
      state.registrations.push(registration);
      state.notifications.push({
        id: id("n"),
        eventId: eventItem.id,
        userId: state.currentUserId,
        subject: "Квиток сформовано",
        message: `Ваш квиток ${registration.ticketCode} готовий до використання.`,
        status: "sent",
        createdAt: new Date().toISOString(),
      });
      addAudit(`Створено реєстрацію ${registration.ticketCode} для події "${eventItem.title}"`);
      save();
      setRegistrationNotice("Реєстрацію підтверджено. Електронний квиток сформовано.", "success");
      submit.textContent = "Готово";
      window.setTimeout(() => {
        closeRegistration();
        ui.view = "tickets";
        render();
      }, 650);
    }, 350);
  }

  function submitQuickUser(event) {
    event.preventDefault();
    const form = event.target;
    const role = form.role.value || "participant";
    const user = {
      id: id("u"),
      fullName: form.fullName.value.trim(),
      email: form.email.value.trim(),
      role,
    };
    state.users.push(user);
    state.currentUserId = user.id;
    addAudit(`Зареєстровано користувача "${user.fullName}" з роллю ${labelRole(role)}`);
    save();
    closeUserModal();
    render();
    toast(`${labelRole(role)} доданий`);
  }

  function submitEventEditor(event, publish = false) {
    event.preventDefault();
    const form = $("#eventEditorForm");
    const notice = $("#eventEditorNotice");
    const data = Object.fromEntries(new FormData(form).entries());
    const capacity = Number(data.capacity);
    const starts = new Date(data.startsAt);
    const ends = new Date(data.endsAt);

    function show(message) {
      notice.textContent = message;
      notice.className = "notice wide warning";
      notice.hidden = false;
    }

    if (!data.title.trim()) return show("Назва події обов'язкова.");
    if (!Number.isFinite(capacity) || capacity <= 0) return show("Місткість має бути більшою за 0.");
    if (!(starts < ends)) return show("Дата початку має бути раніше дати завершення.");

    const payload = {
      organizerId: currentUser().id,
      title: data.title.trim(),
      category: data.category.trim(),
      description: data.description.trim(),
      location: data.location.trim(),
      capacity,
      startsAt: data.startsAt,
      endsAt: data.endsAt,
      status: publish ? "published" : data.status,
      sessions: parseSessions(data.sessions),
      tone: "teal",
      price: 0,
    };

    if (data.eventId) {
      const index = state.events.findIndex((item) => item.id === data.eventId);
      if (index >= 0) {
        state.events[index] = { ...state.events[index], ...payload, organizerId: state.events[index].organizerId };
        ui.editingEventId = data.eventId;
        ui.activeEventId = data.eventId;
        addAudit(`Оновлено подію "${payload.title}"`);
      }
    } else {
      const created = { id: id("e"), ...payload };
      state.events.push(created);
      ui.editingEventId = created.id;
      ui.activeEventId = created.id;
      ui.selectedEventId = created.id;
      addAudit(`Створено подію "${created.title}"`);
    }

    save();
    render();
    toast(publish ? "Подію опубліковано" : "Подію збережено");
  }

  function parseSessions(text) {
    const lines = text.split("\n").map((line) => line.trim()).filter(Boolean);
    if (!lines.length) return [{ start: "10:00", end: "10:30", title: "Opening", speaker: "Організатор", hall: "Головна зала" }];
    return lines.map((line) => {
      const [time = "", title = "Session", speaker = "Організатор", hall = "Зала"] = line.split("|").map((part) => part.trim());
      const [start = "10:00", end = "10:30"] = time.split("-").map((part) => part.trim());
      return { start, end, title, speaker, hall };
    });
  }

  function publishEvent(eventId) {
    const event = state.events.find((item) => item.id === eventId);
    if (!event || !canManage(event)) return;
    event.status = "published";
    addAudit(`Опубліковано подію "${event.title}"`);
    save();
    render();
    toast("Подію опубліковано");
  }

  function handleCheckin(ticketCode) {
    const normalized = ticketCode.trim().toUpperCase();
    ui.checkinCode = normalized;
    const registration = state.registrations.find((item) => item.ticketCode.toUpperCase() === normalized);
    if (!registration) {
      ui.checkinResult = { type: "invalid", title: "Квиток не знайдено", message: "Перевірте код або зверніться до організатора." };
      render();
      return;
    }

    const event = state.events.find((item) => item.id === registration.eventId);
    ui.activeEventId = event?.id || ui.activeEventId;

    if (!event || !canCheckIn(event)) {
      ui.checkinResult = { type: "invalid", title: "Недостатньо прав", message: "Цей користувач не може виконати check-in для події.", registration };
      render();
      return;
    }

    if (registration.status === "cancelled") {
      ui.checkinResult = { type: "cancelled", title: "Квиток скасовано", message: "Вхід за скасованим квитком заборонено.", registration };
      render();
      return;
    }

    if (registration.status === "checked_in" || registration.checkedInAt) {
      ui.checkinResult = { type: "already", title: "Квиток уже використано", message: `Check-in виконано ${formatDateTime(registration.checkedInAt)}.`, registration };
      render();
      return;
    }

    registration.status = "checked_in";
    registration.checkedInAt = new Date().toISOString();
    ui.checkinResult = { type: "success", title: "Вхід підтверджено", message: `${registration.fullName} може пройти на подію.`, registration };
    addAudit(`Check-in квитка ${registration.ticketCode}`);
    save();
    render();
  }

  function exportParticipants(eventId) {
    const event = state.events.find((item) => item.id === eventId);
    const rows = registrationsFor(eventId).map((registration) => [
      registration.fullName,
      registration.email,
      registration.status,
      registration.ticketCode,
      registration.checkedInAt,
      registration.createdAt,
    ]);
    const csv = [["name", "email", "status", "ticket_code", "checked_in_at", "registered_at"], ...rows]
      .map((row) => row.map((cell) => `"${String(cell || "").replace(/"/g, '""')}"`).join(","))
      .join("\n");
    download(`${event?.title || "participants"}.csv`, csv, "text/csv");
    toast("CSV експортовано");
  }

  function downloadTicket(registrationId) {
    const registration = state.registrations.find((item) => item.id === registrationId);
    const event = state.events.find((item) => item.id === registration?.eventId);
    if (!registration || !event) return;
    const content = [
      "EventFlow ticket",
      `Event: ${event.title}`,
      `Attendee: ${registration.fullName}`,
      `Code: ${registration.ticketCode}`,
      `Status: ${labelStatus(registration.status)}`,
      `Date: ${formatDate(event.startsAt)}`,
      `Location: ${event.location}`,
    ].join("\n");
    download(`${registration.ticketCode}.txt`, content, "text/plain");
  }

  function download(filename, content, type) {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename.replace(/[\\/:*?"<>|]/g, "_");
    link.click();
    URL.revokeObjectURL(url);
  }

  function cancelRegistration(registrationId) {
    const registration = state.registrations.find((item) => item.id === registrationId);
    if (!registration) return;
    registration.status = "cancelled";
    registration.checkedInAt = "";
    addAudit(`Скасовано квиток ${registration.ticketCode}`);
    save();
    render();
    toast("Реєстрацію скасовано");
  }

  function addAudit(message) {
    state.audit.push({ id: id("a"), createdAt: new Date().toISOString(), message });
  }

  function toast(message) {
    const element = $("#toast");
    element.textContent = message;
    element.hidden = false;
    window.clearTimeout(toast.timer);
    toast.timer = window.setTimeout(() => {
      element.hidden = true;
    }, 2600);
  }

  function setupListeners() {
    document.addEventListener("click", (event) => {
      const target = event.target.closest("[data-action]");
      if (!target) return;
      const action = target.dataset.action;

      if (action === "set-view") {
        ui.view = target.dataset.view;
        render();
      }
      if (action === "set-event-filter") {
        ui.eventFilter = target.dataset.filter;
        render();
      }
      if (action === "select-event") {
        ui.selectedEventId = target.dataset.eventId;
        render();
      }
      if (action === "open-register") openRegistration(target.dataset.eventId);
      if (action === "close-modal") closeRegistration();
      if (action === "open-user-modal") openUserModal(target.dataset.role);
      if (action === "close-user-modal") closeUserModal();
      if (action === "set-org-tab") {
        ui.orgTab = target.dataset.tab;
        render();
      }
      if (action === "edit-event") {
        ui.view = "organizer";
        ui.orgTab = "editor";
        ui.editingEventId = target.dataset.eventId;
        ui.activeEventId = target.dataset.eventId;
        render();
      }
      if (action === "create-event") {
        ui.view = "organizer";
        ui.orgTab = "editor";
        ui.editingEventId = "";
        render();
      }
      if (action === "publish-event") publishEvent(target.dataset.eventId);
      if (action === "submit-event-publish") submitEventEditor(event, true);
      if (action === "open-participants") {
        ui.orgTab = "participants";
        ui.activeEventId = target.dataset.eventId;
        render();
      }
      if (action === "open-analytics") {
        ui.orgTab = "analytics";
        ui.activeEventId = target.dataset.eventId;
        render();
      }
      if (action === "check-in-registration") {
        const registration = state.registrations.find((item) => item.id === target.dataset.registrationId);
        if (registration) {
          ui.orgTab = "checkin";
          handleCheckin(registration.ticketCode);
        }
      }
      if (action === "cancel-registration") cancelRegistration(target.dataset.registrationId);
      if (action === "export-participants") exportParticipants(target.dataset.eventId);
      if (action === "print-ticket") window.print();
      if (action === "download-ticket") downloadTicket(target.dataset.registrationId);
      if (action === "export-json") download("eventflow-demo.json", JSON.stringify(state, null, 2), "application/json");
      if (action === "import-json") toast("Імпорт JSON у демо-версії позначено як UI-дію");
      if (action === "reset-demo") resetDemo();
      if (action === "select-city") {
        ui.search = target.dataset.city;
        ui.citySuggestionsOpen = false;
        render();
      }
    });

    document.addEventListener("change", (event) => {
      if (event.target.id === "userSelect") {
        state.currentUserId = event.target.value;
        ui.view = "events";
        save();
        render();
      }
      if (event.target.dataset.action === "change-role") {
        const user = state.users.find((item) => item.id === event.target.dataset.userId);
        if (user) {
          user.role = event.target.value;
          addAudit(`Змінено роль користувача "${user.fullName}" на ${labelRole(user.role)}`);
          save();
          render();
        }
      }
      if (event.target.dataset.action === "select-active-event") {
        ui.activeEventId = event.target.value;
        ui.checkinResult = null;
        render();
      }
      if (event.target.id === "participantStatusFilter") {
        ui.participantStatusFilter = event.target.value;
        render();
      }
    });

    document.addEventListener("input", (event) => {
      if (event.target.id === "globalSearch") {
        ui.search = event.target.value;
        ui.citySuggestionsOpen = true;
        render();
      }
      if (event.target.id === "participantSearch") {
        ui.participantSearch = event.target.value;
        render();
      }
    });

    document.addEventListener("submit", (event) => {
      if (event.target.id === "registrationForm") submitRegistration(event);
      if (event.target.id === "quickUserForm") submitQuickUser(event);
      if (event.target.id === "eventEditorForm") submitEventEditor(event);
      if (event.target.id === "notificationForm") submitNotification(event);
      if (event.target.id === "checkinForm") {
        event.preventDefault();
        handleCheckin(new FormData(event.target).get("ticketCode"));
      }
    });

    $("#userMenuButton").addEventListener("click", () => {
      ui.userMenuOpen = !ui.userMenuOpen;
      render();
    });
    $("#resetDemo").addEventListener("click", resetDemo);
  }

  function submitNotification(event) {
    event.preventDefault();
    const form = event.target;
    const data = Object.fromEntries(new FormData(form).entries());
    const recipients = registrationsFor(data.eventId).filter((registration) => registration.status !== "cancelled");
    recipients.forEach((registration) => {
      state.notifications.push({
        id: id("n"),
        eventId: data.eventId,
        userId: registration.userId,
        subject: data.subject,
        message: data.message,
        status: "sent",
        createdAt: new Date().toISOString(),
      });
    });
    addAudit(`Надіслано повідомлення "${data.subject}" для ${recipients.length} учасників`);
    save();
    form.reset();
    render();
    toast("Демо-повідомлення надіслано");
  }

  applyUrlState();
  setupListeners();
  render();
})();
