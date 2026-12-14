# FreshTrack

Browser-based application tracking portfolio project demonstrating data validation, deduplication and CSV export.

[Developer portfolio](https://github.com/mustaq888) · [Source repository](https://github.com/mustaq888/fresher-application-tracker)

## Project documentation

A responsive, dependency-free job application tracker for graduates and entry-level developers.

## Features
- Create, edit and delete application records with requisition ID, location, status, submission date and confirmation evidence.
- Detect duplicate applications by company and requisition ID (or role and location).
- Search and filter the pipeline; track active assessment/interview stages and offers.
- Export CSV with spreadsheet formula-injection protection.
- Browser-local persistence. No account, backend, API key or personal sample data.

## Run locally
```sh
python3 -m http.server 8000
```
Open http://localhost:8000. Browser storage is per origin; export regularly as backup.

## Tests
```sh
node --test model.test.mjs
```

## Deploy
Import this repository into Vercel as an Other/static project. No build command or dependencies required; the project root contains index.html.

This tool does not automatically submit job applications or verify confirmations. Enter actual evidence from the employer portal or email. Data is private to the browser profile, not encrypted or synced.

## Deployed demonstration

[Vercel demo](https://fresher-application-tracker.vercel.app)

Vercel production build status: READY (checked December 14, 2026). Deployment readiness is not a full functional or database verification.

Automated Node tests: 6 passing on December 14, 2026 (repository test module).
