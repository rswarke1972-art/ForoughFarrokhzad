// ============================================
// FOROUGH FARROKHZAD - Audio Player
// Audio Reading Controls
// ============================================

const AudioPlayer = {
    currentTrack: null,
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    playlist: [],
    currentIndex: 0,

    // Render Audio Player
    render() {
        this.renderPlaylist();
        this.setupControls();
    },

    // Render Playlist
    renderPlaylist() {
        const playlist = document.getElementById('audio-playlist');
        if (!playlist) return;

        playlist.innerHTML = '';

        // Use poems as playlist
        this.playlist = Content.poems;
        this.currentIndex = 0;

        this.playlist.forEach((poem, index) => {
            const item = document.createElement('div');
            item.className = `playlist-item ${index === this.currentIndex ? 'active' : ''}`;
            item.innerHTML = `
                <div class="playlist-title">${poem.title}</div>
            `;
            
            item.addEventListener('click', () => {
                this.loadTrack(index);
            });
            
            playlist.appendChild(item);
        });

        // Load first track
        this.loadTrack(0);
    },

    // Load Track
    loadTrack(index) {
        if (index < 0 || index >= this.playlist.length) return;

        this.currentIndex = index;
        this.currentTrack = this.playlist[index];
        this.currentTime = 0;
        this.duration = this.currentTrack.translation.length * 0.1; // Estimate duration

        // Update UI
        document.getElementById('audio-title').textContent = this.currentTrack.title;
        document.getElementById('audio-duration').textContent = this.formatTime(this.duration);
        document.getElementById('audio-current-time').textContent = '0:00';
        document.getElementById('audio-progress-fill').style.width = '0%';

        // Update playlist active state
        document.querySelectorAll('.playlist-item').forEach((item, i) => {
            item.classList.toggle('active', i === index);
        });

        // Start TTS if auto-play enabled
        if (this.isPlaying) {
            this.play();
        }
    },

    // Setup Controls
    setupControls() {
        document.getElementById('btn-audio-play').addEventListener('click', () => {
            this.togglePlay();
        });

        document.getElementById('btn-audio-prev').addEventListener('click', () => {
            this.previous();
        });

        document.getElementById('btn-audio-next').addEventListener('click', () => {
            this.next();
        });

        document.getElementById('audio-volume-slider').addEventListener('input', (e) => {
            this.setVolume(e.target.value);
        });
    },

    // Toggle Play/Pause
    togglePlay() {
        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    },

    // Play
    play() {
        if (!this.currentTrack) return;

        this.isPlaying = true;
        document.getElementById('btn-audio-play').textContent = '⏸️';

        // Use TTS for audio
        if (App.state.settings.tts) {
            TTS.speak(this.currentTrack.translation);
        }

        // Simulate progress
        this.startProgressSimulation();
    },

    // Pause
    pause() {
        this.isPlaying = false;
        document.getElementById('btn-audio-play').textContent = '▶️';
        TTS.pause();
        this.stopProgressSimulation();
    },

    // Stop
    stop() {
        this.isPlaying = false;
        this.currentTime = 0;
        document.getElementById('btn-audio-play').textContent = '▶️';
        TTS.stop();
        this.stopProgressSimulation();
        this.updateProgressUI();
    },

    // Previous Track
    previous() {
        this.stop();
        this.loadTrack(this.currentIndex - 1);
        this.play();
    },

    // Next Track
    next() {
        this.stop();
        this.loadTrack(this.currentIndex + 1);
        this.play();
    },

    // Set Volume
    setVolume(value) {
        // Volume control for TTS
        if (TTS.utterance) {
            TTS.utterance.volume = value / 100;
        }
    },

    // Start Progress Simulation
    progressInterval: null,
    startProgressSimulation() {
        this.stopProgressSimulation();
        
        this.progressInterval = setInterval(() => {
            if (this.isPlaying) {
                this.currentTime += 0.1;
                if (this.currentTime >= this.duration) {
                    this.next();
                } else {
                    this.updateProgressUI();
                }
            }
        }, 100);
    },

    // Stop Progress Simulation
    stopProgressSimulation() {
        if (this.progressInterval) {
            clearInterval(this.progressInterval);
            this.progressInterval = null;
        }
    },

    // Update Progress UI
    updateProgressUI() {
        const progress = (this.currentTime / this.duration) * 100;
        document.getElementById('audio-progress-fill').style.width = `${progress}%`;
        document.getElementById('audio-current-time').textContent = this.formatTime(this.currentTime);
    },

    // Format Time
    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }
};
