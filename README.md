<div align="center">

# Alexander Luchinovich — Portfolio

**English** | [Русский](./README.ru.md)

[![Live Demo](https://img.shields.io/badge/Live%20Demo-usagi--dead.github.io-00BC7D?style=flat-square&logo=github&logoColor=white)](https://usagi-dead.github.io/portfolio/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5+-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)

**[Open Live Demo →](https://usagi-dead.github.io/portfolio/)**

</div>

---

Personal portfolio site built as a dark-themed IDE workspace. Written with React 19, TypeScript, Tailwind CSS v4, and Vite, deployed automatically to GitHub Pages.

## Contacts

| Platform | Link |
|---|---|
| **Live Demo** | [usagi-dead.github.io/portfolio](https://usagi-dead.github.io/portfolio/) |
| **Telegram** | [@usagi_dead](https://t.me/usagi_dead) |
| **LinkedIn** | [linkedin.com/in/usagi-dead](https://www.linkedin.com/in/usagi-dead/) |
| **GitHub** | [github.com/usagi-dead](https://github.com/usagi-dead) |
| **Behance** | [behance.net/usagi-dead](https://www.behance.net/usagi-dead) |
| **Email** | [luchinovich2006@gmail.com](mailto:luchinovich2006@gmail.com) |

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
