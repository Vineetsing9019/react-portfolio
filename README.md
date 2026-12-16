# React Portfolio: Vineetsing Girase

My personal portfolio website, built with **React + Vite** and deployed on **GitHub Pages**.

**Live website:** https://vineetsing9019.github.io/react-portfolio/

![Desktop view](screenshots/desktop.png)

## Sections

| Section | What it shows |
|---|---|
| About Me | Name, role, short introduction, internship experience, links to the resume and GitHub |
| Projects | 6 projects (JeevSetu, ShopKart, Paw Friends, MiTu AI, Mehfil, Currency Converter), each with a screenshot, tech tags, live demo and source code links |
| Skills | Java, Spring, Database, Front end, Testing and Tools |
| Resume | Education timeline, I.T. Vedant certificates and a resume PDF download |
| Contact | Email, location, GitHub and LinkedIn, and a contact form with validation |

## Tech used

- React 19 (functional components, `useState`, `React.lazy` and `Suspense`)
- Vite 8 (development server and production build)
- Plain CSS with CSS Grid, Flexbox and media queries
- GitHub Actions + GitHub Pages for deployment

## Project structure

```
react-portfolio/
├── public/                  images and the resume PDF
├── src/
│   ├── components/
│   │   ├── Navbar.jsx       sticky navbar with a mobile menu
│   │   ├── About.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   ├── Resume.jsx
│   │   └── Contact.jsx
│   ├── data.js              all the content in one file
│   ├── App.jsx              lazy loading of the sections
│   ├── main.jsx
│   └── index.css            styles and responsive breakpoints
├── .github/workflows/deploy.yml
└── vite.config.js
```

## Development process

1. Created the project with `npm create vite@latest react-portfolio -- --template react`.
2. Kept all the text, projects and skills in `src/data.js`, so each component only maps over the data.
3. Built one component per section and joined them in `App.jsx`.
4. Made the design responsive with CSS Grid and two breakpoints:
   - **Tablet (≤ 900px):** 2 columns for projects and skills.
   - **Phone (≤ 600px):** 1 column, and the navbar links move into a ☰ menu.

## Performance optimisation

- **Lazy loading components:** Projects, Skills, Resume and Contact are loaded with `React.lazy()` inside `<Suspense>`, so Vite splits them into separate JavaScript files.
- **Lazy loading images:** every image has `loading="lazy"`, so it downloads only when it comes near the screen. Width and height are set, so the page does not jump while images load.
- **Minified JavaScript and CSS:** `npm run build` minifies and compresses all the code.

Production build output (`npm run build`):

```
dist/index.html                     0.68 kB │ gzip:  0.37 kB
dist/assets/index.css               3.96 kB │ gzip:  1.34 kB
dist/assets/Skills.js               0.49 kB │ gzip:  0.25 kB
dist/assets/Projects.js             1.08 kB │ gzip:  0.46 kB
dist/assets/Resume.js               1.18 kB │ gzip:  0.49 kB
dist/assets/Contact.js              1.89 kB │ gzip:  0.84 kB
dist/assets/index.js              227.78 kB │ gzip: 71.92 kB
```

## Run it locally

```bash
npm install
npm run dev        # development server at http://localhost:5173/react-portfolio/
npm run build      # production build in the dist folder
npm run preview    # check the production build locally
```

## Deployment (GitHub Pages)

1. Set `base: '/react-portfolio/'` in `vite.config.js`, so the files load from the repository's sub-folder.
2. Added the GitHub Actions workflow `.github/workflows/deploy.yml`. On every push to `main` it runs `npm ci` and `npm run build`, then publishes the `dist` folder.
3. In the repository: **Settings → Pages → Source: GitHub Actions**.
4. GitHub Pages gives free **HTTPS (SSL)** automatically. A custom domain can be added in **Settings → Pages → Custom domain**, with a CNAME record pointing to `vineetsing9019.github.io`; then tick **Enforce HTTPS**.

## Testing

- **Production build tested locally** with `npm run preview`: all 5 sections, 6 projects and 10 images load; no console errors.
- **Responsive testing** at desktop (1366px), tablet (820px) and phone (390px) widths: no sideways scrolling, and the phone menu opens and jumps to each section.
- **Cross-browser testing** on Chrome and Microsoft Edge.
- **Contact form:** shows an error for empty fields or a wrong email, then opens the email app with the message filled in.

## Challenges and solutions

| Challenge | Solution |
|---|---|
| The build failed on Windows with "Cannot find native binding": a security policy blocked the new build tool file of the latest Vite | Installed an earlier Vite 8 version (8.4.2) whose build tool file was already allowed on the computer |
| Images and the resume did not load after deployment, because the site is in a sub-folder (`/react-portfolio/`) | Set `base` in `vite.config.js` and built every file path with `import.meta.env.BASE_URL` |
| The navbar links did not fit on a phone screen | Added a ☰ menu button that shows the links in a drop-down below 600px |
| The sticky navbar covered section titles after clicking a link | Added `scroll-margin-top` to the sections |
| Long first load time | Lazy loaded the sections and images and used the minified production build |

## Screenshots

| Desktop | Phone | Phone menu |
|---|---|---|
| ![Desktop](screenshots/desktop.png) | ![Phone](screenshots/phone.png) | ![Phone menu](screenshots/phone-menu.png) |
