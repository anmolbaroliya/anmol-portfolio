# Portfolio refactor

## Component structure

- `src/App.tsx` — page composition and global theme state
- `src/components/Header.tsx` — navigation and theme toggle
- `src/components/Hero.tsx` — intro and profile visual
- `src/components/About.tsx` — about section
- `src/components/SkillTree.tsx` — skills from `src/data/skills.json`
- `src/components/Project.tsx` — project cards and filters from `src/data/projects.json`
- `src/components/Experience.tsx` — experience timeline from `src/data/experience.json`
- `src/components/Contact.tsx` — contact links and enquiry form
- `src/components/Footer.tsx` — footer

## Styling

- `src/styles.css` contains shared theme tokens, layout, typography, and page-level responsive styles.
- `src/components/SkillsTree.css` contains skill-band styling.
- `src/components/Project.css` contains project filters, cards, and image-frame styling.

## Run locally

```bash
npm install
npm run dev
```

Build check:

```bash
npm run build
```

Project and skills content remain editable in their JSON data files. Project and skill images are served from `public/images`.
