// Music Library with Auto-loading and Example Songs
class MusicLibrary {
    constructor() {
        this.songs = [];
        this.currentSongIndex = 0;
        this.isPlaying = false;
        this.audio = document.getElementById('audio-player');
        this.initializeEventListeners();
        this.loadSongs();
    }

    // Auto-load songs with examples
    async loadSongs() {
        // Example songs - you can add as many as you want!
        this.songs = [
            {
                id: 1,
                title: "LARDLAD Slowed-Smooth",
                artist: "Blorg",
                file: "LardLad Slowed-Smooth.mp3",
                cover: "LARDLADCOVER.jpeg",
                duration: "1:50",
                genre: "Rap"
            },
            {
                id: 2,
                title: "Chill Vibes",
                artist: "Relaxation Crew",
                file: "Songs/chill_vibes.mp3",
                cover: "Covers/chill_cover.jpg",
                duration: "4:15",
                genre: "Lo-Fi"
            },
            {
                id: 3,
                title: "Summer Waves",
                artist: "Beach Sounds",
                file: "Songs/summer_waves.mp3",
                cover: "Covers/summer_cover.jpg",
                duration: "3:45",
                genre: "Electronic"
            },
            {
                id: 4,
                title: "Urban Dreams",
                artist: "City Collective",
                file: "Songs/urban_dreams.mp3",
                cover: "Covers/urban_cover.jpg",
                duration: "3:20",
                genre: "Hip-Hop"
            },
            {
                id: 5,
                title: "Mountain High",
                artist: "Nature Beats",
                file: "Songs/mountain_high.mp3",
                cover: "Covers/mountain_cover.jpg",
                duration: "5:10",
                genre: "Ambient"
            },
            {
                id: 6,
                title: "Night Drive",
                artist: "Midnight Crew",
                file: "Songs/night_drive.mp3",
                cover: "Covers/night_cover.jpg",
                duration: "4:25",
                genre: "Synthwave"
            }
        ];

        this.renderSongs();
        this.updateStats();
    }

    // Render all songs to the page
    renderSongs() {
        const songsGrid = document.getElementById('songs-grid');
        songsGrid.innerHTML = '';

        if (this.songs.length === 0) {
            songsGrid.innerHTML = '<div class="loading">No songs found. Add some music to your Songs folder!</div>';
            return;
        }

        this.songs.forEach((song, index) => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <div class="card-img">
                    <img src="${song.cover}" alt="${song.title}" onerror="this.style.display='none'">
                    <div class="play-icon" data-index="${index}">
                        <i class="fas fa-play"></i>
                    </div>
                    <div class="ginger-badge">${song.genre}</div>
                </div>
                <div class="card-title">${song.title}</div>
                <div class="card-desc">${song.artist} • ${song.duration}</div>
            `;
            songsGrid.appendChild(card);
        });

        this.attachSongEvents();
    }

    // Attach click events to songs
    attachSongEvents() {
        // Play buttons
        document.querySelectorAll('.play-icon').forEach(button => {
            button.addEventListener('click', (e) => {
                e.stopPropagation();
                const index = parseInt(button.getAttribute('data-index'));
                this.playSong(index);
            });
        });

        // Song cards
        document.querySelectorAll('.card').forEach((card, index) => {
            card.addEventListener('click', () => {
                this.playSong(index);
            });
        });
    }

    // Play a specific song
    playSong(index) {
        this.currentSongIndex = index;
        const song = this.songs[index];
        
        // Update player UI
        document.getElementById('current-track').textContent = song.title;
        document.getElementById('current-artist').textContent = song.artist;
        
        const coverImg = document.getElementById('current-cover');
        coverImg.src = song.cover;
        coverImg.style.display = 'block';
        
        document.getElementById('total-time').textContent = song.duration;
        
        // Set audio source
        this.audio.src = song.file;
        this.play();
        
        // Add to recently played
        this.addToRecentlyPlayed(song);
        
        // Update like button if this song is liked
        this.updateLikeButton(song.id);
    }

    // Play audio
    play() {
        this.audio.play().then(() => {
            this.isPlaying = true;
            document.getElementById('play-pause-icon').classList.remove('fa-play');
            document.getElementById('play-pause-icon').classList.add('fa-pause');
        }).catch(error => {
            console.log('Audio play failed:', error);
            alert('Cannot play audio. Make sure the song file exists in the Songs folder!');
        });
    }

    // Pause audio
    pause() {
        this.audio.pause();
        this.isPlaying = false;
        document.getElementById('play-pause-icon').classList.remove('fa-pause');
        document.getElementById('play-pause-icon').classList.add('fa-play');
    }

    // Next song
    nextSong() {
        this.currentSongIndex = (this.currentSongIndex + 1) % this.songs.length;
        this.playSong(this.currentSongIndex);
    }

    // Previous song
    prevSong() {
        this.currentSongIndex = (this.currentSongIndex - 1 + this.songs.length) % this.songs.length;
        this.playSong(this.currentSongIndex);
    }

    // Add to recently played
    addToRecentlyPlayed(song) {
        let recentlyPlayed = JSON.parse(localStorage.getItem('gingerbeats_recently_played') || '[]');
        
        // Remove if already exists
        recentlyPlayed = recentlyPlayed.filter(item => item.id !== song.id);
        
        // Add to beginning
        recentlyPlayed.unshift(song);
        
        // Keep only last 10
        recentlyPlayed = recentlyPlayed.slice(0, 10);
        
        localStorage.setItem('gingerbeats_recently_played', JSON.stringify(recentlyPlayed));
        this.renderRecentlyPlayed();
    }

    // Render recently played songs
    renderRecentlyPlayed() {
        const recentlyPlayedGrid = document.getElementById('recently-played');
        const recentlyPlayed = JSON.parse(localStorage.getItem('gingerbeats_recently_played') || '[]');
        
        if (recentlyPlayed.length === 0) {
            recentlyPlayedGrid.innerHTML = '<div class="loading">No recently played songs</div>';
            return;
        }

        recentlyPlayedGrid.innerHTML = '';
        
        recentlyPlayed.forEach((song, index) => {
            const originalIndex = this.songs.findIndex(s => s.id === song.id);
            if (originalIndex === -1) return;
            
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <div class="card-img">
                    <img src="${song.cover}" alt="${song.title}" onerror="this.style.display='none'">
                    <div class="play-icon" data-index="${originalIndex}">
                        <i class="fas fa-play"></i>
                    </div>
                </div>
                <div class="card-title">${song.title}</div>
                <div class="card-desc">${song.artist}</div>
            `;
            recentlyPlayedGrid.appendChild(card);
        });

        // Reattach events for recently played
        document.querySelectorAll('#recently-played .play-icon').forEach(button => {
            button.addEventListener('click', (e) => {
                e.stopPropagation();
                const index = parseInt(button.getAttribute('data-index'));
                this.playSong(index);
            });
        });

        document.querySelectorAll('#recently-played .card').forEach((card, index) => {
            card.addEventListener('click', () => {
                const originalIndex = parseInt(card.querySelector('.play-icon').getAttribute('data-index'));
                this.playSong(originalIndex);
            });
        });
    }

    // Update library stats
    updateStats() {
        const totalSongs = this.songs.length;
        const totalDuration = this.calculateTotalDuration();
        
        // You can display this somewhere in your UI
        console.log(`Library: ${totalSongs} songs, Total duration: ${totalDuration}`);
    }

    // Calculate total duration of all songs
    calculateTotalDuration() {
        let totalSeconds = 0;
        this.songs.forEach(song => {
            const [mins, secs] = song.duration.split(':').map(Number);
            totalSeconds += mins * 60 + secs;
        });
        
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        
        return `${hours}h ${minutes}m`;
    }

    // Update like button
    updateLikeButton(songId) {
        const likedSongs = JSON.parse(localStorage.getItem('gingerbeats_liked_songs') || '[]');
        const isLiked = likedSongs.includes(songId);
        
        const likeButton = document.getElementById('like-button');
        if (isLiked) {
            likeButton.classList.remove('far');
            likeButton.classList.add('fas');
            likeButton.style.color = 'var(--ginger-primary)';
        } else {
            likeButton.classList.remove('fas');
            likeButton.classList.add('far');
            likeButton.style.color = '';
        }
    }

    // Initialize all event listeners
    initializeEventListeners() {
        // Play/Pause button
        document.getElementById('play-pause-button').addEventListener('click', () => {
            if (this.isPlaying) {
                this.pause();
            } else {
                this.play();
            }
        });

        // Next button
        document.getElementById('next-button').addEventListener('click', () => {
            this.nextSong();
        });

        // Previous button
        document.getElementById('prev-button').addEventListener('click', () => {
            this.prevSong();
        });

        // Progress bar seeking
        document.getElementById('progress-bar').addEventListener('click', (e) => {
            if (!this.audio.duration) return;
            
            const rect = e.currentTarget.getBoundingClientRect();
            const percent = (e.clientX - rect.left) / rect.width;
            this.audio.currentTime = percent * this.audio.duration;
        });

        // Volume control
        document.getElementById('volume-bar').addEventListener('click', (e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const percent = (e.clientX - rect.left) / rect.width;
            this.audio.volume = percent;
            document.getElementById('volume-progress').style.width = `${percent * 100}%`;
        });

        // Like button
        document.getElementById('like-button').addEventListener('click', () => {
            const currentSong = this.songs[this.currentSongIndex];
            this.toggleLikeSong(currentSong.id);
        });

        // Audio time updates
        this.audio.addEventListener('timeupdate', () => {
            const currentTime = this.audio.currentTime;
            const duration = this.audio.duration;
            
            if (duration) {
                const progressPercent = (currentTime / duration) * 100;
                document.getElementById('progress').style.width = `${progressPercent}%`;
                document.getElementById('current-time').textContent = this.formatTime(currentTime);
            }
        });

        // Song ended
        this.audio.addEventListener('ended', () => {
            this.nextSong();
        });

        // Search functionality
        document.getElementById('search-input').addEventListener('input', (e) => {
            this.filterSongs(e.target.value);
        });

        // Refresh library
        document.getElementById('refresh-library').addEventListener('click', (e) => {
            e.preventDefault();
            this.loadSongs();
        });
    }

    // Toggle like on song
    toggleLikeSong(songId) {
        let likedSongs = JSON.parse(localStorage.getItem('gingerbeats_liked_songs') || '[]');
        const isLiked = likedSongs.includes(songId);
        
        if (isLiked) {
            likedSongs = likedSongs.filter(id => id !== songId);
        } else {
            likedSongs.push(songId);
        }
        
        localStorage.setItem('gingerbeats_liked_songs', JSON.stringify(likedSongs));
        this.updateLikeButton(songId);
    }

    // Filter songs based on search
    filterSongs(query) {
        const filteredSongs = this.songs.filter(song => 
            song.title.toLowerCase().includes(query.toLowerCase()) ||
            song.artist.toLowerCase().includes(query.toLowerCase()) ||
            song.genre.toLowerCase().includes(query.toLowerCase())
        );
        
        this.renderFilteredSongs(filteredSongs);
    }

    // Render filtered songs
    renderFilteredSongs(filteredSongs) {
        const songsGrid = document.getElementById('songs-grid');
        songsGrid.innerHTML = '';

        if (filteredSongs.length === 0) {
            songsGrid.innerHTML = '<div class="loading">No songs found matching your search</div>';
            return;
        }

        filteredSongs.forEach((song, index) => {
            const originalIndex = this.songs.findIndex(s => s.id === song.id);
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <div class="card-img">
                    <img src="${song.cover}" alt="${song.title}" onerror="this.style.display='none'">
                    <div class="play-icon" data-index="${originalIndex}">
                        <i class="fas fa-play"></i>
                    </div>
                    <div class="ginger-badge">${song.genre}</div>
                </div>
                <div class="card-title">${song.title}</div>
                <div class="card-desc">${song.artist} • ${song.duration}</div>
            `;
            songsGrid.appendChild(card);
        });

        this.attachSongEvents();
    }

    // Format time (seconds to MM:SS)
    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    window.musicLibrary = new MusicLibrary();
    // Load recently played songs
    window.musicLibrary.renderRecentlyPlayed();
});