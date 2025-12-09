// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    // Initialiser AOS (Animate On Scroll)
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            once: false,
            mirror: true,
            offset: 100
        });
    }

    // Initialiser le menu hamburger
    initMenuToggle();

    // Initialiser les citations
    initCitations();

    // Initialiser le formulaire de contact
    initContactForm();

    // Initialiser les particules
    createParticles();

    // Initialiser smooth scroll
    initSmoothScroll();
});

// ==================== MENU HAMBURGER ====================
function initMenuToggle() {
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!menuToggle) return;

    // Toggle menu on button click
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.header')) {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
        }
    });
}