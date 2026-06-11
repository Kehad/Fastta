# Fastta — V1

QR-based messaging platform for physical businesses. Customers scan a QR code and chat with staff instantly. No app download required.

## Stack

- **Next.js 14** (App Router)
- **Supabase** — auth, Postgres, Realtime
- **Tailwind CSS**
- **TypeScript**
- **Deployed on Vercel**

---

## Getting started

### 1. Clone & install

```bash
git clone <your-repo>
cd fastta
npm install
```

### 2. Create a Supabase project

1. Go to [supabase.com](https://supabase.com) → New project
2. Copy your **Project URL** and **anon key** from Settings → API

### 3. Set environment variables

```bash
cp .env.example .env.local
```

Fill in `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Run the database migration

In your Supabase project → SQL Editor → paste the contents of:

```
supabase/migrations/001_init.sql
```

Run it. This creates all tables, RLS policies, and enables Realtime.

### 5. Start the dev server

```bash
npm run dev
```

Visit `http://localhost:3000` — you'll be redirected to `/dashboard`.

---

## How it works

### Business flow

1. Register at `/register` → creates business + first location
2. Go to **QR Codes** → download QR for each location
3. Print and place QR codes on tables
4. Monitor **Messages** inbox — conversations appear in real time

### Customer flow

1. Customer scans QR code
2. Lands on `yourapp.com/b/<location-slug>`
3. Optionally enters name + table number
4. Types messages → appear instantly in business dashboard
5. No account, no app — session stored in browser

---

## Project structure

```
fastta/
├── app/
│   ├── (auth)/login/          # Login page
│   ├── (auth)/register/       # Registration page
│   ├── dashboard/             # Protected business dashboard
│   │   ├── page.tsx           # Inbox (conversation list + chat)
│   │   ├── qr/page.tsx        # QR code manager
│   │   └── settings/page.tsx  # Business settings
│   └── b/[slug]/page.tsx      # Customer-facing chat page
├── components/
│   ├── Sidebar.tsx            # Left navigation
│   ├── Topbar.tsx             # Top header bar
│   ├── InboxClient.tsx        # Realtime inbox + chat UI
│   └── QRManager.tsx          # QR generation + download
├── hooks/
│   ├── useMessages.ts         # Realtime message subscription
│   └── useConversations.ts    # Realtime conversation list
├── lib/
│   ├── supabase/client.ts     # Browser Supabase client
│   ├── supabase/server.ts     # Server Supabase client
│   ├── supabase/middleware.ts # Auth session refresh
│   └── qr.ts                  # QR code generation utility
└── supabase/migrations/
    └── 001_init.sql           # Full database schema + RLS
```

---

## Deploy to Vercel

```bash
npm i -g vercel
vercel
```

Add your environment variables in the Vercel dashboard under Project → Settings → Environment Variables. Change `NEXT_PUBLIC_APP_URL` to your production URL.

---

## V2 roadmap

- Staff assignment per conversation
- Conversation status (Open / In Progress / Resolved)
- SMS notifications to staff phone
- Multiple agents per business

## V3 roadmap (industry-specific)

- **Restaurants**: menu, order tracking, bill requests
- **Pharmacies**: product availability, prescription upload
- **Banks**: service requests, appointment routing
