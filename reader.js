// ============================================
// FOROUGH FARROKHZAD - Reader System
// Poem Reading with Progress Tracking
// ============================================

const Reader = {
    currentPoem: null,
    isReading: false,
    scrollProgress: 0,

    // Load Poem
    loadPoem(poemId) {
        const poem = Content.getPoem(poemId);
        if (!poem) return;

        this.currentPoem = poem;
        this.isReading = true;
        this.scrollProgress = 0;

        // Update UI
        document.getElementById('reader-title').textContent = poem.title;
        
        const poemText = document.getElementById('poem-text');
        poemText.innerHTML = `
            <p class="persian">${poem.persian}</p>
            <p class="translation">${poem.translation}</p>
            <p style="margin-top: 2rem; font-style: italic; color: var(--persian-rose);">
                — ${poem.collection}, ${poem.year}
            </p>
        `;

        // Setup scroll tracking
        this.setupScrollTracking();

        // Update last read
        App.setLastRead('poem', poem.id, poem.title);

        // Navigate to reader screen
        App.navigateTo('reader-screen');
    },

    // Setup Scroll Tracking
    setupScrollTracking() {
        const poemText = document.getElementById('poem-text');
        
        poemText.onscroll = () => {
            const scrollTop = poemText.scrollTop;
            const scrollHeight = poemText.scrollHeight - poemText.clientHeight;
            this.scrollProgress = (scrollTop / scrollHeight) * 100;
            
            // Update progress bar
            document.getElementById('reader-progress-fill').style.width = `${this.scrollProgress}%`;
            document.getElementById('reader-progress-text').textContent = `${Math.round(this.scrollProgress)}%`;

            // Save progress
            if (this.currentPoem) {
                App.updateReadingProgress('poems', this.currentPoem.id, this.scrollProgress);
            }
        };
    },

    // Toggle Bookmark
    toggleBookmark() {
        if (!this.currentPoem) return;

        if (App.isBookmarked('poem', this.currentPoem.id)) {
            App.removeBookmark('poem', this.currentPoem.id);
            alert('Bookmark removed');
        } else {
            App.addBookmark('poem', this.currentPoem.id, this.currentPoem.title);
            alert('Bookmark added');
        }
    },

    // Share Poem
    sharePoem() {
        if (!this.currentPoem) return;

        const shareText = `"${this.currentPoem.title}" by Forough Farrokhzad\n\n${this.currentPoem.translation}`;

        if (navigator.share) {
            navigator.share({
                title: this.currentPoem.title,
                text: shareText
            }).catch(console.error);
        } else {
            // Fallback: copy to clipboard
            navigator.clipboard.writeText(shareText).then(() => {
                alert('Poem copied to clipboard');
            }).catch(() => {
                alert('Unable to share');
            });
        }
    },

    // Start TTS
    startTTS() {
        if (!this.currentPoem || !App.state.settings.tts) return;
        
        TTS.speak(this.currentPoem.translation);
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

    // Setup Reader Controls
    setupControls() {
        document.getElementById('btn-reader-tts').addEventListener('click', () => {
            this.startTTS();
        });

        document.getElementById('btn-reader-pause').addEventListener('click', () => {
            this.pauseTTS();
        });

        document.getElementById('btn-reader-resume').addEventListener('click', () => {
            this.resumeTTS();
        });

        document.getElementById('btn-reader-stop').addEventListener('click', () => {
            this.stopTTS();
        });

        document.getElementById('btn-reader-bookmark').addEventListener('click', () => {
            this.toggleBookmark();
        });

        document.getElementById('btn-reader-share').addEventListener('click', () => {
            this.sharePoem();
        });
    }
};

// Setup reader controls when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    Reader.setupControls();
});
