# Fastta — Restaurant Management & KDS

Fastta has evolved into a fully-fledged Restaurant Management Platform and Kitchen Display System (KDS). Customers scan a QR code to view menus, place orders, and chat with staff instantly—no app download required. 

## Features

- **Customer Ordering (Eat-In & Take-Out):** Customers can browse the digital menu, add items to their cart, and place orders directly from their phone.
- **Kitchen Display System (KDS):** A full-screen, real-time widget for kitchen staff to manage processing, ready, and completed orders, complete with a live queue.
- **Real-Time Inbox:** Instant, 2-way messaging between customers and staff.
- **Menu Management:** Add products, set pricing, manage sold-out statuses, and categorize items.
- **Marketing Hub:** Tools for promotions, coupon codes, loyalty programs, broadcasts, and automated review collection.
- **Store Setup:** Manage your business profile, customize your storefront, and download standalone applications.
- **Analytics:** Track revenue, order volumes, peak hours, and top-selling items.
- **Staff Management:** Manage waiters and kitchen staff accounts.

## Tech Stack

- **Next.js 14** (App Router)
- **Supabase** (Auth, PostgreSQL, Realtime WebSockets)
- **Tailwind CSS** (Vivid Tangerine / Deep Space Blue Theme)
- **TypeScript**

---

## Getting Started

### 1. Clone & Install

```bash
git clone <your-repo>
cd fastta
npm install
```

### 2. Configure Supabase

1. Go to [supabase.com](https://supabase.com) and create a New Project.
2. Navigate to **Project Settings → API** and copy your **Project URL** and **anon key**.

### 3. Environment Variables

Create your local environment file:

```bash
cp .env.example .env.local
```

Fill in `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Database Migrations

In your Supabase project's SQL Editor, paste and run all migration scripts located in `supabase/migrations/` in sequential order (e.g., `001_init.sql`, `014_delivery_and_packaging.sql`, etc.). This will create all tables, policies, and enable Realtime functionality.

### 5. Run Locally

```bash
npm run dev
```

Visit `http://localhost:3000`. You'll be prompted to register and then redirected to your `/dashboard`.

---

## Project Structure

```
fastta/
├── app/
│   ├── dashboard/             # Protected dashboard router
│   │   ├── org/               # Organization-level dashboard
│   │   │   ├── analytics/     # Aggregated revenue & order analytics
│   │   │   ├── settings/      # Org settings & global branding
│   │   │   └── staff/         # Org-wide team management
│   │   └── branch/            # Branch-level operational dashboard
│   │       └── [branchId]/
│   │           ├── analytics/ # Branch-specific analytics
│   │           ├── inbox/     # Real-time messaging for branch
│   │           ├── marketing/ # Promos, coupons, loyalty, broadcasts
│   │           ├── menu/      # Branch-specific menu management
│   │           ├── orders/    # Order history and management
│   │           ├── qr/        # QR Code generation for branch
│   │           ├── staff/     # Branch team management
│   │           └── store-setup/# Branch settings & KDS Launcher
│   └── b/[slug]/page.tsx      # Customer-facing menu & chat page
├── components/
│   ├── AnalyticsDashboard.tsx # Data visualization
│   ├── WaiterDashboardClient.tsx # Full-screen KDS
│   ├── OrdersTable.tsx        # Centralized order management
│   ├── MenuManager.tsx        # Product catalog
│   ├── MarketingClient.tsx    # Marketing feature toggles
│   └── Sidebar.tsx            # Context-aware global navigation (Org vs Branch)
├── hooks/                     # Context-aware React hooks (Supabase realtime)
├── lib/                       # Supabase client singletons
└── supabase/migrations/       # PostgreSQL schema & policies (Multi-tenant RLS)
```

---

## Deployment

To deploy to Vercel:

```bash
npm i -g vercel
vercel
```

Ensure you add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and change `NEXT_PUBLIC_APP_URL` to your production domain in the Vercel project settings.
