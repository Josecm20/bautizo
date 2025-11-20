// animations.js - Sistema de animación premium para invitación de bautizo

class ParticleSystem {
    constructor() {
        this.container = null;
        this.colors = ['#FFD700', '#FFC0CB', '#87CEEB', '#98FB98', '#DDA0DD', '#F0E68C'];
        this.balloonColors = ['#FF6B9D', '#4ECDC4', '#FFE66D', '#A8E6CF', '#C7CEEA', '#FFB3BA'];
    }

    init() {
        // Crear contenedor de partículas
        this.container = document.createElement('div');
        this.container.className = 'confetti-container';
        document.body.appendChild(this.container);
    }

    createParticle(x, y) {
        const particle = document.createElement('div');
        particle.className = 'confetti';

        // Color aleatorio
        const color = this.colors[Math.floor(Math.random() * this.colors.length)];
        particle.style.backgroundColor = color;

        // Posición inicial cerca del clic
        particle.style.left = x + (Math.random() - 0.5) * 100 + 'px';
        particle.style.top = y + 'px';

        // Tamaño aleatorio
        const size = 8 + Math.random() * 8;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';

        // Forma aleatoria
        if (Math.random() > 0.5) {
            particle.style.borderRadius = '50%';
        }

        // Añadir al contenedor
        this.container.appendChild(particle);

        // Activar animación
        setTimeout(() => {
            particle.classList.add('active');
        }, 10);

        // Remover después de la animación
        setTimeout(() => {
            particle.remove();
        }, 3000);
    }

    createBalloon(x, y) {
        const balloon = document.createElement('div');
        balloon.className = 'balloon';

        // Color aleatorio de globo
        const color = this.balloonColors[Math.floor(Math.random() * this.balloonColors.length)];
        balloon.style.backgroundColor = color;

        // Posición inicial
        balloon.style.left = x + (Math.random() - 0.5) * 150 + 'px';
        balloon.style.top = y + 'px';

        // Variable CSS para movimiento aleatorio
        balloon.style.setProperty('--random', Math.random());

        // Añadir al contenedor
        this.container.appendChild(balloon);

        // Activar animación
        setTimeout(() => {
            balloon.classList.add('active');
        }, 10);

        // Remover después de la animación
        setTimeout(() => {
            balloon.remove();
        }, 4000);
    }

    burst(x, y, count = 50) {
        // Crear confeti
        for (let i = 0; i < count; i++) {
            setTimeout(() => {
                this.createParticle(x, y);
            }, i * 20);
        }

        // Crear globos (menos cantidad)
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                this.createBalloon(x, y);
            }, i * 50);
        }
    }
}

class EnvelopeAnimation {
    constructor() {
        this.envelope = null;
        this.giftBox = null;
        this.particles = new ParticleSystem();
        this.isAnimating = false;
    }

    init() {
        this.envelope = document.getElementById('sobre');
        this.giftBox = document.getElementById('gift-box');

        if (!this.envelope) {
            console.error('Envelope element not found');
            return;
        }

        // Inicializar sistema de partículas
        this.particles.init();

        // Crear overlay para fade out
        this.createFadeOverlay();

        // Iniciar animación de apertura de caja automáticamente
        setTimeout(() => {
            this.openGiftBox();
        }, 1000);

        // Añadir evento de clic al sobre (después de que emerge)
        this.envelope.addEventListener('click', (e) => this.handleClick(e));
    }

    openGiftBox() {
        if (!this.giftBox) return;

        // Abrir la caja
        this.giftBox.classList.add('opening');

        // Después de 1.2s, hacer emerger el sobre
        setTimeout(() => {
            this.envelope.classList.add('emerging');
        }, 1200);

        // Cuando termine de emerger (1.2s + 2s = 3.2s), añadir clase ready
        setTimeout(() => {
            this.envelope.classList.remove('emerging');
            this.envelope.classList.add('ready');
        }, 3200);

        // Ocultar completamente la caja
        setTimeout(() => {
            this.giftBox.classList.add('opened');
        }, 2500);
    }

    createFadeOverlay() {
        const overlay = document.createElement('div');
        overlay.className = 'fade-overlay';
        overlay.id = 'fade-overlay';
        document.body.appendChild(overlay);
    }

    handleClick(event) {
        if (this.isAnimating) return;
        this.isAnimating = true;

        // Obtener posición del clic
        const rect = this.envelope.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;

        // Secuencia de animación
        this.playAnimationSequence(x, y);
    }

    playAnimationSequence(x, y) {
        const overlay = document.getElementById('fade-overlay');

        // 0ms: Efecto de presionar
        this.envelope.style.transform = 'scale(0.95)';

        // 200ms: Volver a tamaño normal y abrir
        setTimeout(() => {
            this.envelope.style.transform = 'scale(1)';
            this.envelope.classList.add('opening');
        }, 200);

        // 2000ms: Explosión de confeti y globos (mitad de 3.5s)
        setTimeout(() => {
            this.particles.burst(x, y, 60);
        }, 2000);

        // 4300ms: Comenzar fade to white
        setTimeout(() => {
            overlay.classList.add('active');
        }, 4300);

        // 5000ms: Navegar a la siguiente página
        setTimeout(() => {
            window.location.href = 'bautizo.html';
        }, 5000);
    }
}

// Inicializar cuando la página esté cargada
document.addEventListener('DOMContentLoaded', () => {
    const animation = new EnvelopeAnimation();
    animation.init();
    console.log('✨ Sistema de animación premium cargado');
});
