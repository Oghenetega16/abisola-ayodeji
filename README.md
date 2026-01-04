# 📊 Advanced Data Analyst Portfolio

A sophisticated, full-stack portfolio website designed for Data Analysts and Engineers. Built to demonstrate technical prowess not just in data, but in modern web engineering.

![Project Preview](https://via.placeholder.com/1200x600/0f172a/38bdf8?text=Data+Analyst+Portfolio+Preview)

## ⚡ Key Features

* **Interactive Data Visualizations:** Replaces static screenshots with live, interactive charts using [Tremor](https://www.tremor.so/) and Recharts.
* **Command Palette (`Cmd + K`):** A fully accessible, keyboard-first navigation experience powered by `cmdk`.
* **Dynamic Project Case Studies:** Dedicated pages for each project featuring architectural diagrams and syntax-highlighted code snippets.
* **GitHub Activity Calendar:** Automated visualization of your coding consistency.
* **Interactive Timeline:** A vertical, animated career history component.
* **Performance First:** Built on Next.js 14+ (App Router) with Framer Motion for buttery smooth 60fps animations.
* **Modern Styling:** Utilizes **Tailwind CSS v4** with a custom "Dark Slate & Data Blue" design system.

## 🛠 Tech Stack

* **Framework:** [Next.js 14](https://nextjs.org/) (App Router, TypeScript)
* **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
* **Animation:** [Framer Motion](https://www.framer.com/motion/)
* **Charts:** [Tremor](https://www.tremor.so/)
* **Icons:** [Lucide React](https://lucide.dev/)
* **Utilities:** `cmdk`, `clsx`, `tailwind-merge`, `react-syntax-highlighter`

## 🚀 Getting Started

1.  **Clone the repository**
    ```bash
    git clone [https://github.com/yourusername/data-portfolio.git](https://github.com/yourusername/data-portfolio.git)
    cd data-portfolio
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Run the development server**
    ```bash
    npm run dev
    ```

4.  **Open locally**
    Visit [http://localhost:3000](http://localhost:3000) in your browser.

## 📂 Project Structure

```bash
├── app/                  # Next.js App Router pages
│   ├── globals.css       # Tailwind v4 theme & global styles
│   ├── layout.tsx        # Root layout (Fonts, Meta tags)
│   └── page.tsx          # Main landing page
├── components/           # React Components
│   ├── CommandMenu.tsx   # Cmd+K Logic
│   ├── GitHubActivity.tsx  # Contributions Graph
│   ├── Hero.tsx
│   ├── LiveMetric.tsx
│   ├── Navbar.tsx
│   ├── Projects.tsx
│   ├── Skills.tsx
│   ├── Testimonials.tsx
│   └── Timeline.tsx
├── lib/
|   ├── data.ts
│   └── utils.ts         # Single source of truth for content
└── public/              # Static assets