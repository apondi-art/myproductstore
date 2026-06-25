# QuinterShop 🛒

A simple product listing page built with React as part of a Web Development bootcamp assignment.

## Features

- Reusable `ProductCard` component rendered with different props
- "Add to Cart" button with click counter per card
- "Remove" button that decreases the count (never below 0)
- "Out of Stock" label for unavailable products
- Live total cart count displayed in the header (lifted state)
- Responsive 2×2 product grid layout

## Components

| Component | Props |
|---|---|
| `PageHeader` | `storeName`, `tagline`, `totalCartCount` |
| `ProductCard` | `name`, `price`, `category`, `inStock`, `cartCount`, `onAdd`, `onRemove` |
| `PageFooter` | `footerText` |

## Concepts Covered

- **Props** — passing data from parent to child components
- **useState** — tracking cart counts per product
- **Lifting state up** — managing all cart counts in `App` and passing them down
- **Conditional rendering** — ternary operator and `&&` shorthand
- **Reusable components** — one component used four times with different data

## Tech Stack

- React 18
- Vite
- CSS (Grid layout)

## Getting Started

```bash
npm install
npm run dev
```

## Assignment

React.js Assignment 2 — Props · useState · Reusable Components  
Course: Web Development with React
