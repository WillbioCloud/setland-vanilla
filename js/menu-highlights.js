// js/menu-highlights.js

class MenuHighlights {
    constructor() {
        this.container = document.getElementById('menu-highlights-root');
        if (!this.container) return;

        this.render();
    }

    render() {
        // Dados do MenuHighlights.tsx
        const highlights = [
            { 
                id: '1', name: 'Picanha na Chapa', price: 'R$ 67,77',
                desc: 'Picanha grill, pão de alho, arroz branco e feijão tropeiro.', 
                img: 'https://images.unsplash.com/photo-1594041680534-e8c8cdebd659?q=80&w=600'
            },
            { 
                id: '2', name: 'Filé Mignon Kids', price: 'R$ 37,77',
                desc: 'Tiras grelhadas macias com arroz soltinho e batatas fritas.', 
                img: 'https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?q=80&w=600'
            },
            { 
                id: '3', name: 'Mignon à Parmegiana', price: 'R$ 57,77',
                desc: 'Filé mignon empanado crocante, arroz branco e legumes.', 
                img: './assets/mignon-parmegiana.webp'
            }
        ];

        this.container.innerHTML = `
            <section class="menu-highlights-section">
                <div class="container relative z-10">
                    <div class="flex flex-col md:flex-row justify-between items-end mb-12">
                        <div class="max-w-xl">
                            <h2 class="text-3xl font-bold text-white mb-2">Gastronomia Temática</h2>
                            <p class="text-slate-400">Sabores épicos para repor suas energias entre uma era e outra.</p>
                        </div>
                        <a href="cardapio.html" class="flex items-center gap-2 text-accent font-bold hover:underline mt-4 md:mt-0">
                            Ver Cardápio Completo <i data-lucide="arrow-right"></i>
                        </a>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        ${highlights.map(item => `
                            <div class="menu-highlight-card">
                                <img src="${item.img}" alt="${item.name}" class="menu-img">
                                <div>
                                    <div class="flex justify-between items-start mb-1">
                                        <h4 class="font-bold text-white text-lg">${item.name}</h4>
                                    </div>
                                    <span class="text-accent font-bold text-sm bg-accent/10 px-2 py-1 rounded inline-block mb-2">${item.price}</span>
                                    <p class="text-sm text-slate-500 line-clamp-2">${item.desc}</p>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="absolute inset-0 overflow-hidden pointer-events-none">
                    <div class="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-900/10 to-transparent"></div>
                </div>
            </section>
        `;
        
        lucide.createIcons();
    }
}

// Inicializa
document.addEventListener('DOMContentLoaded', () => new MenuHighlights());