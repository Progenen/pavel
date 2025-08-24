
document.addEventListener("DOMContentLoaded", () => {
    const burger = document.querySelector(".header__burger");
    const header = document.querySelector(".header");
    const mobMenu = document.querySelector(".mobile-menu");
    const mobMenuClose = mobMenu.querySelector(".mobile-menu__close");

    burger.addEventListener("click", () => {
        burger.classList.toggle("active");
        mobMenu.classList.toggle("active");
        document.body.classList.toggle("lock");
    });

    mobMenuClose.addEventListener("click", () => {
        burger.classList.toggle("active");
        mobMenu.classList.toggle("active");
        document.body.classList.toggle("lock");

    })

    if (window.innerWidth <= 768) {

        const headerMenuItemSub = document.querySelector(".header__menu-item--sub");
        const headerMenuSub = document.querySelector(".header__menu-item--sub ul");


        headerMenuItemSub.addEventListener("click", () => {
            headerMenuSub.classList.toggle("active");
            headerMenuItemSub.classList.toggle("active");
        })
    }
})