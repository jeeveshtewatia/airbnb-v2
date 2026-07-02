# Airbnb V2 - Product Audit & Implementation

This repository contains the "Version 2" implementation of the Airbnb search experience, designed to showcase product thinking, UI/UX judgment, and scalable frontend engineering practices.

## 📁 Project Structure
The application follows a clean, feature-driven folder organization using the Next.js App Router:
- **`app/`**: Next.js routing, layouts, and global CSS. Includes the root layout and the main `/search` route.
- **`components/`**: UI components organized by domain:
  - `layout/`: Global structure (`Header`, `Footer`, `SkipLink`).
  - `discovery/`: Landing page components for initial exploration (`DiscoveryHome`).
  - `search/`: Interactive filter components (`FilterBar`, `CategoryTabs`, `FilterSheet`).
  - `listings/`: Reusable listing grid and cards (`ListingGrid`, `ListingCard`, `ListingCardSkeleton`).
  - `map/`: Mapbox GL integration and custom markers (`MapView`, `PriceBubble`).
  - `theme/`: Dark mode context provider (`ThemeProvider`).
- **`lib/`**: Utilities, strictly typed TypeScript interfaces (`types.ts`), and mock data.
- **`store/`**: Global state management using Zustand (`searchStore.ts`).
- **`hooks/`**: Custom React hooks (e.g., `useMediaQuery`).

## ♻️ Reusable Components
- **`ListingCard`**: The core UI unit representing a property. It handles its own image carousel state, loading skeleton, bookmarking (heart) animation, and dynamic badge rendering. By making it self-contained, it can be dropped into any grid or slider (used in both Search Results and Discovery Mode).
- **`ListingGrid`**: A flexible grid wrapper that dynamically adjusts its column count based on viewport size and whether the map panel is currently visible.
- **`PriceBubble`**: A custom, interactive map marker component. It acts as an independent widget that receives hover states from the parent to highlight itself on the map.

## 🛠 Engineering Decisions
1. **Global State Management (Zustand)**: Used Zustand over React Context to avoid unnecessary re-renders during rapid filter changes. The map, header, and filter sheet all read and write to the same `searchStore` effortlessly.
2. **CSS Variables & Theming**: Implemented a robust Dark Mode using native CSS variables injected into Tailwind v4. Instead of applying `dark:bg-...` on every element, the base neutral palette automatically inverts, drastically reducing code duplication and keeping components clean.
3. **Decoupled Hover States**: Deliberately avoided a bi-directional hover sync between listing cards and map pins. A card hover *only* highlights the map pin, while a map pin hover adds a heavy outline to the card. This prevents visual feedback loops and UI jitter.
4. **Hydration Safety**: Addressed React hydration errors by carefully avoiding nested `<button>` tags in complex interactive areas (like the unified search bar).

## ⚖️ Trade-offs
- **Mock Data vs API**: The data is currently mocked (`mock-data.ts`) entirely on the client. In a real production app, filtering would be pushed to the server/database layer via Server Actions or API routes, and paginated. We kept it client-side here to focus purely on the frontend UI/UX responsiveness and state management.
- **Map Implementation**: We mocked the map UI using a static map image background with absolutely positioned coordinate markers. Implementing an actual Mapbox GL or Google Maps instance requires API keys and complex WebGL rendering, which was out of scope for this UI/UX-focused assessment.

## 🚀 Future Improvements
If given another week to work on this page, I would focus on:
1. **Virtualization**: Implement `react-window` or `react-virtuoso` for the `ListingGrid` to handle rendering thousands of listings without degrading DOM performance.
2. **Advanced Map Clustering**: Integrate `supercluster` to group overlapping map pins when zoomed out, breaking them apart dynamically as the user zooms in.
3. **URL Search Params**: Sync the Zustand store state with the URL query parameters (e.g., `?location=Gurugram&min_price=1000`) so that specific search configurations can be bookmarked and shared.
4. **End-to-End Testing**: Add Playwright to simulate user journeys (searching, filtering, toggling the map) to ensure critical paths don't break during future refactors.

## ♿ Accessibility (a11y)
- **Semantic HTML**: Utilized `<main>`, `<header>`, `<article>`, and `<aside>` to provide clear landmarks for screen readers.
- **Keyboard Navigation**: Implemented a "Skip to main content" link (`SkipLink`), added `tabIndex` correctly, and ensured all interactive buttons capture `onKeyDown` (`Enter`/`Space`) events.
- **Focus Rings**: Standardized visible focus states (`focus-visible:outline-2 focus-visible:outline-[#FF385C]`) across all interactive elements for users relying on keyboard navigation.
- **Screen Readers**: Used `aria-label`, `aria-hidden` (for decorative SVGs), and `aria-expanded` (for dropdowns).

## ⚡ Performance
- **Image Optimization**: Used `next/image` with proper `sizes` attributes for responsive loading.
- **Perceived Performance**: Built highly realistic CSS skeleton loaders (`ListingCardSkeleton`) that mimic the actual component dimensions, reducing Cumulative Layout Shift (CLS) during artificial loading states.
