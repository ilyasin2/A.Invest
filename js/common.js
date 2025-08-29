// document.addEventListener('DOMContentLoaded', function () {
    // const modalOverlay = document.querySelector('.modal-overlay');
    // const modalForm = document.querySelector('.modal-form');
    // const contactForm = document.querySelector('.contactForm');
    // const successPopup = document.querySelector('.popup-success');
    // const closeSuccessBtn = document.querySelector('.btn-close-popup');
    // const openModalBtn = document.querySelectorAll('.open-modal-btn');
    // const registrationForm = document.querySelector('.registrationForm');
    //
    //
    // // Проверка элементов
    // if (!openModalBtn.length || !modalOverlay || !contactForm || !registrationForm || !successPopup || !closeSuccessBtn) {
    //     console.error('Ошибка: один из элементов не найден');
    //     return;
    // }
    //
    // // // Добавляем обработчик на каждую кнопку
    // // openModalBtn.forEach(btn => {
    // //     btn.addEventListener('click', (e) => {
    // //         e.preventDefault();
    // //         modalOverlay.style.display = 'flex';
    // //         modalForm.style.display = 'flex';
    // //     });
    // // });
    //
    //
    // // Обработчик для всех кнопок
    // openModalBtn.forEach(btn => {
    //     btn.addEventListener('click', (e) => {
    //         e.preventDefault();
    //         const formType = btn.getAttribute('data-form');
    //
    //         // Скрываем все формы
    //         document.querySelectorAll('.modal-form').forEach(form => {
    //             form.style.display = 'none';
    //         });
    //
    //         // Показываем нужную форму
    //         if (formType === 'call') {
    //             document.querySelector('.call-form').style.display = 'flex';
    //         } else if (formType === 'vacancy') {
    //             document.querySelector('.vacancy-form').style.display = 'flex';
    //         }
    //
    //         modalOverlay.style.display = 'flex';
    //     });
    // });
    //
    // //
    // //         // Закрытие попапа успеха
    // // closeSuccessBtn.addEventListener('click', () => {
    // //     successPopup.style.display = 'none';
    // //     modalOverlay.style.display = 'none';
    // //     modalForm.style.display = 'none';
    // //     contactForm.reset();
    // //     clearErrors();
    // // });
    //
    // // Закрытие попапа успеха
    // closeSuccessBtn.addEventListener('click', () => {
    //     successPopup.style.display = 'none';
    //     modalOverlay.style.display = 'none';
    //     contactForm.reset();
    //     registrationForm.reset();
    //     clearErrors();
    // });
    //
    //
    //
    // // // Закрытие по клику на оверлей
    // // modalOverlay.addEventListener('click', (e) => {
    // //     if (e.target === modalOverlay) {
    // //         modalOverlay.style.display = 'none';
    // //         modalForm.style.display = 'none';
    // //         successPopup.style.display = 'none';
    // //         contactForm.reset();
    // //         clearErrors();
    // //     }
    // // });
    //
    // // Закрытие по клику на оверлей
    // modalOverlay.addEventListener('click', (e) => {
    //     if (e.target === modalOverlay) {
    //         modalOverlay.style.display = 'none';
    //         document.querySelectorAll('.modal-form').forEach(form => {
    //             form.style.display = 'none';
    //         });
    //         contactForm.reset();
    //         registrationForm.reset();
    //         clearErrors();
    //     }
    // });
    //
    //
    // //маска телефона
    // $('.phone-input').mask('+7(999)999-99-99');
    //
    // // // Валидация и отправка формы
    // // contactForm.addEventListener('submit', async (e) => {
    // //     e.preventDefault();
    // //
    // //     if (validateForm()) {
    // //         const formData = {
    // //             name: document.querySelector('.name-input').value.trim(),
    // //             phone: document.querySelector('.phone-input').value,
    // //             email: document.querySelector('.email-input').value.trim(),
    // //             submittedAt: new Date().toISOString()
    // //         };
    // //         const loader = document.querySelector('.lds-ripple-wrap');
    // //         loader.style.display = 'flex';
    // //
    // //         try {
    // //             const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
    // //                 method: 'POST',
    // //                 headers: {
    // //                     'Content-Type': 'application/json'
    // //                 },
    // //                 body: JSON.stringify(formData)
    // //             });
    // //
    // //             if (response.ok) {
    // //                 modalForm.style.display = 'none';
    // //                 modalOverlay.style.display = 'flex';
    // //                 successPopup.style.display = 'block';
    // //                 loader.style.display = 'none';
    // //                 contactForm.reset();
    // //                 clearErrors();
    // //             } else {
    // //                 alert('Ошибка: ' + response.status);
    // //             }
    // //         } catch (error) {
    // //             loader.style.display = 'none';
    // //             console.error('Ошибка отправки:', error);
    // //             alert('Не удалось отправить. Проверьте интернет.');
    // //         }
    // //     }
    // // });
    //
    //
    //
    // // Валидация и отправка формы "Заказать звонок"
    // contactForm.addEventListener('submit', async (e) => {
    //     e.preventDefault();
    //
    //     if (validateForm(contactForm)) {
    //         const formData = {
    //             name: document.querySelector('.name-input').value.trim(),
    //             phone: document.querySelector('.phone-input').value,
    //             email: document.querySelector('.email-input').value.trim(),
    //             submittedAt: new Date().toISOString()
    //         };
    //
    //         try {
    //             const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
    //                 method: 'POST',
    //                 headers: {
    //                     'Content-Type': 'application/json'
    //                 },
    //                 body: JSON.stringify(formData)
    //             });
    //
    //             if (response.ok) {
    //                 modalOverlay.style.display = 'none';
    //                 contactForm.reset();
    //                 successPopup.style.display = 'block';
    //             } else {
    //                 alert('Ошибка: ' + response.status);
    //             }
    //         } catch (error) {
    //             alert('Не удалось отправить.');
    //         }
    //     }
    // });
    //
    // // Валидация и отправка формы "Откликнуться на вакансию"
    // registrationForm.addEventListener('submit', async (e) => {
    //     e.preventDefault();
    //
    //     if (validateForm(registrationForm)) {
    //         // Проверяем, загружено ли резюме
    //         const resumeLink = document.querySelector('.upload-resume');
    //         if (!resumeLink.href.includes('file:///')) {
    //             showError(registrationForm, 'Пожалуйста, прикрепите резюме');
    //             return;
    //         }
    //
    //         const formData = {
    //             name: document.querySelector('.name-input').value.trim(),
    //             phone: document.querySelector('.phone-input').value,
    //             email: document.querySelector('.email-input').value.trim(),
    //             resumeUrl: resumeLink.href,
    //             submittedAt: new Date().toISOString()
    //         };
    //
    //         try {
    //             const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
    //                 method: 'POST',
    //                 headers: {
    //                     'Content-Type': 'application/json'
    //                 },
    //                 body: JSON.stringify(formData)
    //             });
    //
    //             if (response.ok) {
    //                 modalOverlay.style.display = 'none';
    //                 registrationForm.reset();
    //                 successPopup.style.display = 'block';
    //             } else {
    //                 alert('Ошибка: ' + response.status);
    //             }
    //         } catch (error) {
    //             alert('Не удалось отправить.');
    //         }
    //     }
    // });
    //
    //
    //
    // //
    // //
    // // // Валидация
    // // function validateForm() {
    // //     clearErrors();
    // //     let isValid = true;
    // //
    // //     const nameInput = document.querySelector('.name-input');
    // //     const phoneInput = document.querySelector('.phone-input');
    // //     const emailInput = document.querySelector('.email-input');
    // //
    // //     const nameError = nameInput.closest('.form-group').querySelector('.error-message');
    // //     const phoneError = phoneInput.closest('.form-group').querySelector('.error-message');
    // //     const emailError = emailInput.closest('.form-group').querySelector('.error-message');
    // //
    // //     // Валидация ФИО
    // //     if (!nameInput.value.trim()) {
    // //         nameError.textContent = 'ФИО обязательно';
    // //         nameError.style.display = 'block';
    // //         nameInput.classList.add('invalid');
    // //         isValid = false;
    // //     } else if (!/^[А-Яа-яЁё\s-]+$/.test(nameInput.value.trim())) {
    // //         nameError.textContent = 'Только русские буквы';
    // //         nameError.style.display = 'block';
    // //         nameInput.classList.add('invalid');
    // //         isValid = false;
    // //     } else {
    // //         nameError.style.display = 'none';
    // //         nameInput.classList.remove('invalid');
    // //     }
    // //
    // //     // Валидация телефона
    // //     const phoneDigits = phoneInput.value.replace(/\D/g, '');
    // //     if (phoneDigits.length < 11) {
    // //         phoneError.textContent = 'Введите корректный номер';
    // //         phoneError.style.display = 'block';
    // //         phoneInput.classList.add('invalid');
    // //         isValid = false;
    // //     } else {
    // //         phoneError.style.display = 'none';
    // //         phoneInput.classList.remove('invalid');
    // //     }
    // //
    // //     // Валидация email
    // //     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    // //     if (!emailInput.value.trim()) {
    // //         emailError.textContent = 'Email обязателен';
    // //         emailError.style.display = 'block';
    // //         emailInput.classList.add('invalid');
    // //         isValid = false;
    // //     } else if (!emailRegex.test(emailInput.value.trim())) {
    // //         emailError.textContent = 'Некорректный email';
    // //         emailError.style.display = 'block';
    // //         emailInput.classList.add('invalid');
    // //         isValid = false;
    // //     } else {
    // //         emailError.style.display = 'none';
    // //         emailInput.classList.remove('invalid');
    // //     }
    // //
    // //     return isValid;
    // // }
    // //
    // // // Очистка ошибок
    // // function clearErrors() {
    // //     document.querySelectorAll('.contactForm .form-group').forEach(group => {
    // //         const errorDiv = group.querySelector('.error-message');
    // //         const input = group.querySelector('input');
    // //         if (errorDiv) errorDiv.style.display = 'none';
    // //         if (input) input.classList.remove('invalid');
    // //     });
    // // }
    // //
    // // // Умная валидация при вводе
    // // document.querySelectorAll('.contactForm input').forEach(input => {
    // //     input.addEventListener('input', function () {
    // //         const errorDiv = this.closest('.form-group').querySelector('.error-message');
    // //         if (errorDiv) errorDiv.style.display = 'none';
    // //         this.classList.remove('invalid');
    // //     });
    // // });
    // //
    //
    //
    //
    // // Валидация форм
    // function validateForm(form) {
    //     clearErrors();
    //     let isValid = true;
    //
    //     const nameInput = form.querySelector('.name-input');
    //     const phoneInput = form.querySelector('.phone-input');
    //     const emailInput = form.querySelector('.email-input');
    //
    //     const nameError = nameInput.closest('.form-group').querySelector('.error-message');
    //     const phoneError = phoneInput.closest('.form-group').querySelector('.error-message');
    //     const emailError = emailInput.closest('.form-group').querySelector('.error-message');
    //
    //     // Валидация ФИО
    //     if (!nameInput.value.trim()) {
    //         nameError.textContent = 'ФИО обязательно';
    //         nameError.style.display = 'block';
    //         nameInput.classList.add('invalid');
    //         isValid = false;
    //     } else if (!/^[А-Яа-яЁё\s-]+$/.test(nameInput.value.trim())) {
    //         nameError.textContent = 'Только русские буквы';
    //         nameError.style.display = 'block';
    //         nameInput.classList.add('invalid');
    //         isValid = false;
    //     } else {
    //         nameError.style.display = 'none';
    //         nameInput.classList.remove('invalid');
    //     }
    //
    //     // Валидация телефона
    //     const phoneDigits = phoneInput.value.replace(/\D/g, '');
    //     if (phoneDigits.length < 11) {
    //         phoneError.textContent = 'Введите корректный номер';
    //         phoneError.style.display = 'block';
    //         phoneInput.classList.add('invalid');
    //         isValid = false;
    //     } else {
    //         phoneError.style.display = 'none';
    //         phoneInput.classList.remove('invalid');
    //     }
    //
    //     // Валидация email
    //     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    //     if (!emailInput.value.trim()) {
    //         emailError.textContent = 'Email обязателен';
    //         emailError.style.display = 'block';
    //         emailInput.classList.add('invalid');
    //         isValid = false;
    //     } else if (!emailRegex.test(emailInput.value.trim())) {
    //         emailError.textContent = 'Некорректный email';
    //         emailError.style.display = 'block';
    //         emailInput.classList.add('invalid');
    //         isValid = false;
    //     } else {
    //         emailError.style.display = 'none';
    //         emailInput.classList.remove('invalid');
    //     }
    //
    //     return isValid;
    // }
    //
    // // Очистка ошибок
    // function clearErrors() {
    //     document.querySelectorAll('.contactForm .form-group, .registrationForm .form-group').forEach(group => {
    //         const errorDiv = group.querySelector('.error-message');
    //         const input = group.querySelector('input');
    //         if (errorDiv) errorDiv.style.display = 'none';
    //         if (input) input.classList.remove('invalid');
    //     });
    // }
    //
    // // Умная очистка ошибок при вводе
    // document.querySelectorAll('.contactForm input, .registrationForm input').forEach(input => {
    //     input.addEventListener('input', function () {
    //         const errorDiv = this.closest('.form-group').querySelector('.error-message');
    //         if (errorDiv) errorDiv.style.display = 'none';
    //         this.classList.remove('invalid');
    //     });
    // });
    //
    //

//
//
//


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



    //маска телефона
    $('.phone-input').mask('+7(999)999-99-99');



    // ✅ Валидация и отправка формы "Заказать звонок"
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
                // ✅ Убраны пробелы в URL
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
    registrationForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Проверка файла
        const fileInput = document.querySelector('.file-input');
        const resumeError = document.querySelector('.form-resume .error-message');

        let isValid = true;

        if (!fileInput || !fileInput.files.length) {
            if (resumeError) {
                resumeError.textContent = 'Пожалуйста, прикрепите резюме';
                resumeError.style.display = 'block';
            }
            isValid = false;
        } else {
            if (resumeError) resumeError.style.display = 'none';
        }
        // Проверка полей
        if (validateForm(registrationForm)) {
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
                    registrationForm.reset();
                    clearErrors();
                } else {
                    alert('Ошибка: ' + response.status);
                }
            } catch (error) {
                if (loader) loader.style.display = 'none';
                alert('Не удалось отправить.');
            }
        }
    });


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


    // ✅ Показать ошибку
    function showError(form, message) {
        const errorDiv = form.querySelector('.error-message');
        if (errorDiv) {
            errorDiv.textContent = message;
            errorDiv.style.display = 'block';
        }
    }



    // ✅ Очистка ошибок
    function clearErrors() {
        document.querySelectorAll('.contactForm .form-group, .registrationForm .form-group').forEach(group => {
            const errorDiv = group.querySelector('.error-message');
            const input = group.querySelector('input');
            if (errorDiv) errorDiv.style.display = 'none';
            if (input) input.classList.remove('invalid');
        });
    }

    // ✅ Умная очистка ошибок при вводе
    document.querySelectorAll('.contactForm input, .registrationForm input').forEach(input => {
        input.addEventListener('input', function () {
            const errorDiv = this.closest('.form-group')?.querySelector('.error-message');
            if (errorDiv) {
                errorDiv.style.display = 'none';
            }
            this.classList.remove('invalid');
        });
    });






        const burger = document.querySelector('.burger');
        const closeMenu = document.querySelector('.close-menu');
        const headerList = document.querySelector('.header-list');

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

        // Открывает/закрывает меню
        burger.addEventListener('click', () => {
            headerList.classList.add('open');
            burger.style.display = 'none';
            closeMenu.style.display = 'flex';
        });

        closeMenu.addEventListener('click', () => {
            headerList.classList.remove('open');
            closeMenu.style.display = 'none';
            burger.style.display = 'flex';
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


    // wow.js
    new WOW({
        animateClass: 'animate__animated',
        offset: 0,
        mobile: true,
        live: true
    }).init();

});