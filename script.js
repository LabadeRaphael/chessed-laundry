/* =========================================================
   MOBILE MENU
   ========================================================= */

const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

function openMobileMenu() {
    navLinks.classList.add('active');
    hamburger.classList.add('active');
}

function closeMobileMenu() {
    navLinks.classList.remove('active');
    hamburger.classList.remove('active');
}

function toggleMobileMenu() {
    const isOpen = navLinks.classList.contains('active');

    if (isOpen) {
        closeMobileMenu();
    } else {
        openMobileMenu();
    }
}


/* Hamburger click */
hamburger.addEventListener('click', toggleMobileMenu);


/* =========================================================
   CLOSE MENU WHEN NAV LINK IS CLICKED
   ========================================================= */

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        closeMobileMenu();
    });
});


/* =========================================================
   CLOSE MENU WHEN SCREEN BECOMES DESKTOP
   ========================================================= */

window.addEventListener('resize', () => {
    if (window.innerWidth > 992) {
        closeMobileMenu();
    }
});


/* =========================================================
   NAVBAR SCROLL EFFECT
   ========================================================= */

const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});


/* =========================================================
   BACK TO TOP
   ========================================================= */

const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});


/* =========================================================
   SMOOTH SCROLL
   ========================================================= */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener('click', function (e) {

        e.preventDefault();

        const target = document.querySelector(
            this.getAttribute('href')
        );

        if (target) {

            /* Close mobile menu */
            closeMobileMenu();

            /* Smooth scroll */
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });

});