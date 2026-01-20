import './style.css'

document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('main-header');
    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    // 1. Scroll Estable: No cambia paddings, solo añade clase para fondo/sombra
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Toggle Menú
    const toggleMenu = () => {
        mobileMenu.classList.toggle('active');
        header.classList.toggle('menu-open');
        document.body.classList.toggle('overflow-hidden');
    };

    if (menuToggle) {
        menuToggle.addEventListener('click', (e) => {
            e.preventDefault();
            toggleMenu();
        });
    }

    // Cerrar al clickear links
    mobileLinks.forEach(link => {
        link.addEventListener('click', toggleMenu);
    });
});