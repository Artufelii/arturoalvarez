# Arturo Alvarez — Portfolio

Personal portfolio site built with **React 18 + Vite**. It presents who I am, the projects I've shipped, and the stack I work with.

**Live:** [arturoalvarez.vercel.app](https://arturoalvarez.vercel.app)

[![CI](https://github.com/Artufelii/arturoalvarez/actions/workflows/ci.yml/badge.svg)](https://github.com/Artufelii/arturoalvarez/actions/workflows/ci.yml)

> ![Portfolio preview](docs/preview.png)

---

## Stack

- **React 18** — component-based UI
- **Vite 4** — dev server and production build
- **CSS** — custom styles per section (no UI framework)
- **Vercel** — deployment
- **ESLint + jsx-a11y** — static accessibility checks
- **Vitest + jest-axe** — automated accessibility tests
- **Lighthouse CI** — accessibility budget in CI

## Features

- Single-page layout with three sections: intro, selected work, and about.
- Responsive design with a collapsible mobile menu.
- Project cards with tech tags, live demo and source links.
- Skills panel with expandable groups (languages, frameworks, tools).
- Resume download and social links.
- SEO basics: meta description, Open Graph and Twitter cards.
- Accessibility: semantic landmarks, skip link, keyboard-operable menu and accordions, labeled form fields, visible focus states, and reduced-motion support.

## Project structure

```text
.
├── .github/workflows/ci.yml  # Lint, axe tests, build and Lighthouse
├── .lighthouserc.json        # Lighthouse accessibility budget
├── docs/preview.png          # Screenshot used in this README
├── index.html                # HTML entry point, meta tags
├── public/                   # Static assets and preview image
├── src/
│   ├── App.jsx               # Layout and menu state
│   ├── main.jsx              # React entry point
│   ├── assets/
│   │   ├── db.js             # Project, language and skill data
│   │   └── ...               # Images and logos
│   ├── components/           # Header, Works, Work, About, Menu, icons
│   ├── screens/Main.jsx      # Page composition
│   ├── styles/               # Global and section styles
│   └── test/                 # Vitest setup and axe accessibility test
├── eslint.config.js          # ESLint 9 flat config with jsx-a11y
├── LICENSE                   # MIT license for the source code
├── vite.config.js
├── vitest.config.js
└── package.json
```

## Run locally

Requirements: **Node.js 18+** and yarn.

```bash
yarn install
yarn dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

## Build

```bash
yarn build
yarn preview
```

The production bundle is generated in `dist/`.

## Quality checks

The project runs three layers of accessibility checks:

```bash
yarn lint       # ESLint + eslint-plugin-jsx-a11y
yarn test       # Vitest + jest-axe (renders the app and checks for violations)
yarn audit:a11y # Lighthouse CI with a 0.90 accessibility score budget
yarn validate   # lint + tests + production build
```

- **Static analysis:** `eslint-plugin-jsx-a11y` catches missing labels, invalid ARIA, click handlers on non-interactive elements, and other common issues at lint time.
- **Component tests:** `src/test/a11y.test.jsx` renders the full app with jsdom and runs axe-core. Any detectable violation fails the test.
- **Lighthouse:** `yarn audit:a11y` builds the site, runs Lighthouse against `dist/` using the budget in `.lighthouserc.json`, and fails if the accessibility score drops below **0.90**. It also reports best-practices and SEO scores as warnings.

The same checks run on every push and pull request in `.github/workflows/ci.yml`.

## Edit the content

Almost all content lives in **`src/assets/db.js`**:

- `jobs` — project cards (title, description, tech, live URL, repository URL, image).
- `languages`, `frameworks`, `skills` — the "My Stack" section.
- The intro and about copy live in `src/components/Greet.jsx` and `src/components/About.jsx`.

When you add or update a project, update both `url` (live demo) and `github` (repository) so visitors never hit a dead link.

## Deploy

The site is deployed on **Vercel** from the `master` branch:

1. Push changes to `master`.
2. Vercel builds with `yarn build` and serves `dist/`.
3. The custom domain is configured in the Vercel dashboard.

## Roadmap

- [x] Replace placeholder project links with live demos and public repositories.
- [x] Add screenshots or short clips for each project.
- [x] Add an `og:image` for better link previews.
- [x] Add accessibility checks (keyboard navigation, focus states, contrast).
- [x] Add a `LICENSE` file.

## License

The source code is licensed under the **MIT License**. See [LICENSE](LICENSE).

The content, project screenshots, résumé and personal information are © Arturo Alvarez and are **not** covered by the MIT license. Please do not reuse them without permission.

## Contact

- **Email:** artufelii@gmail.com
- **LinkedIn:** [arturoalvarez-martinez-ab9b77151](https://www.linkedin.com/in/arturoalvarez-martinez-ab9b77151/)
- **GitHub:** [github.com/Artufelii](https://github.com/Artufelii)
