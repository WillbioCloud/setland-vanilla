// Gerencia a troca suave da logo na Navbar
export const updateLogo = (theme) => {
    const logo = document.getElementById('nav-logo');
    if (!logo) return;

    const logos = {
        medieval: './assets/logo-medieval.png',
        glacial: './assets/logo-glacial.png',
        futuristic: './assets/logo-futuristica.png',
        default: './assets/logo-setland.png'
    };

    const newSrc = logos[theme] || logos.default;
    if (logo.getAttribute('src') === newSrc) return;

    logo.style.opacity = 0;
    logo.style.transform = "scale(0.8)";
    
    setTimeout(() => {
        logo.src = newSrc;
        logo.style.opacity = 1;
        logo.style.transform = "scale(1)";
    }, 300);
};

// Emite eventos customizados
export const emitEvent = (name, detail) => {
    window.dispatchEvent(new CustomEvent(name, { detail }));
};