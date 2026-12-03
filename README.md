# Daneshjouyar student services landing demo

Private portfolio demo of a bilingual Persian/English student services landing site. Explore synthetic dormitory, meal and other student-service journeys. The demo does not connect to a university gateway, install an APK, open a live student app or process reservations. Do not enter real student information.

## Start locally

Use Node.js 24 LTS and npm. Run the following in the repository root:

```bash
npm ci
npm run dev
```

Open [the Persian demo](http://localhost:3000/fa) or [the English demo](http://localhost:3000/en). Leave live integration environment variables unset; the translated demo FAQs and app information page require no credentials, database or API. Keep the repository and any hosted preview private.

## Review checklist

- Check `/fa/our-services/dorm` and `/en/our-services/dorm`; the copy should describe accommodation, not meals.
- Open **FAQ** from a service page using the desktop menu, mobile menu or footer. It should open the FAQ section on the home page in the current locale. Old `/fa/faq` and `/en/faq` URLs redirect there as well.
- Expand FAQ entries and check that the landing and dorm pages show sample material. App download and web app actions should go to the demo information page, not an external install or login.
- Run `npm run build` for the production build and `npm test -- --runInBand` for the existing Jest suite.
