// ============================================
// FOROUGH FARROKHZAD - Text-to-Speech System
// Audio Reading Functionality
// ============================================

const TTS = {
    synthesis: window.speechSynthesis,
    utterance: null,
    isPaused: false,
    isSpeaking: false,

    // Initialize TTS
    init() {
        if (!this.synthesis) {
            console.warn('Speech synthesis not supported');
            return;
        }

        // Load voices
        if (this.synthesis.onvoiceschanged !== undefined) {
            this.synthesis.onvoiceschanged = () => {
                this.getVoices();
            };
        }
    },

    // Get Available Voices
    getVoices() {
        return this.synthesis.getVoices();
    },

    // Speak Text
    speak(text) {
        if (!this.synthesis || !App.state.settings.tts) return;

        // Stop any current speech
        this.stop();

        // Create utterance
        this.utterance = new SpeechSynthesisUtterance(text);
        this.utterance.rate = 0.9;
        this.utterance.pitch = 1;
        this.utterance.volume = 1;

        // Try to use a pleasant voice
        const voices = this.getVoices();
        const preferredVoice = voices.find(voice => 
            voice.name.includes('Female') || 
            voice.name.includes('Samantha') ||
            voice.name.includes('Google US English')
        );
        
        if (preferredVoice) {
            this.utterance.voice = preferredVoice;
        }

        // Event handlers
        this.utterance.onstart = () => {
            this.isSpeaking = true;
            this.isPaused = false;
        };

        this.utterance.onend = () => {
            this.isSpeaking = false;
            this.isPaused = false;
        };

        this.utterance.onerror = (event) => {
            console.error('Speech synthesis error:', event);
            this.isSpeaking = false;
            this.isPaused = false;
        };

        // Speak
        this.synthesis.speak(this.utterance);
    },

    // Pause Speech
    pause() {
        if (this.synthesis && this.isSpeaking && !this.isPaused) {
            this.synthesis.pause();
            this.isPaused = true;
        }
    },

    // Resume Speech
    resume() {
        if (this.synthesis && this.isPaused) {
            this.synthesis.resume();
            this.isPaused = false;
        }
    },

    // Stop Speech
    stop() {
        if (this.synthesis) {
            this.synthesis.cancel();
            this.isSpeaking = false;
            this.isPaused = false;
        }
    },

    // Check if Speaking
    getIsSpeaking() {
        return this.isSpeaking;
    },

    // Check if Paused
    getIsPaused() {
        return this.isPaused;
    }
};

// Initialize TTS when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    TTS.init();
});
