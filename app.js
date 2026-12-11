// --- CONFIGURATION ---
const API_KEY = '953f0a404f66453180269093e345e511';
// Base URL for API
const BASE_URL = `https://newsapi.org/v2/everything?language=en&sortBy=publishedAt&apiKey=${API_KEY}`;

// Category Mappings (Map Nav text to API queries)
const CATEGORIES = {
    'Nexus': 'future+technology',
    'Culture': 'pop+culture+trends',
    'Systems': 'artificial+intelligence+computing',
    'Aesthetics': 'design+art+digital+aesthetics'
};

const MOCK_DATA = [
    // ... (Mock Data) ...
    {
        title: "Neon Nights: The Return of Cyber Aesthetics",
        desc: "Why everyone is obsessed with glowing lights and dark interfaces again.",
        img: "https://images.unsplash.com/photo-1555680202-c86f0e12f086?q=80&w=800",
        cat: "Aesthetics",
        type: "tech"
    },
    {
        title: "Print is Not Dead: It Just Moved Online",
        desc: "Long-form journalism is having a massive comeback in the age of TikTok.",
        img: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=800",
        cat: "Journalism",
        type: "paper"
    },
    {
        title: "Artificial Minds Dreaming of Electric Sheep",
        desc: "New AI models are generating art that closely mimics human dreams.",
        img: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800",
        cat: "Systems",
        type: "tech"
    },
    {
        title: "Minimalism is Over. Welcome to Maximalism.",
        desc: "Cluttered desks, busy screens, and information overload are the new chic.",
        img: "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=800",
        cat: "Culture",
        type: "paper"
    },
    {
        title: "The Sound of the Underground",
        desc: "Lo-fi beats are evolving into complex algorithmic symphonies.",
        img: "https://images.unsplash.com/photo-1514525253440-b393452e3383?q=80&w=800",
        cat: "Music",
        type: "tech"
    },
    {
        title: "Fashion Week 2025: Digital Textiles",
        desc: "Clothing that changes color based on your mood is finally here.",
        img: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800",
        cat: "Style",
        type: "paper"
    }
];

const grid = document.getElementById('bento-grid');
const navLinks = document.querySelectorAll('nav a');
const heroTitle = document.querySelector('.hero-title');
const heroTag = document.querySelector('.hero-tag');
const heroBg = document.querySelector('.hero-bg');

const FALLBACK_IMAGES = {
    paper: 'assets/fallback-paper.svg',
    tech: 'assets/fallback-tech.svg'
};

if (heroBg) {
    heroBg.addEventListener('error', () => {
        heroBg.style.display = 'none';
    }, { once: true });
}

function createCardImage(src, altText, styleType) {
    const img = document.createElement('img');
    const fallbackSrc = FALLBACK_IMAGES[styleType] || FALLBACK_IMAGES.tech;

    img.alt = altText;
    img.loading = 'lazy';
    img.decoding = 'async';
    img.addEventListener('error', () => {
        if (img.getAttribute('src') !== fallbackSrc) {
            img.src = fallbackSrc;
        }
    }, { once: true });

    img.src = src || fallbackSrc;
    return img;
}

// --- RENDER FUNCTION ---
function renderCard(article, index) {
    const card = document.createElement('article');

    // Determine Style randomly or based on data
    const styleType = article.type || (Math.random() > 0.5 ? 'tech' : 'paper');
    const isSpan = (index % 5 === 0); // Every 5th item spans 2 columns

    card.className = `card style-${styleType} ${isSpan ? 'span-2' : ''} animate-enter`;
    card.style.animationDelay = `${Math.min(index, 12) * 80}ms`;
    card.tabIndex = 0;

    const openArticle = () => {
        const link = article.url || (`https://google.com/search?q=${encodeURIComponent(article.title || 'technology news')}`);
        window.open(link, '_blank', 'noopener,noreferrer');
    };

    card.addEventListener('click', openArticle);
    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openArticle();
        }
    });

    const content = document.createElement('div');
    content.className = 'content';

    const titleEl = document.createElement('h3');
    titleEl.textContent = article.title || 'Untitled Story';

    const metaEl = document.createElement('div');
    metaEl.className = 'meta';

    const img = createCardImage(article.img, article.title || 'Article visual', styleType);

    if (styleType === 'paper') {
        metaEl.textContent = `/// ${article.cat || 'Editorial'}`;

        const descEl = document.createElement('p');
        descEl.textContent = article.desc || 'No description available for this story.';

        content.append(metaEl, titleEl, descEl);
        card.append(img, content);
    } else {
        metaEl.textContent = `SYS_Category: ${article.cat || 'Systems'}`;

        content.append(titleEl, metaEl);
        card.append(content, img);
    }

    return card;
}

// --- FETCH LOGIC ---
async function fetchNews(category = 'Nexus') {
    // 1. UI Updates
    grid.innerHTML = '<p style="color:var(--accent-neon); padding:20px; font-family:monospace; font-size:1.5rem;">INITIALIZING_DATALINK [ ' + category.toUpperCase() + ' ]...</p>';

    if (heroTag) heroTag.textContent = `SECTION: ${category.toUpperCase()}`;

    // 2. Build Query
    const query = CATEGORIES[category] || 'technology';
    const url = `${BASE_URL}&q=${query}`;

    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

        const data = await response.json();
        const articles = Array.isArray(data.articles) ? data.articles : [];

        // Transform API data to our App format (allow articles without urlToImage to use fallback)
        const transformedArticles = articles
            .filter(a => a && a.title && a.title !== '[Removed]')
            .map(a => ({
                title: a.title,
                desc: a.description,
                img: a.urlToImage,
                cat: (a.source && a.source.name) ? a.source.name : category,
                url: a.url,
                type: null // Let renderCard decide random style
            }));

        if (transformedArticles.length === 0) {
            throw new Error('No articles returned from API');
        }

        grid.innerHTML = '';
        transformedArticles.forEach((item, idx) => {
            grid.appendChild(renderCard(item, idx));
        });

    } catch (error) {
        console.error("Fetch failed, using mock data", error);
        grid.innerHTML = '';

        // Filter Mock Data if API fails
        const mockFiltered = category === 'Nexus' ? MOCK_DATA : MOCK_DATA.filter(i => {
            if (category === 'Culture') return i.cat === 'Culture' || i.cat === 'Journalism' || i.cat === 'Music';
            if (category === 'Systems') return i.cat === 'Systems' || i.cat === 'Tech';
            if (category === 'Aesthetics') return i.cat === 'Aesthetics' || i.cat === 'Style';
            return true;
        });

        mockFiltered.forEach((item, idx) => {
            grid.appendChild(renderCard(item, idx));
        });
    }
}

// --- EVENT LISTENERS ---
// Nav Clicks
if (navLinks) {
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();

            // Update Active Class
            navLinks.forEach(l => {
                l.classList.remove('active');
                l.removeAttribute('aria-current');
            });
            link.classList.add('active');
            link.setAttribute('aria-current', 'page');

            // Fetch Content
            const categoryName = link.textContent;
            fetchNews(categoryName);
        });
    });
}

// Init
document.addEventListener('DOMContentLoaded', () => fetchNews('Nexus'));

// Infinite Scroll Simulation / Load More
const moreBtn = document.getElementById('load-more-btn');
if (moreBtn) {
    moreBtn.addEventListener('click', () => {
        const newItems = [...MOCK_DATA].sort(() => 0.5 - Math.random()).slice(0, 3);
        newItems.forEach((item, idx) => {
            grid.appendChild(renderCard(item, idx));
        });
    });
}