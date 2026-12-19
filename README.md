# Saloon Managment System

# Terra & Co – Salon Management System

A salon booking web app where customers can browse services, choose a stylist, book appointments, and manage their profile and history.

## Pages
- **Home** – hero section and featured services
- **Services** – filterable grid (All / Hair / Color / Skin / Nails)
- **Stylists** – specialist cards with rating and starting price
- **My Profile** – user details, upcoming bookings, appointment history
- **Login / Create Account** – split-screen auth pages

## Tech Stack
- Frontend: React.js, CSS (or Tailwind)
- Backend: Node.js, Express.js
- Database: MongoDB / ODM Library

---

## Design System

### Color Palette
| Role | Hex | Used for |
|---|---|---|
| Page background | `#F5EEE4` | Body background |
| Card background | `#FAF7F0` | Cards, inputs |
| Image placeholder | `#E5D9C6` | Photo areas |
| Accent (terracotta) | `#A94B2D` | Primary button, eyebrow text, prices, active nav |
| Dark / ink | `#1C1814` | Headings, "Book" buttons, active filter pill |
| Dark panel | `#2C2621` | Left panel on login/signup |
| Body text | `#4A4038` | Paragraphs, descriptions |
| Muted placeholder | `#8A8178` | Input placeholders |
| Border | `#E0D8CB` | Card borders, header line, table rows |
| Light text on dark | `#F5EEE4` | Headline on auth panel |

```css
:root {
  --bg: #F5EEE4;
  --card: #FAF7F0;
  --image-bg: #E5D9C6;
  --accent: #A94B2D;
  --ink: #1C1814;
  --panel-dark: #2C2621;
  --text: #4A4038;
  --muted: #8A8178;
  --border: #E0D8CB;
}
```

### Typography
| Use | Font family | Size | Weight |
|---|---|---|---|
| Logo | Fraunces, Georgia, serif | 24px | 600 |
| Hero H1 | Fraunces, Georgia, serif | 56px (clamp 36–56px) | 700 |
| Page title H1 (Services, Stylists, Profile) | Fraunces, serif | 44px (clamp 32–44px) | 700 |
| Section title H2 (Featured services, Upcoming bookings) | Fraunces, serif | 28px | 600 |
| Card title H3 | Fraunces, serif | 20–22px | 600 |
| Body text | Inter, system-ui, sans-serif | 16px | 400 |
| Hero paragraph | Inter, sans-serif | 17–18px | 400 |
| Card description | Inter, sans-serif | 14px | 400 |
| Nav links | Inter, sans-serif | 14–15px | 500 |
| Buttons | Inter, sans-serif | 14–15px | 500–600 |
| Eyebrow label (HAIR · COLOR, OUR MENU) | Inter, sans-serif | 11–12px, uppercase, letter-spacing 0.12em | 600 |
| Price | Inter, sans-serif | 15–16px | 600 |
| Table header | Inter, sans-serif | 12px, uppercase, letter-spacing 0.1em | 600 |

```css
@import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@500;600;700&family=Inter:wght@400;500;600&display=swap');

body {
  font-family: 'Inter', system-ui, sans-serif;
  font-size: 16px;
  line-height: 1.6;
  color: var(--text);
  background: var(--bg);
}
h1, h2, h3, .logo {
  font-family: 'Fraunces', Georgia, serif;
  color: var(--ink);
  line-height: 1.15;
}
h1 { font-size: clamp(2.25rem, 5vw, 3.5rem); }
h2 { font-size: clamp(1.5rem, 3vw, 1.75rem); }
```

### Shape and Spacing
- Cards: `border-radius: 20px`, `1px solid var(--border)`
- Buttons and pills: `border-radius: 999px`, padding `12px 28px`
- Inputs: `border-radius: 999px`, height `48px`, padding `0 18px`
- Page container: `max-width: 1160px; margin: 0 auto; padding: 0 24px`
- Grid gap: `24px`
- Section spacing: `64px` vertical

---

## Image Sizes

| Image | Displayed size | Upload size | Ratio |
|---|---|---|---|
| Home hero image | ~525 × 395 px | 1200 × 900 px | 4:3 |
| Service card image | ~330 × 205 px | 800 × 500 px | 8:5 |
| Stylist photo | ~290 × 290 px | 600 × 600 px | 1:1 |
| Profile avatar | 125 × 125 px (circle) | 300 × 300 px | 1:1 |
| Login/signup side photo | half screen | 1200 × 1600 px | 3:4 |

Tips:
- Use `object-fit: cover; width: 100%;` on every image.
- Save as **WebP** or compressed JPG, 200 KB or less each.
- Add `loading="lazy"` to every image except the hero.

```css
.service-img { aspect-ratio: 8 / 5; width: 100%; object-fit: cover; }
.stylist-img { aspect-ratio: 1 / 1; width: 100%; object-fit: cover; }
.avatar { width: 125px; height: 125px; border-radius: 50%; object-fit: cover; }
```

---

## Responsive Layout

| Breakpoint | Width | Changes |
|---|---|---|
| Desktop | 1024px and up | Services 3 columns, Stylists 4 columns, hero 2 columns |
| Tablet | 640–1023px | Services 2 columns, Stylists 2 columns, hero stacked, profile stacked |
| Mobile | below 640px | All grids 1 column, nav becomes hamburger menu, auth image hidden |

```css
.services-grid { display: grid; gap: 24px; grid-template-columns: repeat(3, 1fr); }
.stylists-grid { display: grid; gap: 24px; grid-template-columns: repeat(4, 1fr); }
.hero { display: grid; grid-template-columns: 1.1fr 1fr; gap: 48px; align-items: center; }
.auth { display: grid; grid-template-columns: 1fr 1fr; min-height: 100vh; }
.profile-layout { display: grid; grid-template-columns: 330px 1fr; gap: 32px; }

@media (max-width: 1023px) {
  .services-grid, .stylists-grid { grid-template-columns: repeat(2, 1fr); }
  .hero, .profile-layout { grid-template-columns: 1fr; }
}
@media (max-width: 639px) {
  .services-grid, .stylists-grid { grid-template-columns: 1fr; }
  .auth { grid-template-columns: 1fr; }
  .auth-photo { display: none; }
  .table-wrap { overflow-x: auto; }
}
```

---

## Getting Started
```bash
git clone https://github.com/Venkateswarlu890/terra-salon.git
cd terra-salon
npm install
npm start
```

## Author
Venki – [GitHub](https://github.com/Venkateswarlu890)
