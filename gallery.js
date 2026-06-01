// ============================================
// FOROUGH FARROKHZAD - Gallery System
// Image Gallery
// ============================================

const Gallery = {
    // Gallery Items (placeholder images)
    items: [
        {
            id: 1,
            title: 'Portrait of Forough',
            description: 'A classic portrait of Forough Farrokhzad',
            icon: '👤'
        },
        {
            id: 2,
            title: 'Writing at Her Desk',
            description: 'Forough at work in her study',
            icon: '✒️'
        },
        {
            id: 3,
            title: 'Film Still: The House is Black',
            description: 'Scene from her acclaimed documentary',
            icon: '🎬'
        },
        {
            id: 4,
            title: 'With Ebrahim Golestan',
            description: 'Forough with filmmaker Ebrahim Golestan',
            icon: '👥'
        },
        {
            id: 5,
            title: 'Poetry Reading',
            description: 'Forough reading her poetry',
            icon: '📖'
        },
        {
            id: 6,
            title: 'In Nature',
            description: 'Forough in a natural setting',
            icon: '🌿'
        },
        {
            id: 7,
            title: 'Book Cover: Another Birth',
            description: 'Cover art for her celebrated collection',
            icon: '📕'
        },
        {
            id: 8,
            title: 'Manuscript Page',
            description: 'Original handwritten poem',
            icon: '📜'
        }
    ],

    // Render Gallery
    render() {
        const grid = document.getElementById('gallery-grid');
        if (!grid) return;

        grid.innerHTML = '';

        this.items.forEach(item => {
            const galleryItem = this.createGalleryItem(item);
            grid.appendChild(galleryItem);
        });
    },

    // Create Gallery Item
    createGalleryItem(item) {
        const div = document.createElement('div');
        div.className = 'gallery-item';
        div.innerHTML = `<span style="font-size: 3rem;">${item.icon}</span>`;
        div.title = `${item.title}: ${item.description}`;
        
        div.addEventListener('click', () => {
            this.showItemDetail(item);
        });
        
        return div;
    },

    // Show Item Detail
    showItemDetail(item) {
        const modal = document.createElement('div');
        modal.className = 'gallery-modal';
        modal.innerHTML = `
            <div class="gallery-modal-content">
                <button class="gallery-modal-close">&times;</button>
                <div class="gallery-modal-icon" style="font-size: 6rem;">${item.icon}</div>
                <h2 class="gallery-modal-title">${item.title}</h2>
                <p class="gallery-modal-description">${item.description}</p>
            </div>
        `;

        // Add styles if not present
        if (!document.getElementById('gallery-modal-styles')) {
            const style = document.createElement('style');
            style.id = 'gallery-modal-styles';
            style.textContent = `
                .gallery-modal {
                    position: fixed;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                    background: rgba(0, 0, 0, 0.8);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    z-index: 10000;
                    padding: 1rem;
                }
                
                .gallery-modal-content {
                    background: var(--parchment);
                    border-radius: var(--radius-xl);
                    max-width: 500px;
                    max-height: 90vh;
                    overflow-y: auto;
                    padding: 2rem;
                    position: relative;
                    text-align: center;
                    border: 2px solid var(--gold-accent);
                }
                
                .gallery-modal-close {
                    position: absolute;
                    top: 1rem;
                    right: 1rem;
                    background: transparent;
                    border: none;
                    font-size: 2rem;
                    color: var(--persian-rose);
                    cursor: pointer;
                    width: 40px;
                    height: 40px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                }
                
                .gallery-modal-title {
                    font-family: var(--font-heading);
                    font-size: 1.5rem;
                    color: var(--deep-indigo);
                    margin: 1rem 0;
                }
                
                .gallery-modal-description {
                    font-family: var(--font-body);
                    font-size: 1.1rem;
                    color: var(--ink-black);
                    line-height: 1.6;
                }
                
                @media (max-width: 480px) {
                    .gallery-modal-content {
                        padding: 1.5rem;
                    }
                }
            `;
            document.head.appendChild(style);
        }

        // Close button handler
        modal.querySelector('.gallery-modal-close').addEventListener('click', () => {
            modal.remove();
        });

        // Close on background click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });

        document.body.appendChild(modal);
    },

    // Get All Items
    getAllItems() {
        return this.items;
    }
};
