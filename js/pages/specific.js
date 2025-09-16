$(document).ready(() => {
    $('.specific-magnific').magnificPopup({
        type: 'image',
        closeOnContentClick: true,
        gallery: {
            enabled: true
        }
    });

    $('.specific-photo-slick').slick({
        infinite: true,
        slidesToShow: 2,
        slidesToScroll: 1,
        variableWidth: true,
        dots: true,
    });

});