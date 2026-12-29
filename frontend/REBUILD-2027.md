# EduPro 2027 website rebuild

## What is included
- `build/`: deployment-ready static marketing pages plus the original compiled React operational application, question banks and PWA files.
- `marketing/`: editable page generator, CSS, JS, optimized existing images and a local preview server.
- `src/`, `public/`, `EduPro-PWA/`, package files: original React source and assets, retained for application development. The original archive contained both source and build. Marketing pages are generated after the React build rather than replacing the CBT source.

## Preview and deployment
1. Extract the ZIP. Run `node marketing/preview.cjs` from the extracted project, then open `http://127.0.0.1:4173` in a browser. No npm install is needed for the supplied build.
2. Deploy the **contents of build/** to a staging site first. Do not upload the source or question bank duplicates outside build. Keep the production backup.
3. Apache `.htaccess` and Netlify `_redirects` are included for the existing `/cbt` SPA. For Nginx, use `location / { try_files $uri $uri/ =404; }` and `location ~ ^/cbt(?:/|$) { try_files /legacy-app.html =404; }`. Ensure HTTPS and correct JS/JSON MIME types. Other legacy routes have directory index files. Do not replace this with a blanket fallback to the new homepage.
4. If editing marketing only: `npm run build:marketing` (requires the existing build). Edit `marketing/generate.cjs`, `site.css`, `site.js`. To rebuild React too: install dependencies using `npm ci` and run `npm run build`; the postbuild hook regenerates offline assets and marketing pages. The original dependency tree was not reinstalled or compiled in this environment. The original optional local CBT server is not in the archive; the development proxy now skips it when absent. Production services remain external.

## Before publishing
- Verify tuition, dates, curriculum, school feature availability and support commitments. Proposed course outlines are labeled as such. No unsupported rankings or competitor performance claims were added.
- Confirm the admissions API accepts the new Product Design (UI/UX) course option. The application uses the existing API and payload format; no live application was submitted. Test with authorized staging data. Confirm CORS, error handling, data retention and consent with the backend owner.
- Contact form opens an email draft, not a server-side ticket. Replace with a verified CRM or enquiry API if available. Confirm WhatsApp number and all contact details.
- Test JAMB trial, activation, question loading, scoring, offline install and existing user sessions on staging. Original compiled files and question banks were retained; backend, payment and offline behavior were not end-to-end tested. Verify the existing PIN generator endpoint is protected by server-side authorization; hiding its link is not security.
- Review privacy notice with the responsible team; it is a draft public-site notice, not a full legal policy. Confirm rights to existing photos and question banks. Add approved real student photos and verified school testimonials when available.
- Marketing pages have individual titles, descriptions, canonicals and sitemap. No school portal backend or new WAEC/NECO/NABTEB engine was created; those exams are labeled as planned.

## Checks performed
- Generator ran successfully; JS syntax checked; all generated internal link and asset paths checked against build files.
- Browser navigation was blocked by the execution environment, so visual rendering and responsive behavior require staging review. No live API calls or deployment were performed.
