const canciones = [
    { 
        titulo: "BIRDS OF A FEATHER", 
        artista: "Billie Eilish", 
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3" 
    },
    { 
        titulo: "COSAS QUE NO TE DIJE", 
        artista: "Saiko", 
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3" 
    },
    { 
        titulo: "Que se mueran", 
        artista: "Romeo Santos", 
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3" 
    }
];;

let indiceActual = 0;
const audio = document.getElementById('audio-player');
const mainPlayBtn = document.getElementById('main-play');
const centralPlayBtn = document.getElementById('central-play');
const progressFill = document.getElementById('progress-fill');
const progressContainer = document.getElementById('progress-container');
const currentTimeEl = document.getElementById('current-time');
const totalTimeEl = document.getElementById('total-time');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const carouselItems = document.querySelectorAll('.carousel-item');

// Carga el archivo multimedia y actualiza la canción activa en el carrusel
function cargarCancion(index) {
    audio.src = canciones[index].src;
    audio.load();
    
    carouselItems.forEach((item, i) => {
        if (i === index) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// Cambia los íconos de Play y Pausa simultáneamente
function actualizarIconos(reproduciendo) {
    if (reproduciendo) {
        mainPlayBtn.innerHTML = '&#10074;&#10074;'; // Símbolo Pausa (❚❚)
        centralPlayBtn.innerHTML = '&#10074;&#10074;';
    } else {
        mainPlayBtn.innerHTML = '&#9658;'; // Símbolo Play (▶)
        centralPlayBtn.innerHTML = '&#9658;';
    }
}

function togglePlay() {
    if (audio.paused) {
        audio.play().catch(err => console.log("Interacción requerida para iniciar el audio."));
        actualizarIconos(true);
    } else {
        audio.pause();
        actualizarIconos(false);
    }
}

// Evento: Siguiente Canción
nextBtn.addEventListener('click', () => {
    indiceActual = (indiceActual + 1) % canciones.length;
    cargarCancion(indiceActual);
    audio.play();
    actualizarIconos(true);
});

// Evento: Canción Anterior
prevBtn.addEventListener('click', () => {
    indiceActual = (indiceActual - 1 + canciones.length) % canciones.length;
    cargarCancion(indiceActual);
    audio.play();
    actualizarIconos(true);
});

// Evento: Selección directa desde las tarjetas del carrusel
carouselItems.forEach((item) => {
    item.addEventListener('click', () => {
        indiceActual = parseInt(item.getAttribute('data-index'));
        cargarCancion(indiceActual);
        audio.play();
        actualizarIconos(true);
    });
});

mainPlayBtn.addEventListener('click', togglePlay);
centralPlayBtn.addEventListener('click', togglePlay);

// Actualiza el progreso de la barra y los dígitos de tiempo
audio.addEventListener('timeupdate', () => {
    if (audio.duration) {
        const percent = (audio.currentTime / audio.duration) * 100;
        progressFill.style.width = `${percent}%`;
        
        let min = Math.floor(audio.currentTime / 60);
        let sec = Math.floor(audio.currentTime % 60);
        currentTimeEl.textContent = `${min}:${sec < 10 ? '0' : ''}${sec}`;
    }
});

// Captura la duración del archivo de música cuando se carga el archivo
audio.addEventListener('loadedmetadata', () => {
    let min = Math.floor(audio.duration / 60);
    let sec = Math.floor(audio.duration % 60);
    totalTimeEl.textContent = `${min}:${sec < 10 ? '0' : ''}${sec}`;
});

// Permitir saltar a cualquier parte de la canción haciendo clic en la barra
progressContainer.addEventListener('click', (e) => {
    if (audio.duration) {
        audio.currentTime = (e.offsetX / progressContainer.clientWidth) * audio.duration;
    }
});

// Inicialización de la app
cargarCancion(0);