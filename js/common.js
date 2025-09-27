document.addEventListener('DOMContentLoaded', function () {
    const modalOverlay = document.querySelector('.modal-overlay');
    const contactForm = document.querySelector('.contactForm');
    const registrationForm = document.querySelector('.registrationForm');
    const successPopup = document.querySelector('.popup-success');
    const closeSuccessBtn = document.querySelector('.btn-close-popup');
    const openModalBtns = document.querySelectorAll('.open-modal-btn');

    // Проверка элементов
    if (!openModalBtns.length || !modalOverlay || !contactForm || !registrationForm || !successPopup || !closeSuccessBtn) {
        console.error('Ошибка: один из элементов не найден');
        return;
    }

    // Обработчик для всех кнопок
    openModalBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const formType = btn.getAttribute('data-form');

            // Скрываем все формы
            document.querySelectorAll('.modal-form').forEach(form => {
                form.style.display = 'none';
            });

            // Показываем нужную форму
            if (formType === 'call') {
                document.querySelector('.call-form').style.display = 'flex';
            } else if (formType === 'vacancy') {
                document.querySelector('.vacancy-form').style.display = 'flex';
            }

            modalOverlay.style.display = 'flex';
        });
    });


    // Закрытие по клику на оверлей
    modalOverlay.addEventListener('click', (e) => {
        // Если клик был по оверлею (а не по модалке)
        if (e.target === modalOverlay) {
            modalOverlay.style.display = 'none';
            document.querySelector('.call-form').style.display = 'none';
            document.querySelector('.vacancy-form').style.display = 'none';
            successPopup.style.display = 'none';
            contactForm.reset();
            registrationForm.reset();
            clearErrors();
        }
    });


    // Закрытие попапа успеха
    closeSuccessBtn.addEventListener('click', () => {
        successPopup.style.display = 'none';
        modalOverlay.style.display = 'none';
        contactForm.reset();
        registrationForm.reset();
        clearErrors();
    });


    //Маска телефона
    $('.phone-input').mask('+7(999)999-99-99');


    // Валидация и отправка формы "Заказать звонок"
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        if (validateForm(contactForm)) {
            const formData = {
                name: contactForm.querySelector('.name-input').value.trim(),
                phone: contactForm.querySelector('.phone-input').value,
                email: contactForm.querySelector('.email-input').value.trim(),
                submittedAt: new Date().toISOString()
            };

            const loader = document.querySelector('.lds-ripple-wrap');
            loader.style.display = 'flex';

            try {
                // Убраны пробелы в URL
                const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(formData)
                });

                if (response.ok) {
                    modalOverlay.style.display = 'flex';
                    document.querySelector('.call-form').style.display = 'none';
                    successPopup.style.display = 'block';
                    loader.style.display = 'none';
                    contactForm.reset();
                    clearErrors();
                } else {
                    alert('Ошибка: ' + response.status);
                }
            } catch (error) {
                loader.style.display = 'none';
                alert('Не удалось отправить.');
            }
        }
    });


    // Валидация и отправка формы "Откликнуться на вакансию"
    // Обработчик изменения файла
    const fileInput = document.getElementById('resumeInput');
    const uploadLabel = document.querySelector('.upload-label');
    const resumeFormatHint = document.querySelector('.form-resume-text');
    const resumeError = document.getElementById('resumeError');
    const allowedExtensions = ['.doc', '.docx', '.pdf'];
    const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 МБ

    if (fileInput && uploadLabel) {
        fileInput.addEventListener('change', function () {
            if (this.files.length > 0) {
                const file = this.files[0];
                const fileName = file.name;
                const fileExtension = fileName.slice(fileName.lastIndexOf('.')).toLowerCase();

                // Проверка расширения
                if (!allowedExtensions.includes(fileExtension)) {
                    resumeError.textContent = 'Разрешены только .doc, .docx или .pdf';
                    resumeError.style.display = 'block';
                    uploadLabel.textContent = 'Загрузить резюме';
                    this.value = ''; // Очистить выбор
                    if (resumeFormatHint) resumeFormatHint.style.display = 'block';
                    return;
                }

                // Проверка размера
                if (file.size > MAX_FILE_SIZE) {
                    resumeError.textContent = 'Файл слишком большой. Максимум 5 МБ.';
                    resumeError.style.display = 'block';
                    uploadLabel.textContent = 'Загрузить резюме';
                    this.value = '';
                    if (resumeFormatHint) resumeFormatHint.style.display = 'block';
                    return;
                }

                uploadLabel.textContent = fileName;
                if (resumeFormatHint) resumeFormatHint.style.display = 'none';
                if (resumeError) resumeError.style.display = 'none';

            } else {
                uploadLabel.textContent = 'Загрузить резюме';
                if (resumeFormatHint) resumeFormatHint.style.display = 'block';
            }
        });
    }

    // Валидация и отправка формы
    registrationForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        let isValid = true;

        // Проверка файла
        if (!fileInput || !fileInput.files.length) {
            if (resumeError) {
                resumeError.textContent = 'Пожалуйста, прикрепите резюме';
                resumeError.style.display = 'block';
            }
            isValid = false;
        } else {
            const file = fileInput.files[0];
            const fileExtension = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();

            // Повторная проверка расширения и размера
            if (!allowedExtensions.includes(fileExtension)) {
                resumeError.textContent = 'Разрешены только .doc, .docx или .pdf';
                resumeError.style.display = 'block';
                isValid = false;
            } else if (file.size > MAX_FILE_SIZE) {
                resumeError.textContent = 'Файл слишком большой. Максимум 5 МБ.';
                resumeError.style.display = 'block';
                isValid = false;
            } else {
                if (resumeError) resumeError.style.display = 'none';
            }
        }

        // Проверка остальных полей
        if (validateForm(registrationForm) && isValid) {
            const formData = new FormData(registrationForm);
            formData.append('submittedAt', new Date().toISOString());

            const loader = document.querySelector('.lds-ripple-wrap');
            if (loader) loader.style.display = 'flex';

            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
                    method: 'POST',
                    body: formData
                });

                if (response.ok) {
                    modalOverlay.style.display = 'flex';
                    document.querySelector('.vacancy-form').style.display = 'none';
                    successPopup.style.display = 'block';
                    if (loader) loader.style.display = 'none';

                    // Сброс формы
                    registrationForm.reset();
                    clearErrors();

                    // Сбросим текст и подсказку
                    if (uploadLabel) uploadLabel.textContent = 'Загрузить резюме';
                    if (resumeFormatHint) resumeFormatHint.style.display = 'block';
                    if (resumeError) resumeError.style.display = 'none'; // важно!
                } else {
                    alert('Ошибка: ' + response.status);
                }
            } catch (error) {
                if (loader) loader.style.display = 'none';
                alert('Не удалось отправить.');
            }
        }
    });

    // Валидация
    function validateForm(form) {
        clearErrors();
        let isValid = true;

        const nameInput = form.querySelector('.name-input');
        const phoneInput = form.querySelector('.phone-input');
        const emailInput = form.querySelector('.email-input');

        const nameError = nameInput.closest('.form-group')?.querySelector('.error-message');
        const phoneError = phoneInput.closest('.form-group')?.querySelector('.error-message');
        const emailError = emailInput.closest('.form-group')?.querySelector('.error-message');

        // Валидация ФИО
        if (!nameInput.value.trim()) {
            if (nameError) {
                nameError.textContent = 'ФИО обязательно';
                nameError.style.display = 'block';
            }
            isValid = false;
        } else if (!/^[А-Яа-яЁё\s-]+$/.test(nameInput.value.trim())) {
            if (nameError) {
                nameError.textContent = 'Только русские буквы';
                nameError.style.display = 'block';
            }
            isValid = false;
        }

        // Валидация телефона
        const phoneDigits = phoneInput.value.replace(/\D/g, '');
        if (phoneDigits.length < 11) {
            if (phoneError) {
                phoneError.textContent = 'Введите корректный номер';
                phoneError.style.display = 'block';
            }
            isValid = false;
        }

        // Валидация email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailInput.value.trim()) {
            if (emailError) {
                emailError.textContent = 'Email обязателен';
                emailError.style.display = 'block';
            }
            isValid = false;
        } else if (!emailRegex.test(emailInput.value.trim())) {
            if (emailError) {
                emailError.textContent = 'Некорректный email';
                emailError.style.display = 'block';
            }
            isValid = false;
        }

        return isValid;
    }


    // Показать ошибку
    function showError(form, message) {
        const errorDiv = form.querySelector('.error-message');
        if (errorDiv) {
            errorDiv.textContent = message;
            errorDiv.style.display = 'block';
        }
    }


    // Очистка ошибок
    function clearErrors() {
        document.querySelectorAll('.contactForm .form-group, .registrationForm .form-group').forEach(group => {
            const errorDiv = group.querySelector('.error-message');
            const input = group.querySelector('input');
            if (errorDiv) errorDiv.style.display = 'none';
            if (input) input.classList.remove('invalid');
        });
    }

    // Умная очистка ошибок при вводе
    document.querySelectorAll('.contactForm input, .registrationForm input, .file-input input').forEach(input => {
        input.addEventListener('input', function () {
            const errorDiv = this.closest('.form-group')?.querySelector('.error-message');
            if (errorDiv) {
                errorDiv.style.display = 'none';
            }
            this.classList.remove('invalid');
        });
    });


    // Бургер
    const burger = document.querySelector('.burger');
    const closeMenu = document.querySelector('.close-menu');
    const headerList = document.querySelector('.header-list');
    const portal = document.querySelector('.mobile-menu-portal');
    const body = document.body;


    // Начальные координаты меню
    let originalContainer = null;

    // Проверяем ширину экрана и решаем, нужно ли перемещать меню
    function handleAdaptiveMenu() {
        const isMobile = window.innerWidth <= 767;

        if (isMobile && portal && headerList) {
            // Запоминаем оригинальный контейнер, если ещё не сделано
            if (!originalContainer) {
                originalContainer = headerList.parentElement;
            }

            // Перемещаем в портал, если ещё не там
            if (headerList.parentElement !== portal) {
                portal.appendChild(headerList);
            }
        } else {
            // На десктопе возвращаем обратно
            if (originalContainer && headerList.parentElement !== originalContainer) {
                originalContainer.appendChild(headerList);
            }
        }
    }

    // Закрывает меню при открытии формы
    openModalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (headerList.classList.contains('open')) {
                headerList.classList.remove('open');
                closeMenu.style.display = 'none';
                burger.style.display = 'flex';
            }
        });
    });


    // Открытие меню
    function openMenu() {
        if (window.innerWidth <= 767) {
            headerList.classList.add('open');
            burger.style.display = 'none';
            closeMenu.style.display = 'flex';
            body.classList.add('menu-open');
        }
    }

    // Закрытие меню
    function closeMenuFunc() {

        closeMenu.addEventListener('click', () => {
            headerList.classList.remove('open');
            closeMenu.style.display = 'none';
            burger.style.display = 'flex';
            body.classList.remove('menu-open');
        });

    }

    // Обработчики событий
    burger.addEventListener('click', openMenu);
    closeMenu.addEventListener('click', closeMenuFunc);


    // Запускаем при загрузке и при изменении размера окна

    handleAdaptiveMenu();
    window.addEventListener('resize', handleAdaptiveMenu);


    //Кнопка наверх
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

    // wow.js
    new WOW({
        animateClass: 'animate__animated',
        offset: 0,
        mobile: true,
        live: true
    }).init();

});