import { emitEvent } from './utils.js';

// DADOS DO CARDÁPIO (Simplificado para o exemplo, adicione todos os itens aqui)
const menuData = [
    {
        id: 'entradas', title: 'Entradas', icon: 'utensils',
        image: './assets/entradas.webp',
        items: [
            { name: 'FRITAS ESPECIAIS', price: 'R$ 37,77', desc: 'Com bacon e creme de cheddar.' },
            { name: 'DADINHO DE QUEIJO', price: 'R$ 57,77', desc: 'Acompanha mel de abelha.' }
        ]
    },
    {
        id: 'hamburguer', title: 'Hambúrgueres', icon: 'sandwich',
        image: './assets/mignon-parmegiana.webp', // Use imagens reais
        items: [
            { name: 'X-BURGUER SETLAND', price: 'R$ 27,77', desc: '100g de queijo coalho grelhado.' },
            { name: 'BIG BURGUER', price: 'R$ 37,77', desc: 'Artesanal com molho da casa.' }
        ]
    },
    {
        id: 'pizzas', title: 'Pizzas', icon: 'pizza',
        image: './assets/fundo-castelo.webp',
        items: [
            { name: 'PIZZA SETLAND', price: 'R$ 77,77', desc: 'Cordeiro assado e molho pesto.' },
            { name: 'PIZZA DO REI', price: 'R$ 87,77', desc: 'Lombo canadense e azeitonas.' }
        ]
    }
    // ... Copie o resto do menuData do seu arquivo React aqui
];

let audioCtx = null;
let activeCategory = 'entradas';

// Inicialização
export function initMenu() {
    const container = document.getElementById('menu-items-container');
    if (!container) return; // Não estamos na página de cardápio

    renderCategories();
    renderMenuContent();
    setupDragScroll();
    setupAudio();

    // Re-renderizar quando o tema mudar
    window.addEventListener('themeChange', () => {
        renderMenuContent();
        renderCategories(); // Atualiza estilo dos botões
    });
}

// Renderiza a barra de navegação superior
function renderCategories() {
    const list = document.getElementById('category-list');
    const currentTheme = document.body.getAttribute('data-theme');
    
    list.innerHTML = menuData.map(cat => `
        <button 
            class="cat-btn ${activeCategory === cat.id ? 'active' : ''} ${currentTheme}" 
            data-id="${cat.id}"
            onclick="scrollToCategory('${cat.id}')"
        >
            <i data-lucide="${cat.icon}"></i>
            <span>${cat.title}</span>
        </button>
    `).join('');
    
    lucide.createIcons();
    
    // Adiciona listeners para clique
    document.querySelectorAll('.cat-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            activeCategory = btn.getAttribute('data-id');
            renderCategories(); // Atualiza estado visual
            playHoverSound('click');
        });
        btn.addEventListener('mouseenter', () => playHoverSound('hover'));
    });
}

// Renderiza os itens do menu baseado no tema
function renderMenuContent() {
    const container = document.getElementById('menu-items-container');
    const hero = document.getElementById('menu-hero');
    const theme = document.body.getAttribute('data-theme') || 'default';

    // 1. Atualiza o Hero (Título da página)
    if (theme === 'futuristic') {
        hero.innerHTML = `
            <div class="neon-box inline-block p-6 border-2 border-cyan-400 bg-black/80 transform -skew-x-12">
                <h1 class="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 striped-text">SYS.MENU_V3.0</h1>
                <p class="text-cyan-400 font-mono text-xs mt-2 text-right">ONLINE ///</p>
            </div>`;
    } else if (theme === 'medieval') {
        hero.innerHTML = `
            <div class="parchment-border p-8 inline-block relative">
                <h1 class="text-6xl font-serif text-[#800000] drop-shadow-md">Banquete Real</h1>
                <div class="h-1 w-24 bg-[#800000] mx-auto my-4"></div>
                <p class="text-[#5c4033] italic">Iguarias para vossas majestades.</p>
            </div>`;
    } else {
        hero.innerHTML = `<h1 class="text-5xl font-bold text-accent">Gastronomia Setland</h1>`;
    }

    // 2. Renderiza os Cards
    container.innerHTML = menuData.map(cat => {
        let cardHTML = '';

        if (theme === 'futuristic') {
            // Layout Futurista
            cardHTML = `
                <div id="cat-${cat.id}" class="menu-section future-card">
                    <div class="future-header">
                        <i data-lucide="${cat.icon}" class="text-cyan-400"></i>
                        <h2 class="text-3xl font-black italic text-white">${cat.title.toUpperCase()}</h2>
                    </div>
                    <div class="future-grid">
                        ${cat.items.map(item => `
                            <div class="future-item group">
                                <div class="flex justify-between border-b border-dashed border-gray-700 pb-2 mb-2">
                                    <span class="text-cyan-400 group-hover:text-white transition">${item.name}</span>
                                    <span class="text-white font-mono">${item.price}</span>
                                </div>
                                <p class="text-xs text-gray-500 uppercase">${item.desc || ''}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>`;
        } else if (theme === 'medieval') {
            // Layout Medieval
            cardHTML = `
                <div id="cat-${cat.id}" class="menu-section medieval-card parchment-bg">
                    <div class="medieval-header text-center mb-8">
                        <img src="${cat.image}" class="w-full h-32 object-cover rounded border-4 border-double border-[#5c4033] sepia opacity-80 mb-4">
                        <h2 class="text-4xl font-serif text-[#800000] border-b-2 border-[#800000] inline-block pb-2">${cat.title}</h2>
                    </div>
                    <div class="medieval-grid grid grid-cols-1 md:grid-cols-2 gap-8">
                        ${cat.items.map(item => `
                            <div class="medieval-item text-center">
                                <h3 class="font-bold text-lg text-[#5c4033]">${item.name}</h3>
                                <p class="text-[#800000] font-bold my-1">- ${item.price} -</p>
                                <p class="text-sm italic text-[#5c4033]/80">${item.desc || ''}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>`;
        } else {
            // Layout Padrão (Dark)
            cardHTML = `
                <div id="cat-${cat.id}" class="menu-section default-card flex flex-col md:flex-row gap-8 mb-16">
                    <div class="w-full md:w-1/3">
                        <img src="${cat.image}" class="w-full h-48 object-cover rounded-xl border border-white/10">
                        <h2 class="text-3xl font-bold mt-4 text-accent">${cat.title}</h2>
                    </div>
                    <div class="w-full md:w-2/3 grid gap-6">
                        ${cat.items.map(item => `
                            <div class="default-item">
                                <div class="flex justify-between items-baseline">
                                    <h3 class="text-lg font-bold text-white">${item.name}</h3>
                                    <div class="flex-1 mx-4 border-b border-dotted border-gray-600"></div>
                                    <span class="text-accent font-bold">${item.price}</span>
                                </div>
                                <p class="text-sm text-gray-400 mt-1">${item.desc || ''}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>`;
        }
        return cardHTML;
    }).join('');

    lucide.createIcons();
}

// --- Funções Auxiliares (Áudio e Scroll) ---

function setupAudio() {
    document.addEventListener('click', () => {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === 'suspended') audioCtx.resume();
    }, { once: true });
}

function playHoverSound(type) {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const now = audioCtx.currentTime;

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    const theme = document.body.getAttribute('data-theme');

    if (theme === 'futuristic') {
        osc.type = type === 'click' ? 'sawtooth' : 'square';
        osc.frequency.setValueAtTime(type === 'click' ? 150 : 800, now);
        osc.frequency.exponentialRampToValueAtTime(type === 'click' ? 50 : 300, now + 0.1);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    } else {
        osc.type = 'sine';
        osc.frequency.setValueAtTime(400, now);
        gain.gain.setValueAtTime(0.02, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    }

    osc.start(now);
    osc.stop(now + 0.15);
}

// Drag to Scroll (Lógica do mouse arrastando)
function setupDragScroll() {
    const slider = document.getElementById('category-list');
    let isDown = false;
    let startX;
    let scrollLeft;

    slider.addEventListener('mousedown', (e) => {
        isDown = true;
        slider.classList.add('active');
        startX = e.pageX - slider.offsetLeft;
        scrollLeft = slider.scrollLeft;
    });
    slider.addEventListener('mouseleave', () => { isDown = false; slider.classList.remove('active'); });
    slider.addEventListener('mouseup', () => { isDown = false; slider.classList.remove('active'); });
    slider.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();
        const x = e.pageX - slider.offsetLeft;
        const walk = (x - startX) * 2; 
        slider.scrollLeft = scrollLeft - walk;
    });

    // Botões de seta
    document.getElementById('scroll-left').addEventListener('click', () => {
        slider.scrollBy({ left: -200, behavior: 'smooth' });
    });
    document.getElementById('scroll-right').addEventListener('click', () => {
        slider.scrollBy({ left: 200, behavior: 'smooth' });
    });
}

// Exporta função global para o HTML chamar
window.scrollToCategory = (id) => {
    const el = document.getElementById(`cat-${id}`);
    if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 150;
        window.scrollTo({ top: y, behavior: 'smooth' });
    }
};