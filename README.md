# Philip Burgess UX Research Leadership Website

Modern responsive personal website for Philip Burgess, positioning him as a senior UX research leader, ResearchOps strategist, and consultant.

## Tech Stack

- React
- TypeScript
- Tailwind CSS
- Vite
- React Router
- Lucide icons

## Project Structure

- `src/data/site.ts` contains editable navigation, services, case studies, articles, metrics, and experience content.
- `src/components` contains reusable layout, section, card, and CTA components.
- `src/pages` contains the main site pages.

## Local Development

```bash
pnpm install
pnpm dev
```

Open the local URL printed by Vite.

## Production Build

```bash
pnpm build
```

The built site will be generated in `dist`.

## Vercel Deployment

1. Push this project to a Git repository.
2. Import the repository into Vercel.
3. Use the default Vite settings:
   - Build command: `pnpm build`
   - Output directory: `dist`
4. Deploy.

## Content Updates

Most site copy can be updated in `src/data/site.ts`. Page-specific introductory text lives in the corresponding file under `src/pages`.
