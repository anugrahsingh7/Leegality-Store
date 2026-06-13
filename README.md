# Leegality Store - E-Commerce Product Listing App

A modern, responsive e-commerce product listing application built with Next.js, React, and Tailwind CSS.

## Features

- Product grid with pagination (9 products per page)
- Multiple filter options:
  - Category filter
  - Price range filter (min/max)
  - Brand filter (multi-select)
- Sorting: Featured, Price (low-high), Price (high-low), Rating
- Product detail page with:
  - Image gallery with zoom on hover
  - Add to Cart / Buy Now functionality (UI only, no backend)
  - Product details (brand, category, stock, SKU, weight, dimensions, warranty, shipping, return policy)
  - Customer reviews
  - Share product link
- Filter state persistence using localStorage
- Responsive design (mobile, tablet, desktop)
- Mobile sidebar for filters
- Loading skeletons for better UX
- Error handling

## Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- npm package manager

### Installation

1. Navigate to the project directory:

```bash
cd myapp
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and visit [http://localhost:3000](http://localhost:3000)

### Production Build

To create and run a production build:

```bash
npm run build
npm start
```

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **UI Library**: React 19.2.4
- **Styling**: Tailwind CSS 4
- **HTTP Client**: Axios 1.17.0
- **Image Optimization**: Next.js Image component

## Project Structure

```
myapp/
├── public/              # Static assets
├── src/
│   ├── app/
│   │   ├── product/
│   │   │   └── [productId]/
│   │   │       └── [slug]/
│   │   │           └── page.js  # Product detail page
│   │   ├── globals.css          # Global styles
│   │   ├── layout.js            # Root layout
│   │   └── page.js              # Home page (product listing)
│   └── components/
│       ├── BrandFilter.jsx      # Brand filter component
│       ├── CategoryFilter.jsx   # Category filter component
│       ├── FilterSidebar.jsx    # Filter sidebar (mobile/desktop)
│       ├── Navbar.jsx           # Navigation bar
│       ├── Pagination.jsx       # Pagination component
│       ├── PriceRangeFilter.jsx # Price range filter component
│       ├── ProductCard.jsx      # Individual product card
│       ├── ProductGrid.jsx      # Product grid container
│       └── ProductLoader.jsx    # Loading skeleton for products
├── .gitignore
├── jsconfig.json
├── next.config.mjs
├── package.json
├── package-lock.json
├── postcss.config.mjs
└── README.md
```

## Assumptions Made

1. **Data Source**: Uses the free public API from [dummyjson.com](https://dummyjson.com) for product data
2. **Pagination**: 9 products per page
3. **Local Storage**: Filter preferences are persisted in localStorage under the key `ecommerce_filters`
4. **Responsive**: Filter sidebar is hidden on mobile and accessible via a button, always visible on desktop
5. **Discount Calculation**: Original price is calculated from the discounted price and discount percentage
6. **Cart Functionality**: Add to Cart and Buy Now buttons are UI-only, no actual backend integration
7. **Image Hosting**: Product images are hosted on `cdn.dummyjson.com`, `images.unsplash.com`, and other `dummyjson.com` subdomains

## Architectural Decisions

### Next.js App Router
- Uses modern App Router with file-based routing
- Dynamic route for product pages: `/product/[productId]/[slug]`

### Client-Side Rendering
- Main product listing and product detail pages use `"use client"` directive for interactivity
- State management done with React Hooks (useState, useEffect, useCallback)
- No external state management library (Zustand, Redux, etc.)

### Component Architecture
- **Single Responsibility Principle**: Each component has one specific job
- **Reusable Components**: Filters, product card, pagination are all reusable
- **Props Drilling**: Used for passing state from parent to child components (acceptable for this scale)

### Styling
- **Tailwind CSS**: Utility-first approach for all styling
- **Custom Keyframes**: Added `shimmer` animation for loading skeletons
- **Responsive Breakpoints**: Uses Tailwind's responsive classes (sm, lg)

### Image Optimization
- Uses Next.js Image component with configured remote patterns
- Proper `sizes` attribute for responsive images
- `priority` loading for main product images

## Improvements If Given More Time

### Performance
- Implement Server-Side Rendering (SSR) or Static Site Generation (SSG) for product pages
- Add caching for API responses
- Implement virtual scrolling for large product lists
- Add lazy loading for product images below the fold

### Features
- **Search**: Make the search bar functional (currently just UI)
- **Cart Persistence**: Save cart items to localStorage or backend
- **Wishlist**: Add wishlist functionality
- **User Authentication**: Add login/signup
- **Checkout**: Implement actual checkout flow
- **Related Products**: Show related products on product detail page
- **Review Form**: Allow users to submit reviews

### Code Quality
- **TypeScript**: Migrate from JavaScript to TypeScript for better type safety
- **Testing**: Add unit tests with Jest/React Testing Library, E2E tests with Playwright
- **Error Boundaries**: Add React error boundaries for better error handling
- **Custom Hooks**: Extract logic into custom hooks (useProducts, useFilters, etc.)
- **ESLint/Prettier**: Add proper linting and formatting configuration
- **Environment Variables**: Use environment variables for API base URL

### UI/UX
- **Dark Mode**: Add dark mode support
- **Accessibility**: Improve ARIA labels and keyboard navigation
- **Toast Notifications**: Add better notification system (instead of alerts)
- **Smooth Transitions**: Add more micro-interactions
- **Breadcrumbs**: Add breadcrumb navigation

### DevOps
- **CI/CD**: Set up GitHub Actions or similar for automated testing and deployment
- **Monitoring**: Add error tracking (Sentry) and performance monitoring
- **Analytics**: Add basic analytics for user interactions
