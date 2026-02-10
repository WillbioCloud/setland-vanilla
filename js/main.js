// js/main.js (Atualizado)
import { initAnimations, killAnimations } from './animations.js';
import { initUI } from './ui.js';
import { initMenu } from './menu.js'; // Novo
import { initChat } from './chat.js'; // Novo

const swup = new Swup({ containers: ['#swup'] });

function initGlobal() {
    initUI();
    initAnimations();
    initChat(); // Chat é global
    
    // Verifica se está na página de menu
    if (document.getElementById('menu-items-container')) {
        initMenu();
    }
}

document.addEventListener('DOMContentLoaded', initGlobal);

swup.hooks.before('content:replace', killAnimations);
swup.hooks.on('content:replace', () => {
    window.scrollTo(0, 0);
    initGlobal();
});