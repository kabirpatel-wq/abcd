# Velvet Cocoa – Application Architecture

## Overview
Velvet Cocoa is a **static e‑commerce** site built with **HTML5, modern CSS, and vanilla JavaScript**. The site delivers a luxurious chocolate shopping experience without the need for a backend server or database. All product data is stored in a local JSON file or fetched from a public CDN, and user interactions (cart, filters, form validation, toasts) are managed entirely on the client side.

## Technology Stack
- **HTML5** – Semantic markup for structure.
- **CSS3 (Flexbox/Grid, Custom Properties)** – Responsive layout, theme colors, and subtle animations.
- **Vanilla JavaScript (ES6+)** – State management, event handling, localStorage persistence for cart, form validation, and toast notifications.
- **LocalStorage** – Persist cart contents across page reloads.
- **JSON** – Product catalog and configuration.

## File Structure
```
├── index.html
├── styles.css
├── app.js
├── data
│   └── products.json
├── docs
│   ├── requirements.md
│   └── architecture.md
└── planning
    └── tasks.json
```

## Key Components
- **Navbar** – Responsive navigation with mobile toggle.
- **Hero** – Full‑width banner with call‑to‑action.
- **CardsGrid** – Product cards with filter tabs for chocolate types.
- **Modal** – For detailed product view (optional).
- **CartDrawer** – Slide‑over drawer showing cart items and checkout button.
- **Footer** – Contact info, social links, and quick links.

## Features Implementation
1. **Responsive Navigation** – CSS media queries + JS toggle for mobile menu.
2. **Filter Tabs** – JS filters `products.json` and re‑renders `CardsGrid`.
3. **Cart Drawer** – JS manages cart state, updates UI, and persists to localStorage.
4. **Form Validation** – Native HTML5 validation + custom JS for enhanced UX.
5. **Toast Notifications** – Simple JS component that shows brief messages for cart actions.

## Rationale
- **No Backend** – Eliminates hosting costs and simplifies deployment.
- **No Database** – Product data is static; user cart is stored locally.
- **Scalability** – Adding new products only requires updating `products.json`.
- **Performance** – Static assets are served with CDN caching, ensuring fast load times.

## Future Enhancements
- **Service Worker** – Add offline support.
- **SSR with static site generator** – For SEO improvements.
- **Analytics** – Integrate Google Analytics or Plausible.

---

*Prepared by the Lead Systems Architect at ForgeAI.*