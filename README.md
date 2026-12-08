# 🗡️ Thorfinn

Одностраничный сайт-визитка, посвященный Торфинну главному герою манги и аниме «Сага о Винланде» 

**[Посмотреть живой сайт (GitHub Pages)](https://ayapai148.github.io/thorfinn_sait/)**

---

## О проекте
Этот проект был создан в рамках учебной практики

### ✨ Главные особенности:
- **Динамическая смена темы:** При прокрутке страницы цвет фона и текста плавно меняется от холодных темных оттенков к теплым светлым тонам
- **Мультиязычность (RU/EN):** Встроенный переключатель языков, который сохраняет выбор пользователя в `localStorage`
- **Философский слайдер:** Блок с цитатами, который автоматически прокручивается и поддерживает ручное управление стрелками
- **Галерея (Lightbox):** Сетка изображений, при клике на которые открывается модальное окно с возможностью листать фото
- **Адаптивность:** Полностью адаптивная верстка с бургер-меню для мобильных устройств
- **Рабочая форма связи:** Интеграция с Formspree для отправки сообщений на почту без перезагрузки страницы

---

## Технологический стек
Проект написан на **Vanilla JS** в соответствии с требованиями ТЗ.

![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)
![Git](https://img.shields.io/badge/git-%23F05033.svg?style=for-the-badge&logo=git&logoColor=white)

*   **HTML5:** Семантическая разметка (`<header>`, `<main>`, `<section>`, `<footer>`).
*   **CSS3:** Flexbox, CSS Grid, Media Queries, CSS Variables (Custom Properties).
*   **JavaScript (ES6+):** Работа с DOM, обработка событий, `requestAnimationFrame`, `fetch API`, `localStorage`.
*   **Сторонние сервисы:** Formspree, GitHub Pages.

---

## Структура проекта

```text
vinland-thorfinn/
│
├── index.html            # Главная страница
│
├── styles/
│   ├── style.css         # Основные стили
│   └── responsive.css    # Медиа-запросы
│
├── scripts/
│   └── script.js         # Вся логика
│
└── assets/               # Изображения
    ├── hero.jpg
    ├── bio.jpg
    └── ...
