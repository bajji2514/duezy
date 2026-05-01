# InvoiceHound - Freelancer Invoice Reminder SaaS

Stop chasing payments. Let InvoiceHound send automated invoice reminders, track payments, and manage clients.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- PostgreSQL (via Supabase)
- Clerk account

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   Fill in the required values from Clerk, Supabase, Stripe, and other services.

3. **Set up database**
   ```bash
   npx prisma migrate dev
   ```

4. **Run dev server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) to view the app.

## 📁 Project Structure

```
src/
├── app/                 # Next.js 14 App Router pages
│   ├── layout.tsx       # Root layout with Clerk provider
│   ├── page.tsx         # Landing page
│   ├── (auth)/          # Auth pages (sign-in, sign-up)
│   ├── dashboard/       # Authenticated dashboard
│   └── [...]            # Other pages
├── pages/api/           # API routes
├── components/          # Reusable React components
├── lib/                 # Utility functions & Prisma
├── store/               # Zustand stores
├── types/               # TypeScript types
└── utils/               # Helpers & API client

prisma/
└── schema.prisma        # Database schema

tailwind.config.ts       # Tailwind CSS configuration
next.config.js          # Next.js configuration
tsconfig.json           # TypeScript configuration
```

## 🛠 Tech Stack

**Frontend:**
- React 18 + Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- React Hook Form + Zod
- Zustand (state management)

**Backend:**
- Next.js API Routes
- Prisma ORM
- PostgreSQL (Supabase)
- Redis (Upstash) — for caching

**Authentication:**
- Clerk (with MFA support)

**Payments:**
- Stripe (subscriptions & checkout)

**Email:**
- Resend (email delivery)

**Monitoring:**
- Sentry (error tracking)
- PostHog (analytics)

## 📚 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

npm run prisma:generate   # Generate Prisma client
npm run prisma:migrate    # Run database migrations
npm run prisma:studio     # Open Prisma Studio
```

## 🔐 Security Features

- ✅ Strong password validation (12+ chars, mixed case, numbers, symbols)
- ✅ HaveIBeenPwned API check on signup
- ✅ TOTP MFA (RFC 6238) with backup codes
- ✅ JWT token refresh rotation (15 min access, 7 day refresh)
- ✅ Server-side input validation (Zod)
- ✅ SQL injection protection (Prisma parameterized queries)
- ✅ CSRF protection
- ✅ Secure HTTP headers
- ✅ Session revocation support
- ✅ File upload validation (MIME type, size)

## 📱 Features

### Phase 1 (MVP)
- ✅ User authentication (sign up, sign in, MFA)
- ✅ Client management
- ✅ Invoice CRUD
- ✅ Dashboard with stats
- 🔄 Invoice list with filters
- 🔄 Email reminders (Resend)
- 🔄 PDF export

### Phase 2 (Pro)
- 🔄 SMS reminders (Twilio)
- 🔄 Client payment portal
- 🔄 Stripe integration for payments
- 🔄 Subscription plans & billing
- 🔄 Advanced reporting & CSV export

### Phase 3 (Enterprise)
- 🔄 Team collaboration
- 🔄 Custom branding
- 🔄 White-label option
- 🔄 Advanced analytics
- 🔄 API for integrations

## 🚢 Deployment

### Deploy to Vercel
```bash
vercel
```

### Deploy to Railway
```bash
railway up
```

## 📖 Documentation

- [Next.js Documentation](https://nextjs.org/docs)
- [Clerk Documentation](https://clerk.com/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 🤝 Contributing

This is a work in progress. Features will be added incrementally.

## 📄 License

MIT License

## 📞 Support

For issues, feature requests, or questions, create an issue in the repository.
