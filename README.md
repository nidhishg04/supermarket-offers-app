# Supermarket Offers Mobile Application

A React Native (Expo) mobile application built for the **Mobile App Developer - Technical Screening Assignment** that allows users to browse, search, filter, and inspect supermarket discounts.

## 1. Full Approach to Build This App
1. **Data Modeling & Mock API Layer (`src/data/offers.json`, `src/services/offerService.js`):** Created 12 realistic grocery offers across 4 supermarkets (`SuperMart`, `FreshGrocer`, `GreenBasket`, `ValueMart`) and 4 categories (`Beverages`, `Dairy`, `Fruits`, `Vegetables`), wrapped in an async service simulating network delay and error states.
2. **Pure Filtering & Formatting Utilities (`src/utils/filterOffers.js`):** Separated case-insensitive product search, supermarket filtering, category filtering, and currency formatting from UI rendering.
3. **Reusable UI Components (`src/components/`):** Built modular components (`OfferCard`, `SupermarketBadge`, `SearchAndFilterBar`, `StateViews`) with image error fallbacks and clear discount badges.
4. **Screen Flows & Responsive Layout (`src/screens/`):** Implemented the **Offers Listing Screen** (adaptive 1-column mobile / 2-column wide layout) and **Offer Details Screen** with smooth state-preserved back navigation.
5. **UX States & Verification (`App.js`):** Added dedicated loading, empty-filter reset, and error/retry states (including a "Test Error" trigger in the header for easy evaluation).

## 2. Architecture & Key Technical Decisions
- **Layered Separation of Concerns:**
  - `src/data/` & `src/services/`: Data source and async fetch abstraction (`fetchOffers`), making it trivial to swap local JSON for a live REST API.
  - `src/utils/`: Pure, deterministic business logic (`filterOffers`, `extractFilterOptions`).
  - `src/components/` & `src/screens/`: Declarative presentation components decoupled from data fetching.
- **Immutable Source State + Memoized Derived Lists:** `offers` remains untouched while `filteredOffers` is derived via `useMemo`, ensuring instant, non-destructive filter changes.
- **Explicit State Machine (`loading`, `error`, `empty`, `data`):** Prevents overlapping UI states and guarantees clear recovery paths (`Retry` and `Reset All Filters`).

## 3. Assumptions & Limitations
- **Assumptions:**
  - Prices are in USD (`$`) with `discountedPrice <= originalPrice` and valid `YYYY-MM-DD` date strings.
  - Read-only offer discovery meets the assignment scope without user login or cart checkout.
- **Limitations:**
  - Uses local mock JSON with simulated latency rather than a live backend API or server-side pagination.
  - Product images load from external URLs (handled gracefully via an image fallback box when offline).

## Running Locally
```powershell
npm install
npx expo start
```
