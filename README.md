# I See Stars

[I See Stars](https://iss.mkl.dev) is a bilingual astrophotography catalog: browse photographed objects, their observing sessions, and a timeline of observations.

The site uses Next.js 15 (App Router, static export), React 19, TypeScript, Tailwind CSS, and the Inter font via `next/font`. At build time, `ContentManager` reads YAML with `js-yaml` and validates it with Zod. The client-side `LanguageContext` loads English and Russian UI strings from `messages/en.json` and `messages/ru.json`.

## Content

- `content/objects/<id>/index.yaml`: object metadata and translated descriptions.
- `content/objects/<id>/observations/*.yaml`: individual observing sessions, with equipment, exposures, image filenames, and translated notes.
- `public/images/<id>/<YYYY-MM-DD>/`: images referenced by the observation files.

## Local development

Use Node.js 20 (as in CI) and npm:

```sh
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). To check changes and generate the static site:

```sh
npm run lint
npx tsc --noEmit
npm run build
```

## Deployment

`npm run build` exports the site to `out/` using `output: 'export'` in `next.config.ts`. The [GitHub Actions workflow](.github/workflows/nextjs.yml) checks pull requests to `main` and deploys to GitHub Pages on pushes to `main` or manual dispatch. The custom domain `iss.mkl.dev` is configured in the repository's Pages settings and via a DNS CNAME; the Actions deployment does not need a `CNAME` file in the repository.
