<div align="center">

# Александр Лучинович — Портфолио

[English](./README.md) · **Русский**

<br />

[![Открыть Live Demo](https://img.shields.io/badge/LIVE_DEMO-usagi--dead.github.io/portfolio-00BC7D?style=for-the-badge&logo=googlechrome&logoColor=white)](https://usagi-dead.github.io/portfolio/)

<br />

[![React](https://img.shields.io/badge/React_19-18181B?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-18181B?style=for-the-badge&logo=typescript&logoColor=3178C6)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-18181B?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite_8-18181B?style=for-the-badge&logo=vite&logoColor=A855F7)](https://vitejs.dev/)

</div>

---

Личный сайт-портфолио, оформленный в стиле тёмного редактора кода. Собран на React 19, TypeScript, Tailwind CSS v4 и Vite, автоматически деплоится на GitHub Pages.

## Контакты

<p>
  <a href="https://t.me/usagi_dead"><img src="https://img.shields.io/badge/Telegram-@usagi__dead-26A5E4?style=for-the-badge&logo=telegram&logoColor=white" alt="Telegram" /></a>
  <a href="https://www.linkedin.com/in/usagi-dead/"><img src="https://img.shields.io/badge/LinkedIn-usagi--dead-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" /></a>
  <a href="https://github.com/usagi-dead"><img src="https://img.shields.io/badge/GitHub-usagi--dead-24292F?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" /></a>
  <a href="https://www.behance.net/usagi-dead"><img src="https://img.shields.io/badge/Behance-usagi--dead-1769FF?style=for-the-badge&logo=behance&logoColor=white" alt="Behance" /></a>
  <a href="mailto:luchinovich2006@gmail.com"><img src="https://img.shields.io/badge/Email-luchinovich2006@gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" /></a>
</p>

---

## Что есть на сайте

- **Блок в стиле IDE:** редактор кода с вкладками профиля и информации о себе, подсветкой синтаксиса, нумерацией строк и нижней панелью терминала с возможностью перезапустить интро.
- **Терминальное интро:** короткий экран загрузки в стиле Linux / CachyOS, показывается один раз за сессию (`sessionStorage`) и пропускается кликом, `Esc` или `Space`.
- **Витрины проектов:** интерактивные карточки для **Car Auction**, **ShavaBear** (Telegram Mini App) и **Offliner** с поддержкой свайпов и собственными акцентными цветами.
- **Просмотр скриншотов (Lightbox):** полноэкранный режим с зумом, перетаскиванием и управлением с клавиатуры (`Esc`, `←`, `→`, `+`, `-`, `0`).
- **Переключение языка (EN / RU):** смена языка с сохранением в `localStorage` и скачиванием резюме (PDF) на русском или английском.

---

## Локальный запуск

Потребуется **Node.js 20+**.

```bash
git clone https://github.com/usagi-dead/portfolio.git
cd portfolio
npm install
npm run dev
```

Доступные команды:

- `npm run build` — проверка типов и продакшен-сборка (`dist/`)
- `npm run preview` — локальный просмотр собранного проекта
- `npm run lint` — запуск ESLint
