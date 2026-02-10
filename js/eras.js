// js/eras.js

class ErasSection {
    constructor() {
        this.container = document.getElementById('eras');
        if (!this.container) return;

        // Dados das Eras
        this.eras = [
            {
                id: 'medieval',
                title: 'Era Medieval',
                desc: 'Viaje para um tempo de cavaleiros e lendas. Participe de banquetes reais e torneios.',
                bg: './assets/Vila-medieval.png',
                color: '#f59e0b',
                features: ['Banquete Real', 'Torneios de Justa', 'Vila Temática']
            },
            {
                id: 'glacial',
                title: 'Era Glacial',
                desc: 'Um mundo de gelo eterno. Esculturas magníficas e uma temperatura desafiadora.',
                bg: './assets/Glacial.jpg',
                color: '#22d3ee',
                features: ['Esculturas de Gelo', '-17°C Experience', 'Pista de Patinação']
            },
            {
                id: 'futuristic',
                title: 'Era Futurista',
                desc: 'O amanhã chegou. Tecnologia de ponta, neons e simulações avançadas.',
                bg: './assets/blue-background.webp',
                color: '#d946ef',
                features: ['Realidade Virtual', 'Arena Laser', 'Gastronomia Molecular']
            }
        ];

        this.activeIndex = 0;
        this.timer = null;
        this.interval = 5000; // 5 segundos por slide
        
        this.render();
        this.startAutoPlay();
    }

    render() {
        this.container.innerHTML = `
            ${this.eras.map((era, i) => `
                <div class="eras-bg ${i === 0 ? 'active' : ''}" id="bg-${era.id}" style="background-image: url('${era.bg}')"></div>
            `).join('')}
            
            <div class="absolute inset-0 bg-black/60 z-0"></div>
            
            <div id="snow-container" class="snow-container" style="display:none;"></div>

            <div class="eras-container container">
                
                <div class="eras-nav-col">
                    <h3 class="text-xs uppercase tracking-widest text-slate-400 mb-6">Escolha sua Destino</h3>
                    <div id="eras-nav-buttons">
                        ${this.eras.map((era, i) => `
                            <button class="era-nav-btn ${i === 0 ? 'active' : ''}" onclick="window.erasInstance.setActive(${i})">
                                <div class="flex-1">
                                    <span class="font-bold text-lg block">${era.title}</span>
                                    <div class="era-progress-bar">
                                        <div class="era-progress-fill" id="progress-${i}" style="background: ${era.color}"></div>
                                    </div>
                                </div>
                            </button>
                        `).join('')}
                    </div>
                </div>

                <div class="eras-content-col">
                    <div id="era-info-content">
                        </div>
                    
                    <div class="mt-8">
                        <button class="btn-ticket" onclick="openTicketModal()">Visitar Agora</button>
                    </div>
                </div>
            </div>
        `;

        // Exporta instância para o escopo global (para o onclick funcionar)
        window.erasInstance = this;
        this.updateContent(0);
    }

    setActive(index) {
        if (this.activeIndex === index) return;
        this.activeIndex = index;
        
        this.updateContent(index);
        this.updateUI(index);
        this.resetTimer();
    }

    updateContent(index) {
        const era = this.eras[index];
        const container = document.getElementById('era-info-content');
        
        // Animação de saída
        gsap.to(container, { opacity: 0, y: -20, duration: 0.3, onComplete: () => {
            // Renderiza novo conteúdo
            container.innerHTML = `
                <h2 class="era-info-title" style="color: ${era.color}">${era.title}</h2>
                <p class="era-info-desc">${era.desc}</p>
                <div class="feature-list">
                    ${era.features.map(f => `
                        <div class="feature-item">
                            <i data-lucide="check-circle" style="color: ${era.color}"></i>
                            <span class="font-bold text-white">${f}</span>
                        </div>
                    `).join('')}
                </div>
            `;
            lucide.createIcons();

            // Animação de entrada
            gsap.to(container, { opacity: 1, y: 0, duration: 0.5 });
            gsap.from('.feature-item', { opacity: 0, x: -20, stagger: 0.1, duration: 0.4 });
        }});

        // Troca Background
        document.querySelectorAll('.eras-bg').forEach(bg => bg.classList.remove('active'));
        document.getElementById(`bg-${era.id}`).classList.add('active');

        // Neve no Glacial
        const snow = document.getElementById('snow-container');
        if (era.id === 'glacial') {
            snow.style.display = 'block';
            this.startSnow();
        } else {
            snow.style.display = 'none';
            snow.innerHTML = ''; // Limpa flocos
        }
    }

    updateUI(index) {
        // Atualiza botões
        document.querySelectorAll('.era-nav-btn').forEach((btn, i) => {
            btn.classList.toggle('active', i === index);
            const bar = btn.querySelector('.era-progress-fill');
            bar.style.width = i === index ? '100%' : '0%';
        });
    }

    startAutoPlay() {
        this.resetTimer();
        this.timer = setInterval(() => {
            const nextIndex = (this.activeIndex + 1) % this.eras.length;
            this.setActive(nextIndex);
        }, this.interval);
    }

    resetTimer() {
        if (this.timer) clearInterval(this.timer);
        this.timer = setInterval(() => {
            const nextIndex = (this.activeIndex + 1) % this.eras.length;
            this.setActive(nextIndex);
        }, this.interval);
        
        // Reseta barra de progresso visual (opcional: animação CSS)
        document.querySelectorAll('.era-progress-fill').forEach(bar => bar.style.width = '0%');
        const currentBar = document.getElementById(`progress-${this.activeIndex}`);
        if(currentBar) {
            // Truque para reiniciar animação CSS se usasse keyframes, 
            // aqui estamos simplificando com width direto
            currentBar.style.width = '100%'; 
        }
    }

    startSnow() {
        const container = document.getElementById('snow-container');
        if (container.children.length > 0) return; // Já tem neve

        for (let i = 0; i < 30; i++) {
            const flake = document.createElement('div');
            flake.className = 'snowflake';
            flake.innerHTML = '❄';
            flake.style.left = Math.random() * 100 + '%';
            flake.style.fontSize = Math.random() * 1 + 0.5 + 'rem';
            flake.style.opacity = Math.random() * 0.5 + 0.3;
            flake.style.animationDuration = Math.random() * 3 + 2 + 's';
            flake.style.animationDelay = Math.random() * 2 + 's';
            container.appendChild(flake);
        }
    }
}

// Inicializa
document.addEventListener('DOMContentLoaded', () => new ErasSection());