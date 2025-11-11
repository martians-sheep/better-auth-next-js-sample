# BetterAuth Next.js Sample

A full-featured authentication sample application built with Next.js 15, BetterAuth, Prisma, and SQLite.

## Features

- ✅ **Email/Password Authentication** - Traditional authentication with email and password
- ✅ **GitHub OAuth** - Social authentication with GitHub
- ✅ **Protected Routes** - Middleware-based route protection
- ✅ **Server-Side Validation** - Session validation in Server Components
- ✅ **Client-Side Hooks** - Real-time authentication state with `useSession()`
- ✅ **Prisma + SQLite** - Type-safe database with automatic migrations
- ✅ **TypeScript** - Fully typed codebase
- ✅ **ESLint + Prettier** - Code quality and formatting

## Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Authentication**: [BetterAuth](https://www.better-auth.com/)
- **Database**: [Prisma](https://www.prisma.io/) + SQLite
- **Language**: TypeScript
- **Package Manager**: pnpm

## Prerequisites

- Node.js 18+ installed
- pnpm installed (`npm install -g pnpm`)
- GitHub account (for OAuth setup)

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd better-auth-next-js-sample
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Set up environment variables

Copy the example environment file:

```bash
cp .env.example .env
```

Edit `.env` and configure the following variables:

```env
# BetterAuth Configuration
BETTER_AUTH_SECRET=your-random-32-character-secret-here
BETTER_AUTH_URL=http://localhost:3000

# GitHub OAuth Configuration (see setup instructions below)
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret

# Database
DATABASE_URL="file:./dev.db"
```

**Important**: Generate a secure random secret for `BETTER_AUTH_SECRET`:

```bash
# Using openssl
openssl rand -base64 32

# Or using Node.js
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

### 4. Set up GitHub OAuth App

To enable GitHub authentication, you need to create a GitHub OAuth App:

1. Go to [GitHub Developer Settings](https://github.com/settings/developers)
2. Click **"New OAuth App"**
3. Fill in the application details:
   - **Application name**: `BetterAuth Next.js Sample` (or any name you prefer)
   - **Homepage URL**: `http://localhost:3000`
   - **Authorization callback URL**: `http://localhost:3000/api/auth/callback/github`
4. Click **"Register application"**
5. Copy the **Client ID** and generate a **Client Secret**
6. Add these values to your `.env` file:

```env
GITHUB_CLIENT_ID=your_client_id_here
GITHUB_CLIENT_SECRET=your_client_secret_here
```

### 5. Set up the database

Run Prisma migrations to create the database schema:

```bash
pnpm prisma:generate
pnpm prisma:migrate
```

This will:
- Generate the Prisma Client
- Create the SQLite database at `prisma/dev.db`
- Apply the initial migration with User, Account, Session, and VerificationToken tables

### 6. Start the development server

```bash
pnpm dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

## Usage

### Sign Up / Sign In

1. Navigate to [http://localhost:3000/sign-in](http://localhost:3000/sign-in)
2. Choose one of the authentication methods:
   - **Email/Password**: Create a new account or sign in with existing credentials
   - **GitHub**: Authenticate using your GitHub account

### Access Protected Routes

Once authenticated, you can access protected routes:

- **Dashboard**: [http://localhost:3000/dashboard](http://localhost:3000/dashboard)
  - Only accessible when signed in
  - Displays your session information
  - Server-side session validation

### Sign Out

Click the **"Sign out"** button in the header to end your session.

## Project Structure

```
better-auth-next-js-sample/
├── app/
│   ├── (auth)/
│   │   ├── sign-in/
│   │   │   └── page.tsx          # Sign-in/Sign-up page
│   │   └── actions.ts            # Server Actions for email auth
│   ├── api/
│   │   └── auth/
│   │       └── [...all]/
│   │           └── route.ts      # BetterAuth API routes
│   ├── dashboard/
│   │   └── page.tsx              # Protected dashboard page
│   ├── layout.tsx                # Root layout
│   └── page.tsx                  # Home page
├── src/
│   ├── lib/
│   │   ├── auth.ts               # BetterAuth server instance
│   │   └── auth-client.ts        # BetterAuth React client
│   └── components/
│       └── Header.tsx            # Navigation header
├── prisma/
│   └── schema.prisma             # Database schema
├── .env                          # Environment variables (not in git)
├── .env.example                  # Environment variables template
├── middleware.ts                 # Route protection middleware
├── package.json                  # Dependencies and scripts
└── tsconfig.json                 # TypeScript configuration
```

## Available Scripts

```bash
# Development
pnpm dev              # Start development server
pnpm build            # Build for production
pnpm start            # Start production server

# Code Quality
pnpm lint             # Run ESLint (must pass with zero warnings)

# Database
pnpm prisma:generate  # Generate Prisma Client
pnpm prisma:migrate   # Run database migrations
pnpm db:reset         # Reset database and re-run migrations
```

## Key Files Explained

### `/src/lib/auth.ts`

Server-side BetterAuth configuration:
- Prisma adapter for SQLite
- Email/Password authentication enabled
- GitHub OAuth provider
- `nextCookies()` plugin for Server Action cookie support

### `/src/lib/auth-client.ts`

Client-side BetterAuth setup:
- React hooks for authentication (`useSession()`, `signIn()`, `signOut()`)
- Type inference for Session

### `/app/api/auth/[...all]/route.ts`

API route handler for BetterAuth endpoints:
- Handles all authentication requests (sign-in, sign-up, OAuth callbacks, etc.)

### `/middleware.ts`

Route protection middleware:
- Checks for session cookie on protected routes
- Redirects unauthenticated users to `/sign-in`
- Final validation is done server-side in page components

### `/app/(auth)/actions.ts`

Server Actions for email authentication:
- `signInWithEmail()` - Email/password sign-in
- `signUpWithEmail()` - New user registration

## Troubleshooting

### Cookie is not being set

**Solution**: Make sure you have the `nextCookies()` plugin configured in `/src/lib/auth.ts`:

```typescript
export const auth = betterAuth({
  // ... other config
  plugins: [nextCookies()],
});
```

### GitHub OAuth fails with "Redirect URI mismatch"

**Solution**: Verify that your GitHub OAuth App's callback URL is exactly:
```
http://localhost:3000/api/auth/callback/github
```

### Prisma migration fails

**Solution**: Delete the existing database and re-run migrations:

```bash
pnpm db:reset
```

### TypeScript errors

**Solution**: Regenerate Prisma Client:

```bash
pnpm prisma:generate
```

### Session not persisting

**Solution**: Check that:
1. `BETTER_AUTH_SECRET` is set in `.env`
2. Cookies are enabled in your browser
3. You're accessing the app via `http://localhost:3000` (not `127.0.0.1`)

## Security Considerations

- **Never commit `.env`** - Contains sensitive credentials
- **Use a strong secret** - `BETTER_AUTH_SECRET` should be at least 32 random bytes
- **HTTPS in production** - Always use HTTPS for production deployments
- **Rotate secrets** - Periodically rotate OAuth secrets and auth secrets
- **Cookie security** - BetterAuth automatically sets `HttpOnly`, `Secure`, and `SameSite` attributes

## Production Deployment

Before deploying to production:

1. **Generate a new `BETTER_AUTH_SECRET`**:
   ```bash
   openssl rand -base64 32
   ```

2. **Update `BETTER_AUTH_URL`** to your production domain:
   ```env
   BETTER_AUTH_URL=https://yourdomain.com
   ```

3. **Update GitHub OAuth App**:
   - Create a new OAuth App for production
   - Set callback URL: `https://yourdomain.com/api/auth/callback/github`

4. **Use a production database**:
   - Consider migrating to PostgreSQL for production
   - Update `DATABASE_URL` in `.env`

5. **Run production build**:
   ```bash
   pnpm build
   pnpm start
   ```

## License

MIT

## Resources

- [BetterAuth Documentation](https://www.better-auth.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [GitHub OAuth Apps](https://docs.github.com/en/apps/oauth-apps)
