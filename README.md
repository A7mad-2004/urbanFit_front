# UrbanFit — Frontend

UrbanFit is an online clothing store built as a graduation project. Customers browse products, add them to a cart, apply discount coupons, and place orders. Admins follow the store from a dashboard.

This repository is the **frontend**: an Arabic, right-to-left (RTL) web app built with Next.js. All the data comes from the Laravel backend through its JSON API.

| Part | Tech | Repository |
|---|---|---|
| **Frontend** (this repo) | Next.js 16 + React 19 + TypeScript | [A7mad-2004/urbanFit_front2](https://github.com/A7mad-2004/urbanFit_front2) |
| **Backend** | Laravel 12, REST API | [A7mad-2004/urbanFit](https://github.com/A7mad-2004/urbanFit) |

Deployed on Vercel: [urbanfit-frontt.vercel.app](https://urbanfit-frontt.vercel.app)

---

## Architecture

```
┌──────────────────────────────┐      HTTP + cookie "token"      ┌──────────────────────────────┐
│   Next.js frontend           │  ─────────────────────────────▶ │   Laravel backend (API)      │
│   http://localhost:3000      │                                 │   http://localhost:8000/api  │
│                              │ ◀─────────────────────────────  │                              │
│  proxy.ts   route guard      │              JSON               │  Sanctum auth                │
│  /login, /register           │                                 │  Products, cart, orders      │
│  /User/*    customer pages   │                                 │  Coupons, recommendations    │
│  /Admin/*   admin pages      │                                 │                              │
└──────────────────────────────┘                                 └──────────────────────────────┘
```

- Every page is a client component (`"use client"`) that loads its data with **Axios** from `NEXT_PUBLIC_API_URL`.
- Requests that need the user send `withCredentials: true`, so the browser attaches the `token` cookie set by the backend.
- The frontend never reads or stores the token itself. The cookie is `HttpOnly`, so JavaScript cannot access it.

---

## Features

### Authentication
- **Login** (`/login`): email and password with client-side validation, show/hide password, and clear error messages (wrong credentials, server not running, too many attempts `429`). Admins are sent to `/Admin/dashboard`, customers to `/User/landing`.
- **Register** (`/register`): name, email, phone, password and confirmation. Laravel validation errors are shown under each field.
- **Login with Google**: the button redirects to the backend (`/api/auth/google`). After Google, the backend sends the user back to `/login?role=...` with the cookie already set, and the page redirects by role. Errors come back as `?error=...` and are shown on the page.
- **Logout** from the header, the landing navbar, or the admin sidebar (`POST /logout`).
- The root path `/` redirects to `/login`.

### Customer pages (`/User/*`)
- **Landing** (`/User/landing`): hero section with a mouse-follow glow and parallax effect, scroll progress bar, animated feature counters, featured products from the API (with an "add to cart" button), categories, and a testimonials slider. Animations use AOS and Swiper.
- **Shop** (`/User/shop`):
  - Search by product name.
  - Filter by category (the categories come from the API).
  - Sort by latest, price low → high, or price high → low.
  - Tabs: **All products**, **Best sellers**, **Featured**.
  - Pagination, results count, a reset-filters button, and loading / empty / error states.
  - Product cards show the category, price, sizes, an "out of stock" badge, and a star for featured products.
- **Product details** (`/User/product/[id]`):
  - Image, category, price, description, SKU and date added.
  - Stock status, with a warning when 5 items or fewer are left.
  - Choose a size (from the product's comma-separated sizes) and a quantity limited to the available stock.
  - Add to cart. If the user is not logged in (`401`) they are sent to `/login`. If the product is already in the cart (`409`) a warning is shown.
  - The request is sent with the cookie, so the backend can record a "viewed" interaction for logged-in users.
- **Cart** (`/User/cart`):
  - List of items with image, size, quantity and line total.
  - Edit or remove an item.
  - Order summary: item count, subtotal, free shipping, discount, and grand total.
  - **Coupon preview**: checks the code with `POST /applycoupon` and shows the discount and the new total before ordering.
  - **Checkout**: shipping address + optional coupon → `POST /orders`, then redirect to `/User/orders`. The total is calculated by the backend, not sent from the frontend.
- **Edit cart item** (`/User/cart/[id]/edit`): change the size and quantity of a cart item (`PUT /cart/{id}/update`), with stock validation.
- **My orders** (`/User/orders`):
  - Filter by status: All, Pending, Completed, Cancelled.
  - Each order card shows the order number, date, status, up to 3 product images, total, number of products and total quantity.
  - Pagination.
  - **Cancel** an order while it is still `pending` (with confirmation).
- **Order details** (`/User/orders/[id]`): payment method, shipping address, items with size, price and quantity, subtotal, coupon discount (%), and grand total. A pending order can be cancelled from here too.
- **Profile** (`/User/profile`): update name, email and phone, and change the password (current password + new password + confirmation). Validation errors from Laravel are shown under each field.
- A shared **header** (`UserHeader`) for the shop, product and profile pages, with links to the shop, cart, orders and profile, and login/register or logout buttons depending on the login state.

### Admin pages (`/Admin/*`)
- **Admin layout**: a sidebar with links for the store sections, a collapsible sidebar on small screens, a top bar with the current page title, and logout.
- **Dashboard** (`/Admin/dashboard`):
  - Stat cards: total sales, total orders, and number of customers.
  - Latest orders table: order ID, customer, amount, status and date.

> The sidebar already has links for products, categories, orders, customers and coupons. These sections are currently served by the backend's Blade pages; the frontend has only the dashboard page.

---

## Route Protection (`proxy.ts`)

Next.js 16 uses `proxy.ts` (it replaces `middleware.ts`). It runs on `/User/*` and `/Admin/*`:

| Route | Rule |
|---|---|
| `/User/landing`, `/User/shop`, `/User/product/*` | Public. Open without login |
| Other `/User/*` pages (cart, orders, profile) | Need the `token` cookie, otherwise redirect to `/login` |
| `/Admin/*` | Needs the cookie **and** the `admin` role |

For `/Admin/*`, the proxy calls `GET /api/user` and forwards the browser's cookie to get the user's role:
- Invalid or expired token, or the backend is not reachable → redirect to `/login`.
- Logged in but not an admin → redirect to `/User/landing`.

Public pages use `checkLogin()` from `services/authService.ts` (it calls `GET /user`) to know whether to show the "login / register" buttons or the "orders / profile / logout" buttons.

---

## API Endpoints Used

Base URL: `NEXT_PUBLIC_API_URL` (for example `http://localhost:8000/api`)

| Method | Endpoint | Used in |
|---|---|---|
| POST | `/login` | Login page |
| POST | `/register` | Register page |
| GET | `/auth/google` | Google button (full-page redirect) |
| POST | `/logout` | Header, landing navbar, admin sidebar |
| GET | `/user` | `proxy.ts` (role check), `checkLogin()` |
| GET | `/landing` | Landing page products |
| GET | `/shop` | Shop page. Query: `name`, `category_id`, `sort`, `tab`, `page` |
| GET | `/product/{id}` | Product details |
| GET | `/cart` | Cart page |
| POST | `/cart/{productId}/add` | Product details, landing products. Body: `size`, `quantity` |
| GET | `/cart/{itemId}/edit` | Edit cart item page |
| PUT | `/cart/{itemId}/update` | Edit cart item page. Body: `quantity`, `size` |
| DELETE | `/cart/{itemId}/remove` | Cart page |
| POST | `/applycoupon` | Cart summary. Body: `coupon_code`, `total` |
| GET | `/orders` | My orders. Query: `status`, `page` |
| POST | `/orders` | Checkout. Body: `address`, `coupon_code` |
| GET | `/orders/{id}` | Order details |
| DELETE | `/orders/{id}` | Cancel a pending order |
| GET / PUT | `/profile` | Profile page (`name`, `email`, `phone`) |
| PUT | `/profile/password` | Profile page (`current_password`, `password`, `password_confirmation`) |
| GET | `/admin/dashboard` | Admin dashboard (`sales`, `order_count`, `user_count`, `orders`) |

---

## Tech Stack

- **Next.js 16** (App Router, Turbopack) + **React 19** + **TypeScript**
- **Tailwind CSS 4** (used in the login and register pages) + a plain CSS file for each section (`landing.css`, `shop.css`, `cart.css`, ...)
- **Axios** for API calls
- **AOS** (scroll animations) and **Swiper** (testimonials slider), loaded on the landing page
- **Font Awesome 6** icons
- Fonts: Geist (root layout) and Inter (customer pages) through `next/font`
- ESLint (`eslint-config-next`)

`next.config.ts` enables `cacheComponents` and `partialPrefetching`, and runs CSS files through the `@tailwindcss/turbopack` loader.

### Design
- The whole app is Arabic and RTL (`<html lang="ar" dir="rtl">`).
- Warm color palette: cream `#F5EFE6`, sand `#E8DCC8`, dark brown `#2D2A26`, and terracotta `#D97757` as the accent color.
- Prices are shown in shekels (شيكل).

---

## Project Structure

```
app/
├── layout.tsx                    # Root layout: RTL, Arabic metadata, fonts, Font Awesome
├── page.tsx                      # Redirects "/" to /login
├── globals.css                   # Tailwind import + base styles
├── login/page.tsx                # Login + Google login
├── register/page.tsx             # Register
├── User/
│   ├── components/UserHeader.tsx # Shared header for customer pages
│   ├── landing/                  # Landing page
│   │   └── components/           # Navbar, Hero, Features, Products, Categories,
│   │                             # Testimonials, Footer
│   ├── shop/                     # Shop page + components/ProductCard
│   ├── product/[id]/             # Product details
│   ├── cart/                     # Cart page + components/CartItem, CartSummary, EmptyCart
│   │   └── [id]/edit/            # Edit a cart item
│   ├── orders/                   # My orders + components/OrderCard, EmptyOrders
│   │   └── [id]/                 # Order details
│   └── profile/                  # Profile + change password
└── Admin/
    ├── layout.tsx                # Sidebar + Topbar layout
    ├── components/               # Sidebar, Topbar, StatsCards, RecentOrders
    └── dashboard/                # Dashboard page
services/
└── authService.ts                # checkLogin(): is the user logged in?
proxy.ts                          # Route guard for /User/* and /Admin/*
public/                           # Static files (Google logo, icons)
```

---

## Running Locally

The backend must be running first (see the [backend repository](https://github.com/A7mad-2004/urbanFit)). Its CORS and Sanctum settings already allow `http://localhost:3000`.

```bash
git clone https://github.com/A7mad-2004/urbanFit_front2.git
cd urbanFit_front2
npm install
```

Create `.env.local` in the project root:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

Then:

```bash
npm run dev      # development server on http://localhost:3000
npm run build    # production build
npm run start    # run the production build
npm run lint     # ESLint
```

To open the admin pages, log in with a user whose `role` is `admin` in the backend's `users` table.
