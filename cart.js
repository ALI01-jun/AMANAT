// ===== КОРЗИНА =====

// Ключ для localStorage
const CART_KEY = 'amanat_cart';

// Промокоды
const promoCodes = {
    'AMANAT10': 10,
    'BOOKLOVER': 15,
    'WELCOME': 5
};

let currentPromo = null;
let currentDiscount = 0;

// Получить корзину из localStorage
function getCart() {
    const cart = localStorage.getItem(CART_KEY);
    return cart ? JSON.parse(cart) : [];
}

// Сохранить корзину
function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

// Добавить товар в корзину
function addToCart(book) {
    const cart = getCart();
    const existingItem = cart.find(item => item.id === book.id);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: book.id,
            title: book.title,
            author: book.author,
            price: parseInt(book.price),
            image: book.image,
            quantity: 1
        });
    }
    
    saveCart(cart);
    updateCartDisplay();
}

// Удалить товар из корзины
function removeFromCart(id) {
    let cart = getCart();
    cart = cart.filter(item => item.id !== id);
    saveCart(cart);
    updateCartDisplay();
}

// Обновить количество
function updateQuantity(id, newQuantity) {
    const cart = getCart();
    const item = cart.find(item => item.id === id);
    
    if (item) {
        if (newQuantity <= 0) {
            removeFromCart(id);
        } else {
            item.quantity = newQuantity;
            saveCart(cart);
            updateCartDisplay();
        }
    }
}

// Подсчитать итого
function calculateTotal() {
    const cart = getCart();
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const discount = currentDiscount ? (subtotal * currentDiscount / 100) : 0;
    const total = subtotal - discount;
    
    return { subtotal, discount, total, count: cart.reduce((sum, item) => sum + item.quantity, 0) };
}

// Отобразить корзину
function updateCartDisplay() {
    const cart = getCart();
    const container = document.getElementById('cart-items-list');
    const totalCountSpan = document.getElementById('total-count');
    const totalPriceSpan = document.getElementById('total-price');
    const discountSpan = document.getElementById('discount');
    
    if (!container) return;
    
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="cart-empty">
                <div class="empty-cart-icon"></div>
                <h3>Корзина пуста</h3>
                <p>Добавьте книги из каталога, чтобы оформить заказ</p>
                <button class="continue-shopping" onclick="window.location.href='index.html'">Перейти к покупкам</button>
            </div>
        `;
        if (totalCountSpan) totalCountSpan.textContent = '0 шт.';
        if (totalPriceSpan) totalPriceSpan.textContent = '0 ₽';
        if (discountSpan) discountSpan.textContent = '0 ₽';
        return;
    }
    
    container.innerHTML = cart.map(item => `
        <div class="cart-item" data-id="${item.id}">
            <div class="cart-item-info">
                <img src="${item.image || 'https://via.placeholder.com/60x90/FADFE6/333?text=Книга'}" alt="${item.title}" onerror="this.src='https://via.placeholder.com/60x90/FADFE6/333?text=Книга'">
                <div class="cart-item-details">
                    <h4>${item.title.length > 40 ? item.title.slice(0, 37) + '...' : item.title}</h4>
                    <p>${item.author}</p>
                </div>
            </div>
            <div class="cart-item-price">${item.price} ₽</div>
            <div class="cart-item-quantity">
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">−</button>
                <span>${item.quantity}</span>
                <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
            </div>
            <div class="cart-item-total">${item.price * item.quantity} ₽</div>
            <button class="remove-item" onclick="removeFromCart(${item.id})">🗑️</button>
        </div>
    `).join('');
    
    const totals = calculateTotal();
    if (totalCountSpan) totalCountSpan.textContent = `${totals.count} шт.`;
    if (totalPriceSpan) totalPriceSpan.textContent = `${totals.total} ₽`;
    if (discountSpan) discountSpan.textContent = `${totals.discount} ₽`;
    
    // Обновляем строку "Товары (0)"
    const summaryRow = document.querySelector('.summary-row:first-child span:first-child');
    if (summaryRow) {
        summaryRow.textContent = `Товары (${totals.count})`;
    }
}

// Применить промокод
function applyPromo() {
    const input = document.getElementById('promo-input');
    const code = input.value.toUpperCase();
    
    if (promoCodes[code]) {
        currentDiscount = promoCodes[code];
        currentPromo = code;
        updateCartDisplay();
        alert(`Промокод применён! Скидка ${currentDiscount}%`);
        input.value = '';
    } else {
        alert('Неверный промокод');
    }
}

// Оформить заказ
function checkout() {
    const cart = getCart();
    if (cart.length === 0) {
        alert('Корзина пуста! Добавьте книги для оформления заказа.');
        return;
    }
    
    const totals = calculateTotal();
    alert(`🎉 Заказ оформлен!\n\nСумма к оплате: ${totals.total} ₽\n\nСпасибо за покупку в AMANAT!`);
    
    // Очищаем корзину
    localStorage.removeItem(CART_KEY);
    currentPromo = null;
    currentDiscount = 0;
    updateCartDisplay();
}

// Инициализация страницы корзины
document.addEventListener('DOMContentLoaded', () => {
    updateCartDisplay();
    
    const applyBtn = document.getElementById('apply-promo');
    if (applyBtn) {
        applyBtn.addEventListener('click', applyPromo);
    }
    
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', checkout);
    }
});