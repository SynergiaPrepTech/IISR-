# Backend integration

The backend lives in its own repository. This document is the contract it implements. The frontend makes no request to the current www.iisrr.in site.

| Method and path        | Used by                  | Success                         |
| ---------------------- | ------------------------ | ------------------------------- |
| `GET /homepage`        | Homepage                 | 200 `{ "data": { … } }`         |
| `GET /gallery`         | `/gallery`               | 200 `{ "data": [ … ] }`         |
| `GET /gallery?limit=8` | Homepage gallery section | 200 `{ "data": [ … ] }`         |
| `GET /hero-slides`     | Homepage slides          | 200 `{ "data": [ … ] }`         |
| `GET /think-tank`      | `/think-tank`            | 200 `{ "data": [ … ] }`         |
| `GET /governing-body`  | `/about/governing-body`  | 200 `{ "data": [ … ] }`         |
| `GET /editorial-board` | `/journal/editorial-board` | 200 `{ "data": [ … ] }`       |
| `POST /contact`        | `/contact`               | 201 `{ "data": { "id": "…" } }` |

Paths are relative to `API_BASE_URL`. All requests come from the Next.js server, never the browser, so CORS is not needed. It also means every contact message arrives from one IP address, so per-visitor rate limits based on that address will not work.

## Settings

| Variable         | Meaning                                                                                               |
| ---------------- | ----------------------------------------------------------------------------------------------------- |
| HOME_DATA_SOURCE | `mock` by default, for the whole site: bundled content, no requests. Set to `api` to use the backend. |
| MEMBERS_DATA_SOURCE | `mock` or `api`, for the governing body and editorial board only. Defaults to `HOME_DATA_SOURCE`. Set it to `api` in production, or edits made by admins do not show. |
| GALLERY_DATA_SOURCE | `mock` or `api`, for the photo gallery only, on `/gallery` and the homepage. Defaults to `HOME_DATA_SOURCE`. |
| HERO_DATA_SOURCE | `mock` or `api`, for the slides at the top of the homepage only. Defaults to `mock`, which uses `slides` from the homepage data. |
| CONTACT_DATA_SOURCE | `mock` or `api`, for the contact form only. Defaults to `HOME_DATA_SOURCE`. Without `api` the form cannot deliver messages. |
| API_BASE_URL     | Required for API mode, e.g. `http://localhost:5000/api/v1`. Use HTTPS outside local development.      |
| MEDIA_BASE_URL   | Optional. Where uploaded photographs are served. Defaults to the origin of `API_BASE_URL`.            |

Restart Next.js after changing them. Rebuild after changing the API or media address, because allowed image hosts are fixed at build time. Photographs on `localhost` work under `npm run dev` only.

## Photographs

Every photo in every response has `src`, `alt` and `caption`, all nonempty. `src` is an absolute URL under the media address, percent-encoded and without a query string, or the path of a file bundled in `public/images`. One invalid photo rejects the whole response.

## Homepage

The server component at `src/app/(public)/page.tsx` streams the homepage after the static masthead.

Implement `GET /homepage` relative to this base. Respond with HTTP 200, JSON, and a top-level object with one field named `data`. Its complete example is the exported `homeData` in [the fixture](../src/features/home/data/home.data.ts). The response body is `JSON.stringify({ data: homeData })`. Both modes validate this field with [homeSchema](../src/features/home/types/home.types.ts). Keep institutional identity and permanent navigation in site.config.ts and navigation.config.ts.

### Homepage fields

All keys are required unless marked optional. Text is trimmed and nonempty. Links must be absolute HTTPS URLs. An edition contains `volume` and `issue` strings, `date` (YYYY-MM) and `url`.

| data field    | Value                                                                                                                                                                                                                                                                                                        |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| slides        | One or more photos, in rotation order. Each may add `objectPosition` and `mobileObjectPosition` (such as `50% 30%`), `mobileWide` (true for a wider phone crop) and `story` with title, description and `cta` (label, and href as an HTTPS URL or page anchor). Without a story the caption is the headline. |
| about         | Photo                                                                                                                                                                                                                                                                                                        |
| activities    | Ordered photo array. Use distinct sources.                                                                                                                                                                                                                                                                   |
| journal       | Null or edition plus name, description, print and online ISSNs as fields print and online, cover (photo or null), archive and guide URLs                                                                                                                                                                     |
| articles      | Edition array extended with title, authors (nonempty string array), discipline, optional doi (bare identifier starting 10.) and optional pdf URL. Use an article permalink for url when available.                                                                                                           |
| announcements | Array of title, date (YYYY-MM or YYYY-MM-DD) and url                                                                                                                                                                                                                                                         |
| events        | Array of title, category, location, url, start and end (inclusive YYYY-MM-DD, end at or after start), registration (Open, Closed or Not announced)                                                                                                                                                           |

The service sorts articles and notices newest first. The view limits articles to five, hides empty notices, and uses the request date in Asia/Kolkata to separate upcoming from previous events. Events whose category contains workshop or training appear in the training section. With two or more activities, the last one illustrates the research section. Ordinary page navigation refreshes the date on a new server request.

The fetch timeout is six seconds. HTTP errors, invalid JSON, invalid payloads, timeouts and network failures reject the request. The page offers retry and official links without substituting fixtures. Next caches the validated result with a 60-second client stale interval, 300-second background revalidation and 900-second expiry. A prior validated result may remain visible during revalidation.

## Photo gallery

`GET /gallery` returns published photographs, **newest upload first**. The frontend keeps that order, so the first eight are the homepage's recent photographs. `limit` is an optional positive integer. A `gallery` field in the homepage response is ignored.

```json
{
  "data": [
    {
      "src": "https://api.example.org/uploads/gallery/museum-visit.jpg",
      "alt": "Students gather around display cases during a guided visit",
      "caption": "Museum visit at the Asiatic Society, Kolkata",
      "category": "Workshops"
    }
  ]
}
```

`category` is optional. Distinct categories become the filters on `/gallery` once there are two or more. Use a different `src` for each photograph. Upload images about 1600px wide. An empty array is valid and shows a message.

Timeouts match the homepage. The gallery is not cached, so a new upload appears on the next visit. If the request fails, only the gallery section shows a message.

## Homepage slides

`GET /hero-slides` returns the slides at the top of the homepage in rotation order, each in the format of `slides` in the homepage response. At least one is required. It is called only when `HERO_DATA_SOURCE` is `api`, and is not cached, so a change appears on the next visit. If the request fails, the homepage shows its own `slides` instead, because the hero carries the page's heading.

## Think Tank

`GET /think-tank` returns published people **in display order**. Groups appear on the page in the order they first occur. The complete example is [the fixture](../src/features/think-tank/data/think-tank.data.ts).

```json
{
  "data": [
    {
      "id": "example-person",
      "name": "Prof. (Dr.) Example Person",
      "group": "Advisory board",
      "role": "Convener",
      "positions": ["Professor, Example University", "Former Dean, Example College"],
      "biography": "One or more paragraphs of plain text.",
      "photo": {
        "src": "https://api.example.org/uploads/people/example-person.jpg",
        "alt": "Prof. (Dr.) Example Person"
      },
      "links": [
        { "label": "Google Scholar profile", "url": "https://scholar.google.com/" }
      ]
    }
  ]
}
```

`id` (unique string or number), `name` and `group` are required. `positions` may be omitted or empty. `role`, `biography`, `photo` and `links` may be omitted or null. The card shows `role`, or else the first position. The rest appears in the details. `photo.src` follows the rules under Photographs, but has no caption. Without a photo the page shows initials. Links must be absolute HTTP or HTTPS URLs, and one invalid link rejects the whole response. An empty array is valid and shows a message.

Timeouts and caching match the homepage. If the request fails, only the list of people shows a message.

## Governing body

`GET /governing-body` returns the members in display order. Each record has the same fields and rules as a Think Tank person. Put the designation, such as `General Secretary`, in `role` and the occupation in `positions`. The complete example is [the fixture](../src/features/about/data/governing-body.data.ts).

The governing body and editorial board are not cached. They are read on every visit, so changes made by an admin appear at once.

## Editorial board

`GET /editorial-board` works like the governing body. In mock mode the page shows the bundled Think Tank people, who are the published editorial board.

## Contact form

`POST /contact` receives JSON. The frontend validates first, but the backend must apply the same rules.

| Field   | Rule                                                 |
| ------- | ---------------------------------------------------- |
| name    | Required, up to 400 characters                       |
| email   | Required, valid address, up to 400 characters        |
| subject | String up to 400 characters, may be empty            |
| message | Required, up to 2000 characters, line breaks as `\n` |

| Reply                                                             | What the visitor sees                                                            |
| ----------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| 2xx `{ "data": { "id": "…" } }`                                   | Sent. Reply only after the message is safely stored. `id` is a string or number. |
| 422 `{ "error": { "message": "…", "fields": { "email": "…" } } }` | Each field's message beside that field                                           |
| Any other 4xx                                                     | Not sent, with an email address to use instead                                   |
| 5xx, invalid reply, network failure or 10-second timeout          | Unconfirmed, because the message may have been stored                            |

Nothing is retried automatically, and message contents are never logged. In mock mode the form says that messages cannot be sent yet and offers the institute's email address.

## Accounts and courses

These use another backend address, `NEXT_PUBLIC_ACCOUNT_API_URL`, and the answer format `{ success, message, data }`. Errors add `code` and `errors: [{ field, message }]`.

| Request | Used by |
| --- | --- |
| `GET /courses` | `/courses`, on the server, read on every visit so new courses appear at once |
| `GET /courses/:id` | `/courses/[courseId]`, on the server. Everything public about one course |
| `GET /courses/:id/notes`, `/courses/:id/notes/:noteId/file` | The notes on `/courses/[courseId]`, in the browser, only for people with an approved application |
| `POST /auth/register`, `/auth/register/verify` | `/register`, with an emailed code |
| `POST /auth/login`, `/auth/login/otp`, `/auth/login/otp/verify` | `/login`, with a password or an emailed code |
| `POST /auth/refresh`, `/auth/logout`, `GET /auth/me` | The session on every account page |
| `POST /enrollments` | The application form, as `multipart/form-data` with a PDF, JPG or PNG of up to 5 MB |
| `GET /enrollments/me` | `/account`, the application form and the course notes |

- The access token stays in memory. The refresh token is a cookie that scripts cannot read. It is `SameSite=Strict`, so the site and the backend must share a parent domain, such as `www.example.org` and `api.example.org`.
- The backend must list this site's address in `CLIENT_ORIGINS`.
- Course pictures are served from the same address as `NEXT_PUBLIC_ACCOUNT_API_URL`. Rebuild after changing it.
- Courses are never replaced with sample data, because the form takes real applications.

## Verification and editorial sources

- [Institute](https://www.iisrr.in/), [contact](https://www.iisrr.in/comtact-us/), [objectives](https://www.iisrr.in/aims-objectives/) and [activities](https://www.iisrr.in/activites/) supply the institutional record. The homepage and [2024 conference brochure](https://www.iisrr.in/mainsite/wp-content/uploads/2024/10/1.-Provisional-Announce-Brochure-IISRR-World-Conference2024-on-Paradism-Shift-in-Academia-Scope-of-AI-Integration.pdf) agree on legacy number 10729. The brochure gives digital SO210729. The journal landing page lists 10730. Confirm before reusing that legacy number.
- [Current index](https://www.iisrr.in/current-issue/), [June 2026 issue](https://www.iisrr.in/iisrr-ijr-vol-12-issue-i-june-2026/), [December 2025 issue](https://www.iisrr.in/iisrr-ijr-vol-11-issue-iii-december-2025/) and [author guidelines](https://www.iisrr.in/journal/guidelines-for-author/) provide issue labels, author credits and ISSNs. June 2026 downloads returned 404. Article links therefore open the issue index. The index supplies short titles and some abbreviated names. Confirm full citations, dates, DOIs and working PDFs with the editor. Discipline labels are editorial topic groupings.
- [Conference](https://www.iisrr.in/conference/), [workshop notice](https://www.iisrr.in/announcement/) and [training](https://www.iisrr.in/training-workshop/) document past programmes. No current registration or deadline is asserted.
- Images under public/images are from IISRR. branding/seal.webp is the original seal from the [masthead](https://www.iisrr.in/mainsite/wp-content/uploads/2024/09/iiser_logo.png). activities/1 to 6 correspond to official homepage uploads 2014/08/5.png, 6.png, 4.png, 3.png, 2.png and i.png, in slideshow order. All six are 1120 by 400. gallery/harbour.webp is Mandapum-1.jpg from the [photo gallery](https://www.iisrr.in/photo-gallery/). workshops/*.jpg are embedded photos from the [student workshop report](https://www.iisrr.in/mainsite/wp-content/uploads/2025/06/A-3.-Report-on-Students-Incubation-Workshop-at-Asiaitc-Society.pdf), numbered by extraction order. journal/june-2025.webp is the front of the [June 2025 cover spread](https://www.iisrr.in/mainsite/wp-content/uploads/2025/06/A-Cover-Pages-IISRR-IJR-Vol-11-Issue-I-June-2025.pdf).
- Local Latin variable fonts come from Fontsource DM Sans 5.3.1 and Source Serif 4 5.3.2. Licences accompany the files.
