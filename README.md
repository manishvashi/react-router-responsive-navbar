# React Router — Protected & Nested Routes with Lazy Loading

A starter project demonstrating key React Router v6 patterns: protected routes, nested layouts, and code-split pages via `React.lazy` + `Suspense`.

## Features

- **Responsive Navbar** — collapses to a hamburger menu on mobile (Tailwind CSS breakpoints). Shows Login or Dashboard/Logout links based on auth state.
- **Fake authentication** — name-based login stored in `localStorage` via React Context. No backend required; demonstrates the auth flow end-to-end.
- **Protected routes** — the entire `/dashboard` tree is guarded by a `ProtectedRoute` component. Unauthenticated users are redirected to `/login`.
- **Nested routes** — `DashboardLayout` provides a persistent sidebar with child routes rendered via `<Outlet>`:
  - `/dashboard` — Overview
  - `/dashboard/customers`
  - `/dashboard/invoices`
  - `/dashboard/settings`
- **Lazy loading** — every page component is code-split with `React.lazy`. A shared `<LoadingSpinner>` is used as the `<Suspense>` fallback.
- **Error handling** — a top-level `errorElement` catches router errors and renders `ErrorPage`. A wildcard route renders `PageNotFound` for unknown paths.

## Tech Stack

| Tool | Purpose |
|---|---|
| React 18 | UI library |
| React Router v6 | Client-side routing |
| Vite | Dev server & bundler |
| Tailwind CSS | Utility-first styling |
| Heroicons | SVG icon set |

## Getting Started

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173` by default.

## Project Structure

```
src/
├── Contexts/
│   └── AuthContext.jsx      # Auth state, login(), logout() via Context + localStorage
├── components/
│   ├── Navbar.jsx            # Responsive nav with auth-aware links
│   ├── LoginForm.jsx         # Controlled login form component
│   ├── Footer.jsx
│   └── LoadingSpinner.jsx    # Suspense fallback
├── pages/
│   ├── RootLayout.jsx        # Shell: Navbar + <Outlet> + Footer
│   ├── LandingPage.jsx
│   ├── AboutPage.jsx
│   ├── BlogPage.jsx
│   ├── ProductPage.jsx
│   ├── ContactUsPage.jsx
│   ├── LoginPage.jsx         # Validates input, calls login(), redirects to /dashboard
│   ├── PageNotFound.jsx
│   ├── ErrorPage.jsx
│   └── Dashboard/
│       ├── DashboardLayout.jsx   # Sidebar + nested <Outlet>
│       ├── DashboardOverview.jsx
│       ├── customers/page.jsx
│       ├── invoices/page.jsx
│       └── settings/page.jsx
└── routes/
    ├── AllRoutes.jsx         # createBrowserRouter config, all lazy imports
    └── ProtectedRoutes.jsx   # Reads useAuth(); redirects if no user
```

## How the Auth Flow Works

1. `AuthProvider` reads `auth_user` from `localStorage` on mount so sessions survive a page refresh.
2. Entering a username and a valid password on `/login` calls `login(username)`, which writes to `localStorage` and updates context state.
3. `ProtectedRoute` reads `user` from context. If `null`, it renders `<Navigate to="/login" replace />`. If set, it renders `<Outlet />` and the dashboard tree becomes accessible.
4. Clicking Logout calls `logout()`, clears `localStorage`, and navigates home.

### Password rules (client-side only)

- At least 8 characters
- At least one uppercase letter
- At least one digit
- At least one special character (`!@#$%^&*` etc.)

> These rules exist to demonstrate form validation patterns. There is no real backend — any username and a compliant password will log you in.

## Route Map

| Path | Access | Component |
|---|---|---|
| `/` | Public | `LandingPage` |
| `/about` | Public | `AboutPage` |
| `/blog` | Public | `BlogPage` |
| `/products` | Public | `ProductPage` |
| `/contact` | Public | `ContactUsPage` |
| `/login` | Public | `LoginPage` |
| `/dashboard` | Protected | `DashboardOverview` |
| `/dashboard/customers` | Protected | `Customers` |
| `/dashboard/invoices` | Protected | `Invoices` |
| `/dashboard/settings` | Protected | `Settings` |
| `*` | Public | `PageNotFound` |
