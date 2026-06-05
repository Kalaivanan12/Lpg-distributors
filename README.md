# LPG & Energy Distribution Management System

A premium, modern, responsive web application for smart LPG and energy distribution management, built with React, Vite, and styled with custom Vanilla CSS for ultra-fast performance and clean visuals.

---

## Features

- **Dynamic Video Hero Background:** High-quality background video loop (bannen1.mp4) with smooth blend modes and tech-styled typography overlay.
- **Interactive Segments Panel:** A 3x3 interactive dashboard showcases energy business sectors:
  - *Refining, Pipelines, Research & Development, Marketing, Petrochemicals, Natural Gas, E&P, Explosives, and Cryogenics.*
  - Custom UI highlights active sectors with dynamic content and animations.
- **Smart Capabilities Grid:** Highlights key tech capabilities including AI-powered demand forecasting, auto-refill schedules, and route optimization.
- **Responsive Layout:** Optimized for all screen sizes, including smooth layouts for mobile, tablets, and wide monitors.
- **Glassmorphic Theme:** Integrates HSL green-based color tokens, subtle gradient cards, hover micro-interactions, and a premium dark/light blended aesthetic.

---

## Tech Stack

- **Framework:** [React 19](https://react.dev/)
- **Build Tool:** [Vite 8](https://vite.dev/)
- **Styling:** Vanilla CSS (CSS Variables, Grid, Flexbox, Keyframe Animations)
- **Icons:** [Lucide React](https://lucide.dev/)

---

## Project Structure

```text
├── public/                  # Static assets
│   ├── bannen1.mp4          # Hero section background video
│   ├── banner.png           # Hero fallback poster image
│   └── *.png, *.avif, *.jpg # Sector showcase and logo assets
├── src/
│   ├── assets/              # Additional bundled assets
│   ├── components/          # Reusable React components
│   │   ├── Navbar.jsx       # Header & main navigation
│   │   ├── Hero.jsx         # Video background hero banner
│   │   ├── Capabilities.jsx # Tech and services features section
│   │   ├── Segments.jsx     # Interactive 3x3 sector grid
│   │   └── Footer.jsx       # Informative footer and social links
│   ├── App.jsx              # App layout composition
│   ├── index.css            # Global stylesheet, design system & animations
│   └── main.jsx             # React client entry point
├── package.json             # Build configurations and dependencies
└── vite.config.js           # Vite server configurations
```

---

## Getting Started

### Prerequisites

Make sure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

Clone the repository and install the project dependencies:

```bash
npm install
```

### Run Development Server

Launch the local development server:

```bash
npm run dev
```
By default, the server will open at `http://localhost:5173/`.

### Build for Production

Compile and bundle the project assets for deployment:

```bash
npm run build
```
This generates a production-ready `dist` folder.

---

## Configuration & Customization

- **Colors & Typography:** You can modify the primary theme variables, HSL color tokens, and font families in the `:root` block of [index.css](file:///c:/Users/Kalai%20Karthi/OneDrive/Desktop/Program/Task/src/index.css).
- **Segment Data:** Add, remove, or modify sector details in the `segmentList` array inside [Segments.jsx](file:///c:/Users/Kalai%20Karthi/OneDrive/Desktop/Program/Task/src/components/Segments.jsx).