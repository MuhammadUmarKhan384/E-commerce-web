// Navbar hamburger toggle
document.addEventListener("DOMContentLoaded", function () {
    var hamburger = document.getElementById("hamburger");
    var mobileMenu = document.getElementById("mobile-menu");

    if (hamburger && mobileMenu) {
        hamburger.addEventListener("click", function () {
            mobileMenu.classList.toggle("active");
            // CSS shows the menu when `.mobile-menu.show` is present
            mobileMenu.classList.toggle("show");
            console.log('hamburger clicked — mobile menu visible:', mobileMenu.classList.contains('show'));
        });
    }
});
