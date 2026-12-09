# SA TradeHub — South Africa’s National Marketplace

SA TradeHub is a full-stack marketplace concept for people across South Africa. It connects buyers, sellers, small businesses and local service providers in all nine provinces. People can choose a province and town (or enter another area), browse listings, register, sell items, arrange runner deliveries, and view suggested public meet-up areas.

> **Demo notice:** Accounts, listings, runners, distances and meet-up suggestions are fictional sample data. Suggested meeting points are not safety certifications. Confirm the venue, opening hours, public access and security before meeting anyone.

---

## Screenshots

Save your 9 application screenshots into `docs/screenshots/` using the filenames below so they render automatically in this gallery:

### Marketplace Discovery & Listings

| Home & National Hero | Nearby Listings & Live Runners | Listing Detail & Delivery Options |
| :---: | :---: | :---: |
| ![Home Hero](docs/screenshots/01-home-hero.png) | ![Nearby Listings](docs/screenshots/02-home-listings-runners.png) | ![Listing Detail](docs/screenshots/08-listing-detail.png) |
| Province selector, national search & category browsing | Local deals, live runner status & quick meet-up list | Item specs, seller rating & delivery mode selector |

### Safety, Runners & Voucher Escrow

| Voucher Escrow Checkout | Runner Network | Public Meet-up Zones |
| :---: | :---: | :---: |
| ![Voucher Escrow](docs/screenshots/09-listing-escrow-checkout.png) | ![Runner Network](docs/screenshots/05-runner-network.png) | ![Meet-up Zones](docs/screenshots/03-meetup-zones.png) |
| WhatsApp/Call actions & QR-protected Voucher Escrow | Verified local runners with transparent delivery fees | Suggested public meeting spots & distance estimates |

### Account, Notifications & Sign-In

| Sign In & Demo Accounts | Account & Safety Hub | Notifications |
| :---: | :---: | :---: |
| ![Login](docs/screenshots/04-login.png) | ![Profile](docs/screenshots/06-profile.png) | ![Notifications](docs/screenshots/07-notifications.png) |
| Mobile number login with one-tap demo profiles | Listings, digital receipts, escrow & bad-actor reporting | Live alerts for runner pickups, messages & reviews |

### Screenshot Filename Mapping

| Gallery Slot | Filename in `docs/screenshots/` | Screen Shown |
| :--- | :--- | :--- |
| `01-home-hero.png` | `01-home-hero.png` | Home screen hero (`South Africa trades here. Connect, discover and grow.`), location picker & categories (`2026-12-09_2.png`) |
| `02-home-listings-runners.png` | `02-home-listings-runners.png` | Nearby listings (`Fresh baked scones`, `School shoes — size 6`), Runner Network card & meet-up suggestions (`2026-12-09 (1)_2.png`) |
| `03-meetup-zones.png` | `03-meetup-zones.png` | Public Meet-up Suggestions (`/zones`) with illustrative zone map & V&A Waterfront public area (`2026-12-09 (2)_2.png`) |
| `04-login.png` | `04-login.png` | Sign in screen (`/login`) with phone/password form & one-tap Demo Accounts (`2026-12-09 (3)_2.png`) |
| `05-runner-network.png` | `05-runner-network.png` | Runner Network (`/runners`) with active runner count, delivery fees & `Hire Nearest Runner` CTA (`2026-12-09 (4)_2.png`) |
| `06-profile.png` | `06-profile.png` | Account & Safety Hub (`/profile`) with listings, transactions, escrow balance, verification & reporting (`2026-12-09 (5)_2.png`) |
| `07-notifications.png` | `07-notifications.png` | Notifications (`/notifications`) for runner collection, buyer messages, reviews, flash sales & verification (`2026-12-09 (6)_2.png`) |
| `08-listing-detail.png` | `08-listing-detail.png` | Listing detail (`/listing/...`) showing `Laptop — 8GB RAM`, seller card & delivery options (`2026-12-09 (7)_2.png`) |
| `09-listing-escrow-checkout.png` | `09-listing-escrow-checkout.png` | Lower listing checkout view with runner selection, WhatsApp/Call/Share & `Lock Voucher` escrow button (`2026-12-09 (8)_2.png`) |

---

## National Coverage

The location selector includes all nine provinces and a range of towns, cities and townships. Users can choose **“Other (type your town)…”** to enter any town or area that is not listed. Demo listings and profiles are distributed across the provinces to demonstrate the national marketplace experience. This is sample coverage, not a claim that live sellers or delivery runners are available in every area.

---

## Requirements

* **Node.js** 18 or newer
* **npm**
* Command Prompt, PowerShell, or another terminal

---

## Run on Windows Using CMD

Extract the ZIP, open CMD in the `SA-TradeHub` folder, then run:

```cmd
npm run install:all
copy backend\.env.example backend\.env
npm run seed
npm run build
npm start
```

Open `http://localhost:4000` in your browser. Keep the CMD window open while using the application.

### Development Mode (Hot Reload)

For active development, run the backend and frontend in two separate terminals from the project root:

**Terminal 1 — Backend API (`http://localhost:4000`)**

```cmd
npm run dev:api
```

**Terminal 2 — Frontend UI (`http://localhost:5173`)**

```cmd
npm run dev:ui
```

---

## Demo Login Accounts

All demo accounts use the password `password123`.

| Demo User | Phone | Area |
| :--- | :--- | :--- |
| **Rinao Mudau** | `0821234567` | Thohoyandou, Limpopo |
| **Ndangeni Khaukanani** | `0829876543` | Soweto, Gauteng |
| **Tshilidzi Blessings Mudau** | `0831112233` | Durban, KwaZulu-Natal |
| **Tshanduko Mudau** | `0844445566` | Cape Town, Western Cape |

> These are development/demo accounts. Change or remove demo credentials before any public deployment.

---

## Features

* **Account Registration & Login:** Phone-based authentication with JWT tokens and profile management.
* **National Location Filtering:** Browse by town/area, province, or across all nine provinces of South Africa.
* **Listings & Flash Sales:** Create standard or time-limited flash-sale listings with photo uploads.
* **Search & Advanced Filters:** Filter by category, province, town, condition, price range, and photo availability.
* **Runner Network:** Local runner directory with transport mode (`bicycle` / `foot`), ratings, delivery counts, and instant booking.
* **Voucher Escrow & Digital Receipts:** Protected checkout flow that holds funds in escrow until QR delivery confirmation.
* **Public Meet-up Suggestions:** Curated local public meeting areas (malls, police stations, petrol stations) with distance and walk estimates.
* **Seller Profiles & Reviews:** Public storefronts showing active listings, verified resident badges, sales history, and buyer reviews.
* **Direct Contact & Sharing:** One-tap WhatsApp messaging, phone call, and listing sharing actions.
* **Saved Listings & Notifications:** Persistent wishlist and live activity notifications.

---

## Project Structure

```text
SA-TradeHub/
├── backend/
│   ├── src/
   │   │   ├── db/          # SQLite (sql.js) schema, migrations & national demo seed data
   │   │   ├── middleware/  # JWT authentication middleware
   │   │   ├── routes/      # Auth, listings, users, runners, zones, transactions & stats APIs
   │   │   └── server.js    # Express server & static frontend host
   │   ├── uploads/         # Uploaded listing images
   │   └── package.json
├── docs/
│   └── screenshots/     # Application UI screenshots referenced in this README
├── frontend/
│   ├── public/          # Favicon and SVG assets
   ├── src/
   │   ├── api/         # Axios client & endpoint wrappers
   │   ├── components/  # Reusable UI cards, location picker, contact actions & brand mark
   │   ├── context/     # Auth, location, saved listings, language & toast state
   │   ├── data/        # South African provinces and towns dataset
   │   ├── pages/       # Home, Search, Sell, ListingDetail, Runners, Zones, Profile, etc.
   │   └── utils/       # WhatsApp & phone link formatters
   └── package.json
├── DEPLOY.md            # Deployment instructions (Render, Fly.io, Koyeb, Docker)
├── docker-compose.yml
├── Dockerfile
├── fly.toml
├── package.json
├── railway.toml
├── render.yaml
└── test_api.py          # End-to-end Python API test suite
```

---

## Testing the API

With the server running on `http://localhost:4000`, run the included end-to-end test suite:

```bash
python test_api.py
```

---

## Deployment

Deployment configurations are included for **Render** (`render.yaml`), **Fly.io** (`fly.toml`), **Railway** (`railway.toml`), and **Docker** (`Dockerfile`, `docker-compose.yml`). See [`DEPLOY.md`](DEPLOY.md) for step-by-step instructions.

---

## Brand Direction

SA TradeHub uses a modern African technology identity: deep navy (`#10243A`), teal (`#087F70`), blue (`#2878D0`), and warm gold (`#F2B544`), paired with a clean geometric mark. The product is positioned for South Africa nationally rather than a single town, province, or cultural group.

---

## Before Public Launch

This remains a starter/demo project, not a production-ready marketplace. Before going live:

1. Configure a strong, private `JWT_SECRET` environment variable.
2. Remove or replace all seeded demo accounts and passwords.
3. Integrate a licensed payment gateway / regulated escrow provider.
4. Use verified geolocation, live runner GPS tracking, and vetted public meet-up data.
5. Audit rate limits, file upload storage, and CORS origins for your production domain.