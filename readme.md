# 🍹 RAW BURST — Cinematic Cold Pressed Juice Landing Page

<div align="center">

![RAW BURST](https://img.shields.io/badge/RAW%20BURST-Cold%20Pressed%20Juices-FF9500?style=for-the-badge&logo=leaf&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Responsive](https://img.shields.io/badge/Responsive-All%20Devices-4CAF50?style=for-the-badge&logo=google-chrome&logoColor=white)

**A premium, cinematic single-page e-commerce experience for a cold pressed juice brand — built entirely with vanilla HTML, CSS, and JavaScript.**

</div>

---

## 📌 Project Overview

**RAW BURST** is a high-fidelity, fully interactive product landing page and mini e-commerce storefront for a fictional Pakistani cold-pressed juice brand. The project demonstrates advanced front-end engineering using zero frameworks — only pure HTML5, CSS3, and vanilla JavaScript.

The design philosophy is inspired by luxury beverage brands and Apple-style product pages — featuring cinematic dark aesthetics, 3D bottle interactions, physics-based animations, and a complete purchase flow from product browsing to order confirmation.

---

## 🌐 Live Features

### 🧭 Navigation & Layout
- **Fixed glassmorphic header** with backdrop blur that fades into the hero
- **Desktop navigation** with hover underline animations
- **Hamburger mobile menu** — fully animated 3-bar → X toggle, fullscreen frosted-glass overlay with smooth fade-in transition
- **Scroll-to-section** anchor links with smooth behavior
- **Body scroll lock** when mobile menu or modals are open

### 🎨 Hero Section
- **Dynamic full-screen hero** with radial gradient background that changes per flavor
- **Large background typography** (kinetic background word e.g. "MANGO", "POM") that transitions on flavor switch
- **3D interactive SVG bottle** — responds to mouse/touch with LERP-smoothed tilt, specular glass shimmer that shifts with mouse position
- **Physics-based bottle drop animation** — click/tap the bottle to trigger a shake, juice stream pour, and particle splash burst
- **Floating idle animation** on the bottle with subtle glow pulse
- **Cinematic studio bokeh lights** — 10 animated radial blur elements mimicking photography light flares
- **Condensation drip animation** — realistic water droplets slide down the SVG bottle

### 🍊 Flavor System (4 Flavors)
| Flavor | Color Theme | Origin Flag | Price |
|--------|------------|-------------|-------|
| Alphonso Mango | Gold / Amber | 🇵🇰 Pakistan | Rs. 350 |
| Ruby Pomegranate | Crimson / Ruby | 🇹🇷 Turkey | Rs. 380 |
| Dutch Chocolate | Cocoa / Brown | 🇳🇱 Netherlands | Rs. 420 |
| Green Apple | Emerald / Lime | 🇮🇹 Italy | Rs. 360 |

- **One-click flavor switching** instantly updates:
  - CSS custom property theme (colors, gradients, shadows)
  - Hero headline, description, price, eyebrow text
  - SVG bottle gradient stops, label text, fruit illustration, and country flag
  - Background word, product section title, description, tags, nutritional data
- **Smooth crossfade transitions** between flavors with opacity/transform animations

### 🔬 Cold Press Science Section
- **Interactive process schematic** with 4 animated hotspots
- **Pulsing ping animation** on active hotspot
- **Animated hydraulic piston** and liquid flow visualizer inside the schematic
- **Clickable step cards** — clicking a hotspot or card syncs both and scrolls into view

### 📖 Story Section
- Grid layout with brand narrative text
- **Animated statistics** (2M+ Bottles, 100% Real Fruit, 12+ Orchard Partners, 4.9★)

### ⭐ Reviews Carousel
- **Sliding review carousel** with custom prev/next navigation
- **Responsive card count** — 2 cards on desktop, 1 on mobile
- Window resize handler resets to first card

### 🛒 Shopping Cart (Sliding Drawer)
- **Side-sliding cart drawer** with glassmorphic background
- **Persistent cart state** via `localStorage` — survives page refresh
- Per-item quantity controls (+ / −) with live price updates
- Item removal with animated trash icon
- **Free delivery threshold logic** — orders above Rs. 1,000 qualify; dynamic message updates color and text
- Cart item count badge on nav icon with elastic scale animation
- Toast notification on add-to-cart

### 💳 Checkout Modal
- Full-screen modal with order form:
  - Full Name, Contact Number, Delivery Address
  - Payment method selector: **Cash on Delivery** or **Credit/Debit Card**
  - Card details (Card Number, Expiry, CVV) smoothly expand with `max-height` animation when card is selected
  - Real-time total payable display
- Form validation (HTML5 `required` fields)

### 🎉 Order Success Celebration
- Full-screen success overlay with pulsing checkmark icon
- **100-particle confetti burst** — multi-colored pieces fall from the top of the screen with randomized rotation, speed, and horizontal drift
- Cart resets automatically after successful order
- "Continue Exploring" button dismisses the overlay

### 🔔 Toast Notifications
- Slide-in toast notifications from the bottom-right
- Auto-dismiss after 3.5 seconds with close button
- Stacked for multiple notifications

### 🖱️ Custom Cursor (Desktop)
- **Dual-layer cinematic cursor** — inner dot + outer ring with LERP lag-follow effect
- State changes on hover: enlarges and color-shifts on interactive elements
- Hides automatically on touch devices (`hover: none` media query)

### 🔍 Scroll Reveal
- `IntersectionObserver`-powered scroll-triggered reveal animations
- Elements fade in and translate up when they enter the viewport

---

## 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
| **HTML5** | Semantic page structure, SVG markup, ARIA labels |
| **CSS3** | Styling, layout, animations, responsive design |
| **Vanilla JavaScript (ES6+)** | All interactivity, state management, DOM manipulation |
| **CSS Custom Properties** | Dynamic theme switching at runtime |
| **CSS Grid & Flexbox** | All layouts — no CSS frameworks used |
| **CSS Animations & Keyframes** | Bottle float, piston, drip, confetti, bokeh, particles |
| **SVG** | Interactive bottle illustration, fruit graphics, country flags |
| **Web Animations API** | `requestAnimationFrame` for LERP tilt and cursor loops |
| **IntersectionObserver API** | Scroll-reveal system |
| **localStorage API** | Cart persistence across sessions |
| **Google Fonts** | Playfair Display, DM Sans, Bebas Neue |

---

## 🎨 Design System

### Typography
| Font | Usage |
|------|-------|
| `Playfair Display` | Headings (h1, h2) — editorial elegance |
| `DM Sans` | Body text, UI labels — clean & modern |
| `Bebas Neue` | Display numbers, logo, stats — strong & bold |

### Color Palette (Mango Default)
```css
--theme-primary:   #FF9500   /* Orange — CTAs, accents */
--theme-secondary: #E07000   /* Deep orange */
--theme-accent:    #FFD700   /* Gold — hover states */
--bg:              #0A0A08   /* Near-black background */
--text:            #F5F0E8   /* Warm white */
--text-muted:      rgba(245, 240, 232, 0.55)
--border-glass:    rgba(255, 255, 255, 0.07)
```

### Design Principles
- **Dark mode first** — deep near-black background (`#0A0A08`)
- **Glassmorphism** — `backdrop-filter: blur()` on header, cart, modals
- **Micro-animations** — every interactive element has hover/active states
- **Cinematic lighting** — bokeh flares, drop shadows, glow pulses
- **Premium typography** — tight letter spacing, italic accents, large display numbers

---

## 📱 Responsive Design

The site is fully responsive across all screen sizes using a 4-tier breakpoint system:

| Breakpoint | Target Devices | Key Changes |
|------------|---------------|-------------|
| `> 1100px` | Desktop | Full 2-column layouts, all features visible |
| `≤ 1100px` | Tablet Landscape | Single-column stack, centered hero content |
| `≤ 900px` | Tablet Portrait | Hamburger menu, 2-col features, hidden desktop nav |
| `≤ 600px` | Mobile | Full-width cart, stacked buttons, compact sections |
| `≤ 380px` | Small Mobile | Icon-only flavor pills, reduced bottle size |

### Mobile-Specific Features
- Hamburger menu with animated X close, frosted overlay
- Full-width cart drawer (100vw on mobile)
- Stacked hero action buttons
- Single-column checkout form (no split rows)
- Icon-only flavor pills on very small screens
- Custom cursor hidden on touch devices
- `100dvh` used for hero height to handle mobile browser toolbars

---

## 📁 Project Structure

```
raw-burst/
│
├── index.html          # Main HTML — complete single-page app
│
├── css/
│   └── style.css       # 2100+ lines of premium CSS
│                         ├── CSS Custom Properties / Theme System
│                         ├── Mobile Navigation (Hamburger)
│                         ├── Reset & Core Rules
│                         ├── Custom Cursor System
│                         ├── Toast Notifications
│                         ├── Header & Navigation
│                         ├── Hero Section
│                         ├── Bottle Zone & SVG Interactions
│                         ├── Splash Particle System
│                         ├── Juice Flow Simulator
│                         ├── Flavors Bar
│                         ├── Features Cards
│                         ├── Cold Press Science Section
│                         ├── Story Section
│                         ├── Reviews Carousel
│                         ├── Product Shop Section
│                         ├── Cart Drawer
│                         ├── Checkout Modal
│                         ├── Success Overlay
│                         ├── Footer
│                         ├── Scroll Reveal System
│                         ├── Responsive Breakpoints (4 tiers)
│                         └── Cinematic 3D / Bokeh Styles
│
└── js/
    └── app.js          # 1070+ lines of vanilla JavaScript
                          ├── 1. Flavor Data Store & Models
                          ├── 2. Dynamic Flavor Switching Engine
                          ├── 3. LERP-Driven 3D Tilt Engine
                          ├── 4. Physics Particles & Shake System
                          ├── 5. Glassmorphic Cart & localStorage
                          ├── 6. Checkout Modal & Confetti
                          ├── 7. Toast Notification Utilities
                          ├── 8. Science Hotspot Interactions
                          ├── 9. Reviews Interactive Carousel
                          ├── 10. Scroll Reveal & Bokeh Generator
                          └── 11. Hamburger Mobile Navigation
```

---

## 🚀 Getting Started

No build tools, no package manager, no dependencies. Just open and run.

### Option 1 — Open Directly
```bash
# Simply open the file in any browser
open index.html
```

### Option 2 — Local Dev Server (Recommended)
```bash
# Using VS Code Live Server extension
# Right-click index.html → "Open with Live Server"

# Or using Python
python -m http.server 8000
# Visit: http://localhost:8000

# Or using Node.js
npx serve .
# Visit: http://localhost:3000
```

---

## 🔑 Key JavaScript Concepts Used

| Concept | Where Used |
|---------|-----------|
| `CSS Custom Properties` | Runtime theme switching per flavor |
| `requestAnimationFrame` | LERP tilt loop, cursor ring, product shimmer |
| `IntersectionObserver` | Scroll-reveal for all `.reveal` elements |
| `localStorage` | Cart state persistence |
| `SVG DOM manipulation` | Bottle gradient stops, illustrations, flags, labels |
| `Event delegation` | Cart item qty/remove buttons |
| `CSS class toggling` | Active states for drawer, modals, nav, hotspots |
| `Dynamic style injection` | Confetti `@keyframes` via `document.createElement('style')` |
| `setTimeout chaining` | Flavor transition, bottle drop recovery, order processing |
| `LERP algorithm` | Smooth cursor follow and bottle tilt |
| `Particle generation` | DOM-based splash and confetti systems |

---

## ✅ Browser Support

| Browser | Support |
|---------|---------|
| Chrome 90+ | ✅ Full |
| Firefox 88+ | ✅ Full |
| Safari 14+ | ✅ Full (`-webkit-backdrop-filter` prefixed) |
| Edge 90+ | ✅ Full |
| Samsung Internet | ✅ Full |
| Opera | ✅ Full |

> **Note:** Custom cursor is hidden on touch/mobile devices via `@media (hover: none)`.

---

## 👨‍💻 Author

**RAW BURST** — Designed & Developed as a premium front-end showcase project.

- Built with ❤️ using pure HTML, CSS & JavaScript
- Zero frameworks · Zero dependencies · Zero compromises
- Location: Karachi, Pakistan 🇵🇰

---

## 📜 License

This project is open source and available under the [MIT License](LICENSE).

---

<div align="center">

*"Sun-kissed. Cold pressed. No sugar, no preservatives — just liquid gold."*

**RAW BURST © 2026**

</div>