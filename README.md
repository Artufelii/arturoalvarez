# Arturo Alvarez — Portfolio

Personal portfolio site built with **React 18 + Vite**. It presents who I am, the projects I've shipped, and the stack I work with.

**Live:** [arturoalvarez.vercel.app](https://arturoalvarez.vercel.app)

> Add a screenshot at `docs/preview.png` so it renders below.
>
> ![Portfolio preview](docs/preview.png)

---

## Stack

- **React 18** — component-based UI
- **Vite 4** — dev server and production build
- **CSS** — custom styles per section (no UI framework)
- **Vercel** — deployment

## Features

- Single-page layout with three sections: intro, selected work, and about.
- Responsive design with a collapsible mobile menu.
- Project cards with tech tags, live demo and source links.
- Skills panel with expandable groups (languages, frameworks, tools).
- Resume download and social links.
- SEO basics: meta description, Open Graph and Twitter cards.

## Project structure

```text
.
├── index.html              # HTML entry point, meta tags
├── public/                 # Static assets
├── src/
│   ├── App.jsx             # Layout and menu state
│   ├── main.jsx            # React entry point
│   ├── assets/
│   │   ├── db.js           # Project, language and skill data
│   │   └── ...             # Images and logos
│   ├── components/         # Header, Works, Work, About, Menu, icons
│   ├── screens/Main.jsx    # Page composition
│   └── styles/             # Global and section styles
├── vite.config.js
└── package.json
```

## Run locally

Requirements: **Node.js 18+** and npm.

```bash
npm install
npm run dev
```

Open the URL printed by Vite (usually `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

The production bundle is generated in `dist/`.

## Edit the content

Almost all content lives in **`src/assets/db.js`**:

- `jobs` — project cards (title, description, tech, live URL, repository URL, image).
- `languages`, `frameworks`, `skills` — the "My Stack" section.
- The intro and about copy live in `src/components/Greet.jsx` and `src/components/About.jsx`.

When you add or update a project, update both `url` (live demo) and `github` (repository) so visitors never hit a dead link.

## Deploy

The site is deployed on **Vercel** from the `master` branch:

1. Push changes to `master`.
2. Vercel builds with `npm run build` and serves `dist/`.
3. The custom domain is configured in the Vercel dashboard.

## Roadmap

- [ ] Replace placeholder project links with live demos and public repositories.
- [ ] Add screenshots or short clips for each project.
- [ ] Add an `og:image` for better link previews.
- [ ] Add accessibility checks (keyboard navigation, focus states, contrast).
- [ ] Add a `LICENSE` file.

## License

Personal project. The code is available for reference; the content, images and personal information are not.

## Contact

- **Email:** artufelii@gmail.com
- **LinkedIn:** [arturoalvarez-martinez-ab9b77151](https://www.linkedin.com/in/arturoalvarez-martinez-ab9b77151/)
- **GitHub:** [github.com/Artufelii](https://github.com/Artufelii)
