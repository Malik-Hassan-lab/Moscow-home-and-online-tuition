// Stops other websites from showing this page inside theirs (GitHub Pages only).
if (window.top !== window.self && location.hostname.endsWith(".github.io")) document.documentElement.hidden = true;

// Language: add ?lang=ru to the address for Russian.
const russian = new URLSearchParams(location.search).get("lang") === "ru";
const words = {
 "Home Tuition": "Репетитор",
 "MOSCOW": "МОСКВА",
 "Home": "Главная",
 "Subjects": "Предметы",
 "Contact": "Контакты",
 "Local time": "Местное время",
 "Free trial →": "Пробный урок →",
 "Independent Student": "Независимый студент",
 "Hi, I’m Malik.": "Привет, я Малик.",
 "I am your": "Ваш репетитор:",
 "AI Teacher": "ИИ",
 "Math Tutor": "Математика",
 "Physics Tutor": "Физика",
 "Chemistry Tutor": "Химия",
 "English Tutor": "Английский",
 "Science Tutor": "Другие науки",
 "Book a free trial": "Пробный урок",
 "See subjects": "Предметы",
 "AVAILABLE FOR NEW STUDENTS": "ПРИНИМАЮ НОВЫХ УЧЕНИКОВ",
 "MOSCOW & ONLINE": "МОСКВА И ОНЛАЙН",
 "SCROLL TO EXPLORE ↓": "ЛИСТАЙТЕ ВНИЗ ↓",
 "Unlock your subject": "Выберите предмет",
 "Each subject has its own door. Click one to see how I teach it.": "У каждого предмета своя дверь. Нажмите на неё, чтобы узнать, как я преподаю.",
 "You": "Вы",
 "Me": "Я",
 "One-to-one": "Индивидуально",
 "Lessons at your home or online. Beginners and students welcome.": "Занятия у вас дома или онлайн. Для начинающих и студентов.",
 "Lesson language": "Язык занятий",
 "Russian": "русский",
 "English": "Английский",
 "Online lessons": "Онлайн-занятия",
 "Can’t meet at home? Learn AI or get homework help in a one-to-one online lesson. Message me on WhatsApp or Telegram to book a free trial.": "Неудобно встречаться дома? Изучайте ИИ или получите помощь с домашним заданием на индивидуальном онлайн-уроке. Напишите в WhatsApp или Telegram, чтобы записаться на бесплатное пробное занятие.",
 "Book an online trial": "Пробный урок онлайн",
 "Book your free trial lesson": "Бесплатное пробное занятие",
 "Home tuition in Moscow and online tuition. I’m an engineering student at RUDN University (Data Science & Space Systems).": "Репетитор на дому в Москве и онлайн. Я студент инженерной академии РУДН (Data Science и космические системы).",
 "Message me on WhatsApp or Telegram. Limited places.": "Напишите в WhatsApp или Telegram. Количество мест ограничено.",
 "Chat with me on Telegram": "Напишите мне в Telegram",
 "Scan for @MTUH33": "Сканируйте: @MTUH33",
 "Fee": "Стоимость",
 "12,000 to 25,000 rubles per month, depending on the student.": "От 12 000 до 25 000 рублей в месяц, в зависимости от ученика.",
 "Schedule": "Расписание",
 "2 lessons per week, 2 hours each.": "2 занятия в неделю по 2 часа.",
 "Where": "Где",
 "One-to-one at your home in Moscow, or online.": "Индивидуально у вас дома в Москве или онлайн.",
 "AVAILABLE IN MOSCOW FOR NEW STUDENTS": "ПРИНИМАЮ НОВЫХ УЧЕНИКОВ В МОСКВЕ",
 "Need help with studies?": "Нужна помощь с учёбой?",
 "Let’s make it happen.": "Давайте начнём.",
 "I teach AI and help with homework in math, physics, chemistry, English and other sciences, at home in Moscow or online. Tell me what you need and I’ll get back to you.": "Преподаю ИИ и помогаю с домашними заданиями по математике, физике, химии, английскому и другим наукам, на дому в Москве или онлайн. Напишите, что вам нужно, и я отвечу.",
 "Message me": "Написать",
 "SUBJECTS": "ПРЕДМЕТЫ",
 "Artificial Intelligence": "Искусственный интеллект",
 "Math": "Математика",
 "Physics": "Физика",
 "Chemistry": "Химия",
 "Other sciences": "Другие науки",
 "NAVIGATE": "РАЗДЕЛЫ",
 "STATUS": "СТАТУС",
 "Available for new students": "Принимаю новых учеников",
 "Moscow and online": "Москва и онлайн",
 "Back to top ↑": "Наверх ↑",
 "How I teach": "Как я преподаю",
 "Back to all doors": "Ко всем дверям",
 "Book a free trial →": "Записаться на пробный урок →",
 "First, learn programming languages like Python and C++": "Сначала изучаем языки программирования, например Python и C++",
 "Then we work on AI": "Затем переходим к ИИ",
 "Explain how AI works with everyday examples": "Объясняю работу ИИ на простых примерах",
 "Live demonstrations of AI tools": "Показываю инструменты ИИ на практике",
 "Practice writing and checking prompts": "Учимся писать и проверять запросы",
 "Small project to show what you learned": "Небольшой проект по итогам",
 "Explain the idea, then the formula": "Сначала идея, потом формула",
 "Solve worked examples together": "Вместе разбираем примеры",
 "Practice from easy to harder problems": "Задачи от простых к сложным",
 "Review mistakes and correct them": "Разбираем и исправляем ошибки",
 "Connect each law to real life": "Связываем законы с реальной жизнью",
 "Use diagrams to set up problems": "Оформляем задачи с помощью схем",
 "Solve numericals step by step with units": "Решаем задачи по шагам с единицами измерения",
 "Simple demonstrations or online simulations": "Простые опыты или онлайн-симуляции",
 "Explain concepts with models and diagrams": "Объясняю с помощью моделей и схем",
 "Practice equations and calculations": "Тренируем уравнения и расчёты",
 "Use videos or simulations for reactions": "Реакции на видео и в симуляциях",
 "Short quizzes for revision": "Короткие тесты для повторения",
 "Speaking practice in every lesson": "Разговорная практика на каждом уроке",
 "Reading with new vocabulary": "Чтение и новые слова",
 "Grammar through examples and exercises": "Грамматика на примерах и упражнениях",
 "Short writing tasks with feedback": "Короткие письменные задания с разбором",
 "Find what you need help with": "Определяем, с чем нужна помощь",
 "Explain key ideas in simple language": "Объясняю главное простым языком",
 "Practice with your homework questions": "Практика на ваших домашних заданиях",
 "Short review at the end": "Краткое повторение в конце"
};

function translate(root) {
  if (!russian) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const english = node.textContent.trim();
    if (words.hasOwnProperty(english)) node.textContent = node.textContent.replace(english, () => words[english]);
  }
}

// 1. Subjects. Edit the text here.
const subjects = [
  { name: "Artificial Intelligence", door: "#212F4A", color: "#1F4E5F",
    symbols: ["</>", "AI", "Py", "C++", "{ }"],
    steps: ["First, learn programming languages like Python and C++", "Then we work on AI", "Explain how AI works with everyday examples", "Live demonstrations of AI tools", "Practice writing and checking prompts", "Small project to show what you learned"] },
  { name: "Math", door: "#48323D", color: "#8A3324",
    symbols: ["π", "∑", "√", "x²", "÷"],
    steps: ["Explain the idea, then the formula", "Solve worked examples together", "Practice from easy to harder problems", "Review mistakes and correct them"] },
  { name: "Physics", door: "#76826C", color: "#2F3E75",
    symbols: ["F=ma", "λ", "Ω", "E=mc²", "v"],
    steps: ["Connect each law to real life", "Use diagrams to set up problems", "Solve numericals step by step with units", "Simple demonstrations or online simulations"] },
  { name: "Chemistry", door: "#9C532E", color: "#2F5D3A",
    symbols: ["H₂O", "CO₂", "NaCl", "O₂", "pH"],
    steps: ["Explain concepts with models and diagrams", "Practice equations and calculations", "Use videos or simulations for reactions", "Short quizzes for revision"] },
  { name: "English", door: "#24535A", color: "#6B3566",
    symbols: ["Aa", "“ ”", "ABC", "Hi!", "?"],
    steps: ["Speaking practice in every lesson", "Reading with new vocabulary", "Grammar through examples and exercises", "Short writing tasks with feedback"] },
  { name: "Other sciences", door: "#80612A", color: "#7A5212",
    symbols: ["DNA", "°C", "?", "N↑", "✓"],
    steps: ["Find what you need help with", "Explain key ideas in simple language", "Practice with your homework questions", "Short review at the end"] }
];

const find = (selector) => document.querySelector(selector);
const doors = find(".doors");
const veil = find(".veil");
let openDoor = null;
let timer;

// The whole page moves into the doorway.
const page = find("main");
function walkIn(doorway) {
  page.style.transition = "none";
  page.style.transform = "";
  const box = doorway.getBoundingClientRect();
  const start = page.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const scale = Math.max(innerWidth / box.width, innerHeight / box.height) * 1.6;
  document.documentElement.classList.add("walking");
  page.offsetWidth; // apply the reset before animating again
  page.style.transition = "";
  page.style.transformOrigin = `${x - start.left}px ${y - start.top}px`;
  page.style.transform = `translate(${innerWidth / 2 - x}px, ${innerHeight / 2 - y}px) scale(${scale})`;
}

// Helper: builds an element. textContent never runs HTML.
function make(tag, className = "", text = "") {
  const element = document.createElement(tag);
  element.className = className;
  element.textContent = text;
  return element;
}

// 2. Create one door for each subject.
subjects.forEach((subject) => {
  const frame = document.createElement("div");
  frame.className = "frame";
  const inside = make("div");
  const button = make("button", "door");
  button.type = "button";
  button.style.backgroundColor = subject.door;
  button.append(make("span", "panel"), make("span", "plate", subject.name),
    make("span", "knob"), make("span", "handle"), make("span", "lock"));
  inside.append(button);
  frame.append(inside);
  frame.querySelector("button").onclick = (event) => open(subject, event.currentTarget);
  doors.append(frame);
});

// Stops clicks and the Tab key reaching the page behind the popup.
function lockPage(locked) {
  document.querySelectorAll("header, main, footer").forEach((part) => part.inert = locked);
}

// 3. Open a door, walk in, then show the popup.
function open(subject, door) {
  if (openDoor) return;
  openDoor = door;
  lockPage(true);
  door.classList.add("open");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  timer = setTimeout(() => {
    if (!still) walkIn(door.parentElement);
    timer = setTimeout(showCard, still ? 0 : 1100);
  }, still ? 0 : 500);

  function showCard() {
    find(".card h2").textContent = subject.name;
    find(".card ul").replaceChildren(...subject.steps.map((step) => make("li", "", step)));
    find(".symbols").replaceChildren(...subject.symbols.map((symbol, i) => {
      const badge = make("span", "", symbol);
      badge.style.setProperty("--color", subject.color);
      badge.style.animationDelay = `${i * 0.25}s`;
      return badge;
    }));
    translate(veil);
    veil.hidden = false;
    find(".card button").focus();
  }
}

// 4. Close the popup.
function close() {
  clearTimeout(timer);
  veil.hidden = true;
  lockPage(false);
  page.style.transform = "";
  document.documentElement.classList.remove("walking");
  if (openDoor) {
    openDoor.classList.remove("open");
    openDoor.focus({ preventScroll: true });
  }
  openDoor = null;
}
find(".card button").onclick = close;
find(".card a").onclick = (event) => {
  event.preventDefault();
  page.style.transition = "none";
  close();
  find("#contact").scrollIntoView();
  requestAnimationFrame(() => page.style.transition = "");
};
document.addEventListener("keydown", (event) => { if (event.key === "Escape") close(); });

// 5. Make the six doors fit the screen.
function fitDoors() {
  const width = document.documentElement.clientWidth;
  doors.style.zoom = width < 760 ? 0.75 : (width - 40) / 1456;
}
addEventListener("resize", fitDoors);
fitDoors();

// 6. Clock and date.
function showTime() {
  const now = new Date();
  const time = now.toLocaleTimeString(russian ? "ru-RU" : "en-US", { hour: "numeric", minute: "2-digit" }).replace(/\s/g, "").toLowerCase();
  document.querySelectorAll(".time").forEach((element) => element.textContent = time);
  find("#date").textContent = now.toLocaleDateString(russian ? "ru-RU" : "en-GB", { day: "numeric", month: "long" }) + ", " + now.getFullYear();
}
showTime();
setInterval(showTime, 1000);

// 7. Show the page in Russian when asked.
if (russian) {
  document.documentElement.lang = "ru";
  document.title = "Репетитор в Москве и онлайн | Малик";
  translate(document.body);
  find(".portrait").alt = "Малик Техзиб уль Хассан";
  find(".qr img").alt = "QR-код Telegram @MTUH33";
  find(".card").setAttribute("aria-label", "О предмете");
  find("#language").textContent = "English";
  find("#language").href = "?lang=en";
}

// 8. Soft colour trail behind the cursor. Change the colours here.
const trailColors = ["#FF5E7E", "#FF9F45", "#FFD23F", "#3FCF8E", "#3AA8FF", "#9B6BFF"];
let lastX = 0;
let lastY = 0;
let colorStep = 0;
addEventListener("pointermove", (event) => {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (Math.hypot(event.clientX - lastX, event.clientY - lastY) < 16) return;
  lastX = event.clientX;
  lastY = event.clientY;
  const glow = make("span", "glow");
  glow.style.left = `${lastX}px`;
  glow.style.top = `${lastY}px`;
  // the colour changes after every 8 spots
  glow.style.setProperty("--color", trailColors[Math.floor(colorStep++ / 8) % trailColors.length]);
  glow.onanimationend = () => glow.remove();
  document.body.append(glow);
});

// 9. Current year in the footer.
document.querySelector(".year").textContent = new Date().getFullYear();
