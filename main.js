// =============================
// FAQ Toggle
// =============================
const faqs = document.querySelectorAll('.faq');

faqs.forEach(faq => {
    faq.addEventListener('click', () => {
        faq.classList.toggle('open');

        const icon = faq.querySelector('.faq_icon i');
        icon.className = icon.className === 'uil uil-plus'
            ? 'uil uil-minus'
            : 'uil uil-plus';
    });
});


// =============================
// Sidebar Open/Close
// =============================
let navLinks = document.querySelector(".nav-links");
let menuOpenBtn = document.querySelector(".navbar .bx-menu");
let menuCloseBtn = document.querySelector(".nav-links .bx-x");

menuOpenBtn.onclick = () => navLinks.style.right = "0";
menuCloseBtn.onclick = () => navLinks.style.right = "-100%";


// =============================
// Dropdown Menus (Desktop + Mobile)
// =============================
document.addEventListener('DOMContentLoaded', function() {
    const isMobile = () => window.innerWidth <= 768;

    function setupDropdown(arrowSelector, menuSelector) {
        const arrow = document.querySelector(arrowSelector);
        const menu = document.querySelector(menuSelector);
        const parentLi = arrow ? arrow.closest('li') : null;

        if (!arrow || !menu || !parentLi) return;

        if (menuSelector === '.india-sub-menu') {
            menu.style.maxHeight = '70vh';
            menu.style.overflowY = 'auto';
            menu.addEventListener('touchmove', e => e.stopPropagation());
        }

        let isOpen = false;

        parentLi.addEventListener('mouseenter', function() {
            if (!isMobile()) {
                menu.style.display = 'block';
                arrow.style.transform = 'rotate(180deg)';
            }
        });

        parentLi.addEventListener('mouseleave', function() {
            if (!isMobile()) {
                menu.style.display = 'none';
                arrow.style.transform = 'rotate(0)';
            }
        });

        arrow.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();

            if (isMobile()) {
                isOpen = !isOpen;

                document.querySelectorAll('.sub-menu').forEach(m => {
                    if (m !== menu) m.style.display = 'none';
                });

                document.querySelectorAll('.arrow').forEach(a => {
                    if (a !== arrow) a.style.transform = 'rotate(0)';
                });

                menu.style.display = isOpen ? 'block' : 'none';
                arrow.style.transform = isOpen ? 'rotate(180deg)' : 'rotate(0)';
            }
        });

        parentLi.addEventListener('click', function(e) {
            if (isMobile() && (e.target === parentLi || e.target === parentLi.querySelector('a'))) {
                e.preventDefault();
                isOpen = !isOpen;

                menu.style.display = isOpen ? 'block' : 'none';
                arrow.style.transform = isOpen ? 'rotate(180deg)' : 'rotate(0)';
            }
        });
    }

    setupDropdown('.js-arrow', '.js-sub-menu');
    setupDropdown('.study-arrow', '.study-sub-menu');
    setupDropdown('.india-arrow', '.india-sub-menu');
    setupDropdown('.indiaStudy-arrow', '.indiaStudy-sub-menu');

    document.addEventListener('click', function(e) {
        if (!e.target.closest('.sub-menu') && !e.target.closest('.arrow')) {
            document.querySelectorAll('.sub-menu').forEach(menu => menu.style.display = 'none');
            document.querySelectorAll('.arrow').forEach(arrow => arrow.style.transform = 'rotate(0)');
        }
    });

    window.addEventListener('resize', function() {
        if (!isMobile()) {
            document.querySelectorAll('.sub-menu').forEach(menu => menu.style.display = 'none');
            document.querySelectorAll('.arrow').forEach(arrow => arrow.style.transform = 'rotate(0)');
        }
    });
});


// =============================
// Navbar Scroll Effect
// =============================
document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 20) {
            navbar.classList.remove('transparent');
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
            navbar.classList.add('transparent');
        }
    });
});


// =============================
// GALLERY POPUP / LIGHTBOX
// =============================
document.querySelectorAll('.gallery-card img').forEach(img => {
    img.addEventListener('click', () => {
        document.getElementById('popup-image').src = img.src;
        document.getElementById('img-popup-overlay').style.display = 'flex';
    });
});

// Close popup on click
document.getElementById('img-popup-overlay').addEventListener('click', () => {
    document.getElementById('img-popup-overlay').style.display = 'none';
});
