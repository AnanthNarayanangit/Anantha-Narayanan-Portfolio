# Personal Portfolio

A personal portfolio website built with **React**, **Vite**, and **Tailwind CSS**. It presents my experience, projects, certifications, and achievements with animated page transitions, an embedded document viewer for certificate and internship proof PDFs, and a downloadable resume.

---

## Sections

| Section | Description |
|---|---|
| **Hero** | Introduction and resume download |
| **About** | Brief personal and technical background |
| **Education** | Academic qualifications |
| **Experience** | Internship detail pages with offer letters and certificates |
| **Projects** | Project overviews with GitHub links |
| **Certifications** | Seven certification detail pages with embedded PDF proof |
| **Achievements** | Notable academic and extracurricular recognitions |
| **Skills** | Technology and tool proficiency |
| **Contact** | Contact information and links |

Each Experience and Certification entry has its own detail page (`/experience/:slug`, `/certifications/:slug`) that embeds the relevant PDF document directly in the browser.

---

## Tech Stack

- [React 19](https://react.dev/)
- [Vite 8](https://vite.dev/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [React Router 7](https://reactrouter.com/)
- [Framer Motion](https://motion.dev/)
- [Lucide React](https://lucide.dev/)

---

## Getting Started

### Install dependencies

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

### Build for production

```bash
npm run build
```

### Preview the production build locally

```bash
npm run preview
```

---

## Project Structure

```
public/
├── certificates/     # Certificate PDFs (one per certification)
├── experience/       # Internship offer letters and completion certificates
├── resume/           # Resume PDF
├── favicon.svg
├── robots.txt
└── sitemap.xml

src/
├── components/       # Reusable UI components
├── data/             # Static data files (experience, projects, certifications, etc.)
├── pages/            # Route-level page components
├── App.jsx
└── main.jsx
```

---

## Deployment

This project is deployed on [Vercel](https://vercel.com/). Vercel auto-detects Vite projects.

| Setting | Value |
|---|---|
| **Framework Preset** | Vite |
| **Build Command** | `npm run build` |
| **Output Directory** | `dist` |
| **Install Command** | `npm install` |

No environment variables are required.
