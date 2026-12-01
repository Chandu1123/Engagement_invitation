# Engagement invitation

A bilingual English and Telugu engagement invitation built with React and Vite. The dusty-rose, plum and champagne-gold design displays the invitation directly, with the date, venue, Google Maps link, WhatsApp sharing, blessings and a live countdown.

## Run locally

```bash
npm install
npm run dev
```

Open the address printed by Vite. To create a production build, run `npm run build`.

## Update the invitation

Edit `src/config.js`:

- Set the couple's names and display order in `couple`, and update the displayed names in both `translations.en` and `translations.te`.
- Set the date, optional displayed time, and ISO start and end timestamps in `date`. Update the translated weekday and month in `translations.te` as well.
- Set the Google Maps URL in `venue.googleMapsUrl` and update the venue name and address in both translation objects.
- Update the English and Telugu WhatsApp messages in the translation objects when the names, date or location change. The current invitation URL is added automatically when sharing.
- Update the greeting, invitation text and blessings in `welcome`, `greeting`, `dua` and the translation objects.

The invitation uses decorative vector flowers and does not display a couple image.

## Publishing

The live site is served from the `gh-pages` branch. After building, publish the contents of `dist` to that branch; pushing source changes to `main` alone does not update the live site.
