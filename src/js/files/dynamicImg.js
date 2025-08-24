// adaptiveMedia.js

function adaptiveMedia() {
  function setAdaptiveMedia() {
    const width = window.innerWidth;

    // Все элементы с data-bg-*
    document.querySelectorAll("[data-bg-desktop]").forEach((el) => {
      let bg = el.dataset.bgDesktop; // дефолт
      if (width < 768 && el.dataset.bgMobile) {
        bg = el.dataset.bgMobile;
      } else if (width < 992 && el.dataset.bgTablet) {
        bg = el.dataset.bgTablet;
      }
      el.style.backgroundImage = `url('${bg}')`;
    });

    // Все <img> с data-src-*
    document.querySelectorAll("img[data-src-desktop]").forEach((img) => {
      let src = img.dataset.srcDesktop; // дефолт
      if (width < 768 && img.dataset.srcMobile) {
        src = img.dataset.srcMobile;
      } else if (width < 992 && img.dataset.srcTablet) {
        src = img.dataset.srcTablet;
      }
      img.setAttribute("src", src);
    });
  }

  // Запускаем при загрузке
  document.addEventListener("DOMContentLoaded", setAdaptiveMedia);
  // И при ресайзе (с debounce)
  window.addEventListener("resize", () => {
    clearTimeout(window._adaptiveResizeTimer);
    window._adaptiveResizeTimer = setTimeout(setAdaptiveMedia, 150);
  });
}

// Регистрируем в flsModules
import { flsModules } from "./modules.js";
flsModules.adaptiveMedia = adaptiveMedia();
