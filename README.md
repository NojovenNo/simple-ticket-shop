# Simple Ticket Shop

A minimal event ticket purchasing utility for small local events and workshops. Enables organizers to quickly sell tickets online with real-time inventory and secure Stripe payments.

## Features

- Single-page ticket listing with real-time availability
- Stripe checkout integration for secure purchases
- Simple admin dashboard for event management

## Prerequisites

- Node.js 18+
- Supabase account and project
- Stripe account with API keys

## Installation

```bash
npm install
```

## Environment Setup

Create a `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
STRIPE_SECRET_KEY=your_stripe_secret_key
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
```

## Database Setup

Run this SQL in your Supabase dashboard:

```sql
CREATE TABLE events (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  price INTEGER NOT NULL,
  tickets_available INTEGER NOT NULL,
  event_date TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

ALTER TABLE events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read access" ON events FOR SELECT USING (true);
```

## Usage

```bash
# Development
npm run dev

# Production build
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000) for the ticket shop.
Open [http://localhost:3000/admin](http://localhost:3000/admin) for the admin dashboard.

## License

MIT