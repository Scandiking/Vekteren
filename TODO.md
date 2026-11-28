# TODO

## Milepæl-streker i vektdiagrammet

Status: milepæl 1 er lagt inn (`public/data/milestones.json`, tegnet av plugin i `src/components/WeightChart.astro`). Hover over streken viser en popup med punkter (`notes`).

- [x] **Milepæl 1: «Ferdig utdannet – flyttet hjem»** (08.06.2026)
- [ ] **Milepæl 2: slutten på perioden hjemme** (ny jobb / egen bolig). Legg til ett nytt objekt i `milestones.json` (`date`, `label`, `notes`) når det skjer.

## Senere: utvidelser av vektgrafen

- Klikk på grafen for fullskjerm.
- Zoom og panorering (`chartjs-plugin-zoom`).
- Datofilter fra–til.
- Forutsetter at x-aksen byttes til Chart.js `time`-skala (`chartjs-adapter-date-fns`). Milepæl-pluginen bruker `xForDate()`; bare den funksjonen må endres da.

## Personvern: kontaktadresse og samtykke

- [ ] **Kontaktvei for personvernspørsmål.** I dag står bare GitHub i `src/pages/personvern.astro`, og det krever konto og blir offentlig. GDPR art. 13 krever en kontaktvei som er lett å bruke, men ikke nødvendigvis e-post. Forslag: `personvern@vekteren.xyz` med gratis videresending (ImprovMX eller Cloudflare Email Routing, to MX-oppføringer i DNS) til et alias (SimpleLogin / Proton Pass), så den private adressen ikke vises, heller ikke når du svarer. Oppdater så Kontakt-avsnittet i erklæringen.
- [ ] **Samtykkebanner for annonser.** Google AdSense lastes uten samtykkedialog. Slå på GDPR-meldingen i AdSense under «Privacy & messaging».
