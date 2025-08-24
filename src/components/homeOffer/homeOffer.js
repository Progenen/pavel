document.addEventListener("DOMContentLoaded", () => {
    if (document.querySelector('.home-offer')) {
        const header = document.querySelector('.header');
        const offer = document.querySelector('.home-offer');

        function setOfferPadding() {
            const headerHeight = header.offsetHeight;
            offer.style.paddingTop = `${headerHeight}px`;
        }

        window.addEventListener('resize', setOfferPadding);
        setOfferPadding();
    }
});