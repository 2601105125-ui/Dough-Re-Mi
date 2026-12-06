// ==========================================
// CONTACT POPUPS
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    const contactCards = document.querySelectorAll(".contact-card");
    const contactPopups = document.querySelectorAll(".contact-popup");
    const popupCloseButtons = document.querySelectorAll(".popup-close");


    // ==========================================
    // OPEN POPUP
    // ==========================================

    contactCards.forEach(function (card) {

        card.addEventListener("click", function (event) {

            event.preventDefault();
            event.stopPropagation();

            const popupId = this.dataset.popup;
            const popup = document.getElementById(popupId);

            if (popup) {
                popup.classList.add("show");
            }

        });

    });


    // ==========================================
    // CLOSE BUTTON
    // ==========================================

    popupCloseButtons.forEach(function (button) {

        button.addEventListener("click", function (event) {

            event.preventDefault();
            event.stopPropagation();

            const popup = this.closest(".contact-popup");

            if (popup) {
                popup.classList.remove("show");
            }

        });

    });


    // ==========================================
    // CLICK OUTSIDE POPUP TO CLOSE
    // ==========================================

    contactPopups.forEach(function (popup) {

        popup.addEventListener("click", function (event) {

            if (event.target === popup) {
                popup.classList.remove("show");
            }

        });

    });


    // ==========================================
    // ESCAPE KEY TO CLOSE
    // ==========================================

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {

            contactPopups.forEach(function (popup) {
                popup.classList.remove("show");
            });

        }

    });

});