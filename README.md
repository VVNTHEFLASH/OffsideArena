# Mall of America Interactive Sales Deck

A cinematic, browser-based sales deck for Mall of America leasing, sponsorship,
and event partnership conversations. The first viewport is a video-first intro
with poster fallback, reduced-motion support, animated proof points, and primary
sales CTAs.

## Stack

- React 19
- React Router 7
- TypeScript
- Tailwind CSS 4 via Vite
- CSS-first animation for performance

## Local Development

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`.

## Production Build

```bash
npm run typecheck
npm run build
npm run start
```

## Render Deployment

Deploy this as a Render **Web Service** because React Router SSR is enabled.

- Build command: `npm ci && npm run build`
- Start command: `npm run start`
- Runtime: Node
- Optional environment variable: `NODE_VERSION=22`
- A `render.yaml` blueprint is included for a Node Web Service deploy.

To send brochure emails from the map enquiry form, configure:

- `RESEND_API_KEY`: Resend API key.
- `BROCHURE_FROM_EMAIL`: verified sender, for example
  `MOA Deck <leasing@yourdomain.com>`.
- `BROCHURE_NOTIFY_TO`: optional internal leasing inbox copied on requests.
- `APP_BASE_URL`: deployed URL used in brochure email links.

Without email env vars, the form runs in demo mode and confirms that the request
was captured without sending an outbound email.

## Phase 1 Features

- Reusable `CinematicIntro` component.
- Full-viewport autoplay muted video with `playsInline`.
- AI-generated poster fallback stored in `public/media/moa-cinematic-poster.jpg`.
- Reduced-motion static cinematic mode.
- Fast animated proof points:
  - 32M+ annual visits
  - Nearly 500 stores
  - 400+ annual events
  - 7-acre indoor theme park
  - Minutes from MSP Airport
- CTA paths for leasing, sponsorship, and event booking.
- Replay intro and presenter mode controls.
- Interactive Mall Map module with four floor selectors, representative tenant
  details, grayed lease-available suites, and final-floor turf / indoor garden
  concepts.
- Available/concept blocks collect the visitor's email and can send a selected
  block brochure when email env vars are configured.
- Final-floor Turf Booking module shows a rolling two-week schedule, initially
  displays the first 7 days, slides forward/back one day with `>>` / `<<`, shows
  existing booked slots, and lets visitors reserve available two-hour slots.
- Working Events + Partnerships expandable module.

## Media + Sources

The intro video is ambient stock mall footage from Pexels and is not official
Mall of America footage:

- Pexels video: https://www.pexels.com/video/people-walking-inside-a-shopping-mall-4750076/

The poster image was generated with AI as fallback concept art inspired by
large-scale retail destinations. It does not contain official Mall of America
marks or copyrighted store branding.

Primary public content references:

- Mall of America press kit: https://mallofamerica.com/presskit
- Mall of America media resources: https://mallofamerica.com/media
- Mall of America leasing: https://mallofamerica.com/leasing
- Mall of America partnership opportunities: https://www.mallofamerica.com/partnership-opportunities
- Mall of America events: https://www.mallofamerica.com/events
- Mall of America transportation: https://www.mallofamerica.com/plan-your-trip/transportation

## AI Usage

AI was used to create the cinematic poster fallback and to accelerate the
sales-deck interaction/content structure. Public Mall of America sources remain
the basis for the property narrative and proof points.

## Data Notes

The mall map is a sales-deck visualization, not an official architectural floor
plan. Public MOA sources support the headline leasing claims; modeled suite
sizes, availability areas, and the final-floor turf / botanical garden concepts
are illustrative planning data for the interactive prototype.

Turf bookings are stored in server memory for the prototype. They work during a
running local or Render Web Service process, but a production version should move
the booking store to a database such as Postgres, Supabase, Neon, or Render
Postgres.
