# Malicha Authors Self-Service Portal - Architecture Documentation

## 1. Project Overview

### 1.1 Vision
Build a world-class, enterprise-grade self-service portal for authors to manage their publishing journey with Malicha Publishing — replacing manual workflows (Email, WhatsApp, Phone, Spreadsheets) with a modern SaaS platform.

### 1.2 Core Principles
- **Maintainability First**: Code that's easy to understand, modify, and extend
- **Scalability by Design**: Architecture supports 10K+ authors without refactoring
- **Security by Default**: RLS, RBAC, Zod validation, secure defaults
- **Performance Obsessed**: Sub-100ms p95, ISR/SSG where possible, streaming SSR
- **Developer Experience**: Type-safe, well-documented, testable, debuggable
- **Accessibility First**: WCAG 2.1 AA compliance from day one

### 1.3 Success Metrics
- Author NPS > 50
- Admin workload reduction > 70%
- Package conversion rate increase > 25%
- Platform uptime > 99.9%
- p95 latency < 200ms

---

## 2. Technology Stack

### 2.1 Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 15 (App Router) | Full-stack React framework |
| React | 19 | UI library |
| TypeScript | 5.5+ | Type safety |
| Tailwind CSS | 3.4 | Utility-first styling |
| shadcn/ui | Latest | Accessible component primitives |
| Framer Motion | 11 | Animation library |
| TanStack Query | 5 | Server state management |
| React Hook Form | 7.52 | Form handling |
| Zod | 3.23 | Schema validation |
| Lucide React | 0.428 | Icon library |
| Recharts | 2.12 | Data visualization |

### 2.2 Backend (Supabase)
| Service | Purpose |
|---------|---------|
| PostgreSQL | Primary database |
| Supabase Auth | Authentication & Authorization |
| Supabase Storage | File storage with signed URLs |
| Supabase Realtime | WebSocket subscriptions |
| Edge Functions | Serverless compute |
| Database Functions | Business logic in DB |
| Views/Materialized Views | Aggregations & reporting |
| Row Level Security | Row-level authorization |
| Triggers | Audit logs, denormalization |

### 2.3 Payments
| Provider | Status | Use Case |
|----------|--------|----------|
| Paystack | Primary | NGN payments, local cards, bank transfers |
| Stripe | Future | International, USD, subscriptions |

### 2.4 Infrastructure
| Tool | Purpose |
|------|---------|
| Vercel | Hosting & Edge Functions |
| Supabase | Database, Auth, Storage, Realtime |
| Resend | Transactional email |
| Upstash Redis | Rate limiting, caching |
| Sentry | Error tracking |
| Vercel Analytics | Web analytics |

---

## 3. System Architecture

### 3.1 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                              CLIENT (Browser)                                │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────┐  │
│  │  Public     │  │   Auth      │  │  Author     │  │   Admin             │  │
│  │  Website    │  │  Pages      │  │  Portal     │  │   Portal            │  │
│  └──────┬──────┘  └──────┬──────┘  └──────┬──────┘  └─────────┬───────────┘  │
└─────────┼────────────────┼────────────────┼───────────────────┼──────────────┘
          │                │                │                   │
          ▼                ▼                ▼                   ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                        NEXT.JS 15 APP ROUTER                                │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │                      MIDDLEWARE (Auth, RBAC, Rate Limit)            │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐ ┌─────────────────────┐  │
│  │  Server     │ │  Server     │ │  Server     │ │   API Routes        │  │
│  │  Components │ │  Actions    │ │  Functions  │ │   (Webhooks, etc)   │  │
│  └──────┬──────┘ └──────┬──────┘ └──────┬──────┘ └─────────┬──────────┘  │
└─────────┼────────────────┼────────────────┼─────────────────┼────────────┘
          │                │                │                 │
          ▼                ▼                ▼                 ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                            SUPABASE PLATFORM                                 │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────────────┐  │
│  │ Postgres │ │  Auth    │ │ Storage  │ │ Realtime │ │ Edge Functions   │  │
│  │ + RLS    │ │ (JWT)    │ │ (Signed  │ │ (WebSocket)│ │ (Webhooks,      │  │
│  │ + Views  │ │ + RBAC   │ │  URLs)   │ │          │ │  Heavy Compute)  │  │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘ └──────────────────┘  │
└─────────────────────────────────────────────────────────────────────────────┘
          │                │                │                 │
          ▼                ▼                ▼                 ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                        EXTERNAL SERVICES                                     │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────────────┐  │
│  │ Paystack │ │  Stripe  │ │  Resend  │ │ Upstash  │ │   Sentry         │  │
│  │ (Primary)│ │ (Future) │ │ (Email)  │ │ (Redis)  │ │ (Error Tracking) │  │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘ └──────────────────┘  │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 3.2 Data Flow Patterns

#### 3.2.1 Server Component → Database (Preferred)
```
Server Component → Server Action → Supabase Client (Service Role) → PostgreSQL
```
**Use for**: Mutations, admin operations, webhook handlers

#### 3.2.2 Server Component → Database (RLS)
```
Server Component → Supabase Client (User JWT) → PostgreSQL (RLS Enforced)
```
**Use for**: User-scoped reads, tenant-isolated queries

#### 3.2.3 Client Component → Database (Realtime)
```
Client Component → Supabase Client (User JWT) → Realtime Subscription → PostgreSQL
```
**Use for**: Live updates, collaborative features, notifications

#### 3.2.4 Client Component → Server Action
```
Client Component → Server Action → Supabase → PostgreSQL
```
**Use for**: Form submissions, mutations from client components

### 3.3 Authentication Flow

```
┌─────────┐     ┌──────────────┐     ┌──────────────┐     ┌────────────┐
│ Browser │────▶│ Middleware   │────▶│ Supabase Auth│────▶│  Database  │
│         │     │ (Session     │     │ (JWT +       │     │  (RLS      │
│         │     │  Refresh)    │     │  Claims)     │     │  Policies) │
└─────────┘     └──────────────┘     └──────────────┘     └────────────┘
       │                │                    │                    │
       │                ▼                    │                    │
       │         ┌──────────────┐            │                    │
       └────────▶│ Set Auth     │◀───────────┘                    │
                 │ Cookies      │                                 │
                 └──────────────┘                                 │
```

---

## 4. Folder Structure

```
authors-portal/
├── .github/
│   └── workflows/           # CI/CD pipelines
├── .vscode/
│   └── settings.json        # Editor configuration
├── docs/
│   ├── architecture/        # Architecture decisions (ADRs)
│   ├── api/                 # API documentation
│   ├── database/            # Schema docs, migrations
│   └── deployment/          # Deployment guides
├── public/
│   ├── images/              # Static images
│   ├── fonts/               # Self-hosted fonts
│   └── icons/               # Favicons, PWA icons
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── (public)/        # Public website routes
│   │   │   ├── page.tsx     # Home
│   │   │   ├── about/
│   │   │   ├── services/
│   │   │   ├── pricing/
│   │   │   ├── blog/
│   │   │   ├── contact/
│   │   │   └── layout.tsx
│   │   ├── (auth)/          # Auth routes (no layout)
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   ├── forgot-password/
│   │   │   ├── reset-password/
│   │   │   ├── verify-email/
│   │   │   └── layout.tsx
│   │   ├── (author)/        # Author portal (protected)
│   │   │   ├── dashboard/
│   │   │   ├── manuscripts/
│   │   │   ├── publishing/
│   │   │   ├── payments/
│   │   │   ├── documents/
│   │   │   ├── messages/
│   │   │   ├── notifications/
│   │   │   ├── launchpad/
│   │   │   ├── settings/
│   │   │   └── layout.tsx
│   │   ├── (admin)/         # Admin portal (protected, RBAC)
│   │   │   ├── dashboard/
│   │   │   ├── users/
│   │   │   ├── projects/
│   │   │   ├── workflow/
│   │   │   ├── packages/
│   │   │   ├── payments/
│   │   │   ├── reports/
│   │   │   ├── notifications/
│   │   │   ├── settings/
│   │   │   ├── launchpad/
│   │   │   └── layout.tsx
│   │   ├── api/             # API routes (webhooks, etc.)
│   │   │   ├── webhooks/
│   │   │   │   ├── paystack/
│   │   │   │   ├── stripe/
│   │   │   │   └── resend/
│   │   │   ├── auth/
│   │   │   └── admin/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   ├── not-found.tsx
│   │   └── error.tsx
│   ├── components/
│   │   ├── ui/              # Base UI primitives (shadcn/ui)
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── table.tsx
│   │   │   ├── toast.tsx
│   │   │   └── ...
│   │   ├── forms/           # Form-specific components
│   │   │   ├── form-field.tsx
│   │   │   ├── form-wrapper.tsx
│   │   │   ├── file-upload.tsx
│   │   │   └── ...
│   │   ├── layout/          # Layout components
│   │   │   ├── header.tsx
│   │   │   ├── footer.tsx
│   │   │   ├── sidebar.tsx
│   │   │   ├── page-header.tsx
│   │   │   └── ...
│   │   ├── data-display/    # Data visualization
│   │   │   ├── data-table.tsx
│   │   │   ├── stats-card.tsx
│   │   │   ├── charts/
│   │   │   └── ...
│   │   ├── feedback/        # Feedback components
│   │   │   ├── toast.tsx
│   │   │   ├── alert.tsx
│   │   │   ├── loading.tsx
│   │   │   ├── empty-state.tsx
│   │   │   └── error-boundary.tsx
│   │   ├── navigation/      # Navigation components
│   │   │   ├── main-nav.tsx
│   │   │   ├── breadcrumb.tsx
│   │   │   ├── pagination.tsx
│   │   │   └── tabs.tsx
│   │   └── feature/         # Feature-specific components
│   │       ├── manuscript/
│   │       ├── publishing/
│   │       ├── payments/
│   │       ├── messaging/
│   │       ├── launchpad/
│   │       └── admin/
│   ├── lib/
│   │   ├── auth/            # Auth utilities
│   │   │   ├── server.ts    # Server-side auth helpers
│   │   │   ├── client.ts    # Client-side auth helpers
│   │   │   ├── middleware.ts
│   │   │   ├── permissions.ts
│   │   │   └── session.ts
│   │   ├── db/              # Database layer
│   │   │   ├── client.ts    # Supabase client (server)
│   │   │   ├── queries/     # Query functions
│   │   │   │   ├── authors.ts
│   │   │   │   ├── manuscripts.ts
│   │   │   │   ├── projects.ts
│   │   │   │   ├── payments.ts
│   │   │   │   ├── messages.ts
│   │   │   │   └── admin.ts
│   │   │   ├── mutations/   # Mutation functions
│   │   │   │   ├── authors.ts
│   │   │   │   ├── manuscripts.ts
│   │   │   │   └── ...
│   │   │   ├── types.ts     # Generated DB types
│   │   │   └── rls.ts       # RLS helpers
│   │   ├── storage/         # Storage utilities
│   │   │   ├── client.ts
│   │   │   ├── buckets.ts
│   │   │   ├── signed-urls.ts
│   │   │   └── validation.ts
│   │   ├── realtime/        # Realtime utilities
│   │   │   ├── client.ts
│   │   │   ├── channels.ts
│   │   │   └── subscriptions.ts
│   │   ├── payments/        # Payment integrations
│   │   │   ├── paystack/
│   │   │   │   ├── client.ts
│   │   │   │   ├── webhooks.ts
│   │   │   │   └── types.ts
│   │   │   ├── stripe/
│   │   │   │   ├── client.ts
│   │   │   │   ├── webhooks.ts
│   │   │   │   └── types.ts
│   │   │   └── invoices/
│   │   ├── utils/           # Shared utilities
│   │   │   ├── cn.ts        # clsx + tailwind-merge
│   │   │   ├── format.ts    # Formatting utilities
│   │   │   ├── validation.ts
│   │   │   ├── date.ts
│   │   │   ├── file.ts
│   │   │   ├── string.ts
│   │   │   └── error.ts
│   │   └── validations/     # Zod schemas
│   │       ├── auth.ts
│   │       ├── manuscript.ts
│   │       ├── payment.ts
│   │       ├── admin.ts
│   │       └── common.ts
│   ├── hooks/
│   │   ├── auth/            # Auth hooks
│   │   │   ├── use-auth.ts
│   │   │   ├── use-permissions.ts
│   │   │   └── use-session.ts
│   │   ├── data/            # Data fetching hooks
│   │   │   ├── use-authors.ts
│   │   │   ├── use-manuscripts.ts
│   │   │   ├── use-projects.ts
│   │   │   ├── use-payments.ts
│   │   │   └── use-admin.ts
│   │   └── ui/              # UI hooks
│   │       ├── use-toast.ts
│   │       ├── use-modal.ts
│   │       ├── use-drawer.ts
│   │       └── use-media-query.ts
│   ├── types/
│   │   ├── database/        # Generated Supabase types
│   │   ├── api/             # API response types
│   │   └── ui/              # UI component types
│   ├── styles/
│   │   ├── globals.css      # Global styles + CSS variables
│   │   └── themes/          # Theme configurations
│   └── middleware.ts        # Next.js middleware
├── supabase/
│   ├── migrations/          # Database migrations
│   │   ├── 0001_initial_schema.sql
│   │   ├── 0002_rls_policies.sql
│   │   ├── 0003_functions.sql
│   │   ├── 0004_triggers.sql
│   │   ├── 0005_views.sql
│   │   └── 0006_realtime.sql
│   ├── functions/           # Edge Functions
│   │   ├── paystack-webhook/
│   │   ├── stripe-webhook/
│   │   ├── send-notification/
│   │   └── generate-contract/
│   └── seed/                # Seed data
│       ├── roles.sql
│       ├── packages.sql
│       └── admin-user.sql
├── tests/
│   ├── unit/                # Unit tests
│   ├── integration/         # Integration tests
│   └── e2e/                 # Playwright E2E tests
└── Configuration Files
    ├── package.json
    ├── tsconfig.json
    ├── next.config.js
    ├── tailwind.config.ts
    ├── .eslintrc.json
    ├── .prettierrc
    ├── .env.example
    ├── .env.local (gitignored)
    ├── pnpm-lock.yaml
    └── README.md
```

---

## 5. Database Architecture

### 5.1 Core Tables

```sql
-- Users & Authentication
auth.users                    -- Supabase Auth (managed)
public.profiles               -- Extended user profiles
public.roles                  -- Role definitions (author, editor, admin, etc.)
public.user_roles             -- User ↔ Role mapping

-- Authors & Publishing
public.authors                -- Author profiles (extends profiles)
public.manuscripts            -- Manuscript submissions
public.manuscript_versions    -- Version history
public.projects               -- Publishing projects
public.project_stages         -- Workflow stages
public.project_stage_history  -- Stage transition history
public.project_team           -- Project team assignments

-- Packages & Payments
public.packages               -- Publishing packages
public.package_features       -- Package features
public.orders                 -- Package purchases
public.order_items            -- Order line items
public.invoices               -- Generated invoices
public.payments               -- Payment records
public.payment_webhooks       -- Webhook event log

-- Documents & Files
public.documents              -- Document metadata
public.document_versions      -- Document versioning
public.document_signatures    -- E-signatures

-- Communication
public.conversations          -- Message threads
public.messages               -- Individual messages
public.message_attachments    -- Message attachments
public.notifications          -- User notifications
public.notification_preferences

-- Marketing (LaunchPad)
public.marketing_campaigns    -- Marketing campaigns
public.marketing_tasks        -- Checklist tasks
public.social_posts           -- Scheduled social posts
public.press_kits             -- Press kit assets
public.analytics_events       -- Marketing analytics

-- System
public.audit_logs             -- Immutable audit trail
public.system_settings        -- Configurable settings
public.feature_flags          # Feature toggles
```

### 5.2 Key Relationships

```
users (auth.users)
  │
  ├── profiles (1:1)
  │     │
  │     ├── authors (1:1) ← author-specific data
  │     │
  │     └── user_roles (1:N) ── roles (N:1)
  │
  ├── manuscripts (1:N) ← author submits
  │     │
  │     ├── manuscript_versions (1:N)
  │     │
  │     └── projects (1:1) ← manuscript becomes project
  │           │
  │           ├── project_stages (1:N) ← workflow stages
  │           │     │
  │           │     └── project_stage_history (1:N)
  │           │
  │           ├── project_team (N:M) ← team assignments
  │           │
  │           ├── documents (1:N) ← contracts, covers, etc.
  │           │     │
  │           │     └── document_versions (1:N)
  │           │
  │           ├── conversations (1:N) ← messaging
  │           │     │
  │           │     └── messages (1:N)
  │           │
  │           └── marketing_campaigns (1:N) ← LaunchPad
  │
  ├── orders (1:N) ← package purchases
  │     │
  │     ├── order_items (1:N)
  │     │
  │     ├── invoices (1:1)
  │     │
  │     └── payments (1:N)
  │
  └── notifications (1:N)
```

### 5.3 Row Level Security Strategy

| Table | Policy | Description |
|-------|--------|-------------|
| `profiles` | `auth.uid() = id` | Users see only own profile |
| `authors` | `auth.uid() = user_id` | Authors see own data |
| `manuscripts` | `author_id = auth.uid()` | Authors see own manuscripts |
| `projects` | `author_id = auth.uid() OR user_id IN project_team` | Authors + team see projects |
| `project_stages` | Same as projects | Stage visibility follows project |
| `orders` | `author_id = auth.uid()` | Authors see own orders |
| `payments` | `order_id IN (SELECT id FROM orders WHERE author_id = auth.uid())` | Payment visibility |
| `documents` | `project_id IN (SELECT id FROM projects WHERE author_id = auth.uid() OR ...)` | Document access |
| `conversations` | `participant_ids @> ARRAY[auth.uid()]` | Conversation participants |
| `messages` | `conversation_id IN (SELECT id FROM conversations WHERE participant_ids @> ARRAY[auth.uid()])` | Message access |
| `notifications` | `user_id = auth.uid()` | Own notifications |
| `audit_logs` | `role = 'admin' OR role = 'super_admin'` | Admin only |
| `packages` | `true` (public read) | Public package catalog |
| `system_settings` | `role IN ('admin', 'super_admin')` | Admin only |

### 5.4 Database Functions & Triggers

```sql
-- Audit logging trigger
CREATE FUNCTION log_audit_event() RETURNS trigger AS $$
BEGIN
  INSERT INTO audit_logs (table_name, record_id, action, old_data, new_data, user_id)
  VALUES (TG_TABLE_NAME, NEW.id, TG_OP, OLD, NEW, auth.uid());
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Updated at trigger
CREATE FUNCTION update_updated_at() RETURNS trigger AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Project stage transition validation
CREATE FUNCTION validate_stage_transition() RETURNS trigger AS $$
BEGIN
  -- Validate allowed transitions
  IF NOT is_valid_transition(OLD.stage_id, NEW.stage_id) THEN
    RAISE EXCEPTION 'Invalid stage transition';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Notification creation on events
CREATE FUNCTION create_notification_on_event() RETURNS trigger AS $$
BEGIN
  INSERT INTO notifications (user_id, type, title, message, data)
  VALUES (NEW.user_id, TG_TABLE_NAME, 'New ' || TG_TABLE_NAME, '...', jsonb_build_object('id', NEW.id));
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;
```

---

## 6. Authentication & Authorization

### 6.1 Auth Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    SUPABASE AUTH (JWT)                       │
│  ┌─────────────────────────────────────────────────────┐    │
│  │  Access Token (JWT)                                 │    │
│  │  {                                                    │    │
│  │    "sub": "user-uuid",                               │    │
│  │    "email": "author@example.com",                    │    │
│  │    "role": "authenticated",                          │    │
│  │    "app_metadata": { "roles": ["author"] },         │    │
│  │    "user_metadata": { "full_name": "John Doe" }     │    │
│  │  }                                                    │    │
│  └─────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                    MIDDLEWARE LAYER                          │
│  1. Validate JWT (Supabase SSR)                             │
│  2. Refresh session if expired                              │
│  3. Extract claims → set request headers                    │
│  4. Check route permissions (RBAC)                          │
│  5. Rate limiting (Upstash Redis)                           │
└─────────────────────────────────────────────────────────────┘
```

### 6.2 Role-Based Access Control (RBAC)

```typescript
// Role Hierarchy
type Role = 
  | 'author'           // Can submit manuscripts, view own projects, purchase packages
  | 'editor'           // Can edit manuscripts, manage assigned projects
  | 'cover_designer'   // Can upload covers, view assigned projects
  | 'marketing'        // Can manage LaunchPad, view assigned projects
  | 'finance'          // Can view payments, invoices, generate reports
  | 'admin'            // Full access except super admin
  | 'super_admin';     // Full access including system settings

// Permission Matrix
const permissions = {
  author: [
    'manuscripts:create', 'manuscripts:read:own', 'manuscripts:update:own',
    'projects:read:own', 'projects:read:team',
    'payments:create', 'payments:read:own',
    'documents:read:own', 'documents:sign:own',
    'messages:create', 'messages:read:own',
    'notifications:read:own', 'launchpad:read:own',
    'profile:read:own', 'profile:update:own',
  ],
  editor: [
    ...authorPermissions,
    'manuscripts:read:assigned', 'manuscripts:edit:assigned',
    'projects:read:assigned', 'projects:update:assigned',
    'documents:read:assigned',
  ],
  cover_designer: [
    ...authorPermissions,
    'projects:read:assigned', 'documents:upload:covers',
  ],
  marketing: [
    ...authorPermissions,
    'projects:read:assigned', 'launchpad:manage:assigned',
    'analytics:read:assigned',
  ],
  finance: [
    'payments:read:all', 'invoices:read:all', 'reports:read:financial',
    'orders:read:all', 'packages:read:all',
  ],
  admin: [
    ...financePermissions,
    'users:read:all', 'users:update:all', 'users:delete:all',
    'projects:read:all', 'projects:update:all', 'projects:delete:all',
    'manuscripts:read:all', 'settings:read:all', 'settings:update:all',
    'audit_logs:read:all', 'notifications:send:all',
  ],
  super_admin: ['*'], // All permissions
};
```

### 6.3 Middleware Protection

```typescript
// middleware.ts
export async function middleware(request: NextRequest) {
  // 1. Create Supabase client with request cookies
  const supabase = createServerClient(/* ... */);
  
  // 2. Refresh session if needed
  const { data: { session } } = await supabase.auth.getSession();
  
  // 3. Extract pathname
  const pathname = request.nextUrl.pathname;
  
  // 4. Public routes - allow
  if (isPublicRoute(pathname)) return NextResponse.next();
  
  // 5. Auth routes - redirect if authenticated
  if (isAuthRoute(pathname) && session) {
    return redirectToDashboard(session.user);
  }
  
  // 6. Protected routes - require auth
  if (isProtectedRoute(pathname) && !session) {
    return redirectToLogin(pathname);
  }
  
  // 7. Role-based route protection
  if (session && isRoleProtectedRoute(pathname)) {
    const hasAccess = await checkRoleAccess(session.user, pathname);
    if (!hasAccess) return redirectToUnauthorized();
  }
  
  // 8. Rate limiting
  if (isRateLimitedRoute(pathname)) {
    const limited = await checkRateLimit(request.ip);
    if (limited) return new NextResponse('Rate limited', { status: 429 });
  }
  
  return NextResponse.next();
}
```

---

## 7. API Design

### 7.1 Server Actions (Primary Mutation Pattern)

```typescript
// lib/db/mutations/manuscripts.ts
'use server';

import { createServerClient } from '@/lib/auth/server';
import { manuscriptSchema } from '@/lib/validations/manuscript';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function createManuscript(formData: FormData) {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) throw new Error('Unauthorized');
  
  const validated = manuscriptSchema.parse(Object.fromEntries(formData));
  
  const { data: manuscript, error } = await supabase
    .from('manuscripts')
    .insert({
      ...validated,
      author_id: user.id,
      status: 'draft',
    })
    .select()
    .single();
  
  if (error) throw new Error(error.message);
  
  revalidatePath('/author/manuscripts');
  redirect(`/author/manuscripts/${manuscript.id}`);
}

export async function updateManuscript(id: string, formData: FormData) {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  // RLS ensures user owns this manuscript
  const validated = manuscriptSchema.partial().parse(Object.fromEntries(formData));
  
  const { error } = await supabase
    .from('manuscripts')
    .update(validated)
    .eq('id', id);
  
  if (error) throw new Error(error.message);
  
  revalidatePath(`/author/manuscripts/${id}`);
}

export async function submitManuscript(id: string) {
  const supabase = await createServerClient();
  
  const { error } = await supabase
    .from('manuscripts')
    .update({ status: 'submitted', submitted_at: new Date().toISOString() })
    .eq('id', id);
  
  if (error) throw new Error(error.message);
  
  // Trigger notification to admins
  await supabase.rpc('notify_admins_new_submission', { manuscript_id: id });
  
  revalidatePath('/author/manuscripts');
  redirect('/author/manuscripts');
}
```

### 7.2 Server Components for Data Fetching

```typescript
// app/(author)/manuscripts/page.tsx
import { getManuscripts } from '@/lib/db/queries/manuscripts';
import { ManuscriptTable } from '@/components/feature/manuscript/manuscript-table';
import { createServerClient } from '@/lib/auth/server';

export default async function ManuscriptsPage() {
  const supabase = await createServerClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) redirect('/auth/login');
  
  const manuscripts = await getManuscripts(user.id);
  
  return (
    <div className="container mx-auto py-8">
      <PageHeader title="Manuscripts" description="Manage your submissions" />
      <ManuscriptTable manuscripts={manuscripts} />
    </div>
  );
}
```

### 7.3 API Routes (Webhooks & External Integrations)

```typescript
// app/api/webhooks/paystack/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { handlePaystackWebhook } from '@/lib/payments/paystack/webhooks';
import { verifyPaystackSignature } from '@/lib/payments/paystack/utils';

export async function POST(request: NextRequest) {
  const signature = request.headers.get('x-paystack-signature');
  const body = await request.text();
  
  if (!verifyPaystackSignature(body, signature)) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }
  
  const event = JSON.parse(body);
  
  try {
    await handlePaystackWebhook(event);
    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Paystack webhook error:', error);
    return NextResponse.json({ error: 'Webhook handler failed' }, { status: 500 });
  }
}
```

---

## 8. Storage Architecture

### 8.1 Bucket Structure

```
supabase-storage/
├── manuscripts/           # Private - Author manuscripts
│   └── {author_id}/
│       └── {manuscript_id}/
│           ├── v1/
│           ├── v2/
│           └── final/
├── contracts/             # Private - Signed contracts
│   └── {project_id}/
├── covers/                # Private - Cover designs
│   └── {project_id}/
│       ├── concepts/
│       └── final/
├── invoices/              # Private - Generated invoices
│   └── {author_id}/
├── reports/               # Private - Sales/royalty reports
│   └── {author_id}/
├── marketing-assets/      # Private - LaunchPad assets
│   └── {project_id}/
│       ├── social/
│       ├── press/
│       └── email/
└── public-assets/         # Public - Website assets
    ├── images/
    └── logos/
```

### 8.2 Signed URL Strategy

```typescript
// lib/storage/signed-urls.ts
export async function getUploadUrl(
  bucket: string,
  path: string,
  options: { expiresIn?: number; contentType?: string } = {}
) {
  const supabase = createServerClient();
  
  const { data, error } = await supabase.storage
    .from(bucket)
    .createSignedUploadUrl(path, {
      expiresIn: options.expiresIn ?? 3600, // 1 hour default
    });
  
  if (error) throw new Error(error.message);
  return data.signedUrl;
}

export async function getDownloadUrl(
  bucket: string,
  path: string,
  options: { expiresIn?: number; transform?: ImageTransform } = {}
) {
  const supabase = createServerClient();
  
  const { data, error } = await supabase.storage
    .from(bucket)
    .createSignedUrl(path, options.expiresIn ?? 3600, {
      transform: options.transform,
    });
  
  if (error) throw new Error(error.message);
  return data.signedUrl;
}

export async function getPreviewUrl(
  bucket: string,
  path: string,
  page: number = 1
) {
  // For PDFs, generate preview image
  return getDownloadUrl(bucket, path, {
    transform: { width: 800, height: 1000, format: 'webp', page },
  });
}
```

---

## 9. Realtime Architecture

### 9.1 Channel Structure

```typescript
// lib/realtime/channels.ts
export const REALTIME_CHANNELS = {
  // Project-level channels
  project: (projectId: string) => `project:${projectId}`,
  
  // Conversation channels
  conversation: (conversationId: string) => `conversation:${conversationId}`,
  
  // User-specific notifications
  notifications: (userId: string) => `notifications:${userId}`,
  
  // Admin alerts
  adminAlerts: 'admin:alerts',
  
  // Publishing progress
  publishingProgress: (projectId: string) => `publishing:${projectId}`,
  
  // Dashboard updates
  authorDashboard: (authorId: string) => `dashboard:author:${authorId}`,
  adminDashboard: 'dashboard:admin',
} as const;

// Subscription patterns
export function subscribeToProject(
  projectId: string,
  callbacks: {
    onStageChange?: (payload: RealtimePayload) => void;
    onMessage?: (payload: RealtimePayload) => void;
    onDocumentChange?: (payload: RealtimePayload) => void;
  }
) {
  const channel = supabase.channel(REALTIME_CHANNELS.project(projectId));
  
  if (callbacks.onStageChange) {
    channel.on(
      'postgres_changes',
      { event: 'UPDATE', schema: 'public', table: 'projects', filter: `id=eq.${projectId}` },
      callbacks.onStageChange
    );
  }
  
  if (callbacks.onMessage) {
    channel.on(
      'postgres_changes',
      { event: 'INSERT', schema: 'public', table: 'messages', filter: `conversation_id=eq.${projectId}` },
      callbacks.onMessage
    );
  }
  
  return channel.subscribe();
}
```

### 9.2 Realtime RLS

```sql
-- Enable realtime on specific tables
ALTER PUBLICATION supabase_realtime ADD TABLE projects;
ALTER PUBLICATION supabase_realtime ADD TABLE project_stages;
ALTER PUBLICATION supabase_realtime ADD TABLE messages;
ALTER PUBLICATION supabase_realtime ADD TABLE notifications;
ALTER PUBLICATION supabase_realtime ADD TABLE project_team;

-- RLS policies automatically apply to realtime subscriptions
-- Users only receive changes they're authorized to see
```

---

## 10. Payment Architecture

### 10.1 Paystack Integration (Primary)

```typescript
// lib/payments/paystack/client.ts
export class PaystackClient {
  private secretKey: string;
  private baseUrl = 'https://api.paystack.co';
  
  constructor() {
    this.secretKey = process.env.PAYSTACK_SECRET_KEY!;
  }
  
  async initializeTransaction(params: {
    email: string;
    amount: number; // in kobo
    reference: string;
    callback_url: string;
    metadata: Record<string, any>;
  }) {
    const response = await fetch(`${this.baseUrl}/transaction/initialize`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.secretKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(params),
    });
    
    return response.json();
  }
  
  async verifyTransaction(reference: string) {
    const response = await fetch(`${this.baseUrl}/transaction/verify/${reference}`, {
      headers: { 'Authorization': `Bearer ${this.secretKey}` },
    });
    
    return response.json();
  }
  
  async createTransferRecipient(params: {
    type: 'nuban';
    name: string;
    account_number: string;
    bank_code: string;
    currency: 'NGN';
  }) {
    // For royalty payouts
  }
}
```

### 10.2 Payment Flow

```
┌─────────┐     ┌─────────────┐     ┌──────────┐     ┌────────────┐
│ Author  │────▶│  Author     │────▶│ Paystack │────▶│  Webhook   │
│ Portal  │     │  Portal     │     │  Checkout│     │  Handler   │
└─────────┘     │ (Server     │     └──────────┘     └─────┬──────┘
                │  Action)    │                            │
                └─────────────┘                            ▼
                                                         ┌────────────┐
                                                         │  Database  │
                                                         │  Updates   │
                                                         │  - Order   │
                                                         │  - Payment │
                                                         │  - Invoice │
                                                         └────────────┘
```

---

## 11. Design System Architecture

### 11.1 Color System (CSS Variables)

```css
/* src/styles/globals.css */
:root {
  /* Light Mode */
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  
  --primary: 221.2 83.2% 53.3%;
  --primary-foreground: 210 40% 98%;
  --primary-50: 221.2 83.2% 95%;
  --primary-100: 221.2 83.2% 90%;
  --primary-500: 221.2 83.2% 53.3%;
  --primary-600: 221.2 83.2% 48%;
  --primary-900: 221.2 83.2% 25%;
  
  --secondary: 210 40% 96.1%;
  --secondary-foreground: 222.2 47.4% 11.2%;
  
  --muted: 210 40% 96.1%;
  --muted-foreground: 215.4 16.3% 46.9%;
  
  --accent: 210 40% 96.1%;
  --accent-foreground: 222.2 47.4% 11.2%;
  
  --destructive: 0 84.2% 60.2%;
  --destructive-foreground: 210 40% 98%;
  
  --border: 214.3 31.8% 91.4%;
  --input: 214.3 31.8% 91.4%;
  --ring: 221.2 83.2% 53.3%;
  
  --radius: 0.5rem;
  
  /* Semantic Colors */
  --success: 142 76% 36%;
  --success-foreground: 0 0% 100%;
  --warning: 38 92% 50%;
  --warning-foreground: 0 0% 100%;
  --info: 199 89% 48%;
  --info-foreground: 0 0% 100%;
}

.dark {
  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;
  
  --primary: 217.2 91.2% 59.8%;
  --primary-foreground: 222.2 47.4% 11.2%;
  --primary-50: 221.2 83.2% 15%;
  --primary-100: 221.2 83.2% 20%;
  --primary-500: 217.2 91.2% 59.8%;
  --primary-600: 217.2 91.2% 55%;
  --primary-900: 217.2 91.2% 35%;
  
  --secondary: 217.2 32.6% 17.5%;
  --secondary-foreground: 210 40% 98%;
  
  --muted: 217.2 32.6% 17.5%;
  --muted-foreground: 215 20.2% 65.1%;
  
  --accent: 217.2 32.6% 17.5%;
  --accent-foreground: 210 40% 98%;
  
  --destructive: 0 62.8% 30.6%;
  --destructive-foreground: 210 40% 98%;
  
  --border: 217.2 32.6% 17.5%;
  --input: 217.2 32.6% 17.5%;
  --ring: 224.3 76.3% 48%;
  
  --success: 142 76% 45%;
  --warning: 38 92% 55%;
  --info: 199 89% 55%;
}
```

### 11.2 Typography Scale

```css
/* Typography */
:root {
  --font-sans: 'Inter', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
  --font-display: 'Cal Sans', 'Inter', system-ui, sans-serif;
  
  --text-xs: 0.75rem;     /* 12px */
  --text-sm: 0.875rem;    /* 14px */
  --text-base: 1rem;      /* 16px */
  --text-lg: 1.125rem;    /* 18px */
  --text-xl: 1.25rem;     /* 20px */
  --text-2xl: 1.5rem;     /* 24px */
  --text-3xl: 1.875rem;   /* 30px */
  --text-4xl: 2.25rem;    /* 36px */
  --text-5xl: 3rem;       /* 48px */
  
  --leading-tight: 1.25;
  --leading-snug: 1.375;
  --leading-normal: 1.5;
  --leading-relaxed: 1.625;
  
  --font-normal: 400;
  --font-medium: 500;
  --font-semibold: 600;
  --font-bold: 700;
}
```

### 11.3 Spacing & Layout

```css
:root {
  --space-0: 0;
  --space-1: 0.25rem;   /* 4px */
  --space-2: 0.5rem;    /* 8px */
  --space-3: 0.75rem;   /* 12px */
  --space-4: 1rem;      /* 16px */
  --space-5: 1.25rem;   /* 20px */
  --space-6: 1.5rem;    /* 24px */
  --space-8: 2rem;      /* 32px */
  --space-10: 2.5rem;   /* 40px */
  --space-12: 3rem;     /* 48px */
  --space-16: 4rem;     /* 64px */
  --space-20: 5rem;     /* 80px */
  --space-24: 6rem;     /* 96px */
  
  --container-max: 80rem;     /* 1280px */
  --container-wide: 90rem;    /* 1440px */
  --header-height: 4rem;      /* 64px */
  --sidebar-width: 16rem;     /* 256px */
  --sidebar-collapsed: 4rem;  /* 64px */
}
```

---

## 12. Component Architecture

### 12.1 Component Categories

```
components/
├── ui/                    # Primitives (shadcn/ui based)
│   ├── button.tsx
│   ├── input.tsx
│   ├── textarea.tsx
│   ├── select.tsx
│   ├── checkbox.tsx
│   ├── radio-group.tsx
│   ├── switch.tsx
│   ├── label.tsx
│   ├── card.tsx
│   ├── table.tsx
│   ├── dialog.tsx
│   ├── sheet.tsx
│   ├── dropdown-menu.tsx
│   ├── toast.tsx
│   ├── tooltip.tsx
│   ├── avatar.tsx
│   ├── badge.tsx
│   ├── progress.tsx
│   ├── skeleton.tsx
│   ├── separator.tsx
│   ├── tabs.tsx
│   ├── accordion.tsx
│   ├── popover.tsx
│   ├── hover-card.tsx
│   ├── alert-dialog.tsx
│   ├── context-menu.tsx
│   ├── scroll-area.tsx
│   ├── pagination.tsx
│   └── breadcrumb.tsx
│
├── forms/                 # Form compositions
│   ├── form-field.tsx
│   ├── form-wrapper.tsx
│   ├── file-upload.tsx
│   ├── rich-text-editor.tsx
│   ├── date-picker.tsx
│   └── signature-pad.tsx
│
├── layout/                # Layout primitives
│   ├── header.tsx
│   ├── footer.tsx
│   ├── sidebar.tsx
│   ├── page-header.tsx
│   ├── section.tsx
│   ├── container.tsx
│   └── grid.tsx
│
├── data-display/          # Data presentation
│   ├── data-table.tsx
│   ├── stats-card.tsx
│   ├── chart-wrapper.tsx
│   ├── timeline.tsx
│   ├── kanban-board.tsx
│   ├── detail-view.tsx
│   └── empty-state.tsx
│
├── feedback/              # User feedback
│   ├── toast.tsx
│   ├── alert.tsx
│   ├── loading.tsx
│   ├── error-boundary.tsx
│   ├── confirmation-dialog.tsx
│   └── progress-stepper.tsx
│
├── navigation/            # Navigation
│   ├── main-nav.tsx
│   ├── sidebar-nav.tsx
│   ├── breadcrumb.tsx
│   ├── pagination.tsx
│   ├── tabs.tsx
│   └── stepper.tsx
│
└── feature/               # Feature-specific
    ├── manuscript/
    ├── publishing/
    ├── payments/
    ├── messaging/
    ├── launchpad/
    └── admin/
```

### 12.2 Component Composition Pattern

```typescript
// components/ui/button.tsx - Base primitive
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'xl' | 'icon';
  loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', loading, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
        {children}
      </button>
    );
  }
);

// components/forms/form-field.tsx - Composition
interface FormFieldProps<T> {
  control: Control<T>;
  name: Path<T>;
  render: (field: ControllerRenderProps<T, Path<T>>) => ReactNode;
  label?: string;
  description?: string;
  error?: string;
}

export function FormField<T extends FieldValues>({ control, name, render, label, description, error }: FormFieldProps<T>) {
  return (
    <Controller control={control} name={name} render={({ field, fieldState }) => (
      <div className="space-y-1.5">
        {label && <Label htmlFor={name}>{label}</Label>}
        <div className="relative">
          {render({ ...field, onBlur: field.onBlur })}
          {fieldState.error && (
            <p className="text-sm text-destructive" role="alert">
              {fieldState.error.message}
            </p>
          )}
        </div>
        {description && !fieldState.error && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
        {error && <p className="text-sm text-destructive" role="alert">{error}</p>}
      </div>
    )} />
  );
}
```

---

## 13. Testing Strategy

### 13.1 Test Pyramid

```
         ┌─────────────┐
         │   E2E       │  ← Critical user journeys (Playwright)
         │  (5%)       │
        ┌─────────────┐
        │ Integration │  ← API routes, Server Actions, DB (Vitest)
        │  (25%)      │
       ┌─────────────┐
       │   Unit      │  ← Components, hooks, utils (Vitest + RTL)
       │  (70%)      │
      └─────────────┘
```

### 13.2 Test Organization

```
tests/
├── unit/
│   ├── components/
│   │   ├── ui/
│   │   ├── forms/
│   │   └── feature/
│   ├── hooks/
│   │   ├── auth/
│   │   └── data/
│   ├── lib/
│   │   ├── utils/
│   │   ├── validations/
│   │   └── payments/
│   └── utils/
├── integration/
│   ├── api/
│   │   ├── auth/
│   │   ├── manuscripts/
│   │   ├── payments/
│   │   └── webhooks/
│   ├── db/
│   │   ├── rls-policies/
│   │   └── functions/
│   └── actions/
│       ├── manuscripts/
│       └── payments/
└── e2e/
    ├── auth/
    │   ├── login.spec.ts
    │   ├── register.spec.ts
    │   └── password-reset.spec.ts
    ├── author/
    │   ├── manuscript-submission.spec.ts
    │   ├── package-purchase.spec.ts
    │   └── project-tracking.spec.ts
    └── admin/
        ├── user-management.spec.ts
        ├── project-workflow.spec.ts
        └── reports.spec.ts
```

---

## 14. Deployment Architecture

### 14.1 Vercel Deployment

```yaml
# .github/workflows/deploy.yml
name: Deploy to Vercel

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  lint-and-test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'pnpm'
      - run: pnpm install --frozen-lockfile
      - run: pnpm lint
      - run: pnpm typecheck
      - run: pnpm test
      - run: pnpm test:e2e

  deploy-preview:
    needs: lint-and-test
    if: github.event_name == 'pull_request'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod=false'

  deploy-production:
    needs: lint-and-test
    if: github.event_name == 'push' && github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod=true'
```

### 14.2 Environment Configuration

| Environment | URL | Purpose |
|-------------|-----|---------|
| Development | localhost:3000 | Local development |
| Preview | pr-xxx.vercel.app | PR preview deployments |
| Staging | staging.malichapublishing.com | Pre-production testing |
| Production | portal.malichapublishing.com | Live production |

---

## 15. Monitoring & Observability

### 15.1 Error Tracking (Sentry)

```typescript
// sentry.client.config.ts
import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 1.0,
  debug: process.env.NODE_ENV === 'development',
  replaysOnErrorSampleRate: 1.0,
  replaysSessionSampleRate: 0.1,
  integrations: [
    Sentry.replayIntegration({
      maskAllText: true,
      blockAllMedia: true,
    }),
  ],
});
```

### 15.2 Custom Metrics

```typescript
// lib/metrics.ts
export function trackEvent(name: string, properties?: Record<string, any>) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', name, properties);
  }
  
  // Also send to PostHog/Mixpanel if configured
  if (typeof window !== 'undefined' && window.posthog) {
    window.posthog.capture(name, properties);
  }
}

// Usage
trackEvent('manuscript_submitted', {
  manuscript_id: manuscript.id,
  word_count: manuscript.word_count,
  genre: manuscript.genre,
  package_id: order.package_id,
});
```

---

## 16. Security Checklist

### 16.1 Implementation Checklist

- [ ] **Authentication**: Supabase Auth with JWT, secure cookies, PKCE
- [ ] **Authorization**: RLS on all tables, middleware route protection
- [ ] **Input Validation**: Zod schemas on all Server Actions and API routes
- [ ] **File Uploads**: Signed URLs, type validation, size limits, virus scanning
- [ ] **Rate Limiting**: Upstash Redis on auth endpoints, API routes
- [ ] **CSP Headers**: Configured in next.config.js
- [ ] **Secrets Management**: Environment variables only, no hardcoded secrets
- [ ] **Audit Logging**: All mutations logged with user context
- [ ] **SQL Injection**: Parameterized queries only (Supabase client)
- [ ] **XSS Protection**: React auto-escaping, DOMPurify for rich text
- [ ] **CSRF Protection**: SameSite cookies, Origin checks on mutations

---

## 17. Development Standards

### 17.1 Code Style

```json
// .eslintrc.json
{
  "extends": [
    "next/core-web-vitals",
    "plugin:@typescript-eslint/recommended",
    "plugin:react-hooks/recommended",
    "plugin:tailwindcss/recommended",
    "prettier"
  ],
  "rules": {
    "@typescript-eslint/no-unused-vars": ["error", { "argsIgnorePattern": "^_" }],
    "@typescript-eslint/consistent-type-imports": "error",
    "react-hooks/exhaustive-deps": "warn",
    "tailwindcss/no-custom-classname": "warn"
  }
}
```

### 17.2 Git Conventions

```
# Commit Message Format
<type>(<scope>): <subject>

# Types
feat:     New feature
fix:      Bug fix
refactor: Code restructuring
docs:     Documentation
test:     Tests
chore:    Maintenance
style:    Formatting
perf:     Performance

# Examples
feat(manuscripts): add version history sidebar
fix(payments): handle paystack webhook retry
refactor(auth): extract permission utilities
docs(architecture): update database schema diagram
```

### 17.3 Branch Strategy

```
main ────────────────────────────────────────────▶
  │
  ├── feature/manuscript-versioning
  │    └── (PR) ──▶ main
  │
  ├── feature/paystack-integration
  │    └── (PR) ──▶ main
  │
  └── hotfix/payment-webhook-signature
       └── (PR) ──▶ main
```

---

## 18. Phase 1 Deliverables Summary

| Deliverable | Status | Location |
|-------------|--------|----------|
| Project Architecture Doc | ✅ Complete | `docs/architecture/ARCHITECTURE.md` |
| Folder Structure | ✅ Complete | `src/`, `supabase/`, `tests/`, `docs/` |
| Package.json | ✅ Complete | `package.json` |
| TypeScript Config | ✅ Complete | `tsconfig.json` |
| Next.js Config | ✅ Complete | `next.config.js` |
| Tailwind Config | ✅ Complete | `tailwind.config.ts` |
| Environment Template | ✅ Complete | `.env.example` |
| ESLint Config | ✅ Complete | `.eslintrc.json` |
| Prettier Config | ✅ Complete | `.prettierrc` |
| Design System Foundation | ✅ Complete | `src/styles/globals.css` |
| GitHub Actions CI | ✅ Complete | `.github/workflows/ci.yml` |

---

## 19. Next Steps (Phase 2)

1. **Supabase Setup**
   - Initialize Supabase project
   - Configure Auth providers
   - Create database schema (migrations)
   - Set up RLS policies
   - Configure Storage buckets
   - Enable Realtime
   - Create Edge Functions

2. **Authentication Implementation**
   - Server/client auth utilities
   - Middleware protection
   - Login/Register/Reset flows
   - RBAC permission system

---

*Document Version: 1.0*  
*Last Updated: 2026-07-13*  
*Author: Principal Software Architect*