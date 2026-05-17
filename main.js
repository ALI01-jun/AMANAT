// ===== ЛОКАЛЬНАЯ БАЗА ДАННЫХ (только для "Все" и "Новинки") =====
const localBooks = [
    {
        id: 1,
        title: "Гум псори къонэ",
        author: "Шэджыхьэщ1э Хьэмышэ",
        price: "900 ₽",
        image: "img/gum_psori_kone.png",
        category: "Новинки",
        year: 2015
    },
    {
        id: 2,
        title: "Али и Нино",
        author: "Курбан Саид",
        price: "369 ₽",
        image: "img/ali_i_nino.png",
        category: "Новинки",
        year: 1937
    },
    {
        id: 3,
        title: "Москвичи и черкесы",
        author: "Е. Хамар-Дабанов",
        price: "440 ₽",
        image: "img/moskvichi_i_cherkesi.png",
        category: "Новинки",
        year: 2020
    },
    {
        id: 4,
        title: "Слепая кукушка",
        author: "Абузер Айдамиров",
        price: "520 ₽",
        image: "img/slepaya_kukushka.png",
        category: "Новинки",
        year: 1977
    },
    {
        id: 5,
        title: "Чеченский блюз",
        author: "Гешаев М.",
        price: "680 ₽",
        image: "img/chechenskiy_blyuz.png",
        category: "Новинки",
        year: 2018
    },
    {
        id: 6,
        title: "Из тьмы веков",
        author: "Ахметхан Абу-Бакар",
        price: "750 ₽",
        image: "img/iz_tmy_vekov.png",
        category: "Новинки",
        year: 1968
    }
];

// Сопоставление категорий с API-запросами (для поиска на русском)
const categoryQueries = {
    'Романы': 'любовный роман проза',
    'Детективы': 'детектив криминал',
    'Проза': 'русская проза',
    'Триллер': 'триллер ужасы',
    'Детские': 'детские сказки'
};

// Текущее состояние
let currentBooks = [];
let currentIndex = 0;
let currentCategory = 'Все';
let isLoading = false;
const BOOKS_PER_SLIDE = 3;

// ===== ЗАГРУЗКА КНИГ ИЗ OPEN LIBRARY API =====
async function loadBooksFromAPI(category) {
    isLoading = true;
    showLoadingIndicator();
    
    try {
        const query = categoryQueries[category];
        if (!query) return [];
        
        // Пытаемся найти книги по теме
        const searchUrl = `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=20`;
        const response = await fetch(searchUrl);
        const data = await response.json();
        
        if (data.docs && data.docs.length > 0) {
            // Преобразуем API-книги в наш формат
            const apiBooks = data.docs.map((doc, index) => ({
                id: `api_${Date.now()}_${index}`,
                title: doc.title || 'Название неизвестно',
                author: doc.author_name?.[0] || 'Автор неизвестен',
                price: Math.floor(Math.random() * 800 + 300) + ' ₽', // Случайная цена от 300 до 1100
                coverId: doc.cover_i || doc.cover_edition_key,
                category: category,
                year: doc.first_publish_year || 'Год неизвестен',
                isApi: true
            }));
            
            return apiBooks;
        }
        
        // Если ничего не нашли, пробуем поискать на английском
        const englishQuery = categoryQueriesEnglish[category];
        if (englishQuery) {
            const englishUrl = `https://openlibrary.org/search.json?q=${encodeURIComponent(englishQuery)}&limit=20`;
            const englishResponse = await fetch(englishUrl);
            const englishData = await englishResponse.json();
            
            if (englishData.docs && englishData.docs.length > 0) {
                return englishData.docs.map((doc, index) => ({
                    id: `api_${Date.now()}_${index}`,
                    title: doc.title || 'Название неизвестно',
                    author: doc.author_name?.[0] || 'Автор неизвестен',
                    price: Math.floor(Math.random() * 800 + 300) + ' ₽',
                    coverId: doc.cover_i || doc.cover_edition_key,
                    category: category,
                    year: doc.first_publish_year || 'Год неизвестен',
                    isApi: true
                }));
            }
        }
        
        // Если API ничего не вернул, показываем заглушку
        return getFallbackBooks(category);
        
    } catch (error) {
        console.error('Ошибка загрузки из API:', error);
        return getFallbackBooks(category);
    } finally {
        isLoading = false;
        hideLoadingIndicator();
    }
}

// Английские запросы (запасной вариант)
const categoryQueriesEnglish = {
    'Романы': 'romance novel',
    'Детективы': 'detective mystery',
    'Проза': 'prose fiction',
    'Триллер': 'thriller horror',
    'Детские': 'children books'
};

// Запасные книги, если API не работает
function getFallbackBooks(category) {
    const fallbackImages = {
        'Романы': 'https://via.placeholder.com/263x392/FF6B8A/ffffff?text=Роман',
        'Детективы': 'https://via.placeholder.com/263x392/4A90E2/ffffff?text=Детектив',
        'Проза': 'https://via.placeholder.com/263x392/50E3C2/ffffff?text=Проза',
        'Триллер': 'https://via.placeholder.com/263x392/F5A623/ffffff?text=Триллер',
        'Детские': 'https://via.placeholder.com/263x392/7ED321/ffffff?text=Детские'
    };
    
    return [
        {
            id: `fallback_1_${category}`,
            title: `Пример ${category.toLowerCase()}`,
            author: 'Известный автор',
            price: '500 ₽',
            image: fallbackImages[category],
            category: category,
            year: 2023,
            isApi: true
        },
        {
            id: `fallback_2_${category}`,
            title: `Лучший ${category.toLowerCase()}`,
            author: 'Популярный писатель',
            price: '650 ₽',
            image: fallbackImages[category],
            category: category,
            year: 2024,
            isApi: true
        },
        {
            id: `fallback_3_${category}`,
            title: `Современный ${category.toLowerCase()}`,
            author: 'Новый автор',
            price: '420 ₽',
            image: fallbackImages[category],
            category: category,
            year: 2022,
            isApi: true
        }
    ];
}

// Показать индикатор загрузки
function showLoadingIndicator() {
    const fotoContainer = document.querySelector('.slaider-foto');
    if (fotoContainer) {
        fotoContainer.innerHTML = '<div style="text-align: center; width: 100%; padding: 100px;">⏳ Загрузка книг...</div>';
    }
}

function hideLoadingIndicator() {
    // Индикатор исчезнет при рендере
}

// ===== ФИЛЬТРАЦИЯ =====
async function filterBooks(category) {
    currentCategory = category;
    currentIndex = 0;
    
    // Обновляем активную кнопку в меню
    updateActiveFilterButton(category);
    
    // Для "Все" и "Новинки" используем локальную БД
    if (category === 'Все' || category === 'Новинки') {
        currentBooks = [...localBooks];
        renderSlider();
    } else {
        // Для остальных категорий загружаем из API
        const apiBooks = await loadBooksFromAPI(category);
        currentBooks = apiBooks;
        renderSlider();
    }
}

// Обновление активной кнопки фильтра
function updateActiveFilterButton(category) {
    const filterLinks = document.querySelectorAll('.rec-head ul a');
    filterLinks.forEach(link => {
        if (link.textContent === category) {
            link.style.color = '#FF6B8A';
            link.style.fontWeight = 'bold';
            link.style.borderBottom = '2px solid #FF6B8A';
        } else {
            link.style.color = 'black';
            link.style.fontWeight = 'normal';
            link.style.borderBottom = 'none';
        }
    });
}

// ===== ПОЛУЧЕНИЕ ОБЛОЖКИ =====
function getBookImage(book) {
    if (book.image) {
        return book.image; // Локальное изображение
    }
    if (book.coverId) {
        return `https://covers.openlibrary.org/b/id/${book.coverId}-M.jpg`;
    }
    return 'img/placeholder.png'; // Заглушка
}

// ===== СЛАЙДЕР =====
function renderSlider() {
    const fotoContainer = document.querySelector('.slaider-foto');
    const txtContainer = document.querySelector('.slaider-txt');
    
    if (!fotoContainer || !txtContainer) return;
    
    fotoContainer.innerHTML = '';
    txtContainer.innerHTML = '';
    
    if (!currentBooks || currentBooks.length === 0) {
        fotoContainer.innerHTML = '<div style="text-align: center; width: 100%; padding: 50px;">📚 Книги не найдены</div>';
        txtContainer.innerHTML = '';
        updateButtons();
        return;
    }
    
    const start = currentIndex;
    const end = Math.min(start + BOOKS_PER_SLIDE, currentBooks.length);
    
    for (let i = start; i < end; i++) {
        const book = currentBooks[i];
        
        // Карточка с обложкой
        const photoCard = document.createElement('div');
        photoCard.className = 'slider-item';
        photoCard.style.flexShrink = '0';
        photoCard.style.width = '263px';
        photoCard.style.height = '392px';
        
        const imageSrc = getBookImage(book);
        
        photoCard.innerHTML = `
            <img src="${imageSrc}" 
                 alt="${book.title}" 
                 style="width:100%; height:100%; object-fit:cover; border-radius:15px;"
                 onerror="this.src='img/placeholder.png'">
        `;
        
        // Карточка с описанием
        const descCard = document.createElement('div');
        descCard.className = 'slider-item';
        descCard.style.flexShrink = '0';
        descCard.style.width = '263px';
        descCard.style.minHeight = '131px';
        descCard.style.backgroundColor = '#F8F6EA';
        descCard.style.borderRadius = '25px';
        descCard.style.padding = '15px';
        descCard.style.marginBottom = '50px';
        
        descCard.innerHTML = `
            <h3 style="color:#333; font-size:18px; margin-bottom:5px;">${book.price}</h3>
            <h4 style="color:#000; font-size:16px; margin-bottom:5px; font-weight:600;">${book.title.length > 30 ? book.title.slice(0, 27) + '...' : book.title}</h4>
            <p style="color:#666; font-size:14px; margin-bottom:5px;">${book.author.length > 30 ? book.author.slice(0, 27) + '...' : book.author}</p>
            <small style="color:#999;">${book.year || ''}</small>
            ${book.isApi ? '<small style="display:block; color:#FF6B8A; font-size:10px;">📖 Из открытой библиотеки</small>' : ''}
            <button class="buy-btn" data-id="${book.id}">В корзину</button>
        `;
        
        fotoContainer.appendChild(photoCard);
        txtContainer.appendChild(descCard);
    }
    
    updateButtons();
}

function updateButtons() {
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    if (prevBtn) {
        if (currentIndex === 0 || !currentBooks.length) {
            prevBtn.disabled = true;
            prevBtn.style.opacity = '0.5';
        } else {
            prevBtn.disabled = false;
            prevBtn.style.opacity = '1';
        }
    }
    
    if (nextBtn) {
        if (currentIndex + BOOKS_PER_SLIDE >= currentBooks.length || !currentBooks.length) {
            nextBtn.disabled = true;
            nextBtn.style.opacity = '0.5';
        } else {
            nextBtn.disabled = false;
            nextBtn.style.opacity = '1';
        }
    }
}

function nextSlide() {
    if (currentIndex + BOOKS_PER_SLIDE < currentBooks.length) {
        currentIndex++;
        renderSlider();
    }
}

function prevSlide() {
    if (currentIndex > 0) {
        currentIndex--;
        renderSlider();
    }
}

// ===== ИНИЦИАЛИЗАЦИЯ =====
async function init() {
    // Показываем локальные книги (категория "Все")
    currentBooks = [...localBooks];
    renderSlider();
    
    // Назначаем обработчики кнопок
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    
    // Назначаем обработчики фильтров
    const filterLinks = document.querySelectorAll('.rec-head ul a');
    filterLinks.forEach(link => {
        link.addEventListener('click', async (e) => {
            e.preventDefault();
            const category = link.textContent;
            await filterBooks(category);
        });
    });
    
    // Обработчик для корзины
    document.body.addEventListener('click', (e) => {
        if (e.target.classList.contains('buy-btn')) {
            const bookId = e.target.dataset.id;
            const book = currentBooks.find(b => b.id == bookId);
            if (book) {
                alert(`"${book.title}" добавлена в корзину! 🛒\nЦена: ${book.price}`);
            }
        }
    });
    
    // Устанавливаем активную кнопку "Все" при старте
    updateActiveFilterButton('Все');
}

// Запускаем всё после загрузки страницы
document.addEventListener('DOMContentLoaded', init);й