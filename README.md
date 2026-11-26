# Md Arman — Animated Developer Portfolio (Hero + Socials)

A premium, editorial-inspired, animated developer portfolio landing page built with **React**, **Vite**, **Tailwind CSS**, and **Framer Motion**.

Featuring an asymmetrical layout, rich typography (Plus Jakarta Sans & Playfair Display), custom typewriter animation, organic portrait composition, and a verified social profile dock with persistent dark/light mode.

---

## ✨ Features

- **Strict Scope**: Focuses purely on an impactful **Hero Section** and **Social Links Dock** (zero unnecessary filler sections).
- **Awwwards & Editorial Aesthetic**: Warm ivory, charcoal, terracotta, and olive palette with subtle architectural grid overlays and refined borders.
- **Dynamic Typewriter Effect**: Custom, lightweight typewriter cycling through *Full Stack Developer*, *Problem Solver*, and *Tech Explorer*.
- **Motion & Micro-interactions**: Smooth page-load entrances, floating decorative organic shapes, profile hover zoom, and interactive dock cards powered by **Framer Motion**.
- **Dark & Light Mode**: Smooth theme toggling with localStorage persistence and system preference detection.
- **Centralized Configuration**: All personal details, roles, and social media URLs are isolated in `src/config/portfolio.js` for effortless editing.
- **Social Dock**: Direct links for GitHub, LinkedIn, Instagram, Telegram, WhatsApp, and LeetCode using recognizable **React Icons (`react-icons`)**.
- **Vercel & Production Ready**: Includes `vercel.json` SPA rewrite configuration, complete Open Graph and SEO meta tags.

---

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/) + [Vite](https://vite.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) + Custom CSS variables
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/)
- **Fonts**: Plus Jakarta Sans, Playfair Display, JetBrains Mono

---

## 📁 Project Structure

```text
Linktree/
├── public/
│   └── favicon.svg             # Favicon
├── src/
│   ├── assets/                 # Profile images and graphics
│   │   ├── myself3.jpeg        # Active profile photo
│   │   └── ...
│   ├── components/
│   │   ├── Hero.jsx            # Editorial Hero section (Left text, Right portrait)
│   │   ├── SocialDock.jsx      # Social profiles dock with hover interactions
│   │   ├── ThemeToggle.jsx     # Animated Dark/Light toggle
│   │   └── Typewriter.jsx      # Smooth role typing & cursor animation
│   ├── config/
│   │   └── portfolio.js        # Centralized personal info & social URLs
│   ├── context/
│   │   └── ThemeContext.jsx    # Dark/Light mode provider with localStorage
│   ├── App.jsx                 # Main layout (Hero + Social Links only)
│   ├── index.css               # Editorial color tokens & base styling
│   └── main.jsx
├── vercel.json                 # Vercel deployment routing configuration
├── index.html                  # SEO & Open Graph metadata
└── package.json
```

---

## 🚀 Getting Started

### 1. Installation

```bash
cd Linktree
npm install
```

### 2. Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Production Build

```bash
npm run build
```

Preview the build locally:

```bash
npm run preview
```

---

## ✏️ Customization

To update your name, title, roles, bio, or social URLs, simply edit `src/config/portfolio.js`:

```javascript
export const personalInfo = {
  name: "Md Arman",
  title: "Full Stack Developer | CSE Student",
  roles: [
    "Full Stack Developer",
    "Problem Solver",
    "Tech Explorer",
  ],
  bio: "I build modern web experiences, solve problems, and explore emerging technologies to turn ideas into meaningful digital products.",
  // ...
};
```

To swap the profile photo, place your picture into `src/assets/` and update the import in `src/components/Hero.jsx`.

---

## ☁️ Deployment on Vercel

1. Push this repository to GitHub.
2. Sign in to [Vercel](https://vercel.com) and click **"Add New Project"**.
3. Import your repository and select the **Vite** preset (or set Root Directory to `Linktree` if deploying from the root workspace).
4. Click **Deploy**. Vercel will automatically build and publish your site with the included `vercel.json` routing configuration.
