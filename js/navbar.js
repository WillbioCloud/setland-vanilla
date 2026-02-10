// js/navbar.js

class Navbar {
    constructor() {
        this.render();
        this.bindEvents();
        this.listenToTheme();
    }

    render() {
        const container = document.getElementById('navbar-root');
        container.innerHTML = `
            <nav class="navbar" id="main-nav">
                <div class="nav-container container">
                    <div class="logo-wrapper" onclick="window.scrollTo(0,0)">
                        <img id="nav-logo" src="./assets/logo-setland.png" alt="Setland" class="nav-logo-img">
                    </div>

                    <div class="nav-links desktop-only">
                        <a href="#hero" class="nav-link">O Parque</a>
                        <a href="#eras" class="nav-link">3 Eras</a>
                        <a href="#attractions" class="nav-link">Atrações</a>
                        <a href="#menu" class="nav-link">Gastronomia</a>
                        <a href="#" class="btn-ticket" id="btn-ticket-nav">Ingressos</a>
                        <div class="social-icons">
                            <i data-lucide="instagram"></i>
                            <i data-lucide="facebook"></i>
                        </div>
                    </div>

                    <button class="mobile-toggle" id="mobile-toggle">
                        <i data-lucide="menu"></i>
                    </button>
                </div>
            </nav>

            <div class="mobile-menu" id="mobile-menu">
                <div class="mobile-links">
                    <a href="#hero" class="m-link">O Parque</a>
                    <a href="#eras" class="m-link">3 Eras</a>
                    <a href="#attractions" class="m-link">Atrações</a>
                    <a href="#menu" class="m-link">Cardápio</a>
                    <a href="#" class="btn-ticket mobile">Comprar Ingressos</a>
                </div>
            </div>
        `;
        lucide.createIcons();
    }

    bindEvents() {
        const nav = document.getElementById('main-nav');
        const toggle = document.getElementById('mobile-toggle');
        const menu = document.getElementById('mobile-menu');
        const links = document.querySelectorAll('.m-link');

        // Scroll Effect
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) nav.classList.add('scrolled');
            else nav.classList.remove('scrolled');
        });

        // Mobile Menu
        toggle.addEventListener('click', () => {
            const isOpen = menu.classList.toggle('active');
            toggle.innerHTML = isOpen ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
            lucide.createIcons();
        });

        links.forEach(l => l.addEventListener('click', () => {
            menu.classList.remove('active');
            toggle.innerHTML = '<i data-lucide="menu"></i>';
            lucide.createIcons();
        }));
    }

    listenToTheme() {
        const logo = document.getElementById('nav-logo');
        const btn = document.getElementById('btn-ticket-nav');
        
        const logos = {
            default: './assets/logo-setland.png',
            medieval: './assets/logo-medieval.png',
            glacial: './assets/logo-glacial.png',
            futuristic: './assets/logo-futuristica.png'
        };

        const btnTexts = {
            default: 'Ingressos',
            medieval: 'Garantir Vaga',
            glacial: 'Expedição',
            futuristic: 'GET_ACCESS'
        };

        window.addEventListener('themeChange', (e) => {
            const theme = e.detail;
            
            // Troca suave da Logo
            gsap.to(logo, { opacity: 0, duration: 0.2, onComplete: () => {
                logo.src = logos[theme] || logos.default;
                
                // Adiciona efeitos de sombra na logo baseado no tema (classes CSS)
                logo.className = `nav-logo-img theme-${theme}`;
                
                gsap.to(logo, { opacity: 1, duration: 0.2 });
            }});

            // Atualiza Texto do Botão
            if(btn) btn.innerText = btnTexts[theme] || 'Ingressos';
        });
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new Navbar();
});