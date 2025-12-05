document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registrationForm');
    const submitBtn = document.getElementById('submitBtn');
    
    // Все поля формы
    const loginInput = document.getElementById('login');
    const fullnameInput = document.getElementById('fullname');
    const phoneInput = document.getElementById('phone');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    
    // Элементы для сообщений об ошибках
    const loginError = document.getElementById('login-error');
    const fullnameError = document.getElementById('fullname-error');
    const emailError = document.getElementById('email-error');
    const phoneError = document.getElementById('phone-error');
    const passwordError = document.getElementById('password-error');
    
    // Функция для проверки логина
    function validateLogin() {
        const login = loginInput.value.trim();
        if (login.length < 3) {
            showError(loginInput, loginError, 'Логин должен содержать минимум 3 символа');
            return false;
        }
        if (login.length > 20) {
            showError(loginInput, loginError, 'Логин не должен превышать 20 символов');
            return false;
        }
        hideError(loginInput, loginError);
        return true;
    }
    
    // Функция для проверки ФИО
    function validateFullname() {
        const fullname = fullnameInput.value.trim();
        if (fullname.length < 2) {
            showError(fullnameInput, fullnameError, 'Введите фамилию и имя');
            return false;
        }
        if (!fullname.includes(' ')) {
            showError(fullnameInput, fullnameError, 'Введите фамилию и имя через пробел');
            return false;
        }
        hideError(fullnameInput, fullnameError);
        return true;
    }
    
    // Функция для проверки телефона
    function validatePhone() {
        const phone = phoneInput.value.trim();
        const phoneRegex = /^\+7\s?\(?\d{3}\)?\s?\d{3}[-]?\d{2}[-]?\d{2}$/;
        
        if (!phoneRegex.test(phone)) {
            showError(phoneInput, phoneError, 'Введите телефон в формате: +7 (XXX) XXX-XX-XX');
            return false;
        }
        hideError(phoneInput, phoneError);
        return true;
    }
    
    // Функция для проверки email
    function validateEmail() {
        const email = emailInput.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!emailRegex.test(email)) {
            showError(emailInput, emailError, 'Введите корректный email адрес');
            return false;
        }
        hideError(emailInput, emailError);
        return true;
    }
    
    // Функция для проверки пароля
    function validatePassword() {
        const password = passwordInput.value;
        if (password.length < 6) {
            showError(passwordInput, passwordError, 'Пароль должен содержать минимум 6 символов');
            return false;
        }
        hideError(passwordInput, passwordError);
        return true;
    }
    
    // Показать ошибку
    function showError(input, errorElement, message) {
        input.classList.add('error');
        input.classList.remove('valid');
        errorElement.textContent = message;
        errorElement.classList.add('active');
        
        // Анимация подсветки ошибки
        input.style.animation = 'none';
        setTimeout(() => {
            input.style.animation = 'shakeError 0.5s ease';
        }, 10);
    }
    
    // Скрыть ошибку
    function hideError(input, errorElement) {
        input.classList.remove('error');
        input.classList.add('valid');
        errorElement.classList.remove('active');
        errorElement.textContent = '';
    }
    
    // Валидация всей формы
    function validateForm() {
        const isLoginValid = validateLogin();
        const isFullnameValid = validateFullname();
        const isPhoneValid = validatePhone();
        const isEmailValid = validateEmail();
        const isPasswordValid = validatePassword();
        
        return isLoginValid && isFullnameValid && isPhoneValid && 
               isEmailValid && isPasswordValid;
    }
    
    // Анимация нажатия кнопки
    function animateButtonClick() {
        submitBtn.classList.remove('success');
        submitBtn.classList.add('loading');
        
        // Симулируем отправку формы
        setTimeout(() => {
            submitBtn.classList.remove('loading');
            
            if (validateForm()) {
                // Успешная отправка
                submitBtn.classList.add('success');
                submitBtn.textContent = 'Успешно!';
                
                // Сброс через 2 секунды
                setTimeout(() => {
                    submitBtn.classList.remove('success');
                    submitBtn.textContent = 'Зарегистрироваться';
                    form.reset();
                    
                    // Сброс стилей полей
                    const inputs = form.querySelectorAll('.form-input');
                    inputs.forEach(input => {
                        input.classList.remove('valid', 'error');
                    });
                    
                    const errorMessages = form.querySelectorAll('.error-message');
                    errorMessages.forEach(error => {
                        error.classList.remove('active');
                        error.textContent = '';
                    });
                }, 2000);
            } else {
                // Ошибка валидации
                submitBtn.style.animation = 'shakeError 0.5s ease';
                setTimeout(() => {
                    submitBtn.style.animation = '';
                }, 500);
            }
        }, 1000);
    }
    
    // Обработчик отправки формы
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        animateButtonClick();
    });
    
    // Реальная валидация при вводе
    loginInput.addEventListener('input', validateLogin);
    loginInput.addEventListener('blur', validateLogin);
    
    fullnameInput.addEventListener('input', validateFullname);
    fullnameInput.addEventListener('blur', validateFullname);
    
    phoneInput.addEventListener('input', function(e) {
        // Маска для телефона
        let value = e.target.value.replace(/\D/g, '');
        if (value.startsWith('7') || value.startsWith('8')) {
            value = value.substring(1);
        }
        
        let formattedValue = '+7';
        if (value.length > 0) {
            formattedValue += ' (' + value.substring(0, 3);
        }
        if (value.length > 3) {
            formattedValue += ') ' + value.substring(3, 6);
        }
        if (value.length > 6) {
            formattedValue += '-' + value.substring(6, 8);
        }
        if (value.length > 8) {
            formattedValue += '-' + value.substring(8, 10);
        }
        
        e.target.value = formattedValue;
        validatePhone();
    });
    
    phoneInput.addEventListener('blur', validatePhone);
    
    emailInput.addEventListener('input', validateEmail);
    emailInput.addEventListener('blur', validateEmail);
    
    passwordInput.addEventListener('input', validatePassword);
    passwordInput.addEventListener('blur', validatePassword);
    
    // Анимация при фокусе
    const inputs = form.querySelectorAll('.form-input');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.style.transition = 'all 0.3s ease';
        });
    });
    
    // Анимация кнопки при наведении
    submitBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px) scale(1.02)';
        this.style.boxShadow = '0 6px 20px rgba(170, 0, 0, 0.4)';
    });
    
    submitBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
        this.style.boxShadow = '0 4px 15px rgba(170, 0, 0, 0.3)';
    });
});