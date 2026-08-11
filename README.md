# Accurest public website

Public marketing website for Accurest. This repository is intentionally isolated from the admin application and backend.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production

```bash
npm ci
npm run build
npm start
```

## Safe configuration

Public brand copy, website URL, login path and contact address live in `src/config/brand.ts`.

Do not add backend environment files, database credentials, encryption keys, tenant records, private API URLs, customer data or operational limits to this repository. The customer-login page only creates a public company workspace URL from a validated workspace slug.
