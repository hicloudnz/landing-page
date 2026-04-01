# Butlr Landing Page

Single-page marketing site for Butlr, built with Next.js and exported as static files for GitHub Pages.

## Local development

```bash
npm install
npm run dev
```

Preview the exported build locally:

```bash
npm run build
npm run start
```

## Stack

- Next.js App Router
- Static export via `output: "export"`
- Plain CSS for a lightweight GitHub Pages-friendly build

## GitHub Pages deploy

This repo includes [`.github/workflows/deploy.yml`](/Users/kunwang/codes/hicloud/landing-page/.github/workflows/deploy.yml), which builds the site and deploys the `out/` directory to GitHub Pages on every push to `main`.

To enable it:

1. Push this repo to GitHub.
2. In GitHub, open `Settings > Pages`.
3. Under `Build and deployment`, set `Source` to `GitHub Actions`.
4. Push to `main` and wait for the `Deploy GitHub Pages` workflow to finish.

## Custom domain

Once you know the final domain:

1. Create [`public/CNAME`](/Users/kunwang/codes/hicloud/landing-page/public) with the bare domain on one line, for example `butlr.com`.
2. Commit that file and redeploy.
3. In GitHub Pages settings, set the same custom domain.
4. In Cloudflare DNS, point the domain at GitHub Pages:
   - `@` as `A` records to `185.199.108.153`
   - `@` as `A` records to `185.199.109.153`
   - `@` as `A` records to `185.199.110.153`
   - `@` as `A` records to `185.199.111.153`
   - `www` as a `CNAME` to `<your-github-username>.github.io`

If you want HTTPS managed cleanly by GitHub Pages, set those DNS records to `DNS only` in Cloudflare rather than proxying them.
