# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a client-facing portfolio website built with modern web technologies. The site showcases projects, services, and client testimonials to attract and convert potential clients.

## Tech Stack

- **Frontend Framework**: React (or Next.js for SSR/routing)
- **Styling**: Tailwind CSS for utility-first design
- **Build Tool**: Vite or Next.js (for faster development)
- **Package Manager**: npm or yarn
- **Hosting**: Vercel, Netlify, or static hosting

## Project Structure

```
website2/
├── public/              # Static assets (images, icons, favicon)
├── src/
│   ├── components/      # Reusable React components (Header, Hero, ProjectCard, etc.)
│   ├── pages/          # Page-level components (Home, About, Portfolio, Contact)
│   ├── styles/         # Global CSS and Tailwind config
│   ├── assets/         # Images, logos, fonts
│   ├── utils/          # Helper functions, constants
│   └── App.jsx         # Main app component
├── package.json        # Dependencies and scripts
├── vite.config.js      # Vite configuration (if using Vite)
├── tailwind.config.js  # Tailwind CSS configuration
└── README.md           # Setup and deployment instructions
```

## Development Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev         # Runs on http://localhost:5173 (Vite) or 3000 (Next.js)

# Build for production
npm run build

# Preview production build locally
npm run preview

# Format code
npm run format      # Prettier (if configured)

# Lint code
npm run lint        # ESLint (if configured)
```

## Key Sections to Build

1. **Hero Section** – Eye-catching banner with CTA
2. **About/Intro** – Brief professional summary
3. **Portfolio/Projects** – Showcase your best work with images, descriptions, and links
4. **Services/Skills** – What you offer or expertise areas
5. **Testimonials** – Client feedback (if applicable)
6. **Contact** – Contact form or CTA
7. **Footer** – Navigation, social links, copyright

## Performance & SEO Considerations

- Use Next.js for built-in SSR/SSG and SEO optimization
- Optimize images with `next/image` or equivalent
- Lazy-load components and images
- Add Open Graph meta tags for social sharing
- Ensure mobile responsiveness (mobile-first design)
- Use semantic HTML for accessibility

## Deployment

- **Vercel** (recommended for Next.js): Connect GitHub repo, auto-deploys on push
- **Netlify**: Similar to Vercel, supports both static and serverless functions
- **GitHub Pages**: Free static hosting (for non-Next.js builds)

Before pushing, ensure:
- No sensitive data (API keys, tokens) in code
- Environment variables in `.env.local` (not committed)
- Build passes without errors
- Site is tested on mobile and desktop
