# S C O P E // Eclectic News Feed

**SCOPE** is a next-generation news aggregator that defies standard web design. It merges brutalist "Cyber-Tech" aesthetics with high-end "Editorial Paper" design to create an eclectic, maximialist browsing experience.

![Design Preview](https://via.placeholder.com/800x400?text=SCOPE+Preview)

## 🚀 Features

- **Eclectic Hybrid Design**: Cards are randomly assigned a "Paper" (Serif, light) or "Tech" (Mono, dark neon) style, creating a unique visual rhythm.
- **Dynamic Bento Grid**: A responsive grid layout where content spans and shifts based on importance.
- **Real-Time API Integration**: Fetches live news from [NewsAPI](https://newsapi.org/) (configurable).
- **Infinite Scroll Simulation**: "Load More" button seamlessly adds content without page reloads.
- **Micro-Interactions**: Hover effects, marquee scrolling, and smooth entry animations.
- **Category Navigation**: Filter news by *Nexus* (Tech), *Culture*, *Systems* (AI), and *Aesthetics* (Design).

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

The design is a reaction against modern minimalism. It embraces:
- **Contrast**: Serif vs Monospace.
- **Chaos**: Staggered grids vs Aligned text.
- **Nostalgia**: Y2K aesthetics vs Current Gen tech.

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.
