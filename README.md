# 🗡️ Thorfinn | Vinland Saga — Fan Site

Одностраничный сайт-визитка, посвященный Торфинну — главному герою манги и аниме «Сага о Винланде» (Vinland Saga).

🔗 **[Посмотреть живой сайт (GitHub Pages)](https://ТВОЙ_ЛОГИН.github.io/vinland-thorfinn/)**

---

## 📖 О проекте
Этот проект был создан в рамках учебной практики (УП 11). Главная цель — отработать полный цикл frontend-разработки: от написания Технического Задания и дизайна в Figma до верстки, добавления интерактивности и деплоя на GitHub Pages.

### ✨ Главные особенности:
- **Динамическая смена темы:** При прокрутке страницы цвет фона и текста плавно меняется от холодных темных оттенков (прошлое героя) к теплым светлым тонам (символизирующим Винланд).
- **Мультиязычность (RU / EN):** Встроенный переключатель языков, который сохраняет выбор пользователя в `localStorage`.
- **Философский слайдер:** Блок с цитатами, который автоматически прокручивается и поддерживает ручное управление стрелками.
- **Галерея (Lightbox):** Сетка изображений (Grid), при клике на которые открывается модальное окно с возможностью листать фото.
- **Адаптивность:** Полностью адаптивная верстка (Mobile-first) с бургер-меню для мобильных устройств.
- **Рабочая форма связи:** Интеграция с Formspree для отправки сообщений на почту без перезагрузки страницы (AJAX).

---

## 🛠️ Технологический стек
Проект написан на **Vanilla JS** (без использования тяжелых фреймворков) в соответствии с требованиями ТЗ.

![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)
![Git](https://img.shields.io/badge/git-%23F05033.svg?style=for-the-badge&logo=git&logoColor=white)

*   **HTML5:** Семантическая разметка (`<header>`, `<main>`, `<section>`, `<footer>`).
*   **CSS3:** Flexbox, CSS Grid, Media Queries, CSS Variables (Custom Properties).
*   **JavaScript (ES6+):** Работа с DOM, обработка событий, `requestAnimationFrame`, `fetch API`, `localStorage`.
*   **Сторонние сервисы:** Google Fonts (Cinzel, Inter), Formspree (форма), GitHub Pages (хостинг).

---

## 📁 Структура проекта

```text
vinland-thorfinn/
│
├── index.html            # Главная страница
│
├── styles/
│   ├── style.css         # Основные стили
│   └── responsive.css    # Медиа-запросы (адаптивность)
│
├── scripts/
│   └── script.js         # Вся логика (меню, слайдер, тема, форма)
│
└── assets/               # Изображения (арты, фоны)
    ├── hero.jpg
    ├── bio.jpg
    └── ...
