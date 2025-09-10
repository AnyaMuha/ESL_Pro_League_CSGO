import Swiper from "swiper";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "/src/sass/style.scss";

const heroSwiper = new Swiper(".hero__slider", {
  loop: true,
  spaceBetween: 30,
  pagination: {
    el: ".hero__pagination",
    clickable: true,
  },
  modules: [Pagination],
});

const resultsSwiper = new Swiper(".results__slider", {
  loop: true,
  pagination: {
    el: ".results__controls .results__pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".results__next",
    prevEl: ".results__prev",
  },
  slidesPerView: 1,
  slidesPerGroup: 1,
  breakpoints: {
    768: { slidesPerView: 1, slidesPerGroup: 1, spaceBetween: 16 },
    1200: { slidesPerView: 4, slidesPerGroup: 4, spaceBetween: 39 },
    1920: { slidesPerView: 4, slidesPerGroup: 4, spaceBetween: 35 },
  },
  loopAddBlankSlides: true,
  modules: [Navigation, Pagination],
});
