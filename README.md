<div align="center">

<img src="public/assets/ar-logo-original.jpg" alt="AR — Frontend Developer" width="148" />

# AR — Interactive Frontend Portfolio

### Welcome to the New Era of Frontend Development.

**Three worlds. One identity. A portfolio beyond the ordinary.**

<br />

[![React](https://img.shields.io/badge/React-19-149ECA?style=for-the-badge\&logo=react\&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge\&logo=typescript\&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge\&logo=vite\&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge\&logo=tailwindcss\&logoColor=white)](https://tailwindcss.com/)
[![Live Demo](https://img.shields.io/badge/🌐_LIVE_DEMO-VISIT_WEBSITE-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://phenomenal-paletas-c11d4d.netlify.app/)

<br />

<img src="https://skillicons.dev/icons?i=react,ts,vite,tailwind,html,css,git,github,netlify&theme=dark" alt="React, TypeScript, Vite, Tailwind CSS, HTML5, CSS3, Git, GitHub and Netlify" />

<br /><br />
[🌐 Live Demo](https://phenomenal-paletas-c11d4d.netlify.app/) · [Explore the Code](https://github.com/zartoshtdev/ar-portfolio) · [Features](#-features) · [Getting Started](#-getting-started) · [Deployment](#-deployment)

</div>

---

## ✦ The Idea

**What if a portfolio could feel like three entirely different experiences?**

AR Portfolio is a bilingual, interactive frontend experience built to showcase more than a list of skills and projects. It combines thoughtful interface design, playful interactions, and frontend engineering in a single application.

At its center is a custom **three-position gear shifter**. Move the handle to transform the entire website — not just its colors, but its atmosphere, motion, and personality.

> **Design principle:** Don't just describe what you can build. Let visitors experience it.

## 🌌 Three Worlds. One Identity.

| World                               | Experience                                                                                    |
| :---------------------------------- | :-------------------------------------------------------------------------------------------- |
| **☀️ Light — The Minimal World**    | A bright, refined interface with clear typography, subtle motion, and a floating AR identity. |
| **💜 GitHub — The Developer World** | A dark, violet-accented environment inspired by developer tools and modern coding aesthetics. |
| **🍄 Retro — The Arcade World**     | A living, fullscreen pixel-art platform adventure running behind the portfolio content.       |

### 🎮 More Than a Background

The retro world is a lightweight, **Canvas-powered automatic platformer** featuring:

* A running character with animated jumps and movement
* Gravity, collisions, obstacles, and moving platforms
* Different enemies, stomping, and fireball attacks
* Coins, particle effects, fire traps, and respawns
* Three distinct environments: **Sunny Meadow**, **Crystal Underground**, and **Lava Fortress**
* Layered parallax scenery and pixel-art rendering

The game runs automatically, keeping the portfolio interactive and atmospheric without requiring visitors to learn any controls.

## ✨ Features

* **Interactive gear navigation** — switch between three visual worlds by moving the gear handle
* **Bilingual experience** — English and Persian content
* **Five portfolio sections** — Home, Projects, About, Social Media, and Certificates
* **Consistent themes across pages** — each world carries through the site
* **Responsive design** — layouts adapted for desktop and mobile
* **Custom motion design** — transitions, floating elements, and animated details
* **JSON-driven content** — projects, profile information, skills, links, and translations are easy to maintain
* **Performance-minded rendering** — Canvas-based visuals with no heavyweight game-engine dependency
* **Reduced-motion support** — respects visitors who prefer less animation

## 🧰 Tech Stack

<div align="center">

| Layer                | Technology                     |
| :------------------- | :----------------------------- |
| **UI**               | React 19                       |
| **Language**         | TypeScript 5.9                 |
| **Tooling**          | Vite 7                         |
| **Styling**          | Tailwind CSS 4 + custom CSS    |
| **Animation & Game** | CSS animations + Canvas 2D API |
| **Content**          | Local JSON files               |
| **Version Control**  | Git + GitHub                   |
| **Deployment**       | Netlify-ready configuration    |

</div>

## 🗂️ Project Structure

```text
ar-portfolio/
├── public/              # Images and other public assets
├── src/
│   ├── components/      # Reusable UI, gear shifter, game, header
│   ├── context/         # Portfolio theme and language state
│   ├── data/            # Profile, projects, skills, translations
│   ├── pages/           # Portfolio sections
│   ├── styles/          # Themes, typography, animations
│   └── App.tsx          # Application composition
├── index.html
├── package.json
├── vite.config.ts
├── tsconfig.json
└── netlify.toml
```

## 🚀 Getting Started

### Prerequisites

* **Node.js 22** (recommended)
* **npm**
* **Git**

### Run Locally

```bash
git clone https://github.com/zartoshtdev/ar-portfolio.git
cd ar-portfolio
npm install
npm run dev
```

Open the local address printed by Vite (usually `http://localhost:5173`).

### Build & Preview

```bash
npm run typecheck
npm run build
npm run preview
```

The production build is generated in `dist/`.

## 📝 Updating Portfolio Content

Portfolio content lives in `src/data/` so it can evolve without rebuilding the site's visual architecture.

| File                | What it controls                                     |
| :------------------ | :--------------------------------------------------- |
| `projects.json`     | Project cards, descriptions, technologies, and links |
| `profile.json`      | Developer profile information                        |
| `skills.json`       | Technical skills                                     |
| `socials.json`      | Social accounts and contact links                    |
| `certificates.json` | Certificates and credentials                         |
| `translations.json` | English and Persian interface text                   |

> **Content note:** Some entries are temporary showcase content and will be replaced with real portfolio information after the initial deployment.

## 🌐 Deployment

The repository includes `netlify.toml` and is ready to be connected to Netlify.

| Setting               | Value           |
| :-------------------- | :-------------- |
| **Production branch** | `main`          |
| **Build command**     | `npm run build` |
| **Publish directory** | `dist`          |
| **Node.js**           | `22`            |

After connecting the repository, future pushes to `main` can trigger new deployments at the **same site address**.

### 🌐 Live Website

**AR Portfolio is officially live!**

🚀 **[Explore the Interactive Portfolio](https://phenomenal-paletas-c11d4d.netlify.app/)**

Experience three immersive worlds powered by React, TypeScript, and Canvas.

## 💡 The Philosophy

This project explores the space where **frontend development meets interaction design and storytelling**. Its goal is to make a developer portfolio something visitors can *feel*, *explore*, and *remember*.

The retro platformer is an original portfolio feature inspired by classic side-scrolling games; it is not affiliated with Nintendo.

---

<div align="center">

### Crafted with code, curiosity, and creativity. 💜

**AR — Frontend Developer**

*Welcome to the New Era of Frontend Development.*

[![GitHub](https://img.shields.io/badge/GitHub-zartoshtdev-181717?style=flat-square\&logo=github)](https://github.com/zartoshtdev)

</div>
