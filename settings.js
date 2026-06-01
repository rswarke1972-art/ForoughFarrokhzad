// ============================================
// FOROUGH FARROKHZAD - Settings System
// User Preferences
// ============================================

const Settings = {
    // Initialize Settings
    init() {
        this.setupEventListeners();
        this.loadUI();
    },

    // Setup Event Listeners
    setupEventListeners() {
        // TTS toggle
        document.getElementById('setting-tts').addEventListener('change', (e) => {
            App.state.settings.tts = e.target.checked;
            App.saveProgress();
        });

        // Music toggle
        document.getElementById('setting-music').addEventListener('change', (e) => {
            App.state.settings.music = e.target.checked;
            App.saveProgress();
        });

        // Animations toggle
        document.getElementById('setting-animations').addEventListener('change', (e) => {
            App.state.settings.animations = e.target.checked;
            App.saveProgress();
            App.applySettings();
        });

        // Dark mode toggle
        document.getElementById('setting-dark-mode').addEventListener('change', (e) => {
            App.state.settings.darkMode = e.target.checked;
            App.saveProgress();
            App.applySettings();
        });

        // Font size select
        document.getElementById('setting-font-size').addEventListener('change', (e) => {
            App.state.settings.fontSize = e.target.value;
            App.saveProgress();
            App.applySettings();
        });
    },

    // Load UI
    loadUI() {
        document.getElementById('setting-tts').checked = App.state.settings.tts;
        document.getElementById('setting-music').checked = App.state.settings.music;
        document.getElementById('setting-animations').checked = App.state.settings.animations;
        document.getElementById('setting-dark-mode').checked = App.state.settings.darkMode;
        document.getElementById('setting-font-size').value = App.state.settings.fontSize;
    },

    // Load Settings (called when screen is initialized)
    load() {
        this.loadUI();
    }
};

// Initialize Settings when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    Settings.init();
});
