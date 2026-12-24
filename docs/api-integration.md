# Public homepage

The server component at `src/app/(public)/page.tsx` streams the homepage after the static masthead. The server alone reads the following variables. Restart Next after changing them. No browser API credentials or client query cache are needed.

| Variable | Meaning |
| --- | --- |
| HOME_DATA_SOURCE | `mock` by default. Set to `api` for HTTP. Other values are errors. |
| API_BASE_URL | Required for API mode, e.g. `http://localhost:5000/api/v1`. Use HTTPS outside local development. |

Implement `GET /homepage` relative to this base. Respond with HTTP 200, JSON, and a top-level object with one field named `data`. Its complete example is the exported `homeData` in [the fixture](../src/features/home/data/home.data.ts). The response body is `JSON.stringify({ data: homeData })`. Both modes validate this field with [homeSchema](../src/features/home/types/home.types.ts). Keep institutional identity and permanent navigation in site.config.ts and navigation.config.ts.

## Contract

All keys are required unless marked optional. Text is trimmed and nonempty. Links must be absolute HTTPS URLs. A photo contains `src` (local /images/ path ending in jpg, webp or png, deployed alongside the frontend), `alt` and `caption`. An edition contains `volume` and `issue` strings, `date` (YYYY-MM) and `url`.

| data field | Value |
| --- | --- |
| slides | One or more photos, in rotation order. Each may add `objectPosition` and `mobileObjectPosition` (such as `50% 30%`), `mobileWide` (true for a wider phone crop) and `story` with title, description and `cta` (label, and href as an HTTPS URL or page anchor). Without a story the caption is the headline. |
| about | Photo |
| gallery, activities | Ordered photo arrays. Use distinct sources. |
| journal | Null or edition plus name, description, print and online ISSNs as fields print and online, cover (photo or null), archive and guide URLs |
| articles | Edition array extended with title, authors (nonempty string array), discipline, optional doi (bare identifier starting 10.) and optional pdf URL. Use an article permalink for url when available. |
| announcements | Array of title, date (YYYY-MM or YYYY-MM-DD) and url |
| events | Array of title, category, location, url, start and end (inclusive YYYY-MM-DD, end at or after start), registration (Open, Closed or Not announced) |

The service sorts articles and notices newest first. The view limits articles to five, hides empty notices, and uses the request date in Asia/Kolkata to separate upcoming from previous events. Events whose category contains workshop or training appear in the training section. With two or more activities, the last one illustrates the research section. Ordinary page navigation refreshes the date on a new server request.

The fetch timeout is six seconds. HTTP errors, invalid JSON, invalid payloads, timeouts and network failures reject the request. The page offers retry and official links without substituting fixtures. Next caches the validated result with a 60-second client stale interval, 300-second background revalidation and 900-second expiry. A prior validated result may remain visible during revalidation.

## Contact form

`/contact` submits through a server action to the Contact Form 7 REST endpoint behind the [official contact page](https://www.iisrr.in/comtact-us/), form 103. `CONTACT_FORM_URL` optionally replaces the endpoint. It is independent of `HOME_DATA_SOURCE`.

The request is a multipart POST with `your-name`, `your-email`, `your-subject`, `your-message` and `_wpcf7_unit_tag`. The [published rules](https://www.iisrr.in/wp-json/contact-form-7/v1/contact-forms/103/feedback/schema) require a name and email, and limit the message to 2000 characters and other fields to 400. This site also requires a message.

The reply is HTTP 200 JSON with a `status`. Only `mail_sent` is reported as sent. `validation_failed` returns `invalid_fields`, shown beside each field. Other statuses are failures. A network error, HTTP error or 15-second timeout is reported as unconfirmed, because the message may have arrived. Nothing is retried automatically, and message contents are never logged. If the form is replaced in WordPress, update its number in `api-endpoints.ts` and the unit tag in `contact.service.ts`.

## Verification and editorial sources

- [Institute](https://www.iisrr.in/), [contact](https://www.iisrr.in/comtact-us/), [objectives](https://www.iisrr.in/aims-objectives/) and [activities](https://www.iisrr.in/activites/) supply the institutional record. The homepage and [2024 conference brochure](https://www.iisrr.in/mainsite/wp-content/uploads/2024/10/1.-Provisional-Announce-Brochure-IISRR-World-Conference2024-on-Paradism-Shift-in-Academia-Scope-of-AI-Integration.pdf) agree on legacy number 10729. The brochure gives digital SO210729. The journal landing page lists 10730. Confirm before reusing that legacy number.
- [Current index](https://www.iisrr.in/current-issue/), [June 2026 issue](https://www.iisrr.in/iisrr-ijr-vol-12-issue-i-june-2026/), [December 2025 issue](https://www.iisrr.in/iisrr-ijr-vol-11-issue-iii-december-2025/) and [author guidelines](https://www.iisrr.in/journal/guidelines-for-author/) provide issue labels, author credits and ISSNs. June 2026 downloads returned 404. Article links therefore open the issue index. The index supplies short titles and some abbreviated names. Confirm full citations, dates, DOIs and working PDFs with the editor. Discipline labels are editorial topic groupings.
- [Conference](https://www.iisrr.in/conference/), [workshop notice](https://www.iisrr.in/announcement/) and [training](https://www.iisrr.in/training-workshop/) document past programmes. No current registration or deadline is asserted.
- Images under public/images are from IISRR. branding/seal.png is the original seal from the [masthead](https://www.iisrr.in/mainsite/wp-content/uploads/2024/09/iiser_logo.png). activities/1 to 6 correspond to official homepage uploads 2014/08/5.png, 6.png, 4.png, 3.png, 2.png and i.png, in slideshow order. All six are 1120 by 400. gallery/harbour.jpg is Mandapum-1.jpg from the [photo gallery](https://www.iisrr.in/photo-gallery/). workshops/*.jpg are embedded photos from the [student workshop report](https://www.iisrr.in/mainsite/wp-content/uploads/2025/06/A-3.-Report-on-Students-Incubation-Workshop-at-Asiaitc-Society.pdf), numbered by extraction order. journal/june-2025.webp is the front of the [June 2025 cover spread](https://www.iisrr.in/mainsite/wp-content/uploads/2025/06/A-Cover-Pages-IISRR-IJR-Vol-11-Issue-I-June-2025.pdf).
- Local Latin variable fonts come from Fontsource DM Sans 5.3.1 and Source Serif 4 5.3.2. Licences accompany the files.
