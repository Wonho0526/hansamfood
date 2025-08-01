const visual_list = new Swiper(".visual_list", {
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    pagination: {
        el: ".swiper-pagination",
        type: "fraction",
        clickable: true
    },
    loop: true
});
// system
const system_list = new Swiper(".system_list", {
    spaceBetween: 30,
    breakpoints: {
        0: {
            slidesPerView: 1,
        },
        880: {
            slidesPerView: 2,
        },
        1280: {
            slidesPerView: 3,
        },
    },
    autoplay: {
        delay: 3000,
        disableOninteraction: false,
    }
});