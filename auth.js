// Переключение между формами входа и регистрации
const toggleBtns = document.querySelectorAll('.toggle-btn');
const forms = document.querySelectorAll('.form');
const switchLinks = document.querySelectorAll('.switch-link');

// Функция переключения формы
function switchForm(formId) {
    // Обновляем активную кнопку
    toggleBtns.forEach(btn => {
        if (btn.dataset.form === formId) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    // Показываем нужную форму
    forms.forEach(form => {
        if (form.id === `${formId}-form`) {
            form.classList.add('active');
        } else {
            form.classList.remove('active');
        }
    });
}

// Обработчики для кнопок переключения
toggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const formId = btn.dataset.form;
        switchForm(formId);
    });
});

// Обработчики для ссылок внутри форм
switchLinks.forEach(link => {
    link.addEventListener('click', () => {
        const formId = link.dataset.form;
        switchForm(formId);
    });
});

// Обработка отправки формы входа
const loginForm = document.getElementById('login');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = loginForm.querySelector('input[type="email"]').value;
        const password = loginForm.querySelector('input[type="password"]').value;
        
        if (!email || !password) {
            showMessage('Пожалуйста, заполните все поля', 'error');
            return;
        }
        
        // Здесь будет логика авторизации
        console.log('Вход:', { email, password });
        showMessage('Успешный вход! Перенаправление...', 'success');
        
        // setTimeout(() => {
        //     window.location.href = 'index.html';
        // }, 1500);
    });
}

// Обработка отправки формы регистрации
const registerForm = document.getElementById('register');
if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = registerForm.querySelector('input[type="text"]').value;
        const email = registerForm.querySelector('input[type="email"]').value;
        const password = registerForm.querySelectorAll('input[type="password"]')[0].value;
        const confirmPassword = registerForm.querySelectorAll('input[type="password"]')[1].value;
        
        if (!name || !email || !password || !confirmPassword) {
            showMessage('Пожалуйста, заполните все поля', 'error');
            return;
        }
        
        if (password !== confirmPassword) {
            showMessage('Пароли не совпадают', 'error');
            return;
        }
        
        if (password.length < 6) {
            showMessage('Пароль должен содержать минимум 6 символов', 'error');
            return;
        }
        
        // Здесь будет логика регистрации
        console.log('Регистрация:', { name, email, password });
        showMessage('Регистрация успешна! Теперь войдите в аккаунт.', 'success');
        
        // Переключаем на форму входа через 2 секунды
        setTimeout(() => {
            switchForm('login');
            registerForm.reset();
        }, 2000);
    });
}

// Функция для показа сообщений
function showMessage(message, type) {
    // Удаляем предыдущие сообщения
    const existingMsg = document.querySelector('.auth-message');
    if (existingMsg) existingMsg.remove();
    
    const msgDiv = document.createElement('div');
    msgDiv.className = `auth-message auth-message-${type}`;
    msgDiv.textContent = message;
    
    msgDiv.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        padding: 12px 24px;
        border-radius: 10px;
        font-size: 14px;
        font-weight: 500;
        z-index: 1000;
        animation: slideDown 0.3s ease;
        background: ${type === 'success' ? 'rgba(40, 167, 69, 0.9)' : 'rgba(220, 53, 69, 0.9)'};
        color: white;
        backdrop-filter: blur(5px);
    `;
    
    document.body.appendChild(msgDiv);
    
    setTimeout(() => {
        msgDiv.style.opacity = '0';
        setTimeout(() => msgDiv.remove(), 300);
    }, 3000);
}

// Добавляем анимацию для сообщений
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
    }
`;
document.head.appendChild(style);