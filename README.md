# **Portfolio**

A minimalist, responsive personal portfolio built to showcase my work in databases, data analytics, and full-stack web development. Designed with a clean dark-mode aesthetic, smooth scroll choreography, and custom interactive motion.

## **✨ Features**

- **Custom Branded Identity** — Minimalist layout, responsive hero typography, and custom SVG favicon.
- **Smooth Scrolling & Motion** — Powered by Lenis smooth scrolling and Framer Motion (animated overlay navigation, marquee, and transitions).
- **Selected Works Showcase** — Modular project cards with custom scroll-stack styling and interactive borders.
- **Working Contact Form** — Direct email collection wired to a Google Apps Script Web App endpoint with custom browser autofill styling.
- **Responsive Design** — Desktop-first layout tailored cleanly across tablet and mobile viewports.

## **🛠️ Tech Stack**

- **Frontend:** React, TypeScript, Vite
- **Styling:** Tailwind CSS, custom CSS modules
- **Animation & Scroll:** Framer Motion, Lenis
- **Icons:** Lucide React
- **Contact Integration:** Google Apps Script
- **Deployment:** Vercel

## **📁 Project Structure**

```text
portfolio/
├── my-app/               # Vite + React + TypeScript application
│   ├── public/           # Static assets (favicon, etc.)
│   ├── src/
│   │   ├── components/   # Reusable UI components (Navigation, StarBorder, SplashCursor, etc.)
│   │   ├── pages/        # Main sections (SelectedWorks, SkillsPhilosophy, Work, etc.)
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── .env.example      # Environment variable template
│   ├── index.html
│   ├── package.json
│   └── vite.config.ts
└── .gitignore
```

## **⚙️ Local Setup**

1. **Clone the repository**

   ```bash
   git clone repository
   cd Portfolio
   ```

2. **Install dependencies**

   ```bash
   cd my-app
   npm install
   ```

3. **Configure environment variables**

   Copy `.env.example` to `.env` inside `my-app/` and fill in your values:

   ```env
   VITE_CONTACT_SCRIPT_URL=your_google_apps_script_web_app_url
   VITE_EMAIL=your_email@example.com
   VITE_GITHUB_URL=your_github_url
   VITE_LINKEDIN_URL=your_linkedin_url
   VITE_INSTAGRAM_URL=your_instagram_url
   ```

4. **Start the development server**

   ```bash
   npm run dev
   ```

## **🚀 Deployment (Vercel)**

Because the Vite application lives inside the `my-app/` subdirectory, configure your Vercel project with:

- **Framework Preset:** Vite
- **Root Directory:** `my-app`
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

Add all `VITE_*` variables from `.env.example` under **Project Settings → Environment Variables** before deploying.
