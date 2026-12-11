# S C O P E // Eclectic News Feed

**SCOPE** is a next-generation news aggregator that defies standard web design. It merges brutalist "Cyber-Tech" aesthetics with high-end "Editorial Paper" design to create an eclectic, maximialist browsing experience.

![Design Preview](assets/hero-bg.jpg)

## 🚀 Features

- **Readable, High-Contrast Typography**: Uses clearly visible font pairings — `Playfair Display` (serif) for editorial headlines, `Inter` (sans-serif) for clean article summaries, and `Space Mono` (monospace) for tags and technical metadata — ensuring strong readability across both dark and light surfaces.
- **Priority-Focused Bento Grid**: Uses a responsive Bento Grid layout (`grid-auto-flow: dense`) for listing news, where priority articles (`span-2`) expand across two columns so key news stories cover more space and stand out clearly.
- **Eclectic Hybrid Design**: Cards alternate between "Paper" (Serif, light `#f0f0e8`) and "Tech" (Mono, dark `#111` with neon accents) styles for clear visual separation and rhythm.
- **Resilient Media & Fallbacks**: Includes a local hero banner (`assets/hero-bg.jpg`) and local SVG card fallbacks (`assets/fallback-paper.svg`, `assets/fallback-tech.svg`) when third-party article thumbnails fail to load.
- **Real-Time API Integration**: Fetches live news from [NewsAPI](https://newsapi.org/) (configurable), with filtered mock archive fallback.
- **Infinite Scroll Simulation**: `[ LOAD_MORE_DATA ]` button seamlessly appends additional archive stories without page reloads.
- **Category Navigation**: Filter news by *Nexus* (Tech), *Culture*, *Systems* (AI), and *Aesthetics* (Design).

## 🔄 News Pipeline & Architecture Status

![News Pipeline Diagram](assets/rss-pipeline.png)

> **Implementation Note**: The diagram above illustrates a full RSS ingestion loop. Below is how each step maps to the current codebase in `app.js`:

| Pipeline Step | Status in Project | Current Implementation (`app.js`) |
| :--- | :--- | :--- |
| **RSS Links / Get next link** | Not implemented | Uses a static `CATEGORIES` keyword map (`Nexus`, `Culture`, `Systems`, `Aesthetics`) instead of an RSS feed URL store. |
| **Fetch RSS** | Replaced by NewsAPI JSON | `fetchNews(category)` queries the NewsAPI `/v2/everything` JSON endpoint (with a local `MOCK_DATA` fallback). |
| **Parse RSS** | Not implemented | Consumes JSON directly via `response.json()`; no XML/RSS feed parser is present. |
| **Transform Content** | **Implemented** | `fetchNews()` filters removed entries and maps `articles` into `{ title, desc, img, cat, url, type }`, then `renderCard()` builds safe DOM cards. |
| **Store if content hash does not exist** | Not implemented | No content hashing, deduplication, or persistent database storage; switching categories re-renders `#bento-grid` in memory. |

## 🛠 Tech Stack

- **HTML5**: Semantic structure with a window-frame container.
- **CSS3**: Variables, Flexbox/Grid, Glassmorphism, and Keyframe animations.
- **JavaScript (ES6+)**: Async/Await fetch logic, DOM manipulation, and dynamic rendering.

## 📦 Setup & Usage

1.  **Clone the Repository**:
    ```bash
    git clone https://github.com/yourusername/RSS-newspaper.git
    cd RSS-newspaper
    ```

2.  **API Key Configuration**:
    - Open `app.js`.
    - Replace the `API_KEY` variable with your own free key from [NewsAPI.org](https://newsapi.org/).
    ```javascript
    const API_KEY = 'YOUR_API_KEY_HERE';
    ```

3.  **Run**:
    - Simply open `index.html` in any modern web browser.
    - No build step or node server required (Pure Vanilla JS).

## 🎨 Design Philosophy

The design pairs bold visual contrast with practical readability:
- **Typography & Legibility**: Clearly visible type hierarchy combining `Playfair Display`, `Inter`, and `Space Mono` so headlines, descriptions, and metadata remain easy to scan.
- **Bento Grid Hierarchy**: Priority news cards span two columns to dedicate larger visual space to featured articles while keeping secondary stories compact in a dense grid.
- **Contrast & Nostalgia**: Light editorial paper cards juxtaposed against dark Y2K/cyber-tech surfaces.

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.
