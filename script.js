// const menuOpenButton = document.querySelector("#menu-open-button");

// menuOpenButton.addEventlistener("click", () => {
//    document.body.classList.toggle("show-mobile-menu");
// });

const menuOpenButton = document.querySelector("#menu-open-button");
// Toggle mobile menu visibility
menuOpenButton.addEventListener("click", () => {
    document.body.classList.toggle("show-mobile-menu")
});



// Initialize Swiper 
const swiper = new Swiper('.slider-wrapeer', {
  loop: true,
  grabCursor: true,
  spaceBetween: 25,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
    dynamicBullets: true,
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  breakpoints: {
    0: {
        slidesPerView: 1
    },
    768: {
        slidesPerView: 2
    },
    1024: {
        slidesPerView: 3
    },
  }
});