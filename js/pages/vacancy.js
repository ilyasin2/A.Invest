//
// document.addEventListener('DOMContentLoaded', function () {
//     const modalOverlay = document.querySelector('.modal-overlay');
//     const modalForm = document.querySelector('.modal-form');
//     const regForm = document.querySelector('.registration-form');
//     const contactForm = document.querySelector('.contactForm');
//     const regisForm = document.querySelector('.registrationForm');
//     const successPopup = document.querySelector('.popup-success');
//     const closeSuccessBtn = document.querySelector('.btn-close-popup');
//     const openModalBtn = document.querySelectorAll('.open-modal-btn');
//     const openBtn = document.querySelectorAll('.open-btn');
//
//     // Проверка элементов
//     if (!openModalBtn.length || !openBtn.length || !modalOverlay || !modalForm || !contactForm || !successPopup || !closeSuccessBtn || !regForm || !regisForm) {
//         console.error('Ошибка: один из элементов не найден');
//         return;
//     }
//
//     // Добавляем обработчик на каждую кнопку
//     openModalBtn.forEach(btn => {
//         btn.addEventListener('click', (e) => {
//             e.preventDefault();
//             modalOverlay.style.display = 'flex';
//             modalForm.style.display = 'flex';
//         });
//     });
//
//     // Добавляем обработчик на каждую кнопку
//     openBtn.forEach(btn => {
//         btn.addEventListener('click', (e) => {
//             e.preventDefault();
//             modalOverlay.style.display = 'flex';
//             regForm.style.display = 'flex';
//         });
//     });
//
//     // Закрытие попапа успеха
//     closeSuccessBtn.addEventListener('click', () => {
//         successPopup.style.display = 'none';
//         modalOverlay.style.display = 'none';
//         modalForm.style.display = 'none';
//         regForm.style.display = 'none';
//         contactForm.reset();
//         regisForm.reset();
//         clearErrors();
//         clearsErrors();
//     });
//
//     // Закрытие по клику на оверлей
//     modalOverlay.addEventListener('click', (e) => {
//         if (e.target === modalOverlay) {
//             modalOverlay.style.display = 'none';
//             modalForm.style.display = 'none';
//             regForm.style.display = 'none';
//             successPopup.style.display = 'none';
//             contactForm.reset();
//             regisForm.reset();
//             clearErrors();
//             clearsErrors();
//         }
//     });
//
//
//     //маска телефона
//     $('.phone-input').mask('+7(999)999-99-99');
//
//     // Валидация и отправка формы
//     contactForm.addEventListener('submit', async (e) => {
//         e.preventDefault();
//
//         if (validateForm()) {
//             const formData = {
//                 name: document.querySelector('.name-input').value.trim(),
//                 phone: document.querySelector('.phone-input').value,
//                 email: document.querySelector('.email-input').value.trim(),
//                 submittedAt: new Date().toISOString()
//             };
//             const loader = document.querySelector('.lds-ripple-wrap');
//             loader.style.display = 'flex';
//
//             try {
//                 const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
//                     method: 'POST',
//                     headers: {
//                         'Content-Type': 'application/json'
//                     },
//                     body: JSON.stringify(formData)
//                 });
//
//                 if (response.ok) {
//                     modalForm.style.display = 'none';
//                     modalOverlay.style.display = 'flex';
//                     successPopup.style.display = 'block';
//                     loader.style.display = 'none';
//                     contactForm.reset();
//                     clearErrors();
//                 } else {
//                     alert('Ошибка: ' + response.status);
//                 }
//             } catch (error) {
//                 loader.style.display = 'none';
//                 console.error('Ошибка отправки:', error);
//                 alert('Не удалось отправить. Проверьте интернет.');
//             }
//         }
//     });
//
//
//     // Валидация и отправка формы
//     regisForm.addEventListener('submit', async (e) => {
//         e.preventDefault();
//
//         if (validateForm()) {
//             const formData = {
//                 name: document.querySelector('.name-input').value.trim(),
//                 phone: document.querySelector('.phone-input').value,
//                 email: document.querySelector('.email-input').value.trim(),
//                 submittedAt: new Date().toISOString()
//             };
//             const loader = document.querySelector('.lds-ripple-wrap');
//             loader.style.display = 'flex';
//
//             try {
//                 const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
//                     method: 'POST',
//                     headers: {
//                         'Content-Type': 'application/json'
//                     },
//                     body: JSON.stringify(formData)
//                 });
//
//                 if (response.ok) {
//                     regForm.style.display = 'none';
//                     modalOverlay.style.display = 'flex';
//                     successPopup.style.display = 'block';
//                     loader.style.display = 'none';
//                     regisForm.reset();
//                     clearsErrors();
//                 } else {
//                     alert('Ошибка: ' + response.status);
//                 }
//             } catch (error) {
//                 loader.style.display = 'none';
//                 console.error('Ошибка отправки:', error);
//                 alert('Не удалось отправить. Проверьте интернет.');
//             }
//         }
//     });
//
//     // Валидация
//     function validateForm() {
//         clearErrors();
//         clearsErrors();
//         let isValid = true;
//
//         const nameInput = document.querySelector('.name-input');
//         const phoneInput = document.querySelector('.phone-input');
//         const emailInput = document.querySelector('.email-input');
//
//         const nameError = nameInput.closest('.form-group').querySelector('.error-message');
//         const phoneError = phoneInput.closest('.form-group').querySelector('.error-message');
//         const emailError = emailInput.closest('.form-group').querySelector('.error-message');
//
//         // Валидация ФИО
//         if (!nameInput.value.trim()) {
//             nameError.textContent = 'ФИО обязательно';
//             nameError.style.display = 'block';
//             nameInput.classList.add('invalid');
//             isValid = false;
//         } else if (!/^[А-Яа-яЁё\s-]+$/.test(nameInput.value.trim())) {
//             nameError.textContent = 'Только русские буквы';
//             nameError.style.display = 'block';
//             nameInput.classList.add('invalid');
//             isValid = false;
//         } else {
//             nameError.style.display = 'none';
//             nameInput.classList.remove('invalid');
//         }
//
//         // Валидация телефона
//         const phoneDigits = phoneInput.value.replace(/\D/g, '');
//         if (phoneDigits.length < 11) {
//             phoneError.textContent = 'Введите корректный номер';
//             phoneError.style.display = 'block';
//             phoneInput.classList.add('invalid');
//             isValid = false;
//         } else {
//             phoneError.style.display = 'none';
//             phoneInput.classList.remove('invalid');
//         }
//
//         // Валидация email
//         const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//         if (!emailInput.value.trim()) {
//             emailError.textContent = 'Email обязателен';
//             emailError.style.display = 'block';
//             emailInput.classList.add('invalid');
//             isValid = false;
//         } else if (!emailRegex.test(emailInput.value.trim())) {
//             emailError.textContent = 'Некорректный email';
//             emailError.style.display = 'block';
//             emailInput.classList.add('invalid');
//             isValid = false;
//         } else {
//             emailError.style.display = 'none';
//             emailInput.classList.remove('invalid');
//         }
//
//         return isValid;
//     }
//
//     // Очистка ошибок
//     function clearErrors() {
//         document.querySelectorAll('.contactForm .form-group').forEach(group => {
//             const errorDiv = group.querySelector('.error-message');
//             const input = group.querySelector('input');
//             if (errorDiv) errorDiv.style.display = 'none';
//             if (input) input.classList.remove('invalid');
//         });
//     }
//
//     // Очистка ошибок
//     function clearsErrors() {
//         document.querySelectorAll('.registrationForm .form-group').forEach(group => {
//             const errorDiv = group.querySelector('.error-message');
//             const input = group.querySelector('input');
//             if (errorDiv) errorDiv.style.display = 'none';
//             if (input) input.classList.remove('invalid');
//         });
//     }
//
//     // Умная валидация при вводе
//     document.querySelectorAll('.contactForm input').forEach(input => {
//         input.addEventListener('input', function () {
//             const errorDiv = this.closest('.form-group').querySelector('.error-message');
//             if (errorDiv) errorDiv.style.display = 'none';
//             this.classList.remove('invalid');
//         });
//     });
//
//
//     // Умная валидация при вводе
//     document.querySelectorAll('.registrationForm input').forEach(input => {
//         input.addEventListener('input', function () {
//             const errorDiv = this.closest('.form-group').querySelector('.error-message');
//             if (errorDiv) errorDiv.style.display = 'none';
//             this.classList.remove('invalid');
//         });
//     });
//
