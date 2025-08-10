document.addEventListener('DOMContentLoaded', function () {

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


//плавная прокрутка ссылок
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({behavior: 'smooth'});
        });
    });

    // wow.js
    new WOW({
        animateClass: 'animate__animated',
        offset: 0,
        mobile: true,
        live: true
    }).init();
});