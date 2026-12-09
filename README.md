# CareHome Nursing

Website **#14 of the 100 Websites Challenge** — a complete, professional
website for a home nursing service in Lahore, Pakistan.

Built by **Abdullah Mahmood**.

## What it is

A six-page home nursing website for **CareHome Nursing**:

- **Home** (`index.html`) — hero with same-day care visits, verified
  nurses and a 24/7 helpline, why CareHome, urgent-care banner,
  testimonials
- **Services** (`services.html`) — elderly care at home (from
  Rs. 4,500/day), post-surgery & recovery care (from Rs. 5,000/day),
  nursing visits (from Rs. 2,500/visit), mother & baby care (from
  Rs. 3,500/day), physiotherapy at home (Rs. 3,000/session), 24/7
  live-in care (from Rs. 90,000/month) — with a filter by care need
  (All / Elderly / Recovery / Mother & baby)
- **Caregivers** (`caregivers.html`) — caregiver profiles: Nurse Ayesha
  Siddiqui (senior staff nurse, elderly & dementia care, 10 yrs),
  Nurse Muhammad Bilal (ICU-trained, post-surgery & critical care,
  8 yrs), Caregiver Fatima Noor (mother & baby care, 6 yrs) — with a
  filter by specialty, plus how every caregiver is vetted
- **Booking** (`booking.html`) — three clear steps: pick care type &
  service, choose caregiver, date & duration, then confirm. The
  estimated cost updates live (price × days); a confirmed booking gets
  a reference like `CH-XXXXXX` and a one-tap WhatsApp confirmation
- **About** (`about.html`) — the CareHome story (8 years, 2,500+
  families, 4.9★ from 640+ reviews), monthly home-care packages —
  Essential Rs. 25,000/month, Complete Care Rs. 55,000/month,
  Premium 24/7 Rs. 95,000/month — testimonials and FAQs
- **Contact** (`contact.html`) — Johar Town, Lahore. Mon–Thu & Sat
  8:00 AM – 10:00 PM, Fri 8:00 AM – 1:00 PM and 3:00 PM – 10:00 PM,
  Sun 10:00 AM – 6:00 PM; helpline 24 hours. Helpline 0300 765 4321,
  care@carehomenursing.pk, Google Maps directions, and a message form

## How to run locally

No build step and no backend. Any static server works:

```bash
# Option 1 — Python (from this folder)
python3 -m http.server 8000
# then open http://localhost:8000

# Option 2 — just open index.html in a browser
```

Google Fonts (Manrope + Sora) load from fonts.googleapis.com; the site
falls back to system fonts offline.

The pages are generated from `build_site.py` (shared header/footer),
so edit that file and re-run it to change the pages:

```bash
python3 build_site.py
```

## Project structure

```text
.
├── index.html            # Home
├── services.html         # Services & prices, with care-need filter
├── caregivers.html       # Caregiver profiles + specialty filter + vetting
├── booking.html          # Booking steps, live cost, reference + WhatsApp
├── about.html            # Story, packages, testimonials, FAQs
├── contact.html          # Hours, location, helpline, message form
├── build_site.py         # Page generator (shared header/footer)
├── assets/
│   ├── css/
│   │   └── style.css     # All styles (responsive, light + dark)
│   ├── js/
│   │   └── script.js     # Menu, filters, booking form + live estimate
│   │                     # + reference + WhatsApp, FAQ, hours highlight,
│   │                     # open/closed badge
│   └── img/
│       ├── img-01.jpg    # Hero — nurse with an elderly man at home
│       ├── img-02.jpg    # About — nurse helping an elderly man
│       ├── img-03.jpg    # About — nurse checking blood pressure
│       ├── img-04.jpg    # About — physiotherapy at home
│       ├── img-05.jpg    # Caregiver — nurse helping a patient
│       └── img-06.jpg    # Caregiver — nurse portrait
├── README.md
└── .gitignore
```

## Notes

- Bookings are front-end only: the form validates the required fields
  and shows an on-page confirmation. There is no server or database.
- Prices, caregiver names, hours and contact details are placeholders
  from the finished website — please update them here if the business
  changes them.
- The hero "Open Now" badge is time-aware: it reads the visitor's
  clock against the office hours above.

## Challenge

This is website #14 in Abdullah Mahmood's **100 Websites Challenge**
— one professional business website at a time, following the
"Top 100 Business Website Ideas for Pakistan" list.
