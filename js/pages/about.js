$(document).ready(() => {
    function initSlickSlider() {
        let $slider = $('.about-slick');

        if (window.innerWidth > 768) {
            if (!$slider.hasClass('slick-initialized')) {
                $slider.slick({
                    infinite: true,
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    variableWidth: true,
                    dots: true,
                });
            }
        } else {
            if ($slider.hasClass('slick-initialized')) {
                $slider.slick('unslick');
            }
        }
    }

    $(document).ready(initSlickSlider);
    $(window).resize(initSlickSlider);

});