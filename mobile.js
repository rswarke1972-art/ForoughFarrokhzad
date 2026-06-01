// ============================================
// FOROUGH FARROKHZAD - Mobile Optimizations
// Touch, Performance & Responsiveness
// ============================================

const Mobile = {
    // Initialize Mobile Optimizations
    init() {
        this.setupTouchOptimizations();
        this.setupViewportHandling();
        this.setupPerformanceOptimizations();
        this.setupOrientationHandling();
        this.setupSafeAreaHandling();
    },

    // Setup Touch Optimizations
    setupTouchOptimizations() {
        // Prevent double-tap zoom on buttons
        document.addEventListener('touchstart', (event) => {
            if (event.touches.length > 1) {
                event.preventDefault();
            }
        }, { passive: false });

        // Add touch feedback to buttons
        document.querySelectorAll('.btn, .poem-card, .nav-item, .playlist-item').forEach(element => {
            element.addEventListener('touchstart', () => {
                element.style.transform = 'scale(0.98)';
            }, { passive: true });

            element.addEventListener('touchend', () => {
                element.style.transform = '';
            }, { passive: true });
        });

        // Improve tap target sizes on mobile
        if (this.isMobile()) {
            document.querySelectorAll('button, .poem-card, .playlist-item').forEach(element => {
                const computedStyle = window.getComputedStyle(element);
                const minHeight = parseInt(computedStyle.minHeight) || 0;
                
                if (minHeight < 48) {
                    element.style.minHeight = '48px';
                }
            });
        }
    },

    // Setup Viewport Handling
    setupViewportHandling() {
        // Prevent zoom on input focus (iOS)
        const metaViewport = document.querySelector('meta[name=viewport]');
        if (metaViewport) {
            let content = metaViewport.getAttribute('content');
            
            document.querySelectorAll('input, select, textarea').forEach(input => {
                input.addEventListener('focus', () => {
                    metaViewport.setAttribute('content', content + ', maximum-scale=1');
                });
                
                input.addEventListener('blur', () => {
                    metaViewport.setAttribute('content', content);
                });
            });
        }

        // Handle virtual keyboard
        if (this.isMobile()) {
            const initialViewportHeight = window.innerHeight;
            
            window.addEventListener('resize', () => {
                const currentViewportHeight = window.innerHeight;
                const heightDifference = initialViewportHeight - currentViewportHeight;
                
                // If keyboard is likely open (significant height reduction)
                if (heightDifference > 150) {
                    document.body.classList.add('keyboard-open');
                } else {
                    document.body.classList.remove('keyboard-open');
                }
            });
        }
    },

    // Setup Performance Optimizations
    setupPerformanceOptimizations() {
        // Lazy load images if any
        if ('IntersectionObserver' in window) {
            const imageObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                            img.removeAttribute('data-src');
                        }
                        observer.unobserve(img);
                    }
                });
            });

            document.querySelectorAll('img[data-src]').forEach(img => {
                imageObserver.observe(img);
            });
        }

        // Reduce motion for low-end devices
        if (this.isLowEndDevice()) {
            document.body.classList.add('reduce-motion');
            App.state.settings.animations = false;
            App.saveProgress();
        }

        // Optimize scroll performance
        let ticking = false;
        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    ticking = false;
                });
                ticking = true;
            }
        }, { passive: true });
    },

    // Setup Orientation Handling
    setupOrientationHandling() {
        // Handle orientation change
        window.addEventListener('orientationchange', () => {
            // Small delay to allow browser to complete orientation change
            setTimeout(() => {
                window.scrollTo(0, 0);
            }, 100);
        });

        // Warn against landscape mode on phones
        if (this.isMobile() && !this.isTablet()) {
            window.addEventListener('resize', () => {
                if (window.innerHeight < window.innerWidth) {
                    this.showOrientationWarning();
                } else {
                    this.hideOrientationWarning();
                }
            });
        }
    },

    // Setup Safe Area Handling (for notched phones)
    setupSafeAreaHandling() {
        // Add safe area support for modern phones
        const style = document.createElement('style');
        style.textContent = `
            @supports (padding: env(safe-area-inset-top)) {
                .nav-bar {
                    padding-bottom: env(safe-area-inset-bottom);
                }
                
                .screen-header,
                .reader-header {
                    padding-top: env(safe-area-inset-top);
                }
            }
        `;
        document.head.appendChild(style);
    },

    // Show Orientation Warning
    showOrientationWarning() {
        if (!document.getElementById('orientation-warning')) {
            const warning = document.createElement('div');
            warning.id = 'orientation-warning';
            warning.className = 'orientation-warning';
            warning.innerHTML = `
                <div class="orientation-warning-content">
                    <div class="orientation-warning-icon">📱</div>
                    <p>For the best reading experience, please rotate your device to portrait mode.</p>
                </div>
            `;

            const style = document.createElement('style');
            style.textContent = `
                .orientation-warning {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.9);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 99999;
                    padding: 1rem;
                }
                
                .orientation-warning-content {
                    text-align: center;
                    color: white;
                }
                
                .orientation-warning-icon {
                    font-size: 4rem;
                    margin-bottom: 1rem;
                }
                
                .orientation-warning p {
                    font-family: var(--font-body);
                    font-size: 1.2rem;
                    line-height: 1.6;
                }
            `;
            document.head.appendChild(style);

            document.body.appendChild(warning);
        }
    },

    // Hide Orientation Warning
    hideOrientationWarning() {
        const warning = document.getElementById('orientation-warning');
        if (warning) {
            warning.remove();
        }
    },

    // Check if Device is Mobile
    isMobile() {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
               window.innerWidth < 768;
    },

    // Check if Device is Tablet
    isTablet() {
        return /iPad|Android(?!.*Mobile)|Tablet/i.test(navigator.userAgent) ||
               (window.innerWidth >= 768 && window.innerWidth < 1024);
    },

    // Check if Device is Low-End
    isLowEndDevice() {
        // Check hardware concurrency
        const cores = navigator.hardwareConcurrency || 4;
        
        // Check device memory (if available)
        const memory = navigator.deviceMemory || 4;
        
        // Check connection (if available)
        const connection = navigator.connection;
        const slowConnection = connection && (connection.effectiveType === 'slow-2g' || 
                                               connection.effectiveType === '2g' ||
                                               connection.saveData);
        
        return cores < 4 || memory < 4 || slowConnection;
    },

    // Get Device Info
    getDeviceInfo() {
        return {
            isMobile: this.isMobile(),
            isTablet: this.isTablet(),
            isLowEnd: this.isLowEndDevice(),
            width: window.innerWidth,
            height: window.innerHeight,
            userAgent: navigator.userAgent,
            cores: navigator.hardwareConcurrency,
            memory: navigator.deviceMemory
        };
    },

    // Optimize for Current Device
    optimizeForDevice() {
        const deviceInfo = this.getDeviceInfo();
        
        console.log('Device Info:', deviceInfo);
        
        // Adjust settings based on device
        if (deviceInfo.isLowEnd) {
            App.state.settings.animations = false;
            App.saveProgress();
        }
        
        // Adjust image quality based on connection
        if (navigator.connection && navigator.connection.saveData) {
            document.body.classList.add('save-data');
        }
    },

    // Prevent Pull-to-Refresh on Mobile
    preventPullToRefresh() {
        if (this.isMobile()) {
            document.body.addEventListener('touchmove', (e) => {
                if (e.touches.length > 1) {
                    e.preventDefault();
                }
            }, { passive: false });
        }
    }
};

// Initialize Mobile Optimizations when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    Mobile.init();
    Mobile.optimizeForDevice();
    Mobile.preventPullToRefresh();
});
