// js/particles.js

class ThemeEffects {
    constructor() {
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.animationId = null;
        
        this.canvas.id = 'theme-effects-canvas';
        this.canvas.style.position = 'fixed';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.width = '100%';
        this.canvas.style.height = '100%';
        this.canvas.style.pointerEvents = 'none';
        this.canvas.style.zIndex = '1'; // Atrás do conteúdo, na frente do BG
        
        document.body.prepend(this.canvas);
        
        window.addEventListener('resize', () => this.resize());
        window.addEventListener('themeChange', (e) => this.setTheme(e.detail));
        
        this.resize();
        // Inicia com o tema atual
        this.setTheme(document.body.getAttribute('data-theme') || 'default');
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    setTheme(theme) {
        this.theme = theme;
        this.particles = [];
        
        if (this.animationId) cancelAnimationFrame(this.animationId);
        
        if (theme === 'default') {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
            return;
        }

        this.initParticles();
        this.animate();
    }

    initParticles() {
        const count = this.theme === 'glacial' ? 100 : this.theme === 'medieval' ? 50 : 80;
        
        for (let i = 0; i < count; i++) {
            this.particles.push(this.createParticle());
        }
    }

    createParticle() {
        const w = this.canvas.width;
        const h = this.canvas.height;
        
        return {
            x: Math.random() * w,
            y: Math.random() * h,
            radius: Math.random() * (this.theme === 'futuristic' ? 1.5 : 3) + 0.5,
            speedY: Math.random() * (this.theme === 'medieval' ? -2 : 2) + 0.5, // Medieval sobe (fogo), outros descem
            speedX: Math.random() * 2 - 1,
            opacity: Math.random() * 0.5 + 0.1
        };
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach(p => {
            this.ctx.beginPath();
            this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            
            // Cores baseadas no tema
            if (this.theme === 'glacial') this.ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
            else if (this.theme === 'medieval') this.ctx.fillStyle = `rgba(255, 100, 0, ${p.opacity})`; // Brasa
            else if (this.theme === 'futuristic') this.ctx.fillStyle = `rgba(0, 243, 255, ${p.opacity})`; // Neon
            
            this.ctx.fill();

            // Movimento
            p.y += p.speedY;
            p.x += p.speedX;

            // Reset se sair da tela
            if (this.theme === 'medieval') {
                if (p.y < -10) { p.y = this.canvas.height; p.x = Math.random() * this.canvas.width; }
            } else {
                if (p.y > this.canvas.height) { p.y = -10; p.x = Math.random() * this.canvas.width; }
            }
        });

        this.animationId = requestAnimationFrame(() => this.animate());
    }
}

// Inicializa Efeitos
document.addEventListener('DOMContentLoaded', () => {
    new ThemeEffects();
});