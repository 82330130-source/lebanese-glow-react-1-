# Lebanese Glow – Skincare E-Commerce (Phase 2)

**CSCI390: Web Programming**  
Aya Abbes Mazloum & Zahra Ali Mazloum  
Lebanese University – Faculty of Information and Documentation

---

## What is this project?

This is the second phase of our Lebanese Glow skincare website. In phase 1 we built it using plain HTML, CSS and Bootstrap. For phase 2 we migrated everything to React and added actual functionality like a working cart, search, and filters.

The idea behind the project is a local Lebanese skincare brand (Lebanese Glow) that sells natural products made from Lebanese ingredients like cedar oil, rose water and olive oil. We wanted the website to feel like a real e-commerce store, not just a static page.

---

## Pages

- **Home** – landing page with featured products and testimonials  
- **Products** – full product catalog (search + filter + sort + add to cart)  
- **Services** – spa treatments with a booking form  
- **About** – brand story, timeline, team  
- **Contact** – contact forms + FAQ

---

## Features we added in Phase 2

**Search** – you can search by product name or description, results update live as you type

**Filter** – filter by category (Serums, Creams, Masks etc.) and by price range

**Sort** – sort products by price low to high, high to low, or alphabetically

**Cart** – add/remove products, change quantity, total updates automatically. The cart saves to localStorage so it doesn't reset when you refresh

**Booking form** – on the services page you can fill out an appointment form, it shows a confirmation message on submit

**Toast notification** – small popup appears when you add something to cart

---

## Tech stack

| What | Why |
|------|-----|
| React 18 | component-based UI, easier to manage state |
| React Router v6 | navigation between pages without full reload |
| Context API | share cart data across all components |
| localStorage | persist cart between sessions |
| Bootstrap 5 | responsive layout and base styling |
| Bootstrap Icons | icons throughout the UI |

---

## How to run it locally

You need Node.js installed (v16 or higher).

```bash
git clone https://github.com/YOUR_USERNAME/lebanese-glow.git
cd lebanese-glow
npm install
npm start
```

Opens on `http://localhost:3000`

---

## Deployment

We used **Netlify** for hosting. To deploy:

1. Push code to GitHub
2. Connect repo to Netlify
3. Set build command: `npm run build`
4. Set publish directory: `build`

Or with Vercel it's the same process, just connect the repo and it handles the rest.

---

## Project structure

```
src/
├── components/       # Navbar, Footer, Cart panel, Toast
├── context/          # CartContext (state + localStorage logic)
├── data/             # products list
├── pages/            # one file per page
├── App.jsx
└── index.js
```

---

## Notes

We used HashRouter instead of BrowserRouter so routing works correctly on static hosts like Netlify without needing server-side config.

The cart uses useContext + useReducer pattern so any component can access or update it without prop drilling.

---

*© 2026 Lebanese Glow — Made in Beirut*
