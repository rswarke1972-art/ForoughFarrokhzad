// ============================================
// FOROUGH FARROKHZAD - Biography Screen
// Biography Display with Reading Progress
// ============================================

const Biography = {
    isReading: false,
    scrollProgress: 0,

    // Render Biography
    render() {
        const biographyText = document.getElementById('biography-text');
        if (!biographyText) return;

        biographyText.innerHTML = Content.biography;

        // Setup scroll tracking
        this.setupScrollTracking();

        // Setup TTS controls
        this.setupTTSControls();

        // Load saved progress
        this.loadProgress();
    },

    // Setup Scroll Tracking
    setupScrollTracking() {
        const biographyText = document.getElementById('biography-text');
        
        biographyText.onscroll = () => {
            const scrollTop = biographyText.scrollTop;
            const scrollHeight = biographyText.scrollHeight - biographyText.clientHeight;
            this.scrollProgress = (scrollTop / scrollHeight) * 100;
            
            // Update progress bar
            document.getElementById('biography-progress-fill').style.width = `${this.scrollProgress}%`;
            document.getElementById('biography-progress-text').textContent = `${Math.round(this.scrollProgress)}%`;

            // Save progress
            App.updateReadingProgress('biography', null, this.scrollProgress);
        };
    },

    // Setup TTS Controls
    setupTTSControls() {
        document.getElementById('btn-bio-tts').addEventListener('click', () => {
            this.startTTS();
        });

        document.getElementById('btn-bio-pause').addEventListener('click', () => {
            this.pauseTTS();
        });

        document.getElementById('btn-bio-resume').addEventListener('click', () => {
            this.resumeTTS();
        });

        document.getElementById('btn-bio-stop').addEventListener('click', () => {
            this.stopTTS();
        });
    },

    // Start TTS
    startTTS() {
        if (!App.state.settings.tts) return;
        
        // Strip HTML tags for TTS
        const text = Content.biography.replace(/<[^>]*>/g, ' ').trim();
        TTS.speak(text);
    },

    // Pause TTS
    pauseTTS() {
        TTS.pause();
    },

    // Resume TTS
    resumeTTS() {
        TTS.resume();
    },

    // Stop TTS
    stopTTS() {
        TTS.stop();
    },

    // Load Progress
    loadProgress() {
        const savedProgress = App.state.readingProgress.biography || 0;
        
        // Scroll to saved position
        setTimeout(() => {
            const biographyText = document.getElementById('biography-text');
            if (biographyText && savedProgress > 0) {
                const scrollHeight = biographyText.scrollHeight - biographyText.clientHeight;
                biographyText.scrollTop = (savedProgress / 100) * scrollHeight;
            }
        }, 100);
    }
};
