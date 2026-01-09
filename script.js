
// Playlist data
const songs = [
    {
        title: "Summer Vibes",
        artist: "Chill Beats",
        duration: 245,
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    },
    {
        title: "Night Drive",
        artist: "Electronic Dreams",
        duration: 198,
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
    },
    {
        title: "Ocean Waves",
        artist: "Relaxing Sounds",
        duration: 312,
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
    },
    {
        title: "Urban Rhythm",
        artist: "City Beats",
        duration: 221,
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
    },
    {
        title: "Mountain Echo",
        artist: "Nature Sounds",
        duration: 267,
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3"
    }
];

// Elements
const audioPlayer = document.getElementById('audioPlayer');
const playPauseBtn = document.getElementById('playPauseBtn');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const progressContainer = document.getElementById('progressContainer');
const progressBar = document.getElementById('progressBar');
const currentTimeEl = document.getElementById('currentTime');
const durationEl = document.getElementById('duration');
const songTitle = document.getElementById('songTitle');
const songArtist = document.getElementById('songArtist');
const volumeSlider = document.getElementById('volumeSlider');
const volumeLevel = document.getElementById('volumeLevel');
const volumeIcon = document.getElementById('volumeIcon');
const playlistEl = document.getElementById('playlist');
const playlistToggle = document.getElementById('playlistToggle');
const albumArt = document.getElementById('albumArt');
const shuffleBtn = document.getElementById('shuffleBtn');
const repeatBtn = document.getElementById('repeatBtn');
const autoplayBtn = document.getElementById('autoplayBtn');

// State
let currentSongIndex = 0;
let isPlaying = false;
let volume = 0.7;
let isShuffle = false;
let repeatMode = 0; // 0: off, 1: repeat all, 2: repeat one
let isAutoplay = true;

// Initialize
audioPlayer.volume = volume;
renderPlaylist();
loadSong(currentSongIndex);

// Load song
function loadSong(index) {
    const song = songs[index];
    audioPlayer.src = song.url;
    songTitle.textContent = song.title;
    songArtist.textContent = song.artist;
    durationEl.textContent = formatTime(song.duration);
    updateActivePlaylistItem();
}

// Play/Pause
function togglePlayPause() {
    if (isPlaying) {
        audioPlayer.pause();
        playPauseBtn.textContent = '▶️';
        albumArt.classList.remove('playing');
    } else {
        audioPlayer.play();
        playPauseBtn.textContent = '⏸️';
        albumArt.classList.add('playing');
    }
    isPlaying = !isPlaying;
}

playPauseBtn.addEventListener('click', togglePlayPause);

// Previous song
prevBtn.addEventListener('click', () => {
    if (isShuffle) {
        currentSongIndex = Math.floor(Math.random() * songs.length);
    } else {
        currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    }
    loadSong(currentSongIndex);
    if (isPlaying) {
        audioPlayer.play();
    }
});

// Next song
nextBtn.addEventListener('click', () => {
    playNextSong();
});

function playNextSong() {
    if (isShuffle) {
        currentSongIndex = Math.floor(Math.random() * songs.length);
    } else {
        currentSongIndex = (currentSongIndex + 1) % songs.length;
    }
    loadSong(currentSongIndex);
    if (isPlaying) {
        audioPlayer.play();
    }
}

// Update progress bar
audioPlayer.addEventListener('timeupdate', () => {
    const progress = (audioPlayer.currentTime / audioPlayer.duration) * 100;
    progressBar.style.width = `${progress}%`;
    currentTimeEl.textContent = formatTime(audioPlayer.currentTime);
});

// Seek functionality
progressContainer.addEventListener('click', (e) => {
    const width = progressContainer.clientWidth;
    const clickX = e.offsetX;
    const duration = audioPlayer.duration;
    audioPlayer.currentTime = (clickX / width) * duration;
});

// Volume control
volumeSlider.addEventListener('click', (e) => {
    const width = volumeSlider.clientWidth;
    const clickX = e.offsetX;
    volume = clickX / width;
    audioPlayer.volume = volume;
    volumeLevel.style.width = `${volume * 100}%`;
    updateVolumeIcon();
});

volumeIcon.addEventListener('click', () => {
    if (volume > 0) {
        audioPlayer.volume = 0;
        volumeLevel.style.width = '0%';
        volumeIcon.textContent = '🔇';
    } else {
        audioPlayer.volume = 0.7;
        volume = 0.7;
        volumeLevel.style.width = '70%';
        updateVolumeIcon();
    }
});

function updateVolumeIcon() {
    if (volume === 0) {
        volumeIcon.textContent = '🔇';
    } else if (volume < 0.5) {
        volumeIcon.textContent = '🔉';
    } else {
        volumeIcon.textContent = '🔊';
    }
}

// Format time
function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

// Playlist
function renderPlaylist() {
    playlistEl.innerHTML = songs.map((song, index) => `
        <div class="playlist-item" data-index="${index}">
            <div class="playlist-item-title">${song.title}</div>
            <div class="playlist-item-artist">${song.artist} • ${formatTime(song.duration)}</div>
        </div>
    `).join('');

    document.querySelectorAll('.playlist-item').forEach(item => {
        item.addEventListener('click', () => {
            currentSongIndex = parseInt(item.dataset.index);
            loadSong(currentSongIndex);
            if (!isPlaying) {
                togglePlayPause();
            } else {
                audioPlayer.play();
            }
        });
    });
}

function updateActivePlaylistItem() {
    document.querySelectorAll('.playlist-item').forEach((item, index) => {
        if (index === currentSongIndex) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

playlistToggle.addEventListener('click', () => {
    playlistEl.classList.toggle('show');
    playlistToggle.textContent = playlistEl.classList.contains('show') 
        ? '📋 Playlist ▲' 
        : '📋 Playlist ▼';
});

// Features
shuffleBtn.addEventListener('click', () => {
    isShuffle = !isShuffle;
    shuffleBtn.classList.toggle('active');
});

repeatBtn.addEventListener('click', () => {
    repeatMode = (repeatMode + 1) % 3;
    repeatBtn.classList.toggle('active', repeatMode > 0);
    repeatBtn.textContent = repeatMode === 2 ? '🔂' : '🔁';
});

autoplayBtn.addEventListener('click', () => {
    isAutoplay = !isAutoplay;
    autoplayBtn.classList.toggle('active');
});

// Song ended
audioPlayer.addEventListener('ended', () => {
    if (repeatMode === 2) {
        audioPlayer.currentTime = 0;
        audioPlayer.play();
    } else if (isAutoplay || repeatMode === 1) {
        playNextSong();
    } else {
        playPauseBtn.textContent = '▶️';
        albumArt.classList.remove('playing');
        isPlaying = false;
    }
});

// Metadata loaded
audioPlayer.addEventListener('loadedmetadata', () => {
    durationEl.textContent = formatTime(audioPlayer.duration);
});