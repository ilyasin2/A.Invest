// Анимация цифр
function animateCounter(element, target, duration = 2000) {
    const start = performance.now();
    const current = parseFloat(element.textContent) || 0;
    const change = target - current;

    function animate(currentTime) {
        const elapsed = currentTime - start;
        const progress = Math.min(elapsed / duration, 1);
        const value = current + change * progress;

        if (target % 1 !== 0) {
            element.textContent = value.toFixed(1);
        } else {
            element.textContent = Math.floor(value);
        }

        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            element.textContent = target.toString();
        }
    }

    requestAnimationFrame(animate);
}

// Intersection Observer
document.addEventListener('DOMContentLoaded', function () {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseFloat(counter.getAttribute('data-target'));
                if (!isNaN(target)) {
                    animateCounter(counter, target, 2000);
                }
                observer.unobserve(counter);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px 50px 0px'
    });

    document.querySelectorAll('.main-statistics-level-number, .income-block, .about-counter-number').forEach(counter => {
        observer.observe(counter);
    });

});

// Slick
    $('.projects-slick').slick({
        infinite: true,
        slidesToShow: 2,
        slidesToScroll: 1,
        variableWidth: true,
        dots: true,
    });


