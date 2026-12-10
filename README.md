# Abhishek's Portfolio

A neo-brutalist personal developer portfolio built with React, Vite, Tailwind CSS, and Framer Motion.

**Live Demo:** https://portfolio-peach-three-44.vercel.app

## Tech Stack

- **Framework:** React 19, Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`)
- **Animations:** Framer Motion
- **Icons:** Lucide React, React Icons
- **Linting:** ESLint

## Features & Sections

- **Navigation & Custom Cursor:** Responsive `Navbar` with active-section scroll highlighting and mobile drawer, paired with a spring-animated `CustomCursor` on pointer devices.
- **Hero, About & Education:** `HeroSection` with portrait intro, resume & projects CTAs, seamless infinite marquee, story/mission cards, and `Education` timeline.
- **Coding Profiles:** `CodingProfiles` linking to LeetCode and GitHub.
- **Projects:** `ProjectSection` with category filtering (`All`, `GenAI`, `Full Stack`, `Real-Time`) and an interactive project details modal.
- **Skills:** `SkillsSection` with interactive category filters (`All`, `Languages`, `Web Development`, `Databases`, `GenAI`, `Tools`).
- **Contact & Footer:** `ContactSection` with one-click email copy and validated `mailto:` form submission, plus `Footer` with social links and back-to-top navigation.

## Getting Started

### Prerequisites

- Node.js (v18+ recommended) and npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

## Project Structure

```text
├── public/
│   ├── skills/          # Skill icons
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/          # Project and profile media assets
│   ├── components/      # Page sections and UI components
│   │   ├── CodingProfiles.jsx
│   │   ├── ContactSection.jsx
│   │   ├── CustomCursor.jsx
│   │   ├── Education.jsx
│   │   ├── Footer.jsx
│   │   ├── HeroSection.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectSection.jsx
│   │   └── SkillsSection.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── eslint.config.js
├── index.html
├── package.json
├── postcss.config.js
└── vite.config.js
```

## Author & Collaborator

- **Author:** Abhishek
- **Collaborator:** Sahil Yadav

## Copyright

© 2026 Abhishek. All rights reserved.
