# Dennis Gustavsson - Portfolio Website

A photography website and developer portfolio built with React and Vite.

- `/` is the Swedish photography website.
- `/dev` is the existing developer portfolio.

Both pages have their own HTML entry point, so they can be opened directly on GitHub Pages.

## Photography gallery

Place photographs in `src/assets/` and import them at the top of `src/PhotographyPage.jsx`. Add them to the `photographs` array. For example:

```js
import portrait from "./assets/portrait.jpg";

const photographs = [
  { src: portrait, alt: "Beskrivning av porträttet", caption: "Valfri bildtext" },
];
```

Provide a descriptive `alt` text for each image. Keep the optional `caption` field only when a visible caption is desired. The gallery placeholder is shown while the array is empty.

## Tech Stack

- **React** - Frontend framework
- **Vite** - Build tool and development server
- **Three.js** - 3D graphics and animations
- **Sass/SCSS** - Styling
- **GitHub Pages** - Hosting

## Development

### Prerequisites

- Node.js 20.19+ or 22.12+ (Node.js 21 is not supported)
- npm

### Setup

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Deployment

This site is deployed to GitHub Pages. To deploy a new version:

### 1. Install dependencies (if needed)

```bash
npm install
```

### 2. Build the project

```bash
npm run build
```

### 3. Deploy to GitHub Pages

```bash
npm run deploy
```

### Deployment Process

1. **Build process**: Creates an optimized production build in the `dist` folder
2. **Deploy process**: Uses `gh-pages` package to push the `dist` folder contents to the `gh-pages` branch

### Configuration

- GitHub Pages serves from the `gh-pages` branch
- Vite builds both page entry points with `/` as the base path.
- `public/CNAME` specifies the custom domain used by GitHub Pages.

## Features

- Interactive 3D hero section with Three.js
- Responsive design with mobile-first approach
- Modal components for project details and skills showcase
- Smooth animations and transitions
- Contact information and social links
