# Build a Persian Clothing E-Commerce Portfolio MVP

Build a complete, polished, frontend-only clothing and footwear e-commerce website as a portfolio project. The website should look and behave like a real, production-quality online store, despite having no backend.

## 1. Technology Stack

Use the following technologies:

- React with Vite
- TypeScript with strict typing
- Tailwind CSS
- React Router DOM
- React Toastify for notifications
- Motion (motion/react) for animations and transitions
- Lucide React for icons
- Local JSON files for initial dummy data
- localStorage for persistent application data
- Context API or Zustand for global state management, depending on which is more appropriate

Do not create a backend, API server, external database, or real payment integration. The entire application must run client-side and be deployable as a static website.

## 2. Language and Localization

The entire website must be in Persian (Farsi).

- Use RTL throughout the application.
- Set the document language to `fa` and direction to `rtl`.
- Use a professional Persian font such as Vazirmatn.
- All buttons, labels, navigation items, notifications, validation messages, empty states, and error messages must be in Persian.
- Format prices in Iranian Toman.
- Display dates using the Persian calendar where appropriate.
- Ensure Persian typography, spacing, and RTL layouts are consistent across all pages.

## 3. UI/UX and Design

Create a premium, modern clothing store with a dark theme.

Design requirements:

- Dark charcoal and near-black backgrounds.
- White and light gray typography.
- Red accents for primary actions, discounts, and important elements.
- Absolutely no purple colors, including purple gradients.
- Strong visual hierarchy.
- Large, high-quality fashion photography.
- Modern product cards.
- Clean typography and generous spacing.
- Subtle borders and shadows.
- Fully responsive across mobile, tablet, and desktop.
- Smooth hover effects and page transitions using Motion.
- Skeleton loading states where appropriate.
- Accessible form controls and keyboard navigation.

Avoid making the website look like a generic AI-generated template. It should have a distinctive visual identity inspired by premium fashion and streetwear brands.

Use animations purposefully. Do not animate every element unnecessarily.

## 4. Portfolio Disclaimer Banner

Add a prominent red banner directly above the main header on every page.

Display the following Persian message:

«این وب‌سایت صرفاً یک پروژه نمونه‌کار است که جهت نمایش امکانات و سهولت استفاده کاربران، بدون نیاز به بک‌اند طراحی شده است.»

The banner must remain readable on mobile devices.

## 5. Header and Navigation

Create a responsive header containing:

- Store logo and brand name
- صفحه اصلی
- فروشگاه
- دسته‌بندی‌ها
- تخفیف‌ها
- درباره ما
- Search functionality
- Shopping cart icon with item count
- Favorites icon
- User account icon
- Mobile navigation menu

When the user is authenticated, the account icon should provide access to the dashboard and logout functionality.

When unauthenticated, it should navigate to the login page.

## 6. Homepage

Build a visually impressive homepage containing:

- Large fashion-oriented hero section with real photography
- Call-to-action buttons
- Featured categories
- New arrivals
- Best-selling products
- Discounted products
- Men's clothing section
- Women's clothing section
- Footwear section
- Promotional banners
- Store benefits, such as shipping and product quality
- Newsletter subscription with simulated functionality
- Complete footer

All homepage product sections must use the actual local product data rather than hardcoded duplicate product cards.

## 7. Product Catalog and Categories

Create at least 40 realistic dummy products distributed across multiple categories.

Categories should include:

- پوشاک مردانه
- پوشاک زنانه
- کفش
- کتانی
- تیشرت
- هودی و سویشرت
- شلوار
- پیراهن
- کت و کاپشن
- اکسسوری

Each product must contain:

- Unique ID
- Slug
- Persian product name
- Persian description
- Category and subcategory
- Brand
- Original price
- Discounted price, if applicable
- Multiple real product images
- Available colors
- Available sizes
- Stock quantity per variant
- Rating
- Review count
- Product specifications
- Featured status
- Best-selling status
- New arrival status

Use realistic prices and product descriptions.

Do not use placeholder image services, colored rectangles, emojis, or AI-generated placeholder graphics instead of product photography.

Download suitable real clothing and footwear photographs from appropriately licensed sources and store them inside the project's public assets directory. Make sure that images match the actual product type and, where possible, the selected color.

The finished website should not depend on external image URLs at runtime. Include image source and attribution information in a separate file where required.

## 8. Shop Page

Create a complete product listing page with:

- Responsive product grid
- Category filtering
- Subcategory filtering
- Price range filtering
- Color filtering
- Size filtering
- Brand filtering
- In-stock filtering
- Discount filtering
- Product search
- Product sorting
- Pagination or load-more functionality
- Active filter indicators
- Clear-all-filters functionality
- Empty results state

Sorting options should include:

- جدیدترین
- پرفروش‌ترین
- ارزان‌ترین
- گران‌ترین
- بیشترین تخفیف
- محبوب‌ترین

Synchronize filters and sorting with URL search parameters so that page refreshes preserve the current filtering state.

On mobile, display filters inside a drawer or modal.

## 9. Product Details Page

Every product must have a dedicated details page.

Include:

- Main product image
- Image gallery with thumbnails
- Image zoom
- Product title
- Brand
- Rating and review count
- Original and discounted prices
- Discount percentage
- Interactive color selection
- Interactive size selection
- Size guide modal
- Stock availability
- Quantity selector
- Add-to-cart button
- Add-to-favorites button
- Product description
- Technical specifications
- Shipping information
- Dummy customer reviews
- Related products
- Recently viewed products

Product availability must depend on the selected size and color.

Prevent users from adding unavailable variants to the cart.

Require the user to select a valid size and color before adding a product to the shopping cart.

Provide appropriate Persian toast notifications.

## 10. Shopping Cart

Implement a fully functional shopping cart.

Users must be able to:

- Add products
- Remove products
- Increase and decrease quantities
- View selected colors and sizes
- View individual product prices
- View total discounts
- View subtotal
- View shipping cost
- View final order amount
- Continue shopping
- Proceed to checkout

Cart items must be distinguished by product ID, size, and color.

Prevent quantities from exceeding available stock.

Persist the shopping cart in localStorage.

Guest users should be able to add products to their cart without logging in, but checkout must require authentication.

## 11. Authentication

Implement simulated phone-number-based OTP authentication without a backend.

Authentication flow:

1. User enters an Iranian mobile phone number.
2. Validate and normalize the phone number.
3. Generate a random six-digit OTP.
4. Display the OTP using React Toastify instead of sending a real SMS.
5. Navigate to the OTP verification step.
6. User enters the verification code.
7. Validate the entered code against the generated OTP.
8. If the phone number belongs to an existing local user, authenticate that user.
9. Otherwise, create a new local user account.
10. Persist the authentication session.
11. Redirect the user to the intended destination.

Additional requirements:

- OTP expiration timer
- Resend OTP functionality
- Countdown before resending
- Incorrect OTP error handling
- Individual OTP input fields
- Automatic focus between input fields
- Support pasting the entire OTP
- Support Persian and English numeric input
- Logout functionality
- Persistent login across page refreshes

Clearly communicate that OTP authentication is simulated for demonstration purposes.

Do not integrate any real SMS provider.

## 12. Protected Routes

Create a reusable `ProtectedRoute` component.

All dashboard routes and the checkout route must always require authentication.

Requirements:

- Unauthenticated users attempting to access protected routes must be redirected to login.
- Preserve the originally requested destination.
- Redirect users back to their intended destination after successful login.
- Prevent protected content from briefly appearing before authentication initialization completes.
- Authenticated users accessing the login page should be redirected appropriately.
- Logging out must immediately revoke access to protected routes.
- Direct URL navigation and page refreshes must respect authentication state.

Authentication is simulated client-side and is intended exclusively for portfolio demonstration.

## 13. User Dashboard

Build a complete responsive user dashboard with sidebar navigation on desktop and appropriate mobile navigation.

Dashboard sections:

### Dashboard Overview — پیشخوان

- Welcome message
- Total order count
- Active orders
- Completed orders
- Total spending
- Recent orders
- Quick access links

### Orders — سفارش‌های من

- Order number
- Order date
- Order status
- Order total
- Purchased products
- Order details button
- Order status filtering

Order statuses:

- در انتظار پردازش
- در حال آماده‌سازی
- ارسال شده
- تحویل داده شده
- لغو شده

Create a dedicated order details page containing purchased products, selected variants, pricing breakdown, shipping address, and an order tracking timeline.

### Payment History — تاریخچه پرداخت‌ها

Display simulated payment records containing:

- Transaction ID
- Related order number
- Transaction date
- Amount
- Payment method
- Payment status

Use only dummy transaction data and simulated checkout records. Do not collect real banking information or integrate payment services.

### Profile — اطلاعات حساب کاربری

Allow users to edit:

- First name
- Last name
- Email
- Phone number display
- Profile avatar (optional)

Persist changes in localStorage.

### Addresses — آدرس‌های من

Allow users to:

- Add addresses
- Edit addresses
- Delete addresses
- Set a default address

Address fields:

- Receiver name
- Phone number
- Province
- City
- Postal code
- Complete address
- Building number
- Unit number

### Favorites — علاقه‌مندی‌ها

Display all saved products and allow users to remove products or navigate to their details pages.

### Logout — خروج از حساب

Provide a confirmation dialog before logging out.

## 14. Checkout

Implement a simulated checkout experience without real payments.

Checkout steps:

1. Select or add a shipping address.
2. Select a shipping method.
3. Review the order.
4. Confirm the simulated purchase.

Display a clear notice that no actual payment will take place.

Upon confirmation:

- Create a new order in localStorage.
- Generate a unique order number.
- Store a snapshot of purchased products and their prices.
- Generate a simulated payment record.
- Update local inventory.
- Associate the order with the authenticated user.
- Clear the shopping cart.
- Display a success notification.
- Navigate to an order confirmation page.

The newly created order and transaction must immediately appear in the user's dashboard.

Do not request bank card numbers, CVV2, banking passwords, or other sensitive payment information.

## 15. Dummy Data and Local Persistence

Use JSON files as the initial source of truth for seed data.

Suggested structure:

- `src/data/products.json`
- `src/data/categories.json`
- `src/data/users.json`
- `src/data/orders.json`
- `src/data/payments.json`
- `src/data/reviews.json`

On the first application launch, initialize localStorage from the seed data.

After initialization, use localStorage for mutable application state.

Persist:

- User accounts
- Authentication sessions
- Shopping cart
- Orders
- Simulated payments
- Favorites
- User profiles
- Shipping addresses
- Product inventory
- Recently viewed products

Do not overwrite existing user data on every page refresh.

Create a centralized, typed storage service rather than directly accessing localStorage throughout individual components.

Include a storage schema version and handle malformed or missing localStorage data gracefully.

User-specific data must be separated by user ID so switching accounts does not display another user's orders, favorites, addresses, or payment history.

Include a preconfigured demo account with realistic previous orders, payment records, favorites, and addresses so portfolio visitors can explore the dashboard immediately.

Provide a visible demo login option alongside the normal OTP authentication flow.

Provide a clearly labeled reset-demo-data action with confirmation.

## 16. Additional Pages

Implement the following pages:

- Homepage
- Shop
- Category page
- Product details
- Search results
- Shopping cart
- Checkout
- Order confirmation
- Login and OTP verification
- User dashboard
- Order history
- Order details
- Payment history
- Profile
- Addresses
- Favorites
- About us
- Contact us
- Custom 404 page

Contact forms and newsletter subscriptions should have realistic simulated submission behavior.

Do not create navigation links that lead to unfinished pages.

## 17. Footer

Create a professional Persian footer containing:

- Store description
- Quick links
- Product categories
- Customer support links
- Social media icons
- Portfolio disclaimer
- Developer credit

The developer credit must contain the exact English name:

**Parsa Dokht Mohammadi**

Display:

«طراحی و توسعه توسط Parsa Dokht Mohammadi»

The developer's name must link to:

https://github.com/ParsaDokhtMohammadi

Open the GitHub link in a new tab.

## 18. Project Architecture

Use a clean, scalable, feature-oriented architecture.

Suggested directory structure:

```text
src/
├── assets/
├── components/
│   ├── ui/
│   ├── layout/
│   ├── products/
│   └── shared/
├── features/
│   ├── auth/
│   ├── products/
│   ├── cart/
│   ├── checkout/
│   ├── dashboard/
│   ├── favorites/
│   └── orders/
├── pages/
├── layouts/
├── routes/
├── hooks/
├── stores/
├── services/
├── data/
├── types/
├── utils/
├── App.tsx
└── main.tsx

public/
├── images/
└── fonts/
```

Create reusable components for product cards, buttons, inputs, modals, drawers, badges, confirmation dialogs, empty states, pagination, and form controls.

Keep business logic separate from presentation components.

Use proper TypeScript interfaces and avoid unnecessary `any` types.

Avoid excessive abstraction, unnecessary dependencies, and overly complicated architecture for an MVP.

## 19. Performance and Quality

- Lazy-load routes where appropriate.
- Lazy-load below-the-fold images.
- Optimize and compress local product images.
- Prevent unnecessary re-renders.
- Use semantic HTML.
- Include accessible labels and visible focus indicators.
- Respect reduced-motion preferences.
- Prevent horizontal overflow on mobile.
- Implement error boundaries.
- Add meaningful page titles and metadata.
- Include a custom favicon.
- Configure routing for static hosting and direct navigation.
- Ensure there are no TypeScript errors, broken imports, console errors, or missing assets.

## 20. Final Implementation Instructions

Do not just provide a plan, explanation, or example components. Implement the entire working application in the project directory.

Start by inspecting the existing repository. If it is empty, initialize the project using Vite with React and TypeScript.

If existing code is present, preserve unrelated working functionality.

Install the required dependencies and implement the application end-to-end.

Prioritize visual quality and functional completeness over unnecessary complexity.

Do not leave TODO comments, incomplete pages, non-functional buttons, placeholder implementations, or broken navigation.

Before finishing, verify:

- Registration and OTP login
- Demo account login
- Logout
- Protected routes
- Product filtering and searching
- Product variant selection
- Cart management
- Favorites
- Simulated checkout
- Order creation
- Inventory updates
- Payment history
- User profile editing
- Address management
- Account-specific data isolation
- Persistence across page refreshes
- Mobile responsiveness
- RTL consistency
- Local image availability

Run the production build, TypeScript checks, and linting. Fix all discovered errors.

Create a professional README containing setup instructions, technology stack, project features, architecture overview, demo account instructions, screenshots if available, and an explanation of the simulated authentication and local persistence.

The final result should be a visually impressive, fully functional Persian fashion e-commerce portfolio project that demonstrates strong frontend development, state management, authentication flows, application architecture, and UI/UX skills.

Make reasonable implementation decisions independently. Do not stop after scaffolding or ask for approval between implementation stages.