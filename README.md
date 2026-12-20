# Jerry Wang Portfolio

A Next.js App Router portfolio with a dark and a light theme. The portfolio is pre-rendered, and Build Mode loads when a visitor opens the game.

## Project structure

```text
assets/projects/                Original project screenshots
public/                         Portrait, optimized screenshots, and experience illustrations
src/
  app/                          Routes, local fonts, global styles, and print layout
  components/hero/              Intro, ListenBrainz status, and pre-rendered artwork
  components/aboutSection/      Bio and portrait
  components/projectsSection/   Grid, list, hover previews, and project galleries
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
- Each project uses `imageSrc` for its card and direct image link. Add `previewVideo` for a short hover demo or `gallery` for a sequence of slides.
- The experience section uses the logo and photos from CaterDash’s website. A monogram and two illustrations in `public/experience/` cover unavailable images and browsers with scripting disabled.
- The four hero pieces are transparent WebPs in `src/components/hero/art/`. The footer uses one pixel-art skyline per theme in `src/components/footer/art/`. Click or tap the sky, or focus the button and press Enter, to launch fireworks.
- `MotionControl.tsx` pauses ambient animations outside the viewport and limits pointer effects to mouse input. The header remembers the visitor’s pause setting. The operating system’s reduced motion setting takes priority.

Run `npm run lint` and `npm run build` before shipping. Use `npm run start` to check the production build. Test the gallery with arrow keys, Escape, and touch swipes. Check that selecting and copying the page includes all six projects and the internship in either view. Print preview uses the same content in a compact layout.

### Project hover previews

MailBuds, Oboxle and Findr each have a muted excerpt from the original demo. Hover the card or tab into it to play the clip once. The screenshot stays underneath while the clip loads and returns when playback ends or the pointer leaves. Leave and re-enter to replay. Touch, reduced motion, the site pause control and small square list thumbnails keep the still image.

To add a clip, export a silent 16:9 H.264 MP4 with fast start, 2–4 seconds long. Save it in `public/projects/optimized/motion/` and set the project’s `previewVideo` to its public path. Omit that field to keep the card static. Files in `public/projects/optimized/` use immutable caching, so include the first 12 characters of each file’s SHA-256 hash in its name.

### Project galleries

The ordered slides live in `src/content/project-galleries.ts`. Put the YouTube video ID first when a demo is available, followed by screenshots with descriptive alt text. The player loads only on Play. Switching slides or closing the dialog removes it. Use the thumbnails, previous and next buttons, left and right keys, or swipe on a screenshot. Escape closes the dialog.

Use `projectImages` to reuse the card screenshot in the sequence. For other images, store an optimized WebP in `public/projects/optimized/gallery/` and a small thumbnail under `thumbs/`. Projects without a gallery open their original screenshot.

The videos and screenshot order follow [MailBuds](https://devpost.com/software/mailbuds), [Oboxle](https://devpost.com/software/oboxle), and [Findr](https://devpost.com/software/findr-ebl63c). The Findr and Oboxle screenshots come from the projects’ repositories. MailBuds uses the portfolio globe screenshot and frames from its demo.

## ListenBrainz listening status

The optional hero widget publishes your current or most recent listen, artist, listening time and a profile link. It uses the [public ListenBrainz API](https://listenbrainz.readthedocs.io/en/latest/users/api/core.html) without an API key or user token.

1. [Create a MusicBrainz account](https://musicbrainz.org/register) and sign in to [ListenBrainz](https://listenbrainz.org/).
2. Connect Spotify for listening history imports in [Music Services](https://listenbrainz.org/settings/music-services/details/). Play a song and check your ListenBrainz profile. Reconnect when prompted by ListenBrainz. Other connected players can also contribute listens.
3. Set `LISTENBRAINZ_USERNAME` to your account name in `.env.local`. To link to your Spotify profile instead of your ListenBrainz profile, set `SPOTIFY_PROFILE_URL` to your public Spotify profile link.
4. Restart `npm run dev` and check `/api/listenbrainz`. For production add the same variables in Vercel under **Settings → Environment Variables** and redeploy. The pre-rendered page omits the widget if the username is missing at build time.

The widget checks every 30 seconds while visible. The equalizer runs only for a live listen. Otherwise the widget uses the latest history timestamp, which can lag actual playback. If there is no history, only the profile link appears. Songs open directly in Spotify when a Spotify track ID is available, or in Spotify search otherwise.

Run `node --test tests/listenbrainz.test.mjs` with Node.js 22.18+ to test with simulated responses.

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
