// js/footer.js

class Footer {
    constructor() {
        this.container = document.getElementById('footer-root');
        if (!this.container) return;

        this.render();
        window.addEventListener('themeChange', (e) => this.updateLogo(e.detail));
        
        // Inicializa logo correta
        const initialTheme = document.body.getAttribute('data-theme') || 'default';
        this.updateLogo(initialTheme);
    }

    render() {
        this.container.innerHTML = `
            <footer id="contato" class="main-footer">
                <div class="container mx-auto px-4 pb-12">
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                        
                        <div class="footer-col">
                            <img id="footer-logo" src="./assets/logo-setland.png" alt="SetLand" class="footer-logo">
                            <p class="text-sm leading-relaxed mb-6">
                                O maior parque temático do centro-oeste. Viva experiências inesquecíveis através das eras.
                            </p>
                            <div class="flex gap-4">
                                <a href="#" class="text-slate-400 hover:text-white transition"><i data-lucide="instagram"></i></a>
                                <a href="#" class="text-slate-400 hover:text-white transition"><i data-lucide="facebook"></i></a>
                                <a href="#" class="text-slate-400 hover:text-white transition"><i data-lucide="youtube"></i></a>
                            </div>
                        </div>

                        <div class="footer-col">
                            <h4>Navegação</h4>
                            <a href="#hero" class="footer-link">Início</a>
                            <a href="#eras" class="footer-link">3 Eras</a>
                            <a href="#attractions-root" class="footer-link">Atrações</a>
                            <a href="cardapio.html" class="footer-link">Gastronomia</a>
                            <a href="#" onclick="openTicketModal()" class="footer-link text-accent">Ingressos</a>
                        </div>

                        <div class="footer-col">
                            <h4>Contato</h4>
                            <div class="footer-contact-item">
                                <i data-lucide="map-pin" class="text-accent shrink-0"></i>
                                <span class="text-sm">Av. das Termas, 1000 - Caldas Novas, GO</span>
                            </div>
                            <div class="footer-contact-item">
                                <i data-lucide="phone" class="text-accent shrink-0"></i>
                                <span class="text-sm">(64) 3453-0000</span>
                            </div>
                            <div class="footer-contact-item">
                                <i data-lucide="mail" class="text-accent shrink-0"></i>
                                <span class="text-sm">contato@setland.com.br</span>
                            </div>
                            <button class="btn-outline w-full mt-4 text-sm py-2">Falar no WhatsApp</button>
                        </div>

                        <div class="footer-col">
                            <h4>Localização</h4>
                            <div class="map-container">
                                <iframe 
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3826.664658143666!2d-48.6246!3d-17.7447!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTfCsDQ0JzQwLjkiUyA0OMKwMzcnMjguNiJX!5e0!3m2!1spt-BR!2sbr!4v1620000000000!5m2!1spt-BR!2sbr" 
                                    width="100%" height="100%" style="border:0;" allowfullscreen="" loading="lazy">
                                </iframe>
                            </div>
                        </div>

                    </div>
                    
                    <div class="footer-bottom">
                        <p>&copy; 2026 SetLand Parque Temático. Todos os direitos reservados.</p>
                        <p class="mt-2 opacity-50 text-xs">Desenvolvido por WillBioCloud</p>
                    </div>
                </div>
            </footer>
        `;
        lucide.createIcons();
    }

    updateLogo(theme) {
        const logo = document.getElementById('footer-logo');
        const logos = {
            default: './assets/logo-setland.png',
            medieval: './assets/logo-medieval.png',
            glacial: './assets/logo-glacial.png',
            futuristic: './assets/logo-futuristica.png'
        };
        if(logo) logo.src = logos[theme] || logos.default;
    }
}

// Inicializa
document.addEventListener('DOMContentLoaded', () => new Footer());