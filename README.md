# IISRR website

This repository contains the public homepage, photo gallery and contact page for the [Indian Institute of Social Reform & Research (IISRR)](https://www.iisrr.in/). Visitors can browse the featured journal issue, recent research, announcements, events and photographs from community programmes.

The implemented pages are `/`, `/gallery` and `/contact`. Navigation combines links to homepage sections with links to existing IISRR resources, including author guidelines and journal archives. The author dashboard, manuscript submission and status tracking described in [PRODUCT.md](PRODUCT.md) are planned features.

## Run locally

Use npm and Node.js 24.15.0 or a newer 24.x release to meet the development dependencies’ engine requirements. From the repository root, run

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). A fresh checkout uses local content and bundled images and fonts. You can run the site without an environment file.

To preview a production build, stop the development server and run

```bash
npm run build
npm start
```

## Choose the data source

These settings apply to the whole site. The server reads two, plus an optional media address. To override the defaults, copy [.env.example](.env.example) to `.env.local` if that file does not already exist. Restart Next.js after changing the values. Keep local settings out of Git.

| Variable | Behaviour |
| --- | --- |
| `HOME_DATA_SOURCE` | Defaults to `mock`, which loads the [local fixture](src/features/home/data/home.data.ts). Set to `api` to fetch content from a backend. Other values fail validation. |
| `API_BASE_URL` | Required in API mode. Include the API version prefix and omit the final `/homepage` path. |
| `MEDIA_BASE_URL` | Optional. Where the backend serves uploaded photographs. Defaults to the origin of `API_BASE_URL`. |

For example, to connect to a local backend, use

```dotenv
HOME_DATA_SOURCE=api
API_BASE_URL=http://localhost:5000/api/v1
```

With these settings, the server sends `GET http://localhost:5000/api/v1/homepage` and expects a JSON object with a top-level `data` field. Both modes validate the content against the same [Zod schema](src/features/home/types/home.types.ts). Photographs are bundled files under [public/images](public/images) or uploads served by the backend.

The [homepage service](src/features/home/services/home.service.ts) sorts articles and announcements newest first. Next.js caches validated content and begins background revalidation after five minutes, so edits may take time to appear. Event listings use the request date in the Asia/Kolkata time zone.

If the homepage shows a retry prompt, check the source setting, endpoint and response shape. The API request times out after six seconds. API failures never switch visitors to fixture content. See the [integration guide](docs/api-integration.md) for field definitions, cache timings and editorial sources.

## Photo gallery and contact form

Both use the same settings as the homepage. In mock mode `/gallery` shows bundled photographs, and the contact form asks visitors to send an email instead because nothing can be delivered. The [integration guide](docs/api-integration.md) is the full contract for the separate backend repository.

## Accounts and courses

Set `NEXT_PUBLIC_ACCOUNT_API_URL` to the IISRR backend, for example `http://localhost:8520/api/v1`, and restart. It is separate from `HOME_DATA_SOURCE`, so the other pages can stay on bundled content. While it is empty, the header hides "Sign in" and the course pages say that courses could not be loaded.

Visitors register or sign in, choose a course at `/courses`, and send a payment receipt. `/account` shows each decision. A course page shows every public detail. Its notes are private: a visitor is asked to sign in, and only people with an approved application for that course see them and can download them. Applications are approved or rejected in the admin portal, which is on the journal's site at `/admin`. [Backend integration](docs/api-integration.md#accounts-and-courses) lists the requests.

## Where to make changes

The frontend uses Next.js 16 App Router, React 19, TypeScript and Tailwind CSS 4. The `@/` import alias resolves to `src/`.

| Task | Files |
| --- | --- |
| Change section order, metadata or structured data | [Homepage](src/app/(public)/page.tsx) |
| Update contact details, official URLs or menus | [Site configuration](src/config/site.config.ts) and [navigation](src/config/navigation.config.ts) |
| Edit a homepage section | [Home components](src/features/home/components), [article card](src/features/journal/components/articles/ArticleCard.tsx), [event list](src/features/conferences/components/ConferenceList.tsx) or [gallery](src/features/gallery/components/GalleryGrid.tsx) |
| Edit the contact page or form | [Contact page](src/app/(public)/contact) and [contact feature](src/features/contact) |
| Change the masthead, menus or footer | [Layout components](src/components/layout) |
| Adjust typography, colours or responsive layout | [Local fonts](src/config/fonts.config.ts), [theme tokens](src/styles/theme.css), [animations](src/styles/animations.css) and [shared Tailwind class lists](src/components/shared/styles.ts) |
| Change API request handling | [Environment validation](src/config/env.config.ts), [endpoints](src/constants/api-endpoints.ts) and [HTTP client](src/lib/api-client.ts) |

Preserve the official seal and institutional palette. Use Source Serif 4 for editorial headings and DM Sans for body text and controls. Follow [DESIGN.md](DESIGN.md) and [AGENTS.md](AGENTS.md) for responsive layout, accessibility and verification. Check publication details, dates and links against official records before updating content.

## Verify changes

Run these checks from the repository root. Generating route types first makes the Next.js `LayoutProps` helper available on a fresh checkout.

```bash
npm run lint
npx next typegen
npx tsc --noEmit
npx vitest run
npm run build
```

The [unit tests](tests/unit/home.test.ts) cover fixture loading, API responses, date ordering, validation and failure handling.

### Browser tests

Use mock mode because the [browser test](tests/e2e/home.spec.ts) expects specific fixture captions. Stop any server on port 3000 that uses API mode. Playwright starts the development server automatically and can reuse an existing local server.

```bash
npx playwright install
npx playwright test
```

The first command installs browser binaries for the installed Playwright version. On Linux, use `npx playwright install --with-deps` if system libraries are missing.

The [Playwright configuration](playwright.config.ts) runs the same scenario in Chromium, Firefox, WebKit and emulated mobile Chrome. It checks keyboard navigation, focus restoration, reduced motion, photo controls, gallery navigation, in-page links and browser errors.
