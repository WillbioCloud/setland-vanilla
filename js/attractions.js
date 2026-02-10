// js/attractions.js

class AttractionsSection {
    constructor() {
        this.container = document.getElementById('attractions-root');
        if (!this.container) return;

        // Dados baseados no Attractions.tsx
        this.attractions = [
            { id: '1', name: 'Parque de Gelo', category: 'scenery', era: 'glacial', img: './assets/Glacial.jpg', desc: 'Temperatura abaixo de -17°C.' },
            { id: '2', name: 'Playground', category: 'kids', era: 'glacial', img: './assets/Playground.webp', desc: 'Uma miniatura do castelo de gelo.' },
            { id: '3', name: 'Vila Medieval', category: 'scenery', era: 'medieval', img: './assets/Vila-medieval.png', desc: 'Cenário medieval com casa e artigos medievais.' },
            { id: '4', name: 'Guilhotina', category: 'radical', era: 'medieval', img: './assets/Guilhotina.webp', desc: 'Teste sua coragem na guilhotina.' },
            { id: '5', name: 'Combate de Sabre', category: 'radical', era: 'futuristic', img: './assets/Combate-sabre.png', desc: 'Lutas coreografadas com sabres de luz.' },
            { id: '6', name: 'Realidade Virtual', category: 'radical', era: 'futuristic', img: './assets/Robo.webp', desc: 'Simuladores de última geração.' }
        ];

        this.currentFilter = 'all';
        this.render();
        this.setupFilters();
        
        // Ouve mudanças de tema para atualizar estilos dos cards
        window.addEventListener('themeChange', (e) => this.updateCardStyles(e.detail));
        
        // Aplica estilo inicial
        const initialTheme = document.body.getAttribute('data-theme') || 'default';
        this.updateCardStyles(initialTheme);
    }

    render() {
        this.container.innerHTML = `
            <section class="attractions-section">
                <div class="container">
                    <div class="text-center mb-12">
                        <h2 class="text-4xl font-bold text-white mb-4">Nossas Atrações</h2>
                        <p class="text-slate-400">Descubra aventuras para todas as idades.</p>
                    </div>

                    <div class="filters-container">
                        <button class="filter-btn active" data-filter="all">Todas</button>
                        <button class="filter-btn" data-filter="kids">Kids</button>
                        <button class="filter-btn" data-filter="radical">Radical</button>
                        <button class="filter-btn" data-filter="scenery">Cenários</button>
                    </div>

                    <div class="attractions-grid" id="attr-grid">
                        ${this.generateCardsHTML(this.attractions)}
                    </div>
                </div>
            </section>
        `;
    }

    generateCardsHTML(items) {
        return items.map(item => `
            <div class="attr-card opacity-0 scale-95" data-category="${item.category}">
                <div class="attr-img-box">
                    <img src="${item.img}" alt="${item.name}" class="attr-img">
                    <span class="attr-badge">${item.category}</span>
                </div>
                <div class="attr-content">
                    <h3 class="attr-title">${item.name}</h3>
                    <p class="attr-desc">${item.desc}</p>
                    <div class="attr-footer">
                        <span class="text-xs uppercase opacity-50 tracking-widest">${item.era}</span>
                        <a href="#" class="attr-link">Detalhes <i data-lucide="arrow-right" size="16"></i></a>
                    </div>
                </div>
            </div>
        `).join('');
    }

    setupFilters() {
        const buttons = this.container.querySelectorAll('.filter-btn');
        const grid = document.getElementById('attr-grid');

        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active de todos
                buttons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const filter = btn.getAttribute('data-filter');
                this.filterItems(filter);
            });
        });
    }

    filterItems(category) {
        const grid = document.getElementById('attr-grid');
        const filtered = category === 'all' 
            ? this.attractions 
            : this.attractions.filter(item => item.category === category);

        // Animação de Saída
        gsap.to('.attr-card', { 
            opacity: 0, scale: 0.9, duration: 0.2, 
            onComplete: () => {
                grid.innerHTML = this.generateCardsHTML(filtered);
                lucide.createIcons();
                this.updateCardStyles(document.body.getAttribute('data-theme'));
                
                // Animação de Entrada
                gsap.to('.attr-card', { opacity: 1, scale: 1, duration: 0.4, stagger: 0.05 });
            }
        });
    }

    updateCardStyles(theme) {
        const cards = document.querySelectorAll('.attr-card');
        const buttons = document.querySelectorAll('.filter-btn');
        const links = document.querySelectorAll('.attr-link');

        // Configuração de Cores por Tema
        const colors = {
            default: '#00f3ff',
            medieval: '#f59e0b',
            glacial: '#22d3ee',
            futuristic: '#d946ef'
        };
        const color = colors[theme] || colors.default;

        // Atualiza Botões de Filtro
        buttons.forEach(btn => {
            // Remove classes antigas
            btn.classList.remove('theme-medieval', 'theme-glacial', 'theme-futuristic');
            if (theme !== 'default') btn.classList.add(`theme-${theme}`);
        });

        // Atualiza Cards
        cards.forEach(card => {
            card.classList.remove('theme-medieval', 'theme-glacial', 'theme-futuristic');
            if (theme !== 'default') card.classList.add(`theme-${theme}`);
        });

        // Atualiza Links
        links.forEach(link => {
            link.style.color = color;
            link.innerHTML = theme === 'futuristic' ? 'ACCESS_DATA >' : 'Detalhes &rarr;';
        });
    }
}

// Inicializa
document.addEventListener('DOMContentLoaded', () => new AttractionsSection());