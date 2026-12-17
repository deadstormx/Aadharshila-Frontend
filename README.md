# Aadharshila Construction

Frontend-only portfolio website for Aadharshila Construction, built with React, TypeScript, Vite, Tailwind CSS, and React Router.

## Project structure

- `src/assets/images` — bundled architectural photography
- `src/components` — reusable UI, navigation, project, service, form, and animation components
- `src/data` — editable static project, service, process, and testimonial content
- `src/layouts` — shared page layouts
- `src/pages` — route-level page components
- `src/sections/homepage` — individual homepage sections
- `src/styles` — global styles and design tokens
- `src/app` — router provider and route configuration
- `src/types` — shared TypeScript contracts for content and component props
- `src/admin` — isolated frontend-only CMS routes, components, mock data, types, and styles

## Admin demo

Open `/admin/login` and use the prefilled demo credentials. Authentication, uploads, CRUD
operations, content editing, and settings persistence are frontend demonstrations backed by
`localStorage`; they are not production-secure and do not connect to a server or database.

The public journal is available at `/blog`. Blog posts, categories, publishing states, rich
content, and SEO fields are managed under `/admin/blogs` and share the same browser-local data.

## Commands

```sh
pnpm install
pnpm run dev
pnpm run typecheck
pnpm run build
pnpm run format
```

The Figma Make development environment starts the preview server automatically.
