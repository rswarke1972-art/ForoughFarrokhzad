// ============================================
// FOROUGH FARROKHZAD - Main Application
// State Management & Navigation
// ============================================

const App = {
    // Application State
    state: {
        currentScreen: 'home-screen',
        currentPoem: null,
        readingProgress: {
            biography: 0,
            poems: {},
            books: {}
        },
        bookmarks: [],
        settings: {
            tts: true,
            music: false,
            animations: true,
            darkMode: false,
            fontSize: 'medium'
        },
        lastRead: null
    },

    // Initialize Application
    init() {
        console.log('🌹 FOROUGH FARROKHZAD - Initializing...');
        this.loadProgress();
        this.setupEventListeners();
        this.hideLoadingScreen();
        this.applySettings();
    },

    // Load Progress from localStorage
    loadProgress() {
        try {
            const savedProgress = localStorage.getItem('foroughProgress');
            if (savedProgress) {
                const parsed = JSON.parse(savedProgress);
                this.state = { ...this.state, ...parsed };
            }
        } catch (error) {
            console.error('Error loading progress:', error);
        }
    },

    // Save Progress to localStorage
    saveProgress() {
        try {
            localStorage.setItem('foroughProgress', JSON.stringify(this.state));
        } catch (error) {
            console.error('Error saving progress:', error);
        }
    },

    // Setup Event Listeners
    setupEventListeners() {
        // Home Screen Buttons
        document.getElementById('btn-biography').addEventListener('click', () => {
            this.navigateTo('biography-screen');
        });

        document.getElementById('btn-poems').addEventListener('click', () => {
            this.navigateTo('poems-screen');
        });

        document.getElementById('btn-books').addEventListener('click', () => {
            this.navigateTo('books-screen');
        });

        document.getElementById('btn-quotes').addEventListener('click', () => {
            this.navigateTo('quotes-screen');
        });

        document.getElementById('btn-timeline').addEventListener('click', () => {
            this.navigateTo('timeline-screen');
        });

        document.getElementById('btn-gallery').addEventListener('click', () => {
            this.navigateTo('gallery-screen');
        });

        document.getElementById('btn-audio').addEventListener('click', () => {
            this.navigateTo('audio-screen');
        });

        document.getElementById('btn-legacy').addEventListener('click', () => {
            this.navigateTo('legacy-screen');
        });

        // Screen Back Buttons
        document.getElementById('btn-biography-back').addEventListener('click', () => {
            this.navigateTo('home-screen');
        });

        document.getElementById('btn-poems-back').addEventListener('click', () => {
            this.navigateTo('home-screen');
        });

        document.getElementById('btn-reader-back').addEventListener('click', () => {
            this.navigateTo('poems-screen');
        });

        document.getElementById('btn-books-back').addEventListener('click', () => {
            this.navigateTo('home-screen');
        });

        document.getElementById('btn-quotes-back').addEventListener('click', () => {
            this.navigateTo('home-screen');
        });

        document.getElementById('btn-timeline-back').addEventListener('click', () => {
            this.navigateTo('home-screen');
        });

        document.getElementById('btn-gallery-back').addEventListener('click', () => {
            this.navigateTo('home-screen');
        });

        document.getElementById('btn-audio-back').addEventListener('click', () => {
            this.navigateTo('home-screen');
        });

        document.getElementById('btn-legacy-back').addEventListener('click', () => {
            this.navigateTo('home-screen');
        });

        document.getElementById('btn-settings-back').addEventListener('click', () => {
            this.navigateTo('home-screen');
        });

        // Navigation Bar
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const screenId = e.currentTarget.dataset.screen;
                this.navigateTo(screenId);
            });
        });

        // Settings
        document.getElementById('btn-reset-progress').addEventListener('click', () => {
            if (confirm('Are you sure you want to reset all reading progress? This cannot be undone.')) {
                this.resetProgress();
            }
        });
    },

    // Hide Loading Screen
    hideLoadingScreen() {
        setTimeout(() => {
            const loadingScreen = document.getElementById('loading-screen');
            loadingScreen.classList.add('hidden');
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 500);
        }, 2000);
    },

    // Navigate to Screen
    navigateTo(screenId) {
        // Hide all screens
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });

        // Show target screen
        const targetScreen = document.getElementById(screenId);
        if (targetScreen) {
            targetScreen.classList.add('active');
            this.state.currentScreen = screenId;
        }

        // Update navigation bar
        this.updateNavigationBar(screenId);

        // Initialize screen-specific content
        this.initializeScreen(screenId);

        // Scroll to top
        window.scrollTo(0, 0);
    },

    // Update Navigation Bar
    updateNavigationBar(screenId) {
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
            if (item.dataset.screen === screenId) {
                item.classList.add('active');
            }
        });
    },

    // Initialize Screen Content
    initializeScreen(screenId) {
        switch(screenId) {
            case 'biography-screen':
                Biography.render();
                break;
            case 'poems-screen':
                Poems.render();
                break;
            case 'books-screen':
                Books.render();
                break;
            case 'quotes-screen':
                Quotes.render();
                break;
            case 'timeline-screen':
                TimelineFF.render();
                break;
            case 'gallery-screen':
                Gallery.render();
                break;
            case 'audio-screen':
                AudioPlayer.render();
                break;
            case 'legacy-screen':
                Legacy.render();
                break;
            case 'settings-screen':
                Settings.load();
                break;
        }
    },

    // Apply Settings
    applySettings() {
        // Dark mode
        if (this.state.settings.darkMode) {
            document.body.classList.add('dark-mode');
        } else {
            document.body.classList.remove('dark-mode');
        }

        // Font size
        document.body.classList.remove('font-size-small', 'font-size-medium', 'font-size-large');
        document.body.classList.add(`font-size-${this.state.settings.fontSize}`);

        // Animations
        if (!this.state.settings.animations) {
            document.body.style.setProperty('--transition-fast', '0ms');
            document.body.style.setProperty('--transition-normal', '0ms');
            document.body.style.setProperty('--transition-slow', '0ms');
        } else {
            document.body.style.removeProperty('--transition-fast');
            document.body.style.removeProperty('--transition-normal');
            document.body.style.removeProperty('--transition-slow');
        }
    },

    // Update Reading Progress
    updateReadingProgress(type, id, progress) {
        if (type === 'biography') {
            this.state.readingProgress.biography = progress;
        } else if (this.state.readingProgress[type]) {
            this.state.readingProgress[type][id] = progress;
        }
        this.saveProgress();
    },

    // Add Bookmark
    addBookmark(type, id, title) {
        const bookmark = {
            type,
            id,
            title,
            timestamp: new Date().toISOString()
        };

        // Check if already bookmarked
        const exists = this.state.bookmarks.some(b => b.type === type && b.id === id);
        if (!exists) {
            this.state.bookmarks.push(bookmark);
            this.saveProgress();
            return true;
        }
        return false;
    },

    // Remove Bookmark
    removeBookmark(type, id) {
        this.state.bookmarks = this.state.bookmarks.filter(b => !(b.type === type && b.id === id));
        this.saveProgress();
    },

    // Check if Bookmarked
    isBookmarked(type, id) {
        return this.state.bookmarks.some(b => b.type === type && b.id === id);
    },

    // Set Last Read
    setLastRead(type, id, title) {
        this.state.lastRead = {
            type,
            id,
            title,
            timestamp: new Date().toISOString()
        };
        this.saveProgress();
    },

    // Reset Progress
    resetProgress() {
        localStorage.removeItem('foroughProgress');
        
        this.state = {
            currentScreen: 'home-screen',
            currentPoem: null,
            readingProgress: {
                biography: 0,
                poems: {},
                books: {}
            },
            bookmarks: [],
            settings: {
                tts: true,
                music: false,
                animations: true,
                darkMode: false,
                fontSize: 'medium'
            },
            lastRead: null
        };

        this.applySettings();
        this.navigateTo('home-screen');
        alert('Reading progress has been reset.');
    }
};

// Initialize App when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
