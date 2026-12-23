# TruCare Family Dentistry (`mytcfd.com`)

Modern, responsive, static website for **TruCare Family Dentistry** — Dr. Thanh Truc Tran, DMD (Greenbelt, MD).

Built with clean semantic HTML, CSS, and lightweight JavaScript — **zero build step, zero server maintenance, and $0/month hosting**.

---

## Pages & Structure

- `/` (`index.html`) — Home: Welcome hero with team photo, live Eastern Time office hours (including the 3rd Friday schedule), philosophy, services overview, all 9 in-network insurance plans, team preview, and interactive Greenbelt map.
- `/services/` (`services/index.html`) — Complete dental services catalog with interactive category filter and same-day emergency banner.
- `/about/` (`about/index.html`) — Practice story (continuing Dr. John Powers' legacy), Dr. Thanh Truc Tran spotlight, and full team biographies (Martha Del Valle, Kai Olario, Casey Ferguson).
- `/contact/` (`contact/index.html`) — Emergency guidance, Archy-ready online appointment booking panel (currently running Dr. Tran's Google Form), sticky office details, and Google Map.
- `/home/` (`home/index.html`) — Automatic redirect from the legacy Google Sites `/home` URL to `/`.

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
