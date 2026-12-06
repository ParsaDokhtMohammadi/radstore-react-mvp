# Rad Store | راد استور

A Persian, RTL streetwear storefront built with React, Vite and strict TypeScript. The catalog contains 42 products with local photography, color and size variants, and stock tracked per variant. Checkout, authentication and the customer dashboard run entirely in the browser.

![Rad Store homepage](docs/storefront.jpg)

## Run locally

Use Node.js 24 and pnpm 10.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the local address printed by Vite. Run `pnpm build` to generate the static site in `dist/`, and `pnpm preview` to inspect the production build. Deploy `dist/` at the origin root. Configure the static host to serve `index.html` for application routes. The included `_redirects` file provides the rewrite on compatible hosts.

## Explore the demo

1. Open the account icon and choose **ورود با حساب نمایشی** to enter a seeded account with previous orders, payment records, favorites and an address.
2. Select a product, color and size, then add it to the cart. Guest carts survive login and page refreshes.
3. At checkout, choose a saved address or enter a recipient, mobile number, province, city, postal code, street address, building and optional unit. Select delivery and either **اسنپ‌پی** or **ترب‌پی**.
4. Review the order and confirm the simulated purchase. The confirmation, order history and payment history show the selected method and saved transaction. Stock updates and the cart clears in the same local write.

![Checkout with payment options](docs/checkout.jpg)

For an independent account, enter an Iranian mobile number on the login screen. The six-digit code appears in a toast, expires after two minutes and can be requested again after 30 seconds. The inputs accept Persian and Latin digits, typing and paste. Successful login restores the originally requested protected route.

The demo sends no SMS, processes no payments, and places no real orders. The provider logos identify simulated choices. Accounts and OTPs are suitable for a portfolio demonstration only. Use fictitious contact details when exploring the forms.

## Features

- RTL layouts with a local Vazirmatn variable font, responsive navigation and mobile filter dialogs.
- Search, URL-backed filters, six sort modes and incremental product loading.
- Product galleries, zoom, size guides, stock-aware quantities, favorites and recent history.
- Shipping estimates, two simulated payment methods and immutable order snapshots.
- Account overview, status-filtered orders, tracking, transaction history, profile editing and address management.
- Simulated contact and newsletter forms, Persian calendar dates and Toman pricing.

## Architecture and persistence

| Location                                             | Responsibility                                                                                        |
| ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `src/data/`                                          | Catalog, customer reviews and demo account seed                                                       |
| `src/types/`                                         | Product model                                                                                         |
| `src/services/store.ts`                              | Typed Zustand store, seed initialization, cart and inventory rules, order commits and browser storage |
| `src/components/`                                    | Navigation, protected route, forms, dialogs, product cards and shared layouts                         |
| `src/pages/`                                         | Storefront, catalog, details, login, cart, checkout and dashboard                                     |
| `public/images/`, `public/payment/`, `public/fonts/` | Optimized photos, payment marks and typeface served locally                                           |
| `tests/`                                             | Playwright browser checks                                                                             |

The store initializes the versioned `rad.store.v1` localStorage record on first use and recovers from malformed data. Orders carry a user ID, shipping address snapshot, selected variants, unit prices, shipping charge, payment method and simulated transaction ID. Favorites, addresses and browsing history are scoped to their owner. The shopping bag belongs to the browser. Tabs receive storage updates, and checkout uses a browser lock when available.

The demo dashboard includes a confirmed **بازنشانی داده‌های نمایشی** action. It resets all store data in this browser to the original seed and signs out the current session.

## Quality checks

```sh
pnpm typecheck
pnpm lint
pnpm build
pnpm exec playwright install chromium
pnpm test:e2e
```

The browser tests start Vite automatically or reuse the local server on port 5173. To use an installed Microsoft Edge browser, set `BROWSER_CHANNEL=msedge`. Tests exercise OTP registration, expiration and resend, demo login, route protection, stock limits, address and profile edits, checkout, inventory updates, account isolation, persistence, mobile filters and RTL layout.

The interface uses Tailwind CSS, React Router DOM, Zustand, Motion, Lucide React and React Toastify. Photo sources appear in [IMAGE-CREDITS.md](IMAGE-CREDITS.md). Provider marks and font attribution appear in [SOURCES.md](public/payment/SOURCES.md).

طراحی و توسعه توسط [Parsa Dokht Mohammadi](https://github.com/ParsaDokhtMohammadi)
