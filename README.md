# Malicha Authors Self-Service Portal

A professional, enterprise-grade self-service publishing platform for authors to manage their entire publishing journey with Malicha Publishing.

## 🚀 Features

### For Authors
- **Manuscript Management** - Submit, track, and version control manuscripts
- **Publishing Progress** - Real-time tracking through editing, design, typesetting, printing
- **Secure Payments** - Paystack (NGN) & Stripe (USD) integration with webhooks
- **Document Hub** - Contracts, invoices, covers, reports with e-signatures
- **Direct Messaging** - Real-time chat with publishing team
- **LaunchPad Marketing** - Campaign tools, social media kits, press kits, analytics
- **Notifications** - Real-time updates via Supabase Realtime

### For Admins
- **User Management** - RBAC with roles: Author, Editor, Cover Designer, Marketing, Finance, Admin
- **Project Workflow** - Kanban-style publishing pipeline management
- **Package Management** - Create and manage publishing packages
- **Financial Reports** - Revenue, royalties, payment analytics
- **System Settings** - Feature flags, email templates, configuration

## 🛠 Tech Stack

### Frontend
- **Next.js 15** (App Router, Server Components, Server Actions)
- **React 19** with TypeScript
- **Tailwind CSS** + **shadcn/ui** (Radix UI primitives)
- **Framer Motion** for animations
- **TanStack Query** for server state
- **React Hook Form** + **Zod** for forms/validation

### Backend (Supabase)
- **PostgreSQL** with Row Level Security (RLS)
- **Supabase Auth** (Email, OAuth providers)
- **Supabase Storage** (Signed URLs, versioning)
- **Supabase Realtime** (WebSocket subscriptions)
- **Edge Functions** (Webhooks, heavy compute)
- **Database Functions/Views/Triggers** (Business logic)

### Payments
- **Paystack** (Primary - NGN)
- **Stripe** (Future - USD/International)

### Infrastructure
- **Vercel** (Hosting, Edge Functions)
- **Upstash Redis** (Rate limiting, caching)
- **Resend** (Transactional emails)
- **Sentry** (Error tracking)

## 📁 Project Structure

```
authors-portal/
├── .github/workflows/       # CI/CD pipelines
├── docs/                    # Documentation
│   ├── architecture/        # Architecture decisions (ADRs)
│   ├── api/                 # API documentation
│   ├── database/            # Schema docs, migrations
│   └── deployment/          # Deployment guides
├── public/                  # Static assets
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── (public)/        # Public website routes
│   │   ├── (auth)/          # Authentication routes
│   │   ├── (author)/        # Author portal (protected)
│   │   ├── (admin)/         # Admin portal (protected, RBAC)
│   │   ├── api/             # API routes (webhooks, etc.)
│   │   └── layout.tsx       # Root layout
│   ├── components/
│   │   ├── ui/              # Base UI primitives (shadcn/ui)
│   │   ├── forms/           # Form components
│   │   ├── layout/          # Layout components
│   │   ├── data-display/    # Tables, charts, cards
│   │   ├── feedback/        # Toast, alerts, loaders
│   │   ├── navigation/      # Nav, breadcrumbs, pagination
│   │   └── feature/         # Feature-specific components
│   ├── hooks/
│   │   ├── auth/            # Auth hooks
│   │   ├── data/            # Data fetching hooks
│   │   └── ui/              # UI state hooks
│   ├── lib/
│   │   ├── auth/            # Auth utilities
│   │   ├── db/              # Database layer (queries, mutations)
│   │   ├── storage/         # Storage utilities
│   │   ├── realtime/        # Realtime utilities
│   │   ├── payments/        # Payment integrations
│   │   ├── utils/           # Shared utilities
│   │   └── validations/     # Zod schemas
│   ├── styles/              # Global styles, themes
│   └── types/               # TypeScript types
├── supabase/
│   ├── migrations/          # Database migrations
│   ├── functions/           # Edge Functions
│   └── seed/                # Seed data
├── tests/                   # Unit, integration, E2E tests
└── Configuration files
```

## 🚦 Getting Started

### Prerequisites
- Node.js 20+
- pnpm 9+
- Supabase account
- Paystack account (for payments)

### Installation

```bash
# Clone repository
git clone https://github.com/malichapublishing/authors-portal.git
cd authors-portal

# Install dependencies
pnpm install

# Copy environment variables
cp .env.example .env.local

# Start development server
pnpm dev
```

### Environment Variables

See `.env.example` for all required variables:

```bash
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Auth
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXTAUTH_SECRET=your_generated_secret

# Payments
PAYSTACK_SECRET_KEY=your_paystack_secret
NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY=your_paystack_public
PAYSTACK_WEBHOOK_SECRET=your_webhook_secret

# Email
RESEND_API_KEY=your_resend_key
EMAIL_FROM="Malicha Publishing <noreply@malichapublishing.com>"
```

### Database Setup

```bash
# Generate TypeScript types from Supabase
pnpm db:generate

# Push migrations to Supabase
pnpm db:push

# Or reset local database
pnpm db:reset
```

## 🧪 Testing

```bash
# Unit tests
pnpm test

# Watch mode
pnpm test:watch

# Coverage
pnpm test:coverage

# E2E tests
pnpm test:e2e
```

## 🔧 Development

### Code Quality

```bash
# Lint
pnpm lint

# Fix linting issues
pnpm lint:fix

# Type check
pnpm typecheck

# Format
pnpm format
```

### Git Hooks

Husky pre-commit hooks run:
- ESLint
- Prettier
- Type checking

## 🚀 Deployment

### Vercel (Recommended)

1. Connect repository to Vercel
2. Configure environment variables
3. Deploy automatically on push to main

### Supabase

1. Run migrations: `supabase db push`
2. Configure Auth providers
3. Set up Storage buckets and policies
4. Deploy Edge Functions
5. Configure Realtime

## 📚 Documentation

- [Architecture Overview](docs/architecture/ARCHITECTURE.md)
- [Database Schema](docs/database/SCHEMA.md)
- [API Reference](docs/api/README.md)
- [Authentication](docs/auth/README.md)
- [Payments Integration](docs/payments/README.md)
- [Deployment Guide](docs/deployment/README.md)

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'feat: add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is proprietary software owned by Malicha Publishing.

## 🆘 Support

- Email: support@malichapublishing.com
- Documentation: [docs.malichapublishing.com](https://docs.malichapublishing.com)
- Status: [status.malichapublishing.com](https://status.malichapublishing.com)

---

Built with ❤️ by the Malicha Publishing team