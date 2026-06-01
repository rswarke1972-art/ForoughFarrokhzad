// ============================================
// FOROUGH FARROKHZAD - Timeline System
// Life Events Timeline
// ============================================

const TimelineFF = {
    // Timeline Data
    timelineData: [
        {
            year: '1934',
            title: 'Birth',
            description: 'Forough Farrokhzad is born in Tehran to a middle-class family.',
            category: 'birth'
        },
        {
            year: '1954',
            title: 'Marriage to Parviz Shapour',
            description: 'Marries satirist and writer Parviz Shapour at age 20.',
            category: 'personal'
        },
        {
            year: '1955',
            title: 'First Poetry Collection Published',
            description: '"The Captive" (Asir) is published, marking her debut as a poet.',
            category: 'literary'
        },
        {
            year: '1955',
            title: 'Birth of Son',
            description: 'Gives birth to her son Kamyar.',
            category: 'personal'
        },
        {
            year: '1957',
            title: '"The Wall" Published',
            description: 'Her second collection "The Wall" (Divar) is published, establishing her as a major poetic voice.',
            category: 'literary'
        },
        {
            year: '1958',
            title: '"Rebellion" Published',
            description: 'Third collection "Rebellion" is published, showcasing her increasing boldness.',
            category: 'literary'
        },
        {
            year: '1961',
            title: 'Divorce',
            description: 'Divorces Parviz Shapour after seven years of marriage.',
            category: 'personal'
        },
        {
            year: '1962',
            title: 'European Journey',
            description: 'Travels to Europe where she meets filmmaker Ebrahim Golestan.',
            category: 'personal'
        },
        {
            year: '1962',
            title: '"The House is Black" Film',
            description: 'Directs documentary film about a leper colony in Tabriz; wins international acclaim.',
            category: 'cinematic'
        },
        {
            year: '1964',
            title: '"Another Birth" Published',
            description: 'Her most celebrated collection is published, marking a period of profound transformation.',
            category: 'literary'
        },
        {
            year: '1965',
            title: 'Final Collection Published',
            description: '"Let Us Believe in the Beginning of the Cold Season" is published.',
            category: 'literary'
        },
        {
            year: '1967',
            title: 'Death',
            description: 'Dies in a car accident on February 13 at age 32.',
            category: 'death'
        }
    ],

    // Render Timeline
    render() {
        const container = document.getElementById('timeline-container');
        if (!container) return;

        container.innerHTML = '';

        this.timelineData.forEach((item, index) => {
            const timelineItem = this.createTimelineItem(item, index);
            container.appendChild(timelineItem);
        });
    },

    // Create Timeline Item
    createTimelineItem(item, index) {
        const div = document.createElement('div');
        div.className = 'timeline-item';
        div.style.animationDelay = `${index * 0.1}s`;
        
        div.innerHTML = `
            <div class="timeline-year">${item.year}</div>
            <div class="timeline-title">${item.title}</div>
            <div class="timeline-description">${item.description}</div>
        `;
        
        return div;
    },

    // Get Timeline Data
    getData() {
        return this.timelineData;
    },

    // Get Timeline by Category
    getByCategory(category) {
        return this.timelineData.filter(item => item.category === category);
    }
};
