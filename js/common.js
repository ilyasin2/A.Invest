document.addEventListener('DOMContentLoaded', function () {
    const modalOverlay = document.querySelector('.modal-overlay');
    const modalForm = document.querySelector('.modal-form');
    const contactForm = document.querySelector('.contactForm');
    const successPopup = document.querySelector('.popup-success');
    const closeSuccessBtn = document.querySelector('.btn-close-popup');
    const openModalBtn = document.querySelectorAll('.open-modal-btn');

    // Проверка элементов
    if (!openModalBtn.length || !modalOverlay || !modalForm || !contactForm || !successPopup || !closeSuccessBtn) {
        console.error('Ошибка: один из элементов не найден');
        return;
    }

    // Добавляем обработчик на КАЖДУЮ кнопку
    openModalBtn.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            modalOverlay.style.display = 'flex';
            modalForm.style.display = 'flex';
        });
    });

    // Закрытие попапа успеха
    closeSuccessBtn.addEventListener('click', () => {
        successPopup.style.display = 'none';
        modalOverlay.style.display = 'none';
        modalForm.style.display = 'none';
        contactForm.reset();
        clearErrors();
    });

    // Закрытие по клику на оверлей
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            modalOverlay.style.display = 'none';
            modalForm.style.display = 'none';
            successPopup.style.display = 'none';
            contactForm.reset();
            clearErrors();
        }
    });


    //маска телефона
    $('.phone-input').mask('+7(999)999-99-99');

    // Валидация и отправка формы
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        if (validateForm()) {
            const formData = {
                name: document.querySelector('.name-input').value.trim(),
                phone: document.querySelector('.phone-input').value,
                email: document.querySelector('.email-input').value.trim(),
                submittedAt: new Date().toISOString()
            };
            const loader = document.querySelector('.lds-ripple-wrap');
            loader.style.display = 'flex';

            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                });

                if (response.ok) {
                    modalForm.style.display = 'none';
                    modalOverlay.style.display = 'flex';
                    successPopup.style.display = 'block';
                    loader.style.display = 'none';
                    contactForm.reset();
                    clearErrors();
                } else {
                    alert('Ошибка: ' + response.status);
                }
            } catch (error) {
                loader.style.display = 'none';
                console.error('Ошибка отправки:', error);
                alert('Не удалось отправить. Проверьте интернет.');
            }
        }
    });

    // ✅ Валидация
    function validateForm() {
        clearErrors();
        let isValid = true;

        const nameInput = document.querySelector('.name-input');
        const phoneInput = document.querySelector('.phone-input');
        const emailInput = document.querySelector('.email-input');

        const nameError = nameInput.closest('.form-group').querySelector('.error-message');
        const phoneError = phoneInput.closest('.form-group').querySelector('.error-message');
        const emailError = emailInput.closest('.form-group').querySelector('.error-message');

        // Валидация ФИО
        if (!nameInput.value.trim()) {
            nameError.textContent = 'ФИО обязательно';
            nameError.style.display = 'block';
            nameInput.classList.add('invalid');
            isValid = false;
        } else if (!/^[А-Яа-яЁё\s-]+$/.test(nameInput.value.trim())) {
            nameError.textContent = 'Только русские буквы';
            nameError.style.display = 'block';
            nameInput.classList.add('invalid');
            isValid = false;
        } else {
            nameError.style.display = 'none';
            nameInput.classList.remove('invalid');
        }

        // Валидация телефона
        const phoneDigits = phoneInput.value.replace(/\D/g, '');
        if (phoneDigits.length < 11) {
            phoneError.textContent = 'Введите корректный номер';
            phoneError.style.display = 'block';
            phoneInput.classList.add('invalid');
            isValid = false;
        } else {
            phoneError.style.display = 'none';
            phoneInput.classList.remove('invalid');
        }

        // Валидация email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailInput.value.trim()) {
            emailError.textContent = 'Email обязателен';
            emailError.style.display = 'block';
            emailInput.classList.add('invalid');
            isValid = false;
        } else if (!emailRegex.test(emailInput.value.trim())) {
            emailError.textContent = 'Некорректный email';
            emailError.style.display = 'block';
            emailInput.classList.add('invalid');
            isValid = false;
        } else {
            emailError.style.display = 'none';
            emailInput.classList.remove('invalid');
        }

        return isValid;
    }

    // ✅ Очистка ошибок
    function clearErrors() {
        document.querySelectorAll('.contactForm .form-group').forEach(group => {
            const errorDiv = group.querySelector('.error-message');
            const input = group.querySelector('input');
            if (errorDiv) errorDiv.style.display = 'none';
            if (input) input.classList.remove('invalid');
        });
    }

    // ✅ Умная валидация при вводе
    document.querySelectorAll('.contactForm input').forEach(input => {
        input.addEventListener('input', function () {
            const errorDiv = this.closest('.form-group').querySelector('.error-message');
            if (errorDiv) errorDiv.style.display = 'none';
            this.classList.remove('invalid');
        });
    });


//кнопка наверх
    const scrollToTopBtn = document.querySelector('.scroll-to-top');
    const scrollThreshold = 300; // Пиксели, после которых показываем кнопку


// Плавный скролл наверх
    scrollToTopBtn.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

// Показываем/скрываем кнопку при скролле
    window.addEventListener('scroll', function () {
        if (window.pageYOffset > scrollThreshold) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    });

// Проверяем позицию при загрузке
    if (window.pageYOffset > scrollThreshold) {
        scrollToTopBtn.classList.add('show');
    }


    // //плавный скролл до якорных ссылок
    // $(document).on('click', 'a[href^="#"]', function (event) {
    //     event.preventDefault();
    //
    //     $('html, body').animate({
    //         scrollTop: $($.attr(this, 'href')).offset().top
    //     }, 1000);
    //     window.history.pushState({}, '', this.href);
    // });
    //

//
// //плавная прокрутка ссылок
//     document.querySelectorAll('a[href^="#"]').forEach(anchor => {
//         anchor.addEventListener('click', function (e) {
//             e.preventDefault();
//             document.querySelector(this.getAttribute('href')).scrollIntoView({behavior: 'smooth'});
//         });
//     });

    // wow.js
    new WOW({
        animateClass: 'animate__animated',
        offset: 0,
        mobile: true,
        live: true
    }).init();

});