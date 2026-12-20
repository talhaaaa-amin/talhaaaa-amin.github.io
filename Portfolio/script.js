const menuButton = document.querySelector('.menu-btn');
const navigation = document.querySelector('#navbar ul');

menuButton?.addEventListener('click', () => {
    const isOpen = navigation?.classList.toggle('active') ?? false;
    menuButton.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
        const targetId = anchor.getAttribute('href');
        const target = targetId ? document.querySelector(targetId) : null;
        if (!target) return;

        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
        navigation?.classList.remove('active');
        menuButton?.setAttribute('aria-expanded', 'false');
    });
});

window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (navbar) {
        navbar.style.boxShadow = window.scrollY > 100
            ? '0 2px 10px rgba(0, 0, 0, 0.1)'
            : 'none';
    }
});

const currentYear = document.getElementById('current-year');
if (currentYear) currentYear.textContent = String(new Date().getFullYear());