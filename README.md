# Student Portfolio (Astro + Tailwind)

A fast, static personal website for a student with a resume-style home page, projects, and a Markdown-powered blog.

## Setup

```bash
npm install
npm run dev
```

## Project structure

- `src/pages` routes for the site
- `src/content/blog` Markdown blog posts
- `src/data/projects.ts` projects list
- `public/resume.pdf` downloadable resume (add your PDF here)
- `public/og-image.jpg` optional Open Graph image for social sharing

Note: 请将简历 PDF 放置在 `public/resume.pdf`，项目不会自动生成 PDF。

## Deploy

### Cloudflare Pages

1. Push the repo to GitHub.
2. Create a new Cloudflare Pages project and select the repo.
3. Use:
   - Build command: `npm run build`
   - Build output: `dist`
4. Set the production URL in both `astro.config.mjs` (`site`) and `src/data/site.ts` (`url`).

### GitHub Pages

If you are deploying to a user/organization page (e.g. `https://username.github.io`):

1. Set `site` in `astro.config.mjs` to your full URL.
2. Set `url` in `src/data/site.ts` to the same URL.
3. Build and deploy:

```bash
npm run build
```

If you are deploying to a project page (e.g. `https://username.github.io/repo-name`):

1. Set `site` in `astro.config.mjs` to `https://username.github.io/repo-name`.
2. Add `base: '/repo-name'` to `astro.config.mjs`.
3. Set `url` in `src/data/site.ts` to match.
4. Build and deploy the `dist` folder using your preferred GitHub Pages workflow.

## Customize

- Update personal info in `src/data/site.ts`.
- Add or edit projects in `src/data/projects.ts`.
- Add blog posts in `src/content/blog` with frontmatter fields: `title`, `description`, `pubDate`, `tags`.
