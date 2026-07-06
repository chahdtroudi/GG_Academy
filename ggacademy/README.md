# G&G Academy — Premium Multi-Page Website

A polished React/Vite landing site for an academic tutoring platform specializing in French and Tunisian Baccalaureate preparation, language courses, and student success services.

## Overview

This project is built as a multi-page React application with client-side routing managed by `react-router`. It provides a modern marketing site experience with sections for programs, success statistics, testimonials, and contact information.

Key features:
- Responsive multi-page layout with rich hero sections and interactive cards
- Dedicated pages for:
  - Home
  - About
  - French Bac program
  - Tunisian Bac program
  - Languages program
  - Results
  - Contact
- Motion and scroll-based animation effects
- Tailwind-inspired styling and gradients
- Image-heavy hero and gallery sections for a premium presentation

## Tech Stack

- Vite
- React
- React Router
- Tailwind-style CSS utility classes
- Motion animations via `motion/react`
- Radix UI packages for interactive UI patterns
- Recharts, React Slick, and other UI libraries

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm installed

### Install dependencies

```bash
cd ggacademy
npm install
```

### Run locally

```bash
npm run dev
```

Then open the local URL shown in the terminal (typically `http://localhost:5173`).

### Build for production

```bash
npm run build
```

## Project Structure

- `src/app/App.tsx` — application entry with router provider
- `src/app/routes.tsx` — route definitions and page layout
- `src/app/pages/` — individual page components
- `src/app/components/` — reusable UI components and effects
- `src/styles/` — global styling and theme files
- `public/` — static assets

## Pages Included

- `HomePage.tsx` — hero banner, program cards, testimonials, statistics, gallery
- `AboutPage.tsx` — mission, values, and team presentation
- `FrenchBacPage.tsx` — French Bac program details
- `TunisianBacPage.tsx` — Tunisian Bac program details
- `LanguagesPage.tsx` — language course offerings
- `ResultsPage.tsx` — performance and success metrics
- `ContactPage.tsx` — contact form and studio details

## Notes

- This project is currently configured as a private package and does not expose a Git remote in this workspace.
- The Figma design reference is included as inspiration for styling and layout.

## License

This repository has no license specified in the current files.
  