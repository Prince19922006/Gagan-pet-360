# Pet360 — 30-Minute Fresh Pet Food Delivery (Web + React Native App)

Pet360 is a full-stack brand portfolio featuring a **multi-page SEO brand website** and a **Luxury Noir React Native (Expo Go) mobile app** designed for Tier-1 city pet parents (ages 25–45) who love weekend pet events and want vet-checked fresh pet food delivered in **30 minutes**.

---

## 1. Pet360 Brand Website (`pet360/`)

A fast-loading, multi-page static website crafted with a **Light Blue / Light Brown / Light Red** palette and **Poppins / Roboto / Fredoka** typography.

### Highlights
- **6 Complete SEO Pages:** `index.html`, `ai-nutrition.html`, `menu.html`, `tracking.html`, `events.html`, `about.html`
- **Dr. Paws AI Health Chatbot:** Conversational pet health intake + vet health record uploader (PDF/JPG/PNG/TXT + instant sample vet reports) with scan animation and personalized meal suggestions.
- **Live 30-Min Cold-Chain Tracker:** Animated EV courier route map, countdown timer, 4°C thermal telemetry, and playable stage simulation.
- **Tier-1 Pet Events Hub:** City-filterable weekend pet brunches & park meetups with instant Paw Pass RSVP.
- **Performance & SEO:** WebP brand logo and imagery, all-device favicons (`favicon.ico`, SVG, Apple Touch, Android Chrome + `site.webmanifest`), fixed header, semantic `h1`–`h3` + `p1`–`p3` tiers, and top-anchored CTA navigation.

### Run Website Locally
```bash
cd pet360
node server.mjs
# Open http://localhost:3600
```

---

## 2. Pet360 Mobile App (`pet360-app/`)

A React Native mobile app powered by **Expo / Expo Go** styled in **Luxury Black**, **Luxury White**, and **Luxury Yellow (Gold)**.

### Highlights
- **Animated Splash Screen** with luxury gold emblem and progress bar
- **OTP Login Screen** — Demo Mobile: `8076990197` | Demo OTP: `1234`
- **4-Tab Bottom Navigation Bar:**
  1. **Home:** Tier-1 city switcher, 30-min fresh menu, live cold-chain tracker, and Tier-1 Pet Events RSVP
  2. **Check Your Credit Score:** `785 / 900` luxury credit score gauge, PAN/Name soft-pull check, and score factor breakdown
  3. **Loan:** Interactive Pet Care & Personal Loan calculator (`₹10k–₹5L`, `3M–24M`), live EMI preview, and instant approval modal
  4. **Profile:** Pet360 Black & Gold membership card, My Pets (+ Add Pet), latest order, approved loans, event passes, and Sign Out

### Run Mobile App Locally (Expo Go)
```bash
cd pet360-app
npm install
npx expo start --go
```
