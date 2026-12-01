# ChopNow 🍽️

**Good food. Right on time.**

ChopNow is a responsive food delivery demo built with React and Vite. Browse restaurants, explore menus, customize dishes, manage your cart, place simulated orders, and track their progress.

## Features

- Six fictional restaurants and 30 menu items
- Search, category filters, and sorting
- Dish customization with optional extras and instructions
- Shopping cart with quantities, delivery fees, and totals
- Responsive checkout form with simulated payment choices
- Demo order history and five-stage order tracking
- Cart and order persistence using browser LocalStorage
- Mobile-friendly layout

## Technology

React, Vite, JavaScript, React Router, Lucide React, and CSS.

## Run locally

1. Install Node.js and npm.
2. Clone this repository and open its folder.
3. Run `npm install`.
4. Run `npm run dev` and open the URL shown by Vite.
5. Run `npm run build` to check the production build.

## Important notes

This is a **demonstration project**, not a real food delivery service. No actual payments, restaurant orders, or deliveries take place. Order status changes are simulated, and data is stored locally in your browser. Food photography is loaded from Unsplash and requires an internet connection.

## Project structure

- `src/components/` — reusable interface components
- `src/pages/` — home, restaurant, checkout, orders, and tracking pages
- `src/context/` — cart and order state
- `src/data/` — restaurant and food catalogue
- `src/utils/` — formatting and storage helpers
- `src/index.css` — responsive design system
