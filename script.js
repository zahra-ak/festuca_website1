const slides = [
    {
        eyebrow: "طعم خوشِ لحظه‌های شیرین",
        title: "یک تکه شادی<br><em>با کیک فندقی</em>",
        text: "ترکیبی دلنشین از بافت نرم کیک، عطر فندق و طعم عمیق شکلات؛ برای لحظه‌هایی که ارزش شیرین‌تر شدن دارند.",
        image: "./images/photo_2026-11-22_15-56-23 (4).jpg"
    },
    {
        eyebrow: "تازگیِ دلچسب در هر برش",
        title: "عطر بهار<br><em>با کیک پرتقالی</em>",
        text: "طعمی لطیف و خوش‌عطر با حس تازگی پرتقال؛ انتخابی دوست‌داشتنی برای شیرین‌تر کردن دورهمی‌ها.",
        image:"./images/photo_2026-11-22_15-56-23 (3).jpg"
    }
];









document.addEventListener("DOMContentLoaded", function () {

    const productSwiper = new Swiper(".productSwiper", {

        effect: "slide",

        slidesPerView: 2,
        slidesPerGroup: 1,

        spaceBetween: 12,

        loop: true,

        speed: 600,

        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },

        centeredSlides: false,
        allowTouchMove: true,
        simulateTouch: true,
        grabCursor: true,

        navigation: {
            nextEl: ".product-next",
            prevEl: ".product-prev",
        },

        pagination: {
            el: ".product-pagination",
            clickable: true,
        },

        breakpoints: {

            0: {
                slidesPerView: 2,
                spaceBetween: 10
            },

            540: {
                slidesPerView: 2,
                spaceBetween: 15
            },

            768: {
                slidesPerView: 3,
                spaceBetween: 20
            },

            1200: {
                slidesPerView: 4,
                spaceBetween: 20
            }

        }

    });

});

const menuToggle = document.querySelector("#menuToggle");
const menuClose = document.querySelector("#menuClose");
const mainNav = document.querySelector("#mainNav");

menuToggle.addEventListener("click", function(){
    mainNav.classList.add("open");
});

menuClose.addEventListener("click", function(){
    mainNav.classList.remove("open");
});





















