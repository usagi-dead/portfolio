<div align="center">

# Александр Лучинович — Портфолио

[English](./README.md) | **Русский**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-usagi--dead.github.io-00BC7D?style=flat-square&logo=github&logoColor=white)](https://usagi-dead.github.io/portfolio/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5+-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)

**[Открыть Live Demo →](https://usagi-dead.github.io/portfolio/)**

</div>

---

Личный сайт-портфолио, оформленный в стиле тёмного редактора кода. Собран на React 19, TypeScript, Tailwind CSS v4 и Vite, автоматически деплоится на GitHub Pages.

## Контакты

| Площадка | Ссылка |
|---|---|
| **Live Demo** | [usagi-dead.github.io/portfolio](https://usagi-dead.github.io/portfolio/) |
| **Telegram** | [@usagi_dead](https://t.me/usagi_dead) |
| **LinkedIn** | [linkedin.com/in/usagi-dead](https://www.linkedin.com/in/usagi-dead/) |
| **GitHub** | [github.com/usagi-dead](https://github.com/usagi-dead) |
| **Behance** | [behance.net/usagi-dead](https://www.behance.net/usagi-dead) |
| **Email** | [luchinovich2006@gmail.com](mailto:luchinovich2006@gmail.com) |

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
