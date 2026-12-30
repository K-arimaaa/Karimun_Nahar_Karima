# Karimun Nahar Karima — Portfolio

Personal portfolio website for **Karimun Nahar Karima** (Frontend AI Intern, Content Writer, and ICE Undergraduate at BUP), built with React, TypeScript, Vite, and Tailwind CSS.

**Live Site:** https://k-arimaaa.github.io/Karimun_Nahar_Karima/

## Features

- **Light & Dark Theme** toggle with smooth transitions
- **Hero Section** with typing role animation, social links, and downloadable CV (`public/documents/karimun-nahar-karima-cv.pdf`)
- **About, Skills & Experience** sections highlighting technical background and roles
- **Projects Showcase** featuring:
  - *BUP MediConnect* — Full-stack healthcare management system for the BUP medical center
  - *MeritSphere* — Scholarship discovery and application platform
  - *CPU Scheduling Simulator* — Interactive OS scheduling visualizer (FCFS, SJF, SRTF, Priority, Round Robin)
  - *CrisisAssist* — Disaster recovery and crisis management database case study
  - *Audio Noise Reduction* — MATLAB IIR Butterworth low-pass filter DSP experiment
  - *TuneWave* — Responsive music discovery platform
- **Certifications** gallery with preview thumbnails and downloadable certificate PDFs (`public/documents/certificates/`)
- **Contact** section for direct outreach

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4
- **Formatting:** oxfmt

## Project Structure

```text
├── .github/workflows/   # GitHub Pages CI/CD workflow
├── public/
│   └── documents/       # Downloadable CV and certificate PDFs
├── src/
│   ├── components/      # Nav, Hero, About, Skills, Experience, Projects, Certifications, Contact
│   ├── data/            # Project metadata (projects.ts)
│   ├── hooks/           # Custom hooks (useInView.ts)
│   ├── imports/         # Images, certificate previews, and assets
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Deployment

Pushing to `main` automatically triggers the GitHub Actions workflow in `.github/workflows/deploy.yml`, which builds the Vite app (`npm run build`) with `base: '/Karimun_Nahar_Karima/'` and deploys `./dist` to GitHub Pages.
