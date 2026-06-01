// ============================================
// FOROUGH FARROKHZAD - Quotes Screen
// Famous Quotes Display
// ============================================

const Quotes = {
    // Render Quotes
    render() {
        this.renderQuotes();
        this.setupRandomQuote();
    },

    // Render Quotes
    renderQuotes() {
        const container = document.getElementById('quotes-container');
        if (!container) return;

        container.innerHTML = '';

        Content.quotes.forEach(quote => {
            const quoteCard = this.createQuoteCard(quote);
            container.appendChild(quoteCard);
        });
    },

    // Create Quote Card
    createQuoteCard(quote) {
        const div = document.createElement('div');
        div.className = 'quote-card';
        div.innerHTML = `
            <div class="quote-text">${quote.text}</div>
            <div class="quote-source">— ${quote.source}</div>
        `;
        
        return div;
    },

    // Setup Random Quote Button
    setupRandomQuote() {
        document.getElementById('btn-random-quote').addEventListener('click', () => {
            this.showRandomQuote();
        });
    },

    // Show Random Quote
    showRandomQuote() {
        const randomQuote = Content.quotes[Math.floor(Math.random() * Content.quotes.length)];
        
        const modal = document.createElement('div');
        modal.className = 'quote-modal';
        modal.innerHTML = `
            <div class="quote-modal-content">
                <button class="quote-modal-close">&times;</button>
                <div class="quote-modal-icon">💬</div>
                <div class="quote-modal-text">${randomQuote.text}</div>
                <div class="quote-modal-source">— ${randomQuote.source}</div>
            </div>
        `;

        // Add styles if not present
        if (!document.getElementById('quote-modal-styles')) {
            const style = document.createElement('style');
            style.id = 'quote-modal-styles';
            style.textContent = `
                .quote-modal {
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
                
                .quote-modal-content {
                    background: var(--parchment);
                    border-radius: var(--radius-xl);
                    max-width: 500px;
                    padding: 2rem;
                    position: relative;
                    text-align: center;
                    border: 2px solid var(--gold-accent);
                }
                
                .quote-modal-close {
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
                
                .quote-modal-icon {
                    font-size: 3rem;
                    margin-bottom: 1rem;
                }
                
                .quote-modal-text {
                    font-family: var(--font-body);
                    font-size: 1.3rem;
                    font-style: italic;
                    color: var(--deep-indigo);
                    margin-bottom: 1rem;
                    line-height: 1.8;
                }
                
                .quote-modal-source {
                    font-size: 1rem;
                    color: var(--persian-rose);
                }
                
                @media (max-width: 480px) {
                    .quote-modal-content {
                        padding: 1.5rem;
                    }
                    
                    .quote-modal-text {
                        font-size: 1.1rem;
                    }
                }
            `;
            document.head.appendChild(style);
        }

        // Close button handler
        modal.querySelector('.quote-modal-close').addEventListener('click', () => {
            modal.remove();
        });

        // Close on background click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });

        document.body.appendChild(modal);
    }
};
