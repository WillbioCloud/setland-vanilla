import { updateLogo } from './utils.js';

export function initUI() {
    // 1. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) navbar.style.padding = '0.8rem 0';
        else navbar.style.padding = '1.2rem 0';
    });

    // 2. Menu Mobile
    const mobileMenu = document.getElementById('mobile-menu');
    const toggleBtn = document.getElementById('mobile-toggle');
    const closeBtn = document.getElementById('close-mobile');
    const links = document.querySelectorAll('.mobile-link');

    const toggleMenu = () => mobileMenu.classList.toggle('active');
    
    if(toggleBtn) toggleBtn.addEventListener('click', toggleMenu);
    if(closeBtn) closeBtn.addEventListener('click', toggleMenu);
    links.forEach(link => link.addEventListener('click', toggleMenu));

    // 3. Modal de Ingressos
    const modal = document.getElementById('ticket-modal');
    const openBtns = document.querySelectorAll('.open-ticket-modal');
    const closeModalBtn = document.getElementById('close-modal');

    const openModal = () => modal.classList.add('active');
    const closeModal = () => modal.classList.remove('active');

    openBtns.forEach(btn => btn.addEventListener('click', openModal));
    if(closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
    
    // Fechar ao clicar fora
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    // 4. Listener de Tema para Logo
    window.addEventListener('themeChange', (e) => {
        updateLogo(e.detail);
    });

    // Inicializa ícones
    lucide.createIcons();
}