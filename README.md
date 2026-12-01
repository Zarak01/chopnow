# ChopNow 🍽️

**Good food. Right on time.**

ChopNow is a responsive **food-ordering demonstration application** built with React, JavaScript, CSS, and Vite. It demonstrates how a multi-page interface can be organized into reusable components, with client-side routing and shared shopping-cart state.

**Live demo:** https://chopnow-kohl.vercel.app

## Features

- Browse six fictional restaurants and 30 menu items
- Search, filter by category, and sort available food
- Customize dishes with optional extras and special instructions
- Add items to a cart, adjust quantities, and view calculated totals and delivery fees
- Complete a **simulated** checkout using demo payment options
- View local order history and a simulated five-stage order-tracking interface
- Keep cart and order data in browser `localStorage`
- Use a responsive layout for different screen sizes

## Technologies and their roles

| Technology | Purpose |
| --- | --- |
| HTML | Entry document (`index.html`) and semantic markup rendered by components |
| CSS | Styling and responsive layouts in `src/index.css` |
| JavaScript / JSX | Components, events, application logic, and dynamic interface markup |
| React | Reusable UI components and state-driven rendering |
| React Router | Navigation between application pages |
| React Context | Shared cart and order state |
| Vite | Local development server and production bundling |
| Lucide React | Interface icons |
| Browser localStorage | Client-side persistence for this demo |

## Project structure

```text
chopnow/
├── index.html             # HTML entry point
├── package.json           # Dependencies and npm scripts
├── vite.config.js         # Vite configuration
├── vercel.json            # Deployment routing configuration
├── src/
│   ├── main.jsx           # React application entry
│   ├── App.jsx            # Application shell and routes
│   ├── index.css          # Global styles and responsive rules
│   ├── components/        # Reusable UI components
│   ├── pages/             # Route-level screens
│   ├── context/           # Shared cart/order state
│   ├── data/              # Demo restaurant and menu data
│   └── utils/             # Supporting helper functions
└── README.md
```

### How the application works

1. `index.html` provides the root element where React mounts the interface.
2. `src/main.jsx` initializes the React application.
3. `src/App.jsx` defines the application shell and page navigation.
4. Files in `src/pages/` represent complete screens; files in `src/components/` provide reusable UI elements.
5. `src/context/` maintains shared cart and order information so multiple screens can access it.
6. `src/data/` provides fictional restaurant and menu content.

## Run locally

Install **Node.js** (which includes npm) and Git, then run:

```bash
git clone https://github.com/Zarak01/chopnow.git
cd chopnow
npm install
npm run dev
```

Open the local address printed by Vite (typically `http://localhost:5173`).

To build the production bundle:

```bash
npm run build
npm run preview
```

The build output is generated in `dist/`. Opening the source `index.html` directly with `file://` is not the supported way to run this Vite application.

## Suggested evaluation walkthrough

1. Open the home page and explore the restaurant listings.
2. Use search, category filters, and sorting.
3. Open a food item and select extras.
4. Add it to the cart, change its quantity, and inspect the total.
5. Complete the demo checkout.
6. Review the order history and tracking interface.
7. Refresh the page to observe localStorage persistence.
8. Test the layout at desktop and mobile viewport sizes.

## Scope and limitations

This project is a **demonstration**, not an operational delivery service. Restaurants and menu items are fictional. Checkout does **not** charge a card or contact a payment gateway. Order tracking is simulated; no actual restaurant order or delivery occurs. There is no production backend, user authentication, or shared database. Local data belongs to the browser/device used. Food images are loaded from Unsplash and require internet connectivity.

## Development process

This application was developed with **AI-assisted coding support**, including Mokel R1, with human-directed requirements and review. AI assistance is acknowledged here for transparency; this README does not claim that every line was manually authored. Reviewers can inspect the repository's source and commit history. The application should be evaluated against the internship's stated requirements and the submitter's demonstrated understanding of its implementation.
