# Accurest public website

Public marketing website for Accurest. This repository is intentionally isolated from the admin application and backend.

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm ci
npm run build
npm start
```

## Safe configuration

Public brand copy, website URL and contact details live in `src/config/brand.ts`.

Do not add backend environment files, database credentials, encryption keys, tenant records, private API URLs, customer data or operational limits to this repository. This is a marketing-only website and intentionally has no login functionality.
