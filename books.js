// ============================================
// FOROUGH FARROKHZAD - Books Screen
// Books Collection Display
// ============================================

const Books = {
    // Render Books
    render() {
        const booksList = document.getElementById('books-list');
        if (!booksList) return;

        booksList.innerHTML = '';

        Content.books.forEach(book => {
            const bookCard = this.createBookCard(book);
            booksList.appendChild(bookCard);
        });
    },

    // Create Book Card
    createBookCard(book) {
        const div = document.createElement('div');
        div.className = 'book-card';
        div.innerHTML = `
            <div class="book-cover">${book.icon}</div>
            <div class="book-info">
                <div class="book-title">${book.title}</div>
                <div class="book-year">${book.year}</div>
                <div class="book-description">${book.description}</div>
            </div>
        `;
        
        return div;
    }
};
