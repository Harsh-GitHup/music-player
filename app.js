"use strict";

// Song data
const songs = [
    {
        title: "no time",
        artist: "lastlings",
        cover: "http://physical-authority.surge.sh/imgs/1.jpg",
        src: "http://physical-authority.surge.sh/music/1.mp3"
    },
    {
        title: "blinding lights",
        artist: "the weeknd",
        cover: "http://physical-authority.surge.sh/imgs/2.jpg",
        src: "http://physical-authority.surge.sh/music/2.mp3"
    },
    {
        title: "джованна",
        artist: "enrasta",
        cover: "http://physical-authority.surge.sh/imgs/3.jpg",
        src: "http://physical-authority.surge.sh/music/3.mp3"
    },
    {
        title: "a man",
        artist: "travis scott",
        cover: "http://physical-authority.surge.sh/imgs/4.jpg",
        src: "http://physical-authority.surge.sh/music/4.mp3"
    },
    {
        title: "unforgetting",
        artist: "zaxx",
        cover: "http://physical-authority.surge.sh/imgs/5.jpg",
        src: "http://physical-authority.surge.sh/music/5.mp3"
    },
    {
        title: "waharan",
        artist: "Randall",
        cover: "http://physical-authority.surge.sh/imgs/6.jpg",
        src: "http://physical-authority.surge.sh/music/6.mp3"
    },
    {
        title: "starlight feat mr gabriel 4am remix",
        artist: "jai wolf",
        cover: "http://physical-authority.surge.sh/imgs/7.jpg",
        src: "http://physical-authority.surge.sh/music/7.mp3"
    }
];

// DOM elements
const audio = document.getElementById('audio');
const playBtn = document.getElementById('play-btn');
const playIcon = document.getElementById('play-icon');
const pauseIcon = document.getElementById('pause-icon');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const coverImg = document.getElementById('cover-img');
const songTitle = document.getElementById('song-title');
const songArtist = document.getElementById('song-artist');
const progressBar = document.getElementById('progress-bar');
const progressContainer = progressBar.parentElement;
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const playlist = document.getElementById('playlist');
const playlistCol = document.getElementById('playlist-col');
const togglePlaylistBtn = document.getElementById('toggle-playlist');

let currentSong = 0;
let isPlaying = false;

// Format time in mm:ss
function formatTime(sec) {
    if (isNaN(sec)) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
}

// Load song
function loadSong(index) {
    const song = songs[index];
    audio.src = song.src;
    coverImg.src = song.cover;
    songTitle.textContent = song.title;
    songArtist.textContent = song.artist;
    
    // Highlight playlist
    Array.from(playlist.children).forEach((li, i) => {
        li.classList.toggle('active-song', i === index);
    });
}

// Play/Pause
function playSong() {
    audio.play();
    isPlaying = true;
    playIcon.classList.add('d-none');
    pauseIcon.classList.remove('d-none');
    coverImg.classList.add('playing');
}

function pauseSong() {
    audio.pause();
    isPlaying = false;
    playIcon.classList.remove('d-none');
    pauseIcon.classList.add('d-none');
    coverImg.classList.remove('playing');
}

playBtn.addEventListener('click', () => {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
});

// Next/Prev
function nextSong() {
    currentSong = (currentSong + 1) % songs.length;
    loadSong(currentSong);
    playSong();
}

function prevSong() {
    currentSong = (currentSong - 1 + songs.length) % songs.length;
    loadSong(currentSong);
    playSong();
}

nextBtn.addEventListener('click', nextSong);
prevBtn.addEventListener('click', prevSong);

// Playlist click
playlist.addEventListener('click', (e) => {
    let li = e.target.closest('li[data-index]');
    if (!li) return;
    const idx = parseInt(li.getAttribute('data-index'));
    if (idx !== currentSong) {
        currentSong = idx;
        loadSong(currentSong);
        playSong();
    }
});

// Progress bar
audio.addEventListener('timeupdate', () => {
    const percent = (audio.currentTime / audio.duration) * 100;
    progressBar.style.width = percent + "%";
    currentTimeEl.textContent = formatTime(audio.currentTime);
});

audio.addEventListener('loadedmetadata', () => {
    durationEl.textContent = formatTime(audio.duration);
});

audio.addEventListener('ended', nextSong);

// Seek
progressContainer.addEventListener('click', (e) => {
    const rect = progressContainer.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percent = x / rect.width;
    audio.currentTime = percent * audio.duration;
});

// Show song durations in playlist
function setPlaylistDurations() {
    songs.forEach((song, i) => {
        const tempAudio = new Audio(song.src);
        tempAudio.addEventListener('loadedmetadata', function () {
            const el = document.getElementById('song-time-' + i);
            if (el) el.textContent = formatTime(tempAudio.duration);
        });
    });
}

// Initial load
loadSong(currentSong);
setPlaylistDurations();

// Toggle playlist on small screens
if (togglePlaylistBtn && playlistCol) {
    togglePlaylistBtn.addEventListener('click', () => {
        playlistCol.classList.toggle('d-none');
    });
}