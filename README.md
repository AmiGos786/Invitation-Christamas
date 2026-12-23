# Deva's Christmas Celebration Invitation

A responsive, royal Indian-inspired Christmas invitation website for 25 December 2026.

## Included
- Animated opening and scroll reveals
- Gold-on-deep-brown festive visual theme
- Live countdown to Christmas Day
- RSVP form that opens WhatsApp with a prefilled message
- Optional generated bell-like ambience (only plays after visitor taps Sound on)
- Mobile-responsive layout

## Personalise before publishing
Open `script.js` and update:
- `hostName`
- `eventDate` (currently 25 Dec 2026, 6:00 PM India time for countdown only)
- `whatsappNumber` (digits only, with country code; e.g. `919876543210`)

In `index.html`, replace:
- "Venue details to be announced"
- "Time to be announced"
- Any invitation copy you want to customise.

No venue or start time was provided, so placeholders are intentionally shown. The countdown currently targets 6:00 PM IST as a temporary default; change `eventDate` to the confirmed start time.

## Preview locally
Double-click `index.html` or use a local static server.

## Deploy to Vercel
1. Create a GitHub account at https://github.com if you don't already have one.
2. Create a new **public or private repository** named `deva-christmas-invitation`.
3. Upload all four project files (`index.html`, `styles.css`, `script.js`, `README.md`) to the repository root.
4. Sign in at https://vercel.com using GitHub.
5. Select **Add New → Project**, import `deva-christmas-invitation`.
6. Framework Preset: **Other**. Leave Build Command and Output Directory blank; the static `index.html` is at the root.
7. Select **Deploy**. Vercel will provide a live `.vercel.app` URL.
8. Every future push to the connected GitHub repository will trigger a new deployment.

## Notes
This is a static website; it does not collect or store guest data. RSVP opens WhatsApp. To activate RSVP, set `whatsappNumber` in `script.js`.
