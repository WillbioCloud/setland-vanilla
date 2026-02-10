// js/hero.js

class Hero {
    constructor() {
        this.container = document.getElementById('hero');
        if (!this.container) return; // Se não estiver na home, aborta

        this.render();
        this.bgLayer = document.querySelector('.hero-bg-layer');
        this.content = document.querySelector('.hero-content');
        this.title = document.querySelector('.hero-title');
        this.desc = document.querySelector('.hero-desc');
        this.buttons = document.getElementById('hero-buttons');
        
        // Listeners
        window.addEventListener('themeChange', (e) => this.updateTheme(e.detail));
        window.addEventListener('mousemove', (e) => this.handleParallax(e));
        
        // Inicializa com o tema atual
        const initialTheme = document.body.getAttribute('data-theme') || 'default';
        this.updateTheme(initialTheme);
        
        // Animação de Entrada
        gsap.to(this.content, { opacity: 1, y: 0, duration: 1, delay: 0.5, ease: "power3.out" });
    }

    render() {
        this.container.innerHTML = `
            <div class="hero-bg-layer" id="hero-bg"></div>
            <div class="glacial-overlay" id="hero-overlay" style="display:none;"></div>
            
            <video id="medieval-video" class="hero-video" loop muted playsinline style="display:none;">
                <source src="https://res.cloudinary.com/dxplpg36m/video/upload/v1765849320/V%C3%ADdeo_Drone_Castelo_Setland_Gerado_emeqwk.mp4" type="video/mp4">
            </video>

            <div class="absolute inset-0 bg-black/40 z-0"></div>

            <div class="hero-content">
                <h1 class="hero-title">SETLAND</h1>
                <p class="hero-desc">Uma experiência imersiva através do tempo.</p>
                
                <div class="flex flex-col md:flex-row gap-4 justify-center" id="hero-buttons">
                    <button class="btn-ticket">Ingressos</button>
                    <button class="btn-outline">Explorar</button>
                </div>
            </div>

            <div class="scroll-indicator" onclick="document.getElementById('eras').scrollIntoView({behavior:'smooth'})">
                <span class="text-xs uppercase tracking-widest">Role</span>
                <i data-lucide="chevron-down"></i>
            </div>
        `;
        lucide.createIcons();
    }

    updateTheme(theme) {
        const bg = document.getElementById('hero-bg');
        const overlay = document.getElementById('hero-overlay');
        const video = document.getElementById('medieval-video');
        
        // Configurações de Texto e Botões
        const contentMap = {
            default: {
                title: 'SETLAND',
                desc: 'Do gelo eterno ao futuro neon.',
                btn1: 'Garantir Ingressos',
                btn2: 'Explorar',
                bg: './assets/castelo-bg.webp',
                overlay: false
            },
            medieval: {
                title: 'ERA MEDIEVAL',
                desc: 'Castelos, dragões e duelos épicos.',
                btn1: 'Garantir Vaga',
                btn2: 'Ver o Reino',
                bg: './assets/castelo-bg.webp', // Fallback para vídeo
                overlay: false
            },
            glacial: {
                title: 'ERA GLACIAL',
                desc: 'Enfrente ventos congelantes e descubra o desconhecido.',
                btn1: 'Expedição',
                btn2: 'Explorar',
                bg: './assets/fundo-castelo.webp',
                overlay: './assets/blue-background.webp' // Overlay azulado
            },
            futuristic: {
                title: 'ERA FUTURISTA',
                desc: 'Realidade aumentada e velocidade da luz.',
                btn1: 'Acessar Sistema',
                btn2: 'Iniciar',
                bg: './assets/Robo.webp',
                overlay: false
            }
        };

        const data = contentMap[theme] || contentMap.default;

        // 1. Atualiza Textos com animação
        gsap.to([this.title, this.desc], {
            opacity: 0, y: -20, duration: 0.3, 
            onComplete: () => {
                this.title.innerText = data.title;
                this.desc.innerText = data.desc;
                
                // Aplica classes de estilo
                this.title.className = `hero-title ${theme}`;
                
                // Atualiza Botões (Recria para limpar estilos anteriores)
                this.buttons.innerHTML = `
                    <button class="btn-ticket ${theme === 'futuristic' ? 'neon' : ''}" onclick="openTicketModal()">${data.btn1}</button>
                    <button class="btn-outline text-white border-white hover:bg-white/10" onclick="document.getElementById('eras').scrollIntoView({behavior:'smooth'})">${data.btn2}</button>
                `;

                gsap.to([this.title, this.desc], { opacity: 1, y: 0, duration: 0.5 });
            }
        });

        // 2. Atualiza Backgrounds
        if (theme === 'medieval') {
            video.style.display = 'block';
            video.play();
            bg.style.opacity = 0; // Esconde imagem estática
        } else {
            video.style.display = 'none';
            video.pause();
            bg.style.backgroundImage = `url(${data.bg})`;
            bg.style.opacity = 1;
        }

        // 3. Overlay Glacial
        if (data.overlay) {
            overlay.style.display = 'block';
            overlay.style.backgroundImage = `url(${data.overlay})`;
        } else {
            overlay.style.display = 'none';
        }
    }

    handleParallax(e) {
        const x = (e.clientX / window.innerWidth - 0.5) * 20;
        const y = (e.clientY / window.innerHeight - 0.5) * 20;

        // Move o fundo suavemente oposto ao mouse
        gsap.to('#hero-bg', { x: -x, y: -y, duration: 1 });
        gsap.to('.hero-content', { x: x * 0.5, y: y * 0.5, duration: 1 });
    }
}

// Inicializa
document.addEventListener('DOMContentLoaded', () => new Hero());