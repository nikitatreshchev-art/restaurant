document.addEventListener('DOMContentLoaded', function() {
    // Элементы меню
    const menuToggle = document.getElementById('menuToggle');
    const closeMenu = document.getElementById('closeMenu');
    const sidebar = document.getElementById('sidebar');
    const navLinks = document.querySelectorAll('.nav-link');
    const overlay = document.createElement('div');
    overlay.className = 'sidebar-overlay';
    document.body.appendChild(overlay);
    
    // Анимация открытия меню
    function openMenu() {
        sidebar.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Анимация кнопки меню
        menuToggle.style.transform = 'rotate(90deg)';
        menuToggle.style.color = '#990000';
        
        // Последовательная анимация пунктов меню
        animateMenuItems();
    }
    
    // Анимация закрытия меню
    function closeSidebar() {
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
        
        // Возвращаем кнопку в исходное состояние
        menuToggle.style.transform = 'rotate(0)';
        menuToggle.style.color = '#aa0000';
        
        // Сбрасываем анимацию пунктов меню
        resetMenuItems();
    }
    
    // Анимация пунктов меню
    function animateMenuItems() {
        const items = document.querySelectorAll('.nav-item');
        items.forEach((item, index) => {
            item.style.transitionDelay = `${0.1 + index * 0.05}s`;
        });
    }
    
    // Сброс анимации пунктов меню
    function resetMenuItems() {
        const items = document.querySelectorAll('.nav-item');
        items.forEach(item => {
            item.style.transitionDelay = '0s';
        });
    }
    
    // События для кнопок меню
    menuToggle.addEventListener('click', openMenu);
    closeMenu.addEventListener('click', closeSidebar);
    overlay.addEventListener('click', closeSidebar);
    
    // Анимация при наведении на пункты меню
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            const icon = this.querySelector('i');
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(5deg)';
            }
            
            // Эффект волны
            this.style.background = 'rgba(170, 0, 0, 0.08)';
        });
        
        link.addEventListener('mouseleave', function() {
            const icon = this.querySelector('i');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0)';
            }
            
            if (!this.classList.contains('active')) {
                this.style.background = '';
            }
        });
        
        // Эффект нажатия
        link.addEventListener('click', function(e) {
            if (!this.classList.contains('active')) {
                e.preventDefault();
                
                // Убираем активный класс со всех ссылок
                navLinks.forEach(l => l.classList.remove('active'));
                
                // Добавляем активный класс текущей ссылке
                this.classList.add('active');
                
                // Анимация нажатия
                this.style.transform = 'scale(0.98)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 150);
                
                // Закрываем меню на мобильных
                if (window.innerWidth <= 768) {
                    setTimeout(closeSidebar, 300);
                }
            }
        });
    });
    
    // Анимация для строк таблицы
    function animateTableRows() {
        const rows = document.querySelectorAll('.bookings-table tbody tr');
        rows.forEach((row, index) => {
            row.style.opacity = '0';
            row.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                row.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                row.style.opacity = '1';
                row.style.transform = 'translateY(0)';
            }, 100 + index * 100);
        });
    }
    
    // Анимация для выпадающих списков
    const statusSelects = document.querySelectorAll('.status-select');
    statusSelects.forEach(select => {
        select.addEventListener('focus', function() {
            this.style.transform = 'scale(1.02)';
            this.style.boxShadow = '0 0 0 3px rgba(170, 0, 0, 0.2)';
        });
        
        select.addEventListener('blur', function() {
            this.style.transform = 'scale(1)';
            this.style.boxShadow = 'none';
        });
        
        select.addEventListener('change', function() {
            // Анимация изменения
            this.style.transform = 'scale(0.98)';
            this.style.transition = 'transform 0.2s ease';
            
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    });
    
    // Анимация для кнопки "Больше"
    const moreBtn = document.querySelector('.more-btn');
    moreBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px) scale(1.05)';
        this.style.boxShadow = '0 8px 20px rgba(170, 0, 0, 0.3)';
    });
    
    moreBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
        this.style.boxShadow = 'none';
    });
    
    moreBtn.addEventListener('click', function() {
        // Анимация нажатия
        this.style.transform = 'scale(0.95)';
        this.style.transition = 'transform 0.2s ease, background-color 0.3s ease';
        this.style.backgroundColor = '#8a0000';
        
        setTimeout(() => {
            this.style.transform = 'scale(1)';
            this.style.backgroundColor = '#aa0000';
        }, 200);
        
        // Имитация загрузки новых данных
        this.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Загрузка...';
        this.disabled = true;
        
        setTimeout(() => {
            this.innerHTML = 'Больше';
            this.disabled = false;
            
            // Добавляем новую строку в таблицу (пример)
            const tbody = document.querySelector('.bookings-table tbody');
            const newRow = document.createElement('tr');
            newRow.style.opacity = '0';
            newRow.innerHTML = `
                <td>Новый клиент</td>
                <td>+7 (XXX) XXX-XX-XX</td>
                <td>${new Date().toLocaleDateString()} 19:00</td>
                <td>4</td>
                <td>
                    <select class="status-select">
                        <option value="new" selected>Новое</option>
                        <option value="cancelled">Отменено</option>
                        <option value="completed">Посещение состоялось</option>
                    </select>
                </td>
            `;
            tbody.appendChild(newRow);
            
            // Анимация появления новой строки
            setTimeout(() => {
                newRow.style.transition = 'opacity 0.6s ease';
                newRow.style.opacity = '1';
                
                // Добавляем анимацию для нового select
                const newSelect = newRow.querySelector('.status-select');
                newSelect.addEventListener('focus', function() {
                    this.style.transform = 'scale(1.02)';
                    this.style.boxShadow = '0 0 0 3px rgba(170, 0, 0, 0.2)';
                });
                
                newSelect.addEventListener('blur', function() {
                    this.style.transform = 'scale(1)';
                    this.style.boxShadow = 'none';
                });
            }, 50);
        }, 1500);
    });
    
    // Закрытие меню при нажатии ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && sidebar.classList.contains('active')) {
            closeSidebar();
        }
    });
    
    // Инициализация анимаций
    setTimeout(() => {
        animateTableRows();
    }, 300);
    
    // Параллакс эффект для меню при скролле
    window.addEventListener('scroll', function() {
        if (sidebar.classList.contains('active')) {
            const scrolled = window.pageYOffset;
            sidebar.style.transform = `translateX(${scrolled * 0.05}px)`;
        }
    });
});