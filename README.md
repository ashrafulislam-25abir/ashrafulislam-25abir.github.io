# Md. Ashraful Islam - Personal Portfolio

A clean, modern, and professional personal portfolio website built with pure HTML, CSS, and vanilla JavaScript. No frameworks or build tools are required.

## Folder Structure

```
portfolio/
├── index.html                 Main page with all sections
├── 404.html                   Simple "page not found" page
├── README.md                  How to edit, run and deploy
├── css/
│   ├── variables.css          Colors, fonts, spacing, light/dark theme variables
│   ├── base.css               Reset, typography, buttons, shared utilities
│   ├── layout.css             Container, grid, navbar, footer
│   ├── sections.css           Styles for each section (hero, about, timeline, projects...)
│   ├── animations.css         Reveal, hover and typing-cursor animations
│   └── responsive.css         Tablet and mobile breakpoints
├── js/
│   ├── data.js                ALL your content (projects, experience, skills...). Edit only this file to update the site
│   ├── theme.js               Light/dark toggle, remembers choice
│   ├── navbar.js              Sticky navbar, mobile menu, active link, scroll progress
│   ├── typing.js              Typing headline effect
│   ├── reveal.js              Scroll reveal and animated counters
│   ├── render.js              Builds experience, education, skills, projects, etc. from data.js
│   ├── projects.js            Project filter buttons
│   ├── contact.js             Contact form (opens email app) and copy-email button
│   └── main.js                Starts everything when the page loads
└── assets/
    ├── images/
    │   ├── profile.jpg        Your photo (add yours)
    │   ├── og-image.png       Preview image for link sharing (1200x630)
    │   └── projects/          One image per project (optional)
    ├── favicon.svg            Tab icon with your initials "AI"
    └── cv/
        └── Md_Ashraful_Islam_CV.pdf   Your CV for the Download button
```

## How to Run Locally

You can run this website directly without any build tools:

1. **Option 1:** Simply open `index.html` in your web browser.
2. **Option 2:** Use VS Code's **Live Server** extension (recommended for automatic reloading):
   - Right-click `index.html` and select "Open with Live Server".

## How to Edit Content

To update the website's content, you **only** need to edit `js/data.js`. All sections (Experience, Education, Skills, Projects, Achievements, Certifications, and Volunteering) are dynamically rendered from this file.

## Files to Add Manually

Before deploying, make sure you add the following files to their respective folders:

- `assets/images/profile.jpg`: Your profile photo for the Hero section.
- `assets/images/og-image.png`: A preview image (1200x630px) that shows up when sharing your link on social media.
- `assets/images/projects/`: (Optional) Add project images here. If an image is missing, the site gracefully falls back to a gradient placeholder with initials.
- `assets/cv/Md_Ashraful_Islam_CV.pdf`: Your resume/CV for the download button.

## How to Deploy to GitHub Pages

This site is completely static and ready for GitHub Pages hosting:

1. Create a new public repository on GitHub (e.g., `portfolio`).
2. Upload or push all these files to the `main` branch of the repository.
3. In your GitHub repository, go to **Settings** > **Pages**.
4. Under "Source", select **Deploy from a branch**.
5. Select the `main` branch and `/ (root)` folder.
6. Click **Save**.
7. In a few minutes, your site will be live at `https://yourusername.github.io/portfolio/`.

### Custom Domain

If you want to use a custom domain (like `mdashrafulislam.com`):
1. In the GitHub Pages settings, enter your domain under "Custom domain".
2. Configure your domain registrar's DNS settings (add an A record pointing to GitHub's IPs or a CNAME pointing to your `github.io` page).
