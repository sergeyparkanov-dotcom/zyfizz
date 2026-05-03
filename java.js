(function() {
    // ========== ПЛАВНАЯ ПРОКРУТКА ==========
    const allLinks = document.querySelectorAll('a[href^="#"]');
    
    allLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId && targetId !== '#') {
                const targetSection = document.querySelector(targetId);
                if (targetSection) {
                    e.preventDefault();
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

    // ========== ФОРМА В БАННЕРЕ ==========
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const comment = document.getElementById('comment').value.trim();

            if (!name || !email || !comment) {
                showMessage(formMessage, 'Пожалуйста, заполните все поля', 'error');
                return;
            }

            if (!isValidEmail(email)) {
                showMessage(formMessage, 'Введите корректный E-mail', 'error');
                return;
            }

            showMessage(formMessage, `Спасибо, ${name}! Мы свяжемся с вами ✨`, 'success');
            contactForm.reset();
            
            setTimeout(() => {
                formMessage.innerHTML = '';
            }, 5000);
        });
    }

    function showMessage(container, text, type) {
        container.innerHTML = text;
        container.className = 'form-message ' + type;
        setTimeout(() => {
            if (container.innerHTML === text) {
                container.innerHTML = '';
                container.className = 'form-message';
            }
        }, 4000);
    }

    function isValidEmail(email) {
        return /^[^\s@]+@([^\s@.,]+\.)+[^\s@.,]{2,}$/.test(email);
    }

    // ========== ПОДДЕРЖКА КАРТИНОК ==========
    const allImages = document.querySelectorAll('img');
    
    allImages.forEach(img => {
        img.addEventListener('error', function() {
            const src = this.getAttribute('src') || '';
            if (src.includes('fresh')) this.src = 'img/fresh_banka.png';
            else if (src.includes('cosmic')) this.src = 'img/cosmic_banka.png';
            else if (src.includes('solar')) this.src = 'img/solar_banka.png';
            else if (src.includes('logotip.png')) this.src = 'img/logotip2.png';
            else if (src.includes('kartinka1')) this.src = 'img/kartinka2.png';
            else if (src.includes('kartinka2')) this.src = 'img/kartinka1.png';
        });
    });

    console.log('🍋 ZYfizz — затемнение убрано, фото увеличено, кнопки прозрачные! ✅');
})();