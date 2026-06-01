// ============================================
// FOROUGH FARROKHZAD - Search System
// Search Functionality
// ============================================

const Search = {
    currentQuery: '',
    currentCategory: 'all',

    // Initialize Search
    init() {
        this.setupPoemSearch();
    },

    // Setup Poem Search
    setupPoemSearch() {
        const searchInput = document.getElementById('poems-search');
        
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.currentQuery = e.target.value.toLowerCase();
                this.filterPoems();
            });
        }

        // Setup category tabs
        const categoryTabs = document.querySelectorAll('.category-tab');
        categoryTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                categoryTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                this.currentCategory = tab.dataset.category;
                this.filterPoems();
            });
        });
    },

    // Filter Poems
    filterPoems() {
        let poems = Content.poems;

        // Filter by category
        if (this.currentCategory !== 'all') {
            poems = Content.filterPoemsByCategory(this.currentCategory);
        }

        // Filter by search query
        if (this.currentQuery) {
            poems = poems.filter(poem => 
                poem.title.toLowerCase().includes(this.currentQuery) ||
                poem.translation.toLowerCase().includes(this.currentQuery) ||
                poem.category.toLowerCase().includes(this.currentQuery)
            );
        }

        // Render filtered poems
        this.renderPoems(poems);
    },

    // Render Poems
    renderPoems(poems) {
        const poemsList = document.getElementById('poems-list');
        if (!poemsList) return;

        poemsList.innerHTML = '';

        if (poems.length === 0) {
            poemsList.innerHTML = '<p style="text-align: center; color: var(--ink-black);">No poems found.</p>';
            return;
        }

        poems.forEach(poem => {
            const poemCard = document.createElement('div');
            poemCard.className = 'poem-card';
            poemCard.innerHTML = `
                <div class="poem-card-title">${poem.title}</div>
                <div class="poem-card-excerpt">${poem.translation.substring(0, 100)}...</div>
                <div class="poem-card-category">${poem.category}</div>
            `;
            
            poemCard.addEventListener('click', () => {
                Reader.loadPoem(poem.id);
            });
            
            poemsList.appendChild(poemCard);
        });
    },

    // Search All Content
    searchAll(query) {
        const lowerQuery = query.toLowerCase();
        const results = {
            poems: Content.searchPoems(query),
            books: Content.books.filter(book => 
                book.title.toLowerCase().includes(lowerQuery) ||
                book.description.toLowerCase().includes(lowerQuery)
            ),
            quotes: Content.quotes.filter(quote => 
                quote.text.toLowerCase().includes(lowerQuery)
            )
        };

        return results;
    }
};
