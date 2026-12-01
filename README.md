# ChopNow 🍽️

**Good food. Right on time.**

ChopNow is a responsive food-ordering demo built with React and Vite. Browse restaurant menus, customize meals, manage a cart, and follow a simulated order from checkout to delivery.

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

## Tech stack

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

## Try the demo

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

## Resources and credits

Food and restaurant photographs are sourced from [Unsplash](https://unsplash.com/). Thank you to the photographers and contributors whose work is used in this demonstration.

The image URLs used in the application, including the hero background photograph in `src/index.css`, can be found in [`src/data/foods.js`](src/data/foods.js) and [`src/data/restaurants.js`](src/data/restaurants.js), as well as [`src/index.css`](src/index.css). Individual photographer names have not been verified, so no photographer-specific attribution is claimed here.

Images remain the property of their respective creators and are subject to the [Unsplash License](https://unsplash.com/license). Attribution is appreciated under that license.

- **Typography:** [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans), loaded through [Google Fonts](https://fonts.google.com/) in `index.html` and `src/index.css`.
- **Icons:** [Lucide](https://lucide.dev/) through the `lucide-react` package.
- **UI framework and build tooling:** [React](https://react.dev/), [React Router](https://reactrouter.com/), and [Vite](https://vite.dev/).
- **Hosting and source control:** [Vercel](https://vercel.com/) and [GitHub](https://github.com/).

## Development process

ChopNow was developed through an iterative workflow involving requirements planning, component-based implementation, interface refinement, and deployment.

The development workflow incorporated **Mokel R1** for repository-level implementation and file management, alongside GitHub for version control and Vercel for deployment.

