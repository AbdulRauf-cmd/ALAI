# ALAI Solutions — Portfolio Website

> "Flowing Forward, Powering Progress"

A production-ready React + Tailwind CSS portfolio website for **ALAI Solutions**, an enterprise software company based in Kanyakumari, Tamil Nadu.

---

## ✨ Features

- 🌙 **Dark / Light mode** — Ice-blue light theme, deep-navy dark theme; persisted in localStorage
- 🌊 **Wave Logo** — Touch/hover the logo to trigger real-time wave ripples across characters
- 🎨 **Animated backgrounds** — Procedural wave canvas + floating particle system
- 📱 **Fully responsive** — Mobile-first, hamburger nav, fluid layouts
- ♿ **Accessible** — Semantic HTML, ARIA labels, keyboard navigation
- ⚡ **Performance** — requestAnimationFrame-based animations, IntersectionObserver reveals
- 🔄 **Scroll-reveal** — Staggered section entry animations
- 🖱️ **Interactive cards** — Mouse-tracking spotlight glow on service & why-us cards

---

## 📁 Project Structure

```
src/
├── main.jsx                     # Entry point
├── App.jsx                      # Root component
├── index.css                    # Global styles + Tailwind
│
├── context/
│   └── ThemeContext.jsx          # Dark/light theme provider + token system
│
├── hooks/
│   └── index.js                 # useScrollReveal, useNavScroll, useMouse, useCounter, useMediaQuery, useClickOutside
│
├── utils/
│   └── data.js                  # All site content (services, projects, team, etc.)
│
└── components/
    ├── index.js                 # Barrel exports
    │
    ├── ui/
    │   ├── Reveal.jsx           # Scroll-triggered reveal wrapper
    │   ├── SectionLabel.jsx     # Uppercase accent label
    │   ├── Button.jsx           # Primary / ghost / outline variants
    │   ├── WaveCanvas.jsx       # Animated background wave lines
    │   ├── Particles.jsx        # Floating particle system
    │   ├── WaveLogo.jsx         # ★ Interactive wave-ripple logo
    │   └── ThemeToggle.jsx      # Dark/light toggle switch
    │
    ├── layout/
    │   ├── Navbar.jsx           # Sticky nav, mobile menu, active links
    │   └── Footer.jsx           # Multi-column footer with links
    │
    └── sections/
        ├── Hero.jsx             # Full-screen hero with stats
        ├── About.jsx            # Orbit visual + company story
        ├── Services.jsx         # Expandable service cards with spotlight
        ├── Projects.jsx         # Project showcase with highlights
        ├── Process.jsx          # 4-step process timeline
        ├── WhyUs.jsx            # 6-card "why choose us" grid
        ├── Team.jsx             # Team member cards
        └── Contact.jsx          # Contact info + what to expect
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone / download the project
cd alai-solutions

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for production

```bash
npm run build
npm run preview
```

---

## 🎨 Customization

### Update content
All site content lives in `src/utils/data.js`:
- `SERVICES` — service cards with features and tech stack
- `PROJECTS` — project showcases with highlights
- `TEAM` — team member bios and skills
- `WHY_US` — value proposition cards
- `PROCESS` — development process steps
- `COMPANY` — company info, contact details

### Add contact info
When ready, update `COMPANY` in `src/utils/data.js`:
```js
email: "your@email.com",
phone: "+91 XXXXX XXXXX",
```
Then update the `Contact.jsx` section to display them.

### Change colors
Theme colors are defined in:
- `tailwind.config.js` — color palette
- `src/context/ThemeContext.jsx` — token mapping for dark/light

---

## 🛠️ Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite | Build tool |
| Tailwind CSS 3 | Utility styling |
| Lucide React | Icons |
| Canvas API | Wave + particle animations |
| IntersectionObserver | Scroll reveals |

---

## 📝 License

© 2025 ALAI Solutions. All rights reserved.
# ALAI
