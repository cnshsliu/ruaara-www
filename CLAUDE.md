# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Tech Stack

- **Framework**: SvelteKit with TypeScript
- **Styling**: Tailwind CSS v4
- **Database**: PostgreSQL with Drizzle ORM
- **Authentication**: Lucia v3 (custom implementation with sessions)
- **Internationalization**: Inlang Paraglide
- **Build Tool**: Vite

## Key Commands

```bash
# Development
pnpm dev                    # Start dev server
pnpm build                  # Build for production
pnpm preview                # Preview production build

# Code Quality
pnpm check                  # Type checking and Svelte diagnostics
pnpm lint                   # ESLint + Prettier
pnpm format                 # Format code with Prettier

# Database
pnpm db:start              # Start PostgreSQL with Docker
pnpm db:push               # Push schema changes to database
pnpm db:migrate            # Run migrations
pnpm db:studio             # Open Drizzle Studio

# Environment Setup
DATABASE_URL=postgresql://root:mysecretpassword@localhost:5432/local
```

## Architecture Overview

### Authentication Flow
- **Session-based**: Uses secure HTTP-only cookies
- **Token management**: `src/lib/server/auth.ts` handles session creation/validation
- **Middleware**: `src/hooks.server.ts` validates sessions on every request
- **User schema**: Simple user table with username/password hash

### Database Structure
- **Location**: `src/lib/server/db/`
- **Schema**: `schema.ts` defines User and Session tables
- **Client**: PostgreSQL via Drizzle ORM
- **Connection**: Uses `postgres` package for connection pooling

### Internationalization
- **Engine**: Inlang Paraglide v2
- **Languages**: English (en) and Chinese (cn)
- **Location**: Messages in `messages/` and compiled to `src/lib/paraglide/`
- **Middleware**: Language detection and routing in `hooks.server.ts`

### Key Files
- `src/hooks.server.ts`: Auth + i18n middleware
- `src/lib/server/auth.ts`: Session management utilities
- `src/lib/server/db/schema.ts`: Database schema
- `src/routes/demo/`: Demo routes for auth and i18n features