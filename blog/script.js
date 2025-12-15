// =======================
// 1) Дані
// =======================

const articles = [
  {
    id: 1,
    title: "Основи JavaScript",
    author: "Olha Shutylieva",
    date: "2025-10-10",
    category: "JavaScript",
    tags: ["JavaScript", "Basics", "ES6"],
    content:
      "Коротко про синтаксис, змінні та типи даних. З чого почати роботу з JS.",
  },
  {
    id: 2,
    title: "Гнучкі макети з Flexbox",
    author: "Dmytro Kovalenko",
    date: "2025-10-08",
    category: "CSS",
    tags: ["CSS", "Flexbox", "Layout"],
    content:
      "Flexbox допомагає будувати адаптивні макети з мінімумом коду.",
  },
  {
    id: 3,
    title: "Семантика HTML5",
    author: "Iryna Chorna",
    date: "2025-10-05",
    category: "HTML",
    tags: ["HTML", "Semantic"],
    content:
      "Навіщо використовувати <header>, <main>, <article> та інші семантичні теги.",
  },
  {
    id: 4,
    title: "Методи масивів у JavaScript",
    author: "Roman Hrytsenko",
    date: "2025-10-13",
    category: "JavaScript",
    tags: ["JavaScript", "Array", "map", "filter", "find"],
    content:
      "Практика з map, filter, reduce, find, sort на реальних прикладах.",
  },
];

// =======================
// 2) DOM-елементи
// =======================

const postsContainer = document.querySelector("#blog-posts");
const counterEl = document.querySelector("#counter");
const toolbar = document.querySelector("#toolbar");
const btnAll = document.querySelector("#btnAll");
const searchInput = document.querySelector("#searchTitle");
const searchBtn = document.querySelector("#searchBtn");

// =======================
// 3) Лічильник (arrow function)
// =======================

const countArticles = (list) => list.length;

// =======================
// 4) Рендер однієї статті
//    (деструктуризація + шаблонні рядки)
// =======================

const renderArticle = ({
  title,
  author,
  date,
  category,
  tags = [],
  content,
}) => `
  <article class="post" data-category="${category}">
    <h2>${title}</h2>
    <p class="meta">
      Автор: <b>${author}</b> |
      Категорія: <i>${category}</i> |
      ${new Date(date).toLocaleDateString("uk-UA")}
    </p>
    <p>${content}</p>
    <div class="tags">
      ${tags.map(tag => `<span>#${tag}</span>`).join("")}
    </div>
  </article>
`;

// =======================
// 5) Рендер усіх статей (map)
// =======================

const renderAll = (list = articles) => {
  postsContainer.innerHTML = list.map(renderArticle).join("");
  counterEl.textContent = `Кількість статей: ${countArticles(list)}`;
};

// =======================
// 6) Фільтрація за категорією (filter)
// =======================

const filterByCategory = (category) =>
  articles.filter(
    article => article.category.toLowerCase() === category.toLowerCase()
  );

// 🔹 Тест у консолі (вимагається завданням)
console.log("JavaScript:", filterByCategory("JavaScript"));
console.log("HTML:", filterByCategory("HTML"));

// =======================
// 7) Пошук за назвою (find)
// =======================

const findByTitle = (query) =>
  articles.find(article =>
    article.title.toLowerCase().includes(query.toLowerCase())
  );

// =======================
// 8) Кнопки категорій
// =======================

const getCategories = () =>
  [...new Set(articles.map(a => a.category))];

const renderCategoryButtons = () => {
  toolbar.querySelectorAll("[data-filter]").forEach(btn => btn.remove());

  getCategories().forEach(category => {
    const btn = document.createElement("button");
    btn.className = "btn";
    btn.textContent = category;
    btn.dataset.filter = category;
    btn.setAttribute("aria-pressed", "false");
    btnAll.insertAdjacentElement("afterend", btn);
  });
};

// =======================
// 9) Події фільтрації
// =======================

toolbar.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn");
  if (!btn) return;

  toolbar.querySelectorAll(".btn")
    .forEach(b => b.setAttribute("aria-pressed", "false"));

  btn.setAttribute("aria-pressed", "true");

  if (btn.id === "btnAll") {
    renderAll(articles);
  } else if (btn.dataset.filter) {
    renderAll(filterByCategory(btn.dataset.filter));
  }
});

// =======================
// 10) Події пошуку
// =======================

const doFind = () => {
  const query = searchInput.value.trim();
  if (!query) return;

  const found = findByTitle(query);
  if (found) {
    renderAll([found]);
    console.log("Знайдена стаття:", found);
  } else {
    console.log("Статтю не знайдено:", query);
  }
};

searchBtn.addEventListener("click", doFind);
searchInput.addEventListener("keydown", e => {
  if (e.key === "Enter") doFind();
});

// =======================
// 11) Ініціалізація
// =======================

renderCategoryButtons();
renderAll(articles);
