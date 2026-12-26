<div align="center">

# Alexander Luchinovich — Portfolio

**English** · [Русский](./README.ru.md)

<br />

[![Open Live Demo](https://img.shields.io/badge/LIVE_DEMO-usagi--dead.github.io/portfolio-00BC7D?style=for-the-badge&logo=googlechrome&logoColor=white)](https://usagi-dead.github.io/portfolio/)

<br />

[![React](https://img.shields.io/badge/React_19-18181B?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-18181B?style=for-the-badge&logo=typescript&logoColor=3178C6)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-18181B?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite_8-18181B?style=for-the-badge&logo=vite&logoColor=A855F7)](https://vitejs.dev/)

</div>

---

Personal portfolio site built as a dark-themed IDE workspace. Written with React 19, TypeScript, Tailwind CSS v4, and Vite, deployed automatically to GitHub Pages.

## Contacts

<p>
  <a href="https://t.me/usagi_dead"><img src="https://img.shields.io/badge/Telegram-@usagi__dead-26A5E4?style=for-the-badge&logo=telegram&logoColor=white" alt="Telegram" /></a>
  <a href="https://www.linkedin.com/in/usagi-dead/"><img src="https://img.shields.io/badge/LinkedIn-usagi--dead-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
  <a href="https://github.com/usagi-dead"><img src="https://img.shields.io/badge/GitHub-usagi--dead-24292F?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" /></a>
  <a href="https://www.behance.net/usagi-dead"><img src="https://img.shields.io/badge/Behance-usagi--dead-1769FF?style=for-the-badge&logo=behance&logoColor=white" alt="Behance" /></a>
  <a href="mailto:luchinovich2006@gmail.com"><img src="https://img.shields.io/badge/Email-luchinovich2006@gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" /></a>
</p>

---

## What's Inside

- **IDE Hero Section:** tabbed code view (`profile`, `about`) with syntax highlighting, line numbers, and a mini terminal bar that can replay the boot intro.
- **Terminal Boot Intro:** short Linux/CachyOS-style startup screen shown once per session (`sessionStorage`), skippable by click, `Esc`, or `Space`.
- **Project Showcases:** interactive previews for **Car Auction**, **ShavaBear** (Telegram Mini App), and **Offliner**, with swipe support and per-project accent colors.
- **Lightbox Viewer:** full-screen screenshot preview with zoom, drag-to-pan, and keyboard navigation (`Esc`, `←`, `→`, `+`, `-`, `0`).
- **EN / RU Localization:** instant language switch saved in `localStorage`, plus downloadable CV PDFs in both languages.

---

## Local Setup

Requires **Node.js 20+**.

```bash
git clone https://github.com/usagi-dead/portfolio.git
cd portfolio
npm install
npm run dev
```

Other scripts:

- `npm run build` — type-check and build for production (`dist/`)
- `npm run preview` — preview the production build locally
- `npm run lint` — run ESLint
