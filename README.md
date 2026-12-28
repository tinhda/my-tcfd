# TruCare Family Dentistry (`mytcfd.com`)

Modern, responsive, static website for **TruCare Family Dentistry** — Dr. Thanh Truc Tran, DMD (Greenbelt, MD).

Built with clean semantic HTML, CSS, and lightweight JavaScript — **zero build step, zero server maintenance, and $0/month hosting**.

---

## Pages & Structure

- `/` (`index.html`) — Home: Welcome hero with team photo, live Eastern Time office hours, philosophy, services overview, all 9 in-network insurance plans with logos, team preview, and interactive Greenbelt map.
- `/services/` (`services/index.html`) — Complete dental services catalog with interactive category filter and same-day emergency banner.
- `/about/` (`about/index.html`) — Practice story (continuing Dr. John Powers' legacy), Dr. Thanh Truc Tran spotlight, and full team biographies (Martha Del Valle, Iris Arriaza, Kai Olario).
- `/contact/` (`contact/index.html`) — Emergency guidance, **Online Appointment Request Form** (with integrated carrier-compliant **TruCare Family Dentistry** SMS consent and separate unchecked **YES** / **NO** checkboxes, plus Archy-ready config), and sticky office details + Google Map.
- `/privacy-policy/` (`privacy-policy/index.html`) — Privacy Policy & SMS Text Messaging Terms page linked from every page's footer and the Online Appointment Request Form.
- `/home/` (`home/index.html`) — Automatic redirect from the legacy Google Sites `/home` URL to `/`.

---

## Centralized Site Configuration (`js/clinic-config.js`)

Edit **`js/clinic-config.js`** to update site-wide clinic details in one place — every page updates automatically via `js/main.js`:

- **Phone (Call Only):** `clinic.phoneDisplay` & `clinic.phoneHref`
- **Text / SMS Only:** `clinic.textDisplay` & `clinic.textHref`
- **Business Hours & Live Status:** `clinic.hours` (`openDaysSummary`, `closedDaysSummary`, `compactLine`, `fullLine`, `specialNote`, and day-by-day `schedule` driving the live Eastern Time Open/Closed badge)
- **Address & Google Maps:** `clinic.addressLine1`, `addressLine2`, `fullAddress`, `mapsUrl`, `mapsEmbedUrl`
- **Email:** `clinic.emailDisplay`, `emailHomeDisplay`, and optional `emailHref` (`mailto:...`)
- **Google Rating:** `clinic.rating.score`, `count`, `source`
- **Practice Identity:** `clinic.name`, `doctor`, `locationShort`, `servingArea`
- **Booking Provider (Google Forms → Archy):** `booking.mode`, `booking.googleForm`, `booking.archy`

---

## Archy SMS Carrier Compliance & Replacing the Privacy Policy

To satisfy mobile carrier (10DLC) requirements for Archy SMS messaging:

1. **Privacy Policy & SMS Terms (`/privacy-policy/index.html`)**:
   - Linked in the footer of every page and directly inside the SMS consent block on `/contact/`.
   - To paste your exact SMS terms / Privacy Policy form from Archy, open `privacy-policy/index.html` and replace the markup inside `<div id="sms-policy-content">...</div>`.
2. **Online Appointment Request Form (`/contact/index.html`)**:
   - Includes **TruCare Family Dentistry** explicitly in the SMS consent line (referencing `(240) 433-5165` as SMS-only) and provides two separate unchecked checkboxes (**YES** and **NO**) directly inside the Online Appointment Request Form panel.
   - **Saving YES/NO inside Google Forms (until Archy launches):** Add a required checkbox question inside Dr. Tran's Google Form with options `YES` and `NO` so each patient's choice is saved in her Google Form alerts/sheet. Optionally, copy its Google Form prefill `entry.XXXXXXXXX` ID into `booking.googleForm.smsConsentEntryId` in `js/clinic-config.js` so selecting YES/NO on the page automatically prefills the embedded Google Form as well.

---

## Switching Online Booking to Archy Dental Software

All booking settings live in **one file**: `js/clinic-config.js`.

Currently, `booking.mode` is set to `"google-form"`, embedding Dr. Tran's existing Google Appointment Request Form so new-patient alerts keep working immediately.

When Archy Dental Software provides her online booking link or plugin, edit `js/clinic-config.js`:

### Option A — Archy gives an embeddable scheduling URL (iframe)
```js
booking: {
  mode: "archy-iframe",
  archy: {
    embedUrl: "https://PASTE-YOUR-ARCHY-EMBED-URL-HERE",
    bookingUrl: "https://PASTE-YOUR-ARCHY-DIRECT-URL-HERE",
    // ...
  }
}
```

### Option B — Archy gives a hosted booking page URL (external link)
```js
booking: {
  mode: "archy-link",
  archy: {
    bookingUrl: "https://PASTE-YOUR-ARCHY-BOOKING-URL-HERE",
    // ...
  }
}
```
This automatically updates every **Book Appointment** button across the entire website (header, hero, footer, mobile bottom bar, and Contact page).

### Option C — Archy gives a JavaScript booking widget `<script>`
```js
booking: {
  mode: "archy-widget",
  archy: {
    widgetScriptUrl: "https://PASTE-ARCHY-SCRIPT-SRC-HERE",
    widgetScriptAttributes: {
      // Any data-* attributes Archy provides, e.g. "data-practice-id": "12345"
    },
  }
}
```

---

## Free Hosting & Reusing `www.mytcfd.com`

Because this is a pure static website, you can host it **100% free** with automatic HTTPS on any of the following platforms:

### Option 1: GitHub Pages (Already configured in this repo)
1. Push this repository to GitHub (`tinhda/my-tcfd`).
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions** (the workflow `.github/workflows/deploy.yml` is already included).
4. Preview the live site at `https://tinhda.github.io/my-tcfd/` to confirm everything looks great.
5. When ready to switch her live domain from Google Sites:
   - Rename `CNAME.example` to `CNAME` (containing `www.mytcfd.com`) or enter `www.mytcfd.com` under **Settings → Pages → Custom domain**.
   - At her domain registrar (e.g., Squarespace Domains, GoDaddy, Namecheap, Cloudflare):
     - Point `www` (`CNAME` record) → `tinhda.github.io`
     - Point apex `@` (`A` records) → GitHub Pages IPs:
       - `185.199.108.153`
       - `185.199.109.153`
       - `185.199.110.153`
       - `185.199.111.153`
   - Back in GitHub **Settings → Pages**, enable **Enforce HTTPS**.

### Option 2: Cloudflare Pages (Also $0/month, unlimited bandwidth, fastest global CDN)
1. Create a free Cloudflare account → **Workers & Pages → Create → Pages → Connect to Git**.
2. Select `tinhda/my-tcfd`, leave **Build command** blank, set **Build output directory** to `/`, and click **Deploy**.
3. Add `www.mytcfd.com` and `mytcfd.com` under **Custom domains** with automatic free SSL and instant apex-to-`www` redirect.

---

## Local Preview

Run any static file server from the project root:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.
