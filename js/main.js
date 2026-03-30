// Menú hamburguesa con estrategia mobile-first
document.addEventListener('DOMContentLoaded', function() {
    const menuBtn = document.querySelector('.header__menu-btn');
    const nav = document.querySelector('.header__nav');
    
    if (menuBtn && nav) {
        // Solo inicializar el menú hamburguesa en móvil
        function initMobileMenu() {
            const isMobile = window.innerWidth < 768;
            
            if (isMobile) {
                menuBtn.style.display = 'flex';
                menuBtn.addEventListener('click', toggleMenu);
            } else {
                menuBtn.style.display = 'none';
                nav.classList.remove('header__nav--open');
                menuBtn.classList.remove('header__menu-btn--active');
                menuBtn.removeEventListener('click', toggleMenu);
            }
        }
        
        function toggleMenu() {
            nav.classList.toggle('header__nav--open');
            menuBtn.classList.toggle('header__menu-btn--active');
            
            // Prevenir scroll cuando el menú está abierto
            if (nav.classList.contains('header__nav--open')) {
                document.body.style.overflow = 'hidden';
            } else {
                document.body.style.overflow = '';
            }
        }
        
        // Cerrar menú al hacer click en un enlace
        const navLinks = document.querySelectorAll('.header__nav-list a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (nav.classList.contains('header__nav--open')) {
                    nav.classList.remove('header__nav--open');
                    menuBtn.classList.remove('header__menu-btn--active');
                    document.body.style.overflow = '';
                }
            });
        });
        
        // Inicializar y escuchar cambios de tamaño
        initMobileMenu();
        window.addEventListener('resize', initMobileMenu);
    }
    
    // Smooth scroll para enlaces internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                e.preventDefault();
                const target = document.querySelector(targetId);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
});