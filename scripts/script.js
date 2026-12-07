/* =========================================
   1. DYNAMIC BACKGROUND SCROLL ANIMATION
   ========================================= */
const colorStops = [
    { pos: 0.0, bg: [14, 22, 33], text: [244, 237, 224], heading: [212, 165, 74] },
    { pos: 0.25, bg: [28, 43, 58], text: [244, 237, 224], heading: [212, 165, 74] },
    { pos: 0.5, bg: [58, 74, 82], text: [244, 237, 224], heading: [212, 165, 74] },
    { pos: 0.75, bg: [122, 132, 113], text: [28, 28, 28], heading: [14, 22, 33] },
    { pos: 1.0, bg: [244, 237, 224], text: [28, 28, 28], heading: [14, 22, 33] }
];

function updateTheme() {
    const scrollY = window.scrollY;
    const heroHeight = document.querySelector('.hero').offsetHeight;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    
    let progress = (scrollY - heroHeight) / (maxScroll - heroHeight);
    progress = Math.max(0, Math.min(1, progress));

    let c1 = colorStops[0];
    let c2 = colorStops[colorStops.length - 1];
    
    for (let i = 0; i < colorStops.length - 1; i++) {
        if (progress >= colorStops[i].pos && progress <= colorStops[i+1].pos) {
            c1 = colorStops[i];
            c2 = colorStops[i+1];
            break;
        }
    }

    const range = c2.pos - c1.pos;
    const localProgress = range === 0 ? 0 : (progress - c1.pos) / range;
    
    const lerp = (start, end, t) => Math.round(start + (end - start) * t);

    const bgR = lerp(c1.bg[0], c2.bg[0], localProgress);
    const bgG = lerp(c1.bg[1], c2.bg[1], localProgress);
    const bgB = lerp(c1.bg[2], c2.bg[2], localProgress);

    const txtR = lerp(c1.text[0], c2.text[0], localProgress);
    const txtG = lerp(c1.text[1], c2.text[1], localProgress);
    const txtB = lerp(c1.text[2], c2.text[2], localProgress);

    const hdR = lerp(c1.heading[0], c2.heading[0], localProgress);
    const hdG = lerp(c1.heading[1], c2.heading[1], localProgress);
    const hdB = lerp(c1.heading[2], c2.heading[2], localProgress);

    document.documentElement.style.setProperty('--bg-body', `rgb(${bgR}, ${bgG}, ${bgB})`);
    document.documentElement.style.setProperty('--text-main', `rgb(${txtR}, ${txtG}, ${txtB})`);
    document.documentElement.style.setProperty('--text-heading', `rgb(${hdR}, ${hdG}, ${hdB})`);
}

let ticking = false;
window.addEventListener('scroll', () => {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            updateTheme();
            ticking = false;
        });
        ticking = true;
    }
});
updateTheme();


/* =========================================
   2. LANGUAGE SWITCHER (i18n)
   ========================================= */
const translations = {
    ru: {
        header_logo: "ТОРФИНН",
        hero_title: "ТОРФИНН",
        nav_bio: "О персонаже",
        nav_evo: "Путь героя",
        nav_phil: "Философия",
        nav_gal: "Галерея",
        nav_contact: "Контакты",
        hero_quote: "«У тебя нет врагов»",
        hero_btn: "Узнать больше",
        bio_title: "О персонаже",
        bio_p1: "Торфинн — главный герой «Саги о Винланде». Его путь начинается в Исландии, но трагическая гибель отца, Торса, навсегда меняет его судьбу. Ведомый жаждой мести, он становится частью отряда наемников Аскеладда.",
        bio_p2: "Годы, проведенные в боях, превращают его в безжалостного воина. Однако, потеряв цель и оказавшись в рабстве, Торфинн постепенно осознает истинную ценность жизни. Он отказывается от насилия и отправляется на поиски Винланда — земли без войн и рабства.",
        evo_title: "Путь Героя",
        evo_c1_title: "Ребёнок",
        evo_c1_desc: "Мирный мальчик, воспитанный отцом-пацифистом, мечтающий о приключениях.",
        evo_c2_title: "Мститель",
        evo_c2_desc: "Озлобленный юноша, ослепленный ненавистью к Аскеладду и жаждой крови.",
        evo_c3_title: "Раб",
        evo_c3_desc: "Сломленный воин, который заново учится жить, трудиться и прощать.",
        evo_c4_title: "Искатель",
        evo_c4_desc: "Человек, нашедший внутренний покой и стремящийся создать Винланд.",
        phil_title: "Философия",
        phil_q1: "«Настоящий воин не нуждается в мече».",
        phil_q2: "«У меня нет врагов».",
        phil_q3: "«Я создам Винланд».",
        gal_title: "Галерея",
        contact_title: "Обратная связь",
        form_name: "Имя",
        form_email: "Email",
        form_msg: "Сообщение",
        form_btn: "Отправить",
        form_success: "Сообщение успешно отправлено!",
        form_err_name: "Пожалуйста, введите имя",
        form_err_email: "Введите корректный email",
        form_err_msg: "Сообщение слишком короткое",
        footer_copy: "Фан-сайт. Все права на персонажа принадлежат Макото Юкимуре и Kodansha. &copy; 2024"
    },
    en: {
        header_logo: "THORFINN",
        hero_title: "THORFINN",
        nav_bio: "About",
        nav_evo: "Path",
        nav_phil: "Philosophy",
        nav_gal: "Gallery",
        nav_contact: "Contact",
        hero_quote: "\"You have no enemies\"",
        hero_btn: "Learn More",
        bio_title: "About the Character",
        bio_p1: "Thorfinn is the main protagonist of Vinland Saga. His journey begins in Iceland, but the tragic death of his father, Thors, changes his fate forever. Driven by revenge, he joins Askeladd's mercenary band.",
        bio_p2: "Years spent in battles turn him into a ruthless warrior. However, after losing his purpose and becoming a slave, Thorfinn gradually realizes the true value of life. He renounces violence and sets out to find Vinland — a land without wars and slavery.",
        evo_title: "Hero's Journey",
        evo_c1_title: "Child",
        evo_c1_desc: "A peaceful boy raised by a pacifist father, dreaming of adventures.",
        evo_c2_title: "Avenger",
        evo_c2_desc: "A bitter young man, blinded by hatred for Askeladd and a thirst for blood.",
        evo_c3_title: "Slave",
        evo_c3_desc: "A broken warrior who relearns how to live, work, and forgive.",
        evo_c4_title: "Seeker",
        evo_c4_desc: "A man who found inner peace and strives to create Vinland.",
        phil_title: "Philosophy",
        phil_q1: "\"A true warrior doesn't need a sword.\"",
        phil_q2: "\"I have no enemies.\"",
        phil_q3: "\"I will create Vinland.\"",
        gal_title: "Gallery",
        contact_title: "Contact",
        form_name: "Name",
        form_email: "Email",
        form_msg: "Message",
        form_btn: "Send",
        form_success: "Message sent successfully!",
        form_err_name: "Please enter your name",
        form_err_email: "Please enter a valid email",
        form_err_msg: "Message is too short",
        footer_copy: "Fan-site. All rights to the character belong to Makoto Yukimura and Kodansha. &copy; 2024"
    }
};

function setLang(lang) {
    localStorage.setItem('preferredLang', lang);
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.innerHTML = translations[lang][key];
        }
    });
    
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if(btn.textContent.toLowerCase() === lang) {
            btn.classList.add('active');
        }
    });
    
    document.documentElement.lang = lang;
}

const savedLang = localStorage.getItem('preferredLang') || 'ru';
setLang(savedLang);


/* =========================================
   3. BURGER MENU
   ========================================= */
const burger = document.getElementById('burger');
const navMenu = document.getElementById('nav-menu');

burger.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    burger.classList.toggle('active');
});

document.querySelectorAll('.nav__link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        burger.classList.remove('active');
    });
});
// Закрытие меню при клике вне его области
document.addEventListener('click', (e) => {
    // Проверяем, открыто ли меню
    const isMenuOpen = navMenu.classList.contains('open');
    
    // Проверяем, куда именно кликнул пользователь
    const isClickInsideMenu = navMenu.contains(e.target);
    const isClickOnBurger = burger.contains(e.target);

    // Если меню открыто, и клик был НЕ по меню и НЕ по кнопке-бургеру — закрываем
    if (isMenuOpen && !isClickInsideMenu && !isClickOnBurger) {
        navMenu.classList.remove('open');
        burger.classList.remove('active');
    }
});


/* =========================================
   4. GALLERY & LIGHTBOX
   ========================================= */
const galleryItems = document.querySelectorAll('.gallery__item img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxPrev = document.getElementById('lightbox-prev');
const lightboxNext = document.getElementById('lightbox-next');

let currentIndex = 0;
const imagesArray = Array.from(galleryItems);

function openLightbox(index) {
    currentIndex = index;
    lightboxImg.src = imagesArray[currentIndex].src;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

function showNext() {
    currentIndex = (currentIndex + 1) % imagesArray.length;
    lightboxImg.src = imagesArray[currentIndex].src;
}

function showPrev() {
    currentIndex = (currentIndex - 1 + imagesArray.length) % imagesArray.length;
    lightboxImg.src = imagesArray[currentIndex].src;
}

imagesArray.forEach((img, index) => {
    img.parentElement.addEventListener('click', () => openLightbox(index));
});

lightboxClose.addEventListener('click', closeLightbox);
lightboxNext.addEventListener('click', showNext);
lightboxPrev.addEventListener('click', showPrev);

// Закрытие при клике на фон ИЛИ на само изображение (удобно для мобилок)
lightbox.addEventListener('click', (e) => {
    // Если кликнули не на кнопки (стрелки/крестик), а на фон или картинку
    if (!e.target.classList.contains('lightbox__prev') && 
        !e.target.classList.contains('lightbox__next') && 
        !e.target.classList.contains('lightbox__close')) {
        closeLightbox();
    }
});

document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') showNext();
    if (e.key === 'ArrowLeft') showPrev();
});


/* =========================================
   5. FORM VALIDATION & SUBMISSION (AJAX)
   ========================================= */
const form = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

form.addEventListener('submit', async (e) => {
    e.preventDefault(); // Отменяем перезагрузку страницы
    
    let isValid = true;
    
    // Очищаем предыдущие ошибки
    form.querySelectorAll('.form-group').forEach(grp => grp.classList.remove('error'));
    formStatus.classList.remove('success', 'error');
    
    // Валидация полей
    const name = document.getElementById('name');
    if (name.value.trim() === '') {
        name.parentElement.classList.add('error');
        isValid = false;
    }
    
    const email = document.getElementById('email');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value)) {
        email.parentElement.classList.add('error');
        isValid = false;
    }
    
    const message = document.getElementById('message');
    if (message.value.trim().length < 10) {
        message.parentElement.classList.add('error');
        isValid = false;
    }
    
    // Если валидация прошла успешно — отправляем на Formspree
    if (isValid) {
        // Собираем данные формы
        const formData = new FormData(form);
        
        try {
            // Отправляем AJAX запрос на Formspree
            const response = await fetch(form.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json' // Говорим, что ждем JSON в ответ
                }
            });
            
            if (response.ok) {
                // Успех!
                formStatus.textContent = "Сообщение успешно отправлено!";
                formStatus.classList.add('success');
                form.reset(); // Очищаем поля
                
                // Скрываем сообщение через 5 секунд
                setTimeout(() => {
                    formStatus.classList.remove('success');
                }, 5000);
            } else {
                // Formspree вернул ошибку (например, неверный ID или спам)
                throw new Error('Ошибка отправки');
            }
        } catch (error) {
            // Ошибка сети или сервера
            formStatus.textContent = "Произошла ошибка при отправке. Попробуйте позже.";
            formStatus.classList.add('error');
        }
    }
});

/* =========================================
   6. PHILOSOPHY QUOTE SLIDER (Auto & Manual)
   ========================================= */
const quoteSlides = document.querySelectorAll('.quote-slide');
const quotePrevBtn = document.getElementById('quote-prev');
const quoteNextBtn = document.getElementById('quote-next');

let currentQuoteIndex = 0;
let quoteInterval;

// Функция показа конкретной цитаты
function showQuote(index) {
    // Убираем активный класс у всех
    quoteSlides.forEach(slide => slide.classList.remove('active'));
    
    // Зацикливаем индекс (если дошел до конца - идет в начало)
    currentQuoteIndex = (index + quoteSlides.length) % quoteSlides.length;
    
    // Добавляем активный класс нужной цитате
    quoteSlides[currentQuoteIndex].classList.add('active');
}

// Функции переключения
function nextQuote() {
    showQuote(currentQuoteIndex + 1);
}

function prevQuote() {
    showQuote(currentQuoteIndex - 1);
}

// Автопрокрутка (каждые 5 секунд)
function startQuoteTimer() {
    clearInterval(quoteInterval); // Очищаем старый таймер
    quoteInterval = setInterval(nextQuote, 5000); 
}

// Сброс таймера (чтобы при клике на стрелку автопрокрутка не срабатывала мгновенно)
function resetQuoteTimer() {
    clearInterval(quoteInterval);
    startQuoteTimer();
}

// Слушатели событий для кнопок
quoteNextBtn.addEventListener('click', () => {
    nextQuote();
    resetQuoteTimer(); // Сбрасываем таймер после ручного клика
});

quotePrevBtn.addEventListener('click', () => {
    prevQuote();
    resetQuoteTimer();
});

// Запускаем автопрокрутку при загрузке страницы
startQuoteTimer();