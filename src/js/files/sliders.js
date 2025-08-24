/*
Документация слайдера: https://swiperjs.com/
*/

import Swiper from "swiper";
import { A11y } from "swiper/modules";
import { Mousewheel, Navigation, Pagination, Scrollbar } from "swiper/modules";
/*
Navigation, Pagination, Autoplay, 
EffectFade, Lazy, Manipulation
*/

import "../../scss/base/swiper.scss";
// import "../../scss/libs/swiper.scss";
// import 'swiper/css';
export const createSlider = (el, options) => {
  let mergedOptions;
  const defaultOptions = {
    modules: [A11y],
    slidesPerView: "auto",
    speed: 800,
    a11y: true,
  };

  if (options && typeof options === "object") {
    mergedOptions = { ...defaultOptions, ...options };
    if (options.modules) {
      mergedOptions.modules = [
        ...new Set([...defaultOptions.modules, ...options.modules]),
      ];
    }
  }
  sliders.push([el, mergedOptions || defaultOptions]);
};

const sliders = [];
// Инициализация слайдеров
document.addEventListener('DOMContentLoaded', function() {
    createSlider('.reviews__slider-container', {
        modules: [Navigation, Pagination], // Подключаем нужные модули
        slidesPerView: 4, // По умолчанию 4 слайда
        spaceBetween: 20, // Отступ между слайдами
        navigation: {
            nextEl: '.reviews__nav-arrow--next',
            prevEl: '.reviews__nav-arrow--prev',
        },
        pagination: {
            el: '.reviews__pagination',
            clickable: true,
        },
        breakpoints: {
           992: {
            slidesPerView: 4
        },
            576: {
                slidesPerView: 2
            },
            0: {
                slidesPerView: 1,
                pagination: {
                    el: '.reviews__pagination',
                    clickable: true,
                }
            }
        }
    });
});
document.addEventListener('DOMContentLoaded', function() {
    createSlider('.equipment__slider-container', {
        modules: [Navigation, Pagination], // Подключаем нужные модули
        slidesPerView: 4, // По умолчанию 4 слайда
        spaceBetween: 20, // Отступ между слайдами
        navigation: {
            nextEl: '.equipment__nav-arrow--next',
            prevEl: '.equipment__nav-arrow--prev',
        },
        pagination: {
            el: '.equipment__pagination',
            clickable: true,
        },
        breakpoints: {
           992: {
            slidesPerView: 4
        },
            0: {
                slidesPerView: 2,
                pagination: {
                    el: '.equipment__pagination',
                    clickable: true,
                }
            }
        }
    });
});
function initSliders() {
  // Список слайдеров
  // Проверяем, есть ли слайдер на странице
  console.log(sliders);
  sliders.forEach((element) => {
    new Swiper(element[0], element[1]);
  });
}

window.addEventListener("load", function (e) {
  initSliders();
});

// Бинд слайдеров на window для беков
window.initSliders = initSliders;
