# Tathagata Ghosh — Portfolio (React + Vite)

## Run locally

```bash
npm install
npm run dev
```

## Static assets

Place these files in `public/` (Vite serves them at the site root):

- **`public/photo.png`** — profile photo (referenced as `src="/photo.png"`). If missing, the hero shows a **TG** initials fallback.
- **`public/Tathagata_Ghosh_Resume.pdf`** — CV for Download CV buttons.


Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
