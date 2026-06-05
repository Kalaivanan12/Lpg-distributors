# LPG & Energy Distribution Management System

A premium, modern, responsive web application for smart LPG and energy distribution management, built with React, Vite, and styled with custom Vanilla CSS for ultra-fast performance and clean visuals.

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