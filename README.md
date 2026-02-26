# Dynamic Product Dashboard (React + Vite)

This project is a simple e-commerce product dashboard built with React. It demonstrates:

- Dynamic rendering of product cards
- Filtering products by availability
- Conditional rendering for empty and non-empty states
- Styling with CSS Modules and Material UI (MUI)
- Automated tests using Jest and React Testing Library

> Note: This folder was scaffolded without running `npm create vite`.  
> On your own machine (with Node and npm installed), you should install the required dependencies before running the app or tests.

## Getting Started

1. **Install dependencies**

   From this folder:

   ```bash
   npm install
   ```

   Then install the libraries used by this project:

   ```bash
   npm install react react-dom
   npm install @mui/material @emotion/react @emotion/styled
   npm install --save-dev vite jest @testing-library/react @testing-library/jest-dom @testing-library/user-event babel-jest @babel/preset-env @babel/preset-react identity-obj-proxy
   ```

2. **Run the dev server**

   ```bash
   npm run dev
   ```

3. **Run tests**

   ```bash
   npm test
   ```

## Project Structure

- `src/data/products.js` — sample product data
- `src/components/ProductCard.jsx` — individual product card UI
- `src/components/ProductDashboard.jsx` — main dashboard with filtering and conditional rendering
- `src/components/ProductDashboard.module.css` — CSS Module for dashboard layout
- `src/App.jsx` — root component mounting the dashboard
- `src/main.jsx` — entry point used by Vite
- `src/setupTests.js` — Jest/RTL setup
- `jest.config.cjs` — Jest configuration
- `babel.config.cjs` — Babel configuration for Jest

