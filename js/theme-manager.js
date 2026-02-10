// js/theme-manager.js

// Estado Global
const themes = ['default', 'medieval', 'glacial', 'futuristic'];
let currentTheme = localStorage.getItem('setland-theme') || 'default';

// Referências DOM (serão injetadas no HTML posteriormente)
const transitionOverlay = document.getElementById('theme-transition-overlay');
const transitionLogo = document.getElementById('transition-logo');

// Inicialização
function initTheme() {
    // Aplica o tema inicial sem animação
    document.body.setAttribute('data-theme', currentTheme);
    updateThemeUI(currentTheme);
    
    // Renderiza o Switcher Flutuante (Desktop e Mobile)
    renderThemeSwitcher();
}

// Função Principal de Troca de Tema
window.setTheme = (newTheme) => {
    if (newTheme === currentTheme) return;

    // 1. Inicia Animação de Transição (Overlay)
    playTransitionAnimation(newTheme, () => {
        // 2. Troca o estado "por baixo" do pano enquanto a tela está coberta/animando
        document.body.setAttribute('data-theme', newTheme);
        currentTheme = newTheme;
        localStorage.setItem('setland-theme', newTheme);
        
        // 3. Dispara evento para outros componentes (Navbar, Hero, etc) reagirem
        window.dispatchEvent(new CustomEvent('themeChange', { detail: newTheme }));
        
        // 4. Atualiza UI do Switcher
        updateThemeUI(newTheme);
    });
};

// Animação GSAP (Réplica do ThemeTransition.tsx)
function playTransitionAnimation(nextTheme, onSwapCallback) {
    const logos = {
        default: './assets/logo-setland.png',
        medieval: './assets/logo-medieval.png',
        glacial: './assets/logo-glacial.png',
        futuristic: './assets/logo-futuristica.png'
    };

    const tl = gsap.timeline();

    // Mostra o overlay
    tl.set(transitionOverlay, { display: 'flex', opacity: 1 })
      .set(transitionLogo, { opacity: 0, scale: 0.5, attr: { src: logos[currentTheme] } })
      
      // Logo antiga aparece no centro
      .to(transitionLogo, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.7)" })
      
      // "Swap" - Momento da troca
      .to(transitionLogo, { 
          opacity: 0, 
          scale: 0.8, 
          duration: 0.2, 
          onComplete: () => {
              // Troca a imagem da logo e aplica o tema no body
              transitionLogo.src = logos[nextTheme];
              onSwapCallback(); 
          }
      })
      .to(transitionLogo, { opacity: 1, scale: 1, duration: 0.2 })
      
      // Move a logo para a posição da Navbar (simulado fade out para cima)
      .to(transitionLogo, { y: -100, opacity: 0, duration: 0.5, ease: "power2.in" })
      .to(transitionOverlay, { opacity: 0, duration: 0.3, display: 'none' });
}

// Renderiza o Switcher (Botão flutuante)
function renderThemeSwitcher() {
    const container = document.getElementById('switcher-root');
    if(!container) return;

    container.innerHTML = `
        <div class="theme-switcher-wrapper">
            <div class="theme-options" id="theme-options">
                <button onclick="setTheme('glacial')" class="opt-btn bg-cyan-500" title="Glacial"><i data-lucide="snowflake"></i></button>
                <button onclick="setTheme('medieval')" class="opt-btn bg-amber-600" title="Medieval"><i data-lucide="crown"></i></button>
                <button onclick="setTheme('futuristic')" class="opt-btn bg-fuchsia-600" title="Futurista"><i data-lucide="cpu"></i></button>
                <button onclick="setTheme('default')" class="opt-btn bg-slate-600" title="Padrão"><i data-lucide="x"></i></button>
            </div>
            <button id="main-switcher-btn" class="main-btn">
                <i data-lucide="palette"></i>
            </button>
        </div>
    `;
    
    lucide.createIcons();

    // Lógica de abrir/fechar o switcher
    const mainBtn = document.getElementById('main-switcher-btn');
    const options = document.getElementById('theme-options');
    let isOpen = false;

    mainBtn.addEventListener('click', () => {
        isOpen = !isOpen;
        options.classList.toggle('active', isOpen);
        
        // Animação dos botões saindo (Stagger)
        if(isOpen) {
            gsap.fromTo('.opt-btn', 
                { y: 20, opacity: 0, scale: 0 },
                { y: 0, opacity: 1, scale: 1, stagger: 0.1, duration: 0.3, ease: "back.out" }
            );
        }
    });
}

function updateThemeUI(theme) {
    // Atualiza classes ativas se necessário
}

// Inicializa
document.addEventListener('DOMContentLoaded', initTheme);