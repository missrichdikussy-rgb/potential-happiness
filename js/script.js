// Lab Web 11: События и интерактивность в JavaScript (проект VolleyLine)
// Ограничения: без innerHTML, без forEach, без inline onclick.

const developer = {
  name: "Бекжанова Дилназ",
  position: "JavaScript Developer",
  age: 20,
  projectCount: 4,
  monthsLearning: 6,
  isAvailable: true,
  contacts: {
    email: "volleyline_demo@example.com",
    phone: "+996 555 00-00-00",
    city: "Бишкек"
  },
  skills: ["HTML", "CSS", "JavaScript", "Git", "Figma"],
  services: [
    {
      icon: "◈",
      title: "Приём и защита",
      description: "Работа ногами, баланс корпуса и точная доводка мяча на связующего."
    },
    {
      icon: "▦",
      title: "Нападающий удар",
      description: "Разбег, тайминг прыжка и выбор направления атаки по линии или диагонали."
    },
    {
      icon: "⌘",
      title: "Командная тактика",
      description: "Страховка, закрытие зон и быстрый переход от защиты к розыгрышу."
    },
    {
      icon: "⚙",
      title: "Игровые сборы",
      description: "Разбор матчей, контрольные партии и подготовка состава к турнирам."
    }
  ]
};

// Базовый вывод данных автора и статистики
document.querySelector("#developer-name").textContent = developer.name;
document.querySelector("#developer-position").textContent = developer.position;
document.querySelector("#developer-city").textContent = "Город: " + developer.contacts.city;
document.querySelector("#developer-email").textContent = "Email: " + developer.contacts.email;
document.querySelector("#stat-projects").textContent = developer.projectCount;
document.querySelector("#stat-experience").textContent = developer.monthsLearning;
document.querySelector("#skills-count").textContent = developer.skills.length;
document.querySelector("#stat-skills").textContent = developer.skills.length;

const availabilityEl = document.querySelector("#developer-availability");
availabilityEl.textContent = developer.isAvailable
  ? "Открыт к новым проектам"
  : "Сейчас не принимаю проекты";

function createSkillTag(skill) {
  const span = document.createElement("span");
  span.classList.add("skill");
  span.textContent = skill;
  return span;
}

function renderSkills(skills) {
  const skillsListEl = document.querySelector("#skills-list");
  skillsListEl.replaceChildren();
  for (let i = 0; i < skills.length; i++) {
    skillsListEl.appendChild(createSkillTag(skills[i]));
  }
}

function createServiceCard(service, index) {
  const card = document.createElement("article");
  card.classList.add("card", "service-card");

  const iconEl = document.createElement("span");
  iconEl.classList.add("service-icon");
  iconEl.textContent = service.icon;

  const numberEl = document.createElement("span");
  numberEl.classList.add("card-number");
  numberEl.textContent = String(index + 1).padStart(2, "0");

  const titleEl = document.createElement("h3");
  titleEl.textContent = service.title;

  const descEl = document.createElement("p");
  descEl.textContent = service.description;

  const arrowEl = document.createElement("span");
  arrowEl.classList.add("card-arrow");
  arrowEl.textContent = "↗";

  card.appendChild(iconEl);
  card.appendChild(numberEl);
  card.appendChild(titleEl);
  card.appendChild(descEl);
  card.appendChild(arrowEl);

  return card;
}

function renderServices(services) {
  const servicesListEl = document.querySelector("#services-list");
  servicesListEl.replaceChildren();
  for (let i = 0; i < services.length; i++) {
    servicesListEl.appendChild(createServiceCard(services[i], i));
  }
}

renderSkills(developer.skills);
renderServices(developer.services);

// Задания 01–05: Переключатель темы и доступность
const themeBtn = document.querySelector(".theme-toggle");
const faqSection = document.querySelector("#faq");
const reviewsSection = document.querySelector("#reviews");
console.log("Lab 11 elements:", { themeBtn, faqSection, reviewsSection });

function syncThemeButton() {
  const isDark = document.body.classList.contains("dark");
  themeBtn.textContent = isDark ? "☀️" : "🌙";
  themeBtn.setAttribute("aria-pressed", String(isDark));
  themeBtn.setAttribute(
    "aria-label",
    isDark ? "Включить светлую тему" : "Включить тёмную тему"
  );
}

themeBtn.addEventListener("click", (event) => {
  console.log("Theme event:", event.type, event.target);
  document.body.classList.toggle("dark");
  syncThemeButton();
});
syncThemeButton();

// Задания 06–10: FAQ-аккордеон (не более одного открытого ответа)
const faqQuestions = document.querySelectorAll(".faq-question");
console.log("FAQ questions count:", faqQuestions.length);

for (const button of faqQuestions) {
  console.log("FAQ question:", button.textContent.trim());

  button.addEventListener("click", () => {
    const currentItem = button.closest(".faq-item");
    const isAlreadyOpen = currentItem.classList.contains("active");

    for (const item of document.querySelectorAll(".faq-item")) {
      item.classList.remove("active");
      const btn = item.querySelector(".faq-question");
      const icon = item.querySelector(".faq-icon");
      if (btn) btn.setAttribute("aria-expanded", "false");
      if (icon) icon.textContent = "+";
    }

    if (!isAlreadyOpen) {
      currentItem.classList.add("active");
      button.setAttribute("aria-expanded", "true");
      const icon = button.querySelector(".faq-icon");
      if (icon) icon.textContent = "−";
    }
  });
}

// Задания 11–15: Слайдер отзывов
const reviews = [
  {
    text: "За два месяца подтянула приём и перестала теряться при смене расстановок.",
    author: "Алина К. (учебный отзыв)",
    rating: 5
  },
  {
    text: "Нравится разбор контрольных партий: сразу видно, где проседает страховка.",
    author: "Тимур С. (учебный отзыв)",
    rating: 4
  },
  {
    text: "Комфортный темп для новичков и понятные упражнения на прыжок и удар.",
    author: "Мадина Р. (учебный отзыв)",
    rating: 5
  }
];

let currentIndex = 0;

const reviewTextEl = document.querySelector("#review-text");
const reviewAuthorEl = document.querySelector("#review-author");
const reviewRatingEl = document.querySelector("#review-rating");
const reviewCounterEl = document.querySelector("#review-counter");
const prevBtn = document.querySelector(".slider-prev");
const nextBtn = document.querySelector(".slider-next");

function renderSlide() {
  const review = reviews[currentIndex];
  reviewTextEl.textContent = review.text;
  reviewAuthorEl.textContent = review.author;
  reviewRatingEl.textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
  reviewRatingEl.setAttribute("aria-label", `Рейтинг ${review.rating} из 5`);
  reviewCounterEl.textContent =
    String(currentIndex + 1).padStart(2, "0") +
    " / " +
    String(reviews.length).padStart(2, "0");
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % reviews.length;
  renderSlide();
}

function prevSlide() {
  currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
  renderSlide();
}

prevBtn.addEventListener("click", prevSlide);
nextBtn.addEventListener("click", nextSlide);

renderSlide();
// =========================================================
// Lab Web 12: Методы массивов и динамическое портфолио
// =========================================================

function makePlaceholderImage(label, bgHex) {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="320">` +
    `<rect width="600" height="320" fill="${bgHex}"/>` +
    `<text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" ` +
    `fill="#ffffff" font-family="system-ui, sans-serif" font-size="28" font-weight="700">${label}</text>` +
    `</svg>`;
  return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

// Задание 01: Массив projects (12 объектов: 4 landing, 4 shop, 4 app)
// В категории landing специально нет React, чтобы можно было проверить Empty State.
const projects = [
  {
    id: 1,
    title: "VolleyLine Promo",
    description: "Одностраничный лендинг волейбольного клуба с расписанием и секциями.",
    category: "landing",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 5,
    year: 2026,
    image: makePlaceholderImage("VolleyLine Promo", "#4f46e5")
  },
  {
    id: 2,
    title: "Spike Camp 2026",
    description: "Промо-страница летних тренировочных сборов и открытых просмотров.",
    category: "landing",
    technologies: ["HTML", "CSS"],
    rating: 4,
    year: 2025,
    image: makePlaceholderImage("Spike Camp 2026", "#6366f1")
  },
  {
    id: 3,
    title: "Coach Portfolio",
    description: "Лендинг-визитка тренера с достижениями и программой подготовки.",
    category: "landing",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 4,
    year: 2024,
    image: makePlaceholderImage("Coach Portfolio", "#7c3aed")
  },
  {
    id: 4,
    title: "Arena Open Day",
    description: "Анонс дня открытых дверей и турнирного уикенда для любителей.",
    category: "landing",
    technologies: ["HTML", "CSS"],
    rating: 3,
    year: 2023,
    image: makePlaceholderImage("Arena Open Day", "#8b5cf6")
  },
  {
    id: 5,
    title: "VolleyGear Store",
    description: "Интернет-магазин волейбольной формы, наколенников и мячей.",
    category: "shop",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    rating: 5,
    year: 2026,
    image: makePlaceholderImage("VolleyGear Store", "#0284c7")
  },
  {
    id: 6,
    title: "Court Shoes Market",
    description: "Витрина кроссовок для зала с подбором по размеру и амортизации.",
    category: "shop",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 4,
    year: 2025,
    image: makePlaceholderImage("Court Shoes Market", "#0369a1")
  },
  {
    id: 7,
    title: "Team Merch Hub",
    description: "Каталог клубного мерча: худи, бутылки и спортивные рюкзаки.",
    category: "shop",
    technologies: ["HTML", "CSS"],
    rating: 3,
    year: 2024,
    image: makePlaceholderImage("Team Merch Hub", "#0ea5e9")
  },
  {
    id: 8,
    title: "Net & Ball Supply",
    description: "Магазин сеток, антенн и инвентаря для спортивных школ.",
    category: "shop",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    rating: 4,
    year: 2025,
    image: makePlaceholderImage("Net & Ball Supply", "#06b6d4")
  },
  {
    id: 9,
    title: "ScoreBoard Live",
    description: "Веб-приложение для ведения счёта партий и ротации состава.",
    category: "app",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    rating: 5,
    year: 2026,
    image: makePlaceholderImage("ScoreBoard Live", "#059669")
  },
  {
    id: 10,
    title: "Rotation Planner",
    description: "Интерактивный планировщик расстановок и зон на площадке.",
    category: "app",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 5,
    year: 2025,
    image: makePlaceholderImage("Rotation Planner", "#10b981")
  },
  {
    id: 11,
    title: "Match Stats Tracker",
    description: "Учёт эйсов, ошибок на подаче и эффективности нападения.",
    category: "app",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    rating: 4,
    year: 2024,
    image: makePlaceholderImage("Match Stats Tracker", "#14b8a6")
  },
  {
    id: 12,
    title: "Drill Timer",
    description: "Таймер интервалов для разминки и круговых тренировок в зале.",
    category: "app",
    technologies: ["HTML", "CSS", "JavaScript"],
    rating: 4,
    year: 2023,
    image: makePlaceholderImage("Drill Timer", "#0d9488")
  }
];

// Задание 04: map() — массив названий проектов
const projectTitles = projects.map((project) => project.title);
console.log("Lab 12 map() titles:", projectTitles);

// Задание 05: find() — поиск по существующему и отсутствующему ID
const foundProject = projects.find((project) => project.id === 5);
const missingProject = projects.find((project) => project.id === 999);
console.log("Lab 12 find(id=5):", foundProject);
console.log("Lab 12 find(id=999):", missingProject);
if (missingProject) {
  console.log(missingProject.title);
} else {
  console.log("Проект с id=999 не найден (undefined — обращаться к свойствам нельзя).");
}

// Задание 06: some() + includes() — проверка технологий
const hasReact = projects.some((project) => project.technologies.includes("React"));
const hasPython = projects.some((project) => project.technologies.includes("Python"));
console.log("Lab 12 some(React):", hasReact);
console.log("Lab 12 some(Python):", hasPython);

// Элементы DOM для портфолио
const categoryButtons = document.querySelectorAll(".category");
const techSelect = document.querySelector("#tech");
const sortSelect = document.querySelector("#sort");
const countEl = document.querySelector("#count");
const projectsListEl = document.querySelector("#projects-list");
const emptyStateEl = document.querySelector("#empty-state");
const showMoreBtn = document.querySelector("#show-more");

// Единое состояние приложения
let category = "all";
let technology = "all";
let sortBy = "default";
let limit = 4;

// Задание 07: Создание одной карточки
function createProjectCard(project) {
  const card = document.createElement("article");
  card.classList.add("card", "project-card");

  const img = document.createElement("img");
  img.classList.add("project-img");
  img.src = project.image;
  img.alt = project.title;

  const meta = document.createElement("div");
  meta.classList.add("project-meta");

  const ratingEl = document.createElement("span");
  ratingEl.classList.add("project-rating");
  ratingEl.textContent = "★".repeat(project.rating) + "☆".repeat(5 - project.rating);

  const yearEl = document.createElement("span");
  yearEl.textContent = String(project.year);

  meta.appendChild(ratingEl);
  meta.appendChild(yearEl);

  const titleEl = document.createElement("h3");
  titleEl.textContent = project.title;

  const descEl = document.createElement("p");
  descEl.textContent = project.description;

  const tagsEl = document.createElement("div");
  tagsEl.classList.add("project-tags");
  project.technologies.forEach((tech) => {
    const tag = document.createElement("span");
    tag.classList.add("project-tag");
    tag.textContent = tech;
    tagsEl.appendChild(tag);
  });

  card.appendChild(img);
  card.appendChild(meta);
  card.appendChild(titleEl);
  card.appendChild(descEl);
  card.appendChild(tagsEl);

  return card;
}

// Задание 08: Динамический вывод с лимитом
function renderProjects(list, currentLimit = 4) {
  projectsListEl.textContent = "";
  const visibleProjects = list.slice(0, currentLimit);
  visibleProjects.forEach((project) => {
    projectsListEl.appendChild(createProjectCard(project));
  });
}

// Задание 09: Фильтрация по категории
function filterProjects(list, selectedCategory = "all") {
  if (selectedCategory === "all") return list;
  return list.filter((project) => project.category === selectedCategory);
}

// Задание 10: Фильтрация по технологии
function filterByTechnology(list, selectedTech = "all") {
  if (selectedTech === "all") return list;
  return list.filter((project) => project.technologies.includes(selectedTech));
}

// Задание 11: Сортировка (через копию Spread)
function sortProjects(list, mode = "default") {
  const copy = [...list];
  if (mode === "title-asc") {
    copy.sort((a, b) => a.title.localeCompare(b.title));
  } else if (mode === "title-desc") {
    copy.sort((a, b) => b.title.localeCompare(a.title));
  } else if (mode === "rating-desc") {
    copy.sort((a, b) => b.rating - a.rating);
  } else if (mode === "year-desc") {
    copy.sort((a, b) => b.year - a.year);
  }
  return copy;
}

// Задание 12: Счётчик
function updateCounter(foundCount) {
  const shownCount = Math.min(foundCount, limit);
  countEl.textContent =
    `Найдено ${foundCount} из ${projects.length} проектов. Показано: ${shownCount}`;
}

// Задание 14: Empty State и видимость кнопки «Показать ещё»
function updateEmptyState(list) {
  emptyStateEl.classList.toggle("hidden", list.length > 0);
  showMoreBtn.classList.toggle("hidden", limit >= list.length);
}

// Задание 15: Единая функция обновления
function updateProjects() {
  const byCategory = filterProjects(projects, category);
  const byTech = filterByTechnology(byCategory, technology);
  const sorted = sortProjects(byTech, sortBy);

  renderProjects(sorted, limit);
  updateCounter(sorted.length);
  updateEmptyState(sorted);
}

// Задание 13: Показать ещё
function showMore() {
  limit += 4;
  updateProjects();
}

// Подключение обработчиков событий
categoryButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    categoryButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    category = btn.dataset.category;
    limit = 4;
    updateProjects();
  });
});

techSelect.addEventListener("change", () => {
  technology = techSelect.value;
  limit = 4;
  updateProjects();
});

sortSelect.addEventListener("change", () => {
  sortBy = sortSelect.value;
  limit = 4;
  updateProjects();
});

showMoreBtn.addEventListener("click", showMore);

// Начальный вызов
updateProjects();
const orderBtn = document.createElement("button");
orderBtn.type = "button";
orderBtn.classList.add("order-btn");
orderBtn.textContent = "Заказать";
orderBtn.dataset.service = service.serviceKey || "";
orderBtn.addEventListener("click", () => {
  const serviceSelect = document.querySelector("#service");
  const nameInput = document.querySelector("#name");
  const formEl = document.querySelector("#contact-form");
  if (serviceSelect && service.serviceKey) {
    serviceSelect.value = service.serviceKey;
    validateService();
  }
  if (formEl) {
    formEl.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  if (nameInput) {
    nameInput.focus();
  }
});
card.appendChild(orderBtn);
// =========================================================
// Lab Web 13: Поиск, форма, RegExp, маска телефона и связь
// =========================================================

let query = "";
const searchInput = document.querySelector("#project-search");
const clearSearchBtn = document.querySelector("#clear-search");

function searchProjects(list, searchQuery = "") {
  const normalized = searchQuery.trim().toLowerCase();
  if (!normalized) return list;
  return list.filter((project) =>
    project.title.toLowerCase().includes(normalized) ||
    project.description.toLowerCase().includes(normalized) ||
    project.technologies.some((tech) => tech.toLowerCase().includes(normalized))
  );
}

// Переопределяем updateProjects с учётом поиска (сохраняя порядок этапов)
function updateProjects() {
  const bySearch = searchProjects(projects, query);
  const byCategory = filterProjects(bySearch, category);
  const byTech = filterByTechnology(byCategory, technology);
  const sorted = sortProjects(byTech, sortBy);

  renderProjects(sorted, limit);
  updateCounter(sorted.length);
  updateEmptyState(sorted);
}

if (searchInput) {
  searchInput.addEventListener("input", () => {
    query = searchInput.value;
    limit = 4;
    updateProjects();
  });
}

if (clearSearchBtn && searchInput) {
  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    query = "";
    limit = 4;
    updateProjects();
  });
}

updateProjects();

// Форма обратной связи и валидация
const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const phoneInput = document.querySelector("#phone");
const serviceSelect = document.querySelector("#service");
const messageInput = document.querySelector("#message");
const agreementInput = document.querySelector("#agreement");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const phoneError = document.querySelector("#phone-error");
const serviceError = document.querySelector("#service-error");
const messageError = document.querySelector("#message-error");
const agreementError = document.querySelector("#agreement-error");
const messageCounter = document.querySelector("#message-counter");
const formStatus = document.querySelector("#form-status");

const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;

function showResult(input, errorEl, message) {
  errorEl.textContent = message;
  const isInvalid = message !== "";
  input.classList.toggle("invalid", isInvalid);
  input.classList.toggle("valid", !isInvalid);
  input.setAttribute("aria-invalid", String(isInvalid));
  return !isInvalid;
}

function validateName() {
  const value = nameInput.value.trim();
  if (value.length < 2 || value.length > 50 || !nameRe.test(value)) {
    return showResult(nameInput, nameError, "Введите имя (2–50 букв, без цифр).");
  }
  return showResult(nameInput, nameError, "");
}

function validateEmail() {
  const value = emailInput.value.trim();
  if (!emailRe.test(value)) {
    return showResult(emailInput, emailError, "Введите корректный email.");
  }
  return showResult(emailInput, emailError, "");
}

function validatePhone() {
  const cleaned = phoneInput.value.trim().replace(/[\s()-]/g, "");
  if (!phoneRe.test(cleaned)) {
    return showResult(phoneInput, phoneError, "Формат: +996 (700) 123-456.");
  }
  return showResult(phoneInput, phoneError, "");
}

function validateService() {
  if (!serviceSelect.value) {
    return showResult(serviceSelect, serviceError, "Выберите направление.");
  }
  return showResult(serviceSelect, serviceError, "");
}

function validateMessage() {
  const length = messageInput.value.trim().length;
  if (length < 10 || length > 500) {
    return showResult(messageInput, messageError, "Сообщение должно быть от 10 до 500 символов.");
  }
  return showResult(messageInput, messageError, "");
}

function validateAgreement() {
  if (!agreementInput.checked) {
    agreementError.textContent = "Необходимо подтвердить согласие.";
    agreementInput.setAttribute("aria-invalid", "true");
    return false;
  }
  agreementError.textContent = "";
  agreementInput.setAttribute("aria-invalid", "false");
  return true;
}

function formatPhoneMask(rawValue) {
  let digits = rawValue.replace(/\D/g, "");
  if (digits.startsWith("996")) {
    digits = digits.slice(3);
  }
  digits = digits.slice(0, 9);
  if (!digits) return "";
  let formatted = `+996 (${digits.slice(0, 3)}`;
  if (digits.length > 3) formatted += `) ${digits.slice(3, 6)}`;
  if (digits.length > 6) formatted += `-${digits.slice(6, 9)}`;
  return formatted;
}

function updateMessageCounter() {
  const len = messageInput.value.length;
  messageCounter.textContent = `${len} / 500`;
}

phoneInput.addEventListener("input", () => {
  phoneInput.value = formatPhoneMask(phoneInput.value);
});

messageInput.addEventListener("input", updateMessageCounter);
updateMessageCounter();

nameInput.addEventListener("blur", validateName);
emailInput.addEventListener("blur", validateEmail);
phoneInput.addEventListener("blur", validatePhone);
serviceSelect.addEventListener("change", validateService);
messageInput.addEventListener("blur", validateMessage);
agreementInput.addEventListener("change", validateAgreement);

function resetFormValidationState() {
  const fields = [nameInput, emailInput, phoneInput, serviceSelect, messageInput];
  const errors = [nameError, emailError, phoneError, serviceError, messageError, agreementError];
  fields.forEach((el) => {
    el.classList.remove("valid", "invalid");
    el.removeAttribute("aria-invalid");
  });
  agreementInput.removeAttribute("aria-invalid");
  errors.forEach((err) => {
    err.textContent = "";
  });
  updateMessageCounter();
}

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const a = validateName();
  const b = validateEmail();
  const c = validatePhone();
  const d = validateService();
  const e = validateMessage();
  const f = validateAgreement();

  if (!(a && b && c && d && e && f)) {
    formStatus.classList.add("hidden");
    return;
  }

  const formData = new FormData(contactForm);
  const payload = Object.fromEntries(formData.entries());
  console.log("Lab 13 FormData:", [...formData.entries()]);
  console.log("Lab 13 Payload:", payload);

  formStatus.textContent = `Заявка принята локально (без сервера) для ${payload.name}.`;
  formStatus.classList.remove("hidden");

  contactForm.reset();
  resetFormValidationState();
});