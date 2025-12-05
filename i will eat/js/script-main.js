document.addEventListener('DOMContentLoaded', function() {
    // ============ ИНИЦИАЛИЗАЦИЯ СТРАНИЦЫ ============
    
    // Убираем класс preload для включения анимаций
    document.body.classList.remove('preload');
    
    // Функция для запуска анимаций
    function initAnimations() {
        // Помечаем элементы для анимации
        const animatedElements = document.querySelectorAll('.fade-in-down, .fade-in-up, .fade-in-right');
        
        // Устанавливаем начальные стили
        animatedElements.forEach(element => {
            element.style.willChange = 'opacity, transform';
        });
        
        // Небольшая задержка для гарантии отображения DOM
        setTimeout(() => {
            // Запускаем анимации
            animatedElements.forEach(element => {
                element.classList.add('animate');
            });
            
            // Показываем страницу
            document.body.classList.add('loaded');
            
            // Убираем will-change после анимации
            setTimeout(() => {
                animatedElements.forEach(element => {
                    element.style.willChange = 'auto';
                });
            }, 1000);
        }, 50);
    }
    
    // Запускаем анимации
    initAnimations();
    
    // ============ СЛАЙДЕР ============
    const slider = document.querySelector('.slider');
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    
    let currentSlide = 0;
    const totalSlides = slides.length;
    let slideInterval;
    
    // Инициализация слайдера с задержкой после анимаций
    function initSlider() {
        // Устанавливаем начальное состояние слайдов
        slides.forEach((slide, index) => {
            slide.style.transition = 'opacity 0.5s ease';
            if (index === 0) {
                slide.style.opacity = '1';
            } else {
                slide.style.opacity = '0.5';
            }
        });
        
        // Функция для перехода к конкретному слайду
        function goToSlide(slideIndex) {
            currentSlide = slideIndex;
            const offset = -currentSlide * 25; // 25% для каждого слайда
            slider.style.transform = `translateX(${offset}%)`;
            
            // Обновляем активные точки
            dots.forEach(dot => dot.classList.remove('active'));
            dots[currentSlide].classList.add('active');
            
            // Обновляем прозрачность слайдов
            slides.forEach((slide, index) => {
                if (index === currentSlide) {
                    slide.style.opacity = '1';
                    slide.classList.add('active');
                } else {
                    slide.style.opacity = '0.5';
                    slide.classList.remove('active');
                }
            });
        }
        
        // Функция для следующего слайда
        function nextSlide() {
            currentSlide = (currentSlide + 1) % totalSlides;
            goToSlide(currentSlide);
        }
        
        // Функция для предыдущего слайда
        function prevSlide() {
            currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
            goToSlide(currentSlide);
        }
        
        // Запуск автоматической смены слайдов
        function startSlider() {
            slideInterval = setInterval(nextSlide, 3000);
        }
        
        // Остановка автоматической смены при взаимодействии
        function stopSlider() {
            clearInterval(slideInterval);
        }
        
        // Обработчики событий для кнопок
        nextBtn.addEventListener('click', function() {
            stopSlider();
            nextSlide();
            startSlider();
        });
        
        prevBtn.addEventListener('click', function() {
            stopSlider();
            prevSlide();
            startSlider();
        });
        
        // Обработчики событий для точек
        dots.forEach(dot => {
            dot.addEventListener('click', function() {
                stopSlider();
                const slideIndex = parseInt(this.getAttribute('data-slide'));
                goToSlide(slideIndex);
                startSlider();
            });
        });
        
        // Остановка слайдера при наведении мыши
        const sliderContainer = document.querySelector('.slider-container');
        sliderContainer.addEventListener('mouseenter', stopSlider);
        sliderContainer.addEventListener('mouseleave', startSlider);
        
        // Запуск слайдера с небольшой задержкой
        setTimeout(() => {
            startSlider();
        }, 1000);
        
        // Анимация для точек слайдера
        dots.forEach(dot => {
            dot.addEventListener('mouseenter', function() {
                if (!this.classList.contains('active')) {
                    this.style.transform = 'scale(1.3)';
                    this.style.transition = 'transform 0.2s ease';
                }
            });
            
            dot.addEventListener('mouseleave', function() {
                if (!this.classList.contains('active')) {
                    this.style.transform = 'scale(1)';
                }
            });
        });
        
        // Анимация для кнопок слайдера
        const sliderButtons = document.querySelectorAll('.slider-btn');
        sliderButtons.forEach(btn => {
            btn.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-50%) scale(1.15)';
            });
            
            btn.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(-50%) scale(1)';
            });
        });
    }
    
    // Инициализация слайдера с задержкой
    setTimeout(initSlider, 500);
    
    // ============ ДОПОЛНИТЕЛЬНЫЕ АНИМАЦИИ ============
    
    // Анимация при наведении на блоки поиска (с задержкой)
    setTimeout(() => {
        const searchBlocks = document.querySelectorAll('.search-block');
        searchBlocks.forEach(block => {
            block.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-5px)';
                this.style.transition = 'transform 0.3s ease, background-color 0.3s ease';
                this.style.boxShadow = '0 6px 15px rgba(0, 0, 0, 0.15)';
            });
            
            block.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
                this.style.boxShadow = 'none';
            });
        });
        
        // Анимация для ссылок в шапке
        const headerLinks = document.querySelectorAll('.nav-links a, .auth-links a');
        headerLinks.forEach(link => {
            link.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-2px)';
                this.style.transition = 'transform 0.2s ease, opacity 0.3s ease';
            });
            
            link.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
            });
        });
    }, 1000);
});