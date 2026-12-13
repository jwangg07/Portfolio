# Jerry Wang Portfolio

A Next.js App Router portfolio with a dark and a light theme. The portfolio is pre-rendered, and Build Mode loads when a visitor opens the game.

## Project structure

```text
assets/projects/                Original project screenshots
public/                         Portrait, optimized screenshots, and experience illustrations
src/
  app/                          Routes, local fonts, global styles, and print layout
  components/hero/              Intro and pre-rendered artwork
  components/aboutSection/      Bio and portrait
  components/projectsSection/   Grid, list, and screenshot viewer
  components/experienceSection/ Internship details, company logo, and event images
  components/footer/            Vancouver waterfront, ferry, and fireworks
  components/buildMode/         Game and leaderboard
  components/shared/            Header, icons, and shared controls
  content/                      Site copy, links, and project records
  features/portfolio/           Page composition and types
```

## Development

```sh
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editing the portfolio

- Edit the introduction, resume URL, and contact links in `src/content/site.ts`. Edit project descriptions and links in `src/content/projects.ts`.
- The optional `previewMotion` values `letter` and `route` are drawn to fit the Mini Mailroom and MailBuds screenshots. Remove the property or update `PreviewMotion.tsx` if the corresponding screenshot changes.
- The experience section uses the logo and photos from CaterDash’s website. A monogram and two illustrations in `public/experience/` cover unavailable images and browsers with scripting disabled.
- The four hero pieces are transparent WebPs in `src/components/hero/art/`. The footer uses one pixel-art skyline per theme in `src/components/footer/art/`. Click or tap the sky, or focus the button and press Enter, to launch fireworks.
- `MotionControl.tsx` pauses ambient animations outside the viewport and limits pointer effects to mouse input. The header remembers the visitor’s pause setting. The operating system’s reduced motion setting takes priority.

Run `npm run lint` and `npm run build` before shipping. Use `npm run start` to check the production build. Test the gallery with arrow keys, Escape, and touch swipes. Check that selecting and copying the page includes all six projects and the internship in either view. Print preview uses the same content in a compact layout.

## Contact form and leaderboard setup

1. Create a Supabase project and run [the SQL migration](supabase/migrations/20261008000000_portfolio.sql) in its SQL Editor. It creates the score table and an atomic rolling one-hour contact limit. Emails are used as unique score identifiers but are never returned in the public leaderboard.
2. Fill in the local `.env` using `.env.example`:
   - `SUPABASE_URL`: the Supabase Project URL.
   - `SUPABASE_SECRET_KEY`: a server-side `sb_secret_...` key from Project Settings → API Keys. Keep it private; do not use a publishable key.
   - `RESEND_API_KEY`: your Resend API key.
   - `RESEND_FROM_EMAIL`: a sender address on a domain verified in Resend, for example `Portfolio <hello@yourdomain.com>`.
   - `CONTACT_TO_EMAIL`: the inbox that receives contact messages.
3. Set the same five environment variables in your deployment host and redeploy. `.env` is gitignored.

Contact messages are limited to three submissions per rolling hour per IP. The limit uses the proxy IP header; configure a trusted reverse proxy if self-hosting. Old rate-limit rows can be cleared periodically with the optional statement at the end of the migration. Scores are submitted only when a player opts in with a name and email after game over. The database keeps the highest score for each normalized email. The game runs in the browser, so scores are not cheat-proof.

## Production

Vercel Web Analytics and Speed Insights are included in the root layout. Enable
both features for the `portfolio` project in the Vercel dashboard, then deploy
the updated app to start collecting page views and performance data.

Project screenshots are precompressed WebP files with content hashes in their URLs.
They are cached in the browser for one year and do not use Vercel Image Optimization.
To replace a screenshot, update its original PNG in `assets/projects/` and run
`npm run images:optimize`. Commit the generated images and `src/content/project-images.ts`
together. New image contents produce a new URL, so visitors receive the updated image.

The public leaderboard is cached for five minutes in browser memory and session storage.
Reloading the same tab within that time reuses the result without an API request.
Submitting a score clears the cache and fetches the latest leaderboard immediately.
Other players' scores may take up to five minutes to appear on a subsequent page load.

```sh
npm run build
npm run start
```
