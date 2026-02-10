import { emitEvent } from './utils.js';

let smoother;

export function initAnimations() {
    gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

    // 1. Inicializa ScrollSmoother
    // Nota: Em produção, requer licença do Club GSAP.
    // O script no HTML é a versão Trial (funciona localmente/codepen).
    smoother = ScrollSmoother.create({
        wrapper: '#smooth-wrapper',
        content: '#smooth-content',
        smooth: 1.5,
        effects: true,
        smoothTouch: 0.1
    });

    // 2. Lógica de Troca de Tema por Seção
    const sections = document.querySelectorAll('[data-theme-trigger]');
    
    sections.forEach(section => {
        const theme = section.getAttribute('data-theme-trigger');
        
        ScrollTrigger.create({
            trigger: section,
            start: "top 50%", 
            end: "bottom 50%",
            onEnter: () => changeTheme(theme),
            onEnterBack: () => changeTheme(theme),
            // markers: true // Descomente para debug
        });
    });

    // 3. Animações de Entrada (Reveal Text)
    gsap.utils.toArray('.reveal-text').forEach(text => {
        gsap.from(text, {
            scrollTrigger: {
                trigger: text,
                start: "top 85%"
            },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });
    });

    // 4. Parallax nas Imagens de Fundo
    gsap.utils.toArray('.bg-parallax').forEach(bg => {
        gsap.to(bg, {
            yPercent: 20,
            ease: "none",
            scrollTrigger: {
                trigger: bg.parentElement,
                scrub: true
            }
        });
    });
}

function changeTheme(theme) {
    document.body.setAttribute('data-theme', theme);
    emitEvent('themeChange', theme);
}

export function killAnimations() {
    if (smoother) smoother.kill();
    ScrollTrigger.getAll().forEach(t => t.kill());
}