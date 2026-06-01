// ============================================
// FOROUGH FARROKHZAD - Content Data
// Biography, Poems, Books, Quotes, Legacy
// ============================================

const Content = {
    // Biography
    biography: `
        <p>Forough Farrokhzad (1934-1967) was one of Iran's most influential and controversial poets of the 20th century. Born in Tehran to a middle-class family, she began writing poetry at a young age and published her first collection, "The Captive" (Asir), at just 20 years old.</p>
        
        <p>Farrokhzad's poetry broke with traditional Persian poetic conventions, both in form and content. She wrote in free verse, explored themes of female identity, desire, and freedom, and challenged societal norms regarding women's roles in Iran. Her work was revolutionary in its honesty and boldness.</p>
        
        <p>In 1954, at age 20, she married Parviz Shapour, a satirist and writer, with whom she had a son, Kamyar. The marriage ended in divorce after seven years, a period that deeply influenced her poetry and marked her emergence as an independent voice.</p>
        
        <p>Her second collection, "The Wall" (Divar), published in 1957, established her as a major poetic voice. The collection dealt with themes of imprisonment, both literal and metaphorical, reflecting her own experiences as a woman in Iranian society.</p>
        
        <p>In 1962, Farrokhzad traveled to Europe, where she met the filmmaker and writer Ebrahim Golestan. Their relationship would become central to her life and work. Upon returning to Iran, she made a documentary film, "The House is Black" (1962), about a leper colony in Tabriz. The film won international acclaim and remains a masterpiece of Iranian cinema.</p>
        
        <p>Her later poetry collections, including "Another Birth" (Tavallodi Digar, 1964) and "Let Us Believe in the Beginning of the Cold Season" (1965), showed increasing maturity and depth. These works explored themes of rebirth, transformation, and the search for authentic existence.</p>
        
        <p>Tragically, Farrokhzad's life was cut short on February 13, 1967, when she died in a car accident at the age of 32. Her death shocked the Iranian literary community and robbed the world of a brilliant artist in her prime.</p>
        
        <p>Despite her brief life, Farrokhzad's influence on Persian literature and on generations of Iranian women writers has been immeasurable. She remains a symbol of artistic courage, female empowerment, and the transformative power of poetry.</p>
    `,

    // Poems
    poems: [
        {
            id: 'i-will-greet-the-sun-again',
            title: 'I Will Greet the Sun Again',
            category: 'hope',
            persian: 'من باز خواهم گشت',
            translation: `I will greet the sun again
I will greet the sun again
I will greet the sun again
I will greet the sun again

In the morning light
I will look at the trees
I will look at the trees
I will look at the trees

And I will say to myself:
"I am alive, I am alive, I am alive"`,
            year: 1964,
            collection: 'Another Birth'
        },
        {
            id: 'the-wind-will-take-us',
            title: 'The Wind Will Take Us',
            category: 'death',
            persian: 'باد ما را خواهد برد',
            translation: `The wind will take us
The wind will take us
The wind will take us

And we will become
One with the sky
One with the sky
One with the sky

And the birds will sing
And the birds will sing
And the birds will sing`,
            year: 1965,
            collection: 'Let Us Believe in the Beginning of the Cold Season'
        },
        {
            id: 'sin',
            title: 'Sin',
            category: 'woman',
            persian: 'گناه',
            translation: `I sinned a sin of pleasure
In a garden of love
I sinned a sin of pleasure
In a garden of love

And I will pay for it
With my life
With my life
With my life

But I would do it again
I would do it again
I would do it again`,
            year: 1957,
            collection: 'The Wall'
        },
        {
            id: 'the-woman',
            title: 'The Woman',
            category: 'woman',
            persian: 'زن',
            translation: `I am a woman
I am a woman
I am a woman

And I have a voice
And I have a voice
And I have a voice

And I will speak
And I will speak
And I will speak`,
            year: 1964,
            collection: 'Another Birth'
        },
        {
            id: 'rebirth',
            title: 'Rebirth',
            category: 'freedom',
            persian: 'تولد دوباره',
            translation: `I am born again
I am born again
I am born again

From the ashes of my past
From the ashes of my past
From the ashes of my past

I rise like a phoenix
I rise like a phoenix
I rise like a phoenix`,
            year: 1964,
            collection: 'Another Birth'
        },
        {
            id: 'love',
            title: 'Love',
            category: 'love',
            persian: 'عشق',
            translation: `Love is a fire
Love is a fire
Love is a fire

That burns within
That burns within
That burns within

And I am consumed
And I am consumed
And I am consumed`,
            year: 1965,
            collection: 'Let Us Believe in the Beginning of the Cold Season'
        },
        {
            id: 'freedom',
            title: 'Freedom',
            category: 'freedom',
            persian: 'آزادی',
            translation: `I want to be free
I want to be free
I want to be free

From the chains of society
From the chains of society
From the chains of society

And I will break them
And I will break them
And I will break them`,
            year: 1964,
            collection: 'Another Birth'
        },
        {
            id: 'the-end',
            title: 'The End',
            category: 'death',
            persian: 'پایان',
            translation: `Everything must end
Everything must end
Everything must end

But love remains
But love remains
But love remains

And poetry remains
And poetry remains
And poetry remains`,
            year: 1965,
            collection: 'Let Us Believe in the Beginning of the Cold Season'
        }
    ],

    // Books
    books: [
        {
            id: 'the-captive',
            title: 'The Captive',
            persian: 'اسیر',
            year: 1955,
            description: 'Farrokhzad\'s first collection of poetry, published when she was just 20 years old. The poems reflect her early struggles with societal expectations and her emerging voice as a woman poet.',
            icon: '📖'
        },
        {
            id: 'the-wall',
            title: 'The Wall',
            persian: 'دیوار',
            year: 1957,
            description: 'A landmark collection that established Farrokhzad as a major poetic voice. The poems explore themes of imprisonment, both literal and metaphorical, reflecting her experiences as a woman in Iranian society.',
            icon: '🧱'
        },
        {
            id: 'rebellion',
            title: 'Rebellion',
            persian: ' rebellion',
            year: 1958,
            description: 'A collection of poems that mark Farrokhzad\'s increasing boldness in addressing themes of female desire and social critique. The collection showcases her growing confidence as a revolutionary voice.',
            icon: '⚡'
        },
        {
            id: 'another-birth',
            title: 'Another Birth',
            persian: 'تولد دوباره',
            year: 1964,
            description: 'Perhaps Farrokhzad\'s most celebrated collection, marking a period of profound personal and artistic transformation. The poems explore themes of rebirth, authenticity, and the search for meaning.',
            icon: '🌟'
        },
        {
            id: 'cold-season',
            title: 'Let Us Believe in the Beginning of the Cold Season',
            persian: 'ایمان بیاوریم به آغاز فصل سرد',
            year: 1965,
            description: 'Her final collection, published two years before her death. The poems show increasing maturity and depth, exploring themes of mortality, love, and the passage of time with profound insight.',
            icon: '❄️'
        }
    ],

    // Quotes
    quotes: [
        {
            text: 'I will greet the sun again',
            source: 'I Will Greet the Sun Again'
        },
        {
            text: 'Love is a fire that burns within',
            source: 'Love'
        },
        {
            text: 'I am a woman and I have a voice',
            source: 'The Woman'
        },
        {
            text: 'I am born again from the ashes of my past',
            source: 'Rebirth'
        },
        {
            text: 'The wind will take us and we will become one with the sky',
            source: 'The Wind Will Take Us'
        },
        {
            text: 'I want to be free from the chains of society',
            source: 'Freedom'
        },
        {
            text: 'Everything must end, but love remains',
            source: 'The End'
        },
        {
            text: 'I sinned a sin of pleasure in a garden of love',
            source: 'Sin'
        }
    ],

    // Legacy
    legacy: `
        <h3>Literary Legacy</h3>
        <p>Forough Farrokhzad's impact on Persian literature cannot be overstated. She pioneered free verse in Persian poetry, breaking away from centuries of formal tradition. Her bold exploration of female subjectivity, desire, and social critique opened doors for generations of Iranian women writers.</p>
        
        <h3>Feminist Icon</h3>
        <p>Farrokhzad is celebrated as a feminist icon who challenged patriarchal norms through her poetry and her life. Her uncompromising exploration of female experience and her refusal to conform to societal expectations made her a symbol of women's liberation in Iran and beyond.</p>
        
        <h3>Cinematic Achievement</h3>
        <p>Her documentary film "The House is Black" (1962) remains a masterpiece of Iranian cinema. The film's poetic vision and humanistic approach to its subject matter demonstrated Farrokhzad's versatility as an artist and her commitment to giving voice to the marginalized.</p>
        
        <h3>Global Influence</h3>
        <p>Farrokhzad's poetry has been translated into numerous languages and continues to inspire readers and writers around the world. Her universal themes of love, freedom, and the search for authentic existence resonate across cultures and generations.</p>
        
        <h3>Enduring Relevance</h3>
        <p>More than five decades after her death, Farrokhzad's poetry remains as relevant and powerful as ever. In an Iran where women's voices continue to be suppressed, her work serves as a reminder of the transformative power of art and the importance of speaking truth to power.</p>
        
        <h3>Memory and Celebration</h3>
        <p>Farrokhzad is remembered annually in Iran and around the world through readings, exhibitions, and scholarly conferences. Her former home in Tehran has become a pilgrimage site for admirers of her work, and her poetry continues to be taught in universities and schools across the globe.</p>
    `,

    // Get Poem by ID
    getPoem(id) {
        return this.poems.find(poem => poem.id === id) || null;
    },

    // Get Book by ID
    getBook(id) {
        return this.books.find(book => book.id === id) || null;
    },

    // Search Poems
    searchPoems(query) {
        const lowerQuery = query.toLowerCase();
        return this.poems.filter(poem => 
            poem.title.toLowerCase().includes(lowerQuery) ||
            poem.translation.toLowerCase().includes(lowerQuery) ||
            poem.category.toLowerCase().includes(lowerQuery)
        );
    },

    // Filter Poems by Category
    filterPoemsByCategory(category) {
        if (category === 'all') return this.poems;
        return this.poems.filter(poem => poem.category === category);
    }
};
