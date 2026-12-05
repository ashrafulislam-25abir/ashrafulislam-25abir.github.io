# Md. Ashraful Islam - Personal Portfolio

🌐 **Live Website:** [https://ashrafulislam-25abir.github.io/](https://ashrafulislam-25abir.github.io/)  
📁 **GitHub Repository:** [https://github.com/ashrafulislam-25abir/ashrafulislam-25abir.github.io](https://github.com/ashrafulislam-25abir/ashrafulislam-25abir.github.io)

A clean, modern, and professional personal portfolio website built with pure **HTML5, CSS3, and Vanilla JavaScript**. Fast, responsive, accessible, and completely framework-free.

---

## 🌟 Highlights & Featured Work

- **SafeOrder Wallet:** AI-assisted seller trust check, delivery-based held payments escrow, and dispute resolution platform for Facebook commerce (built during **AI DEV FEST 2026** representing **StratifyX Global**).
  - 🔗 [Live Demo](https://safeorder.stratifyxglobal.com/) | [GitHub Repository](https://github.com/gulamsakaria/safeorder)
- **ReliefX:** Smart Flood Relief Management System using MySQL stored procedures, triggers, cryptographic hashing, and fraud prevention.
- **Badrakanda High School Website:** Official government high school portal delivered by StratifyX Global.
- **OmniCalc:** Multi-Model Domain-Specific Language (DSL) Calculator with Bison parser and compiler architecture.

---

## 📁 Folder Structure

```
portfolio/
├── index.html                 Main page with all semantic sections
├── 404.html                   Custom responsive 404 page
├── README.md                  Project documentation and deployment guide
├── css/
│   ├── variables.css          Colors, typography, spacing, light/dark theme variables
│   ├── base.css               CSS reset, typography, shared buttons, utilities
│   ├── layout.css             Container, grids, sticky navbar, footer
│   ├── sections.css           Section styles (hero, about, timeline, projects, skills...)
│   ├── animations.css         Scroll reveals, card hovers, and typing cursor animations
│   └── responsive.css         Breakpoints for mobile, tablet, and desktop
├── js/
│   ├── data.js                PORTFOLIO_DATA: Edit this file to update all content
│   ├── theme.js               Light/Dark theme switcher with local storage persistence
│   ├── navbar.js              Sticky blurred navbar, mobile drawer, scroll progress indicator
│   ├── typing.js              Animated typewriter effect for hero headline
│   ├── reveal.js              IntersectionObserver scroll reveal and animated counters
│   ├── render.js              Dynamic DOM renderer for projects, experience, skills, certs...
│   ├── projects.js            Category filter tabs with animated transitions
│   ├── contact.js             Direct contact action and copy-email button
│   └── main.js                Core initializer
└── assets/
    ├── images/
    │   ├── profile.png        Executive profile portrait (1122x1402px)
    │   ├── projects/          Project photos (ReliefX, Badrakanda School, OmniCalc)
    │   ├── certificates/      Certificates (AI Dev Fest, Promptcraft, ICADHI, CyberCon, UNICEF...)
    │   └── events/            Event and presentation photos (Summit, ICADHI, Class Presentation...)
    ├── favicon.svg            Custom initials tab icon
    └── cv/
        └── Md_Ashraful_Islam_CV.docx   Curriculum Vitae for the Download button
```

---

## 🚀 How to Run Locally

You can preview the website locally without any build steps:

1. **Option 1 (Direct):** Double-click `index.html` to open it in any web browser.
2. **Option 2 (Live Server):** In VS Code, right-click `index.html` and select **"Open with Live Server"**.
3. **Option 3 (Node.js):** Run `npx serve .` in the root directory.

---

## ✍️ How to Edit Content

To update your projects, skills, education, experience, achievements, or certifications, **you only need to edit [`js/data.js`](js/data.js)**. 

All sections are rendered dynamically from `PORTFOLIO_DATA`.

---

## 📸 Updating Profile Photo & Certificates

1. **Profile Picture:**
   - Place your desired photo into `assets/images/profile.png` (replace the existing file).
   - The photo will update automatically across the Hero section, portrait lightbox preview, and social share metadata (`og:image` / `twitter:image`).

2. **Certificates & Badges:**
   - Add new entries to the `certifications` or `achievements` array in [`js/data.js`](js/data.js).
   - You can add direct links with `credentialUrl` or `link` to allow visitors to view credentials online.

---

## 🌐 GitHub Pages Deployment

This repository is configured as a GitHub User Page:

- **Live URL:** `https://ashrafulislam-25abir.github.io/`
- Every time you commit and push changes to the `main` branch, GitHub Pages automatically deploys the updated version within 1–2 minutes:

```bash
git add .
git commit -m "Update portfolio content"
git push origin main
```
