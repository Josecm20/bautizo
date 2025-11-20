// music.js - Sistema de audio simple con HTML5

document.addEventListener('DOMContentLoaded', function () {
    const audio = document.getElementById('background-music');

    if (audio) {
        // Configurar volumen
        audio.volume = 0.5; // 50% volumen

        // Intentar reproducir
        const playPromise = audio.play();

        if (playPromise !== undefined) {
            playPromise
                .then(() => {
                    console.log('✅ Música iniciada automáticamente');
                })
                .catch(error => {
                    console.log('⚠️ Autoplay bloqueado - música se iniciará con primer clic');

                    // Mensaje visual al usuario
                    const hint = document.createElement('div');
                    hint.style.cssText = `
            position: fixed;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(139, 150, 84, 0.9);
            color: white;
            padding: 12px 24px;
            border-radius: 25px;
            font-family: 'Dancing Script', cursive;
            font-size: 16px;
            z-index: 10000;
            box-shadow: 0 4px 15px rgba(0,0,0,0.3);
            animation: fadeInOut 4s ease;
          `;
                    hint.textContent = '🎵 Toca la pantalla para escuchar la música';
                    document.body.appendChild(hint);

                    setTimeout(() => hint.remove(), 4000);

                    // Fallback: reproducir con primer clic/touch
                    const startMusic = () => {
                        audio.play()
                            .then(() => {
                                console.log('✅ Música iniciada por interacción del usuario');
                                document.removeEventListener('click', startMusic);
                                document.removeEventListener('touchstart', startMusic);
                            })
                            .catch(e => console.error('Error al reproducir:', e));
                    };

                    document.addEventListener('click', startMusic);
                    document.addEventListener('touchstart', startMusic);
                });
        }
    }
});

// Animación para el hint
const style = document.createElement('style');
style.textContent = `
  @keyframes fadeInOut {
    0%, 100% { opacity: 0; transform: translateX(-50%) translateY(10px); }
    10%, 90% { opacity: 1; transform: translateX(-50%) translateY(0); }
  }
`;
document.head.appendChild(style);
