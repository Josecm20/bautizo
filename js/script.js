// script.js
let player;
let playerReady = false;

// Cargar la API de YouTube
function loadYouTubeAPI() {
  const tag = document.createElement('script');
  tag.src = "https://www.youtube.com/iframe_api";
  const firstScriptTag = document.getElementsByTagName('script')[0];
  firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
}

// Función llamada automáticamente cuando la API está lista
function onYouTubeIframeAPIReady() {
  player = new YT.Player('youtube-player', {
    height: '1',
    width: '1',
    videoId: 'dQw4w9WgXcQ', // ID del video de YouTube (música de bautizo)
    playerVars: {
      'autoplay': 1,        // Reproducir automáticamente
      'mute': 1,            // Empezar muteado para evitar bloqueo
      'loop': 1,            // Repetir indefinidamente
      'controls': 0,        // Sin controles visibles
      'showinfo': 0,        // Sin información del video
      'rel': 0,             // Sin videos relacionados
      'iv_load_policy': 3,  // Sin anotaciones
      'modestbranding': 1,  // Branding mínimo de YouTube
      'playlist': 'dQw4w9WgXcQ' // Necesario para loop
    },
    events: {
      'onReady': onPlayerReady,
      'onStateChange': onPlayerStateChange,
      'onError': onPlayerError
    }
  });
}

// Cuando el reproductor está listo
function onPlayerReady(event) {
  playerReady = true;
  console.log('Reproductor de YouTube listo');

  // Iniciar reproducción muteada primero
  try {
    event.target.playVideo();
    console.log('Reproductor iniciado (muteado)');

    // Después de 500ms, quitar mute y ajustar volumen
    setTimeout(() => {
      event.target.unMute();
      event.target.setVolume(40); // Volumen al 40%
      console.log('Audio activado');
    }, 500);
  } catch (error) {
    console.error('Error al iniciar reproducción:', error);
    enableClickToPlay();
  }
}

// Manejar cambios de estado del reproductor
function onPlayerStateChange(event) {
  if (event.data === YT.PlayerState.PLAYING) {
    // Asegurar que esté sin mute cuando empiece a reproducir
    if (event.target.isMuted()) {
      event.target.unMute();
      event.target.setVolume(40);
    }
  }

  if (event.data === YT.PlayerState.ENDED) {
    // Reiniciar el video cuando termine
    event.target.playVideo();
  }
}

// Manejar errores del reproductor
function onPlayerError(event) {
  console.error('Error del reproductor de YouTube:', event.data);
  console.log('Códigos de error comunes:');
  console.log('2: ID de video inválido');
  console.log('5: Error de reproductor HTML5');
  console.log('100: Video no encontrado');
  console.log('101/150: Video no disponible');
}

// Función para activar reproducción al hacer clic (fallback)
function enableClickToPlay() {
  let hasPlayed = false;

  function startMusicOnClick() {
    if (!hasPlayed && playerReady && player) {
      try {
        player.playVideo();
        hasPlayed = true;
        document.removeEventListener('click', startMusicOnClick);
        document.removeEventListener('touchstart', startMusicOnClick);
        console.log('Música iniciada por interacción del usuario');
      } catch (error) {
        console.error('Error al reproducir música:', error);
      }
    }
  }

  document.addEventListener('click', startMusicOnClick);
  document.addEventListener('touchstart', startMusicOnClick);
  console.log('Haz clic en cualquier parte para iniciar la música');
}

// Inicializar cuando la página esté cargada
document.addEventListener('DOMContentLoaded', function () {
  console.log('Cargando reproductor de música con autoplay...');
  loadYouTubeAPI();

  // Intentar reproducir automáticamente después de un breve delay
  setTimeout(() => {
    if (playerReady && player) {
      try {
        player.playVideo();
        console.log('Música iniciada automáticamente');
      } catch (e) {
        console.log('Autoplay requiere interacción del usuario');
      }
    }
  }, 1000);
});

// Función para controlar el volumen (opcional)
function setVolume(volume) {
  if (playerReady && player) {
    player.setVolume(volume);
  }
}

// Función para pausar/reanudar (opcional)
function toggleMusic() {
  if (playerReady && player) {
    const state = player.getPlayerState();
    if (state === YT.PlayerState.PLAYING) {
      player.pauseVideo();
    } else {
      player.playVideo();
    }
  }
}