# Medical Record — پرونده پزشکی

A bilingual (Persian / English) personal medical record app built with React, Vite and Tailwind CSS.
پرونده پزشکی شخصی دوزبانه (فارسی / انگلیسی) ساخته‌شده با React، Vite و Tailwind CSS.

## Features / امکانات

- Clinical dashboard with patient profile photo, active problems and key indicators
- Timeline of medical events, lab panels, imaging studies, medications and follow-up plan
- Archive of **37 source documents** (cropped & quality-enhanced images)
- Full **English ⇄ Persian** language switch (UI, data, dates; RTL/LTR layout)
- Printable clinical summary

## Quick start

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## GitHub Pages

A workflow at `.github/workflows/deploy.yml` builds and deploys `dist/` to GitHub Pages
(Repository → Settings → Pages → Source: **GitHub Actions**).

## Notes

- This repository contains personal medical data (documents, identifiers, photos).
  **Keep the repository private.** / این مخزن حاوی داده‌های پزشکی شخصی است؛ آن را خصوصی نگه دارید.
- All dates are stored as Jalali (Persian) with Gregorian equivalents; the language switch converts numerals and month names automatically.
