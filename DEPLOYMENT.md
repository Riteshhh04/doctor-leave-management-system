# Deployment Guide - Doctor Leave Management System

## Overview

Your Doctor Leave Management System has been successfully converted from a React + Vite client-side app to a production-ready **Next.js 16** application with **Neon PostgreSQL** database integration and **Better Auth** for authentication.

## What Changed

### Before (Vite + React)
- ❌ Dummy/mock data stored in localStorage
- ❌ Client-side only state management
- ❌ No real database
- ❌ No authentication system
- ❌ Cannot persist data across sessions

### After (Next.js 16 + Neon)
- ✅ Real PostgreSQL database on Neon
- ✅ Better Auth for secure authentication
- ✅ Server-side data persistence
- ✅ Server actions for type-safe data operations
- ✅ Drizzle ORM for queries
- ✅ Role-based access control
- ✅ Audit logging and notifications
- ✅ Production-ready deployment

## Database Schema

7 main tables have been created:

1. **user** - Better Auth users
2. **session** - User sessions
3. **account** - Account credentials
4. **verification** - Email verification
5. **doctors** - Doctor profiles
6. **leave_requests** - Leave applications
7. **holidays** - Hospital holidays
8. **attendance_records** - Daily attendance
9. **audit_logs** - Security logging
10. **notifications** - User notifications

## Local Development

### Prerequisites
- Node.js 18+
- Neon PostgreSQL account
- npm or yarn

### Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables** (`.env.local`):
   ```bash
   DATABASE_URL=your_neon_connection_string
   BETTER_AUTH_SECRET=your_secret_generated_with_openssl_rand_base64_32
   ```

3. **Generate BETTER_AUTH_SECRET** if you don't have one:
   ```bash
   openssl rand -base64 32
   ```

4. **Run development server:**
   ```bash
   npm run dev
   ```

5. **Open browser:**
   - Visit `http://localhost:3000`
   - Sign up or sign in

## Production Deployment (Vercel)

### Step 1: Push to GitHub

```bash
git add .
git commit -m "Production-ready database setup with Next.js and Neon"
git push origin real-database-for-website
```

### Step 2: Deploy to Vercel

**Option A: Using Vercel CLI**
```bash
npm install -g vercel
vercel
```

**Option B: Using Vercel Dashboard**
1. Go to [vercel.com/new](https://vercel.com/new)
2. Select your GitHub repository
3. Click "Import"

### Step 3: Add Environment Variables

In Vercel Project Settings → Environment Variables:

```
DATABASE_URL = postgresql://user:password@host/dbname
BETTER_AUTH_SECRET = your_secret_from_openssl_rand_base64_32
```

### Step 4: Deploy

1. Click "Deploy"
2. Wait for build to complete
3. Your app will be live at `your-project.vercel.app`

## Post-Deployment

### Seed Initial Data

After deployment, seed the database with holidays and initial data:

```bash
npm run seed
```

Or via API:
```bash
curl -X POST https://your-app.vercel.app/api/seed
```

### Verify Deployment

1. Visit your app: `https://your-project.vercel.app`
2. Try signing up with test credentials
3. Verify database connection by creating leave request
4. Check Neon dashboard for data

## Monitoring & Maintenance

### Database Backups
- Neon provides automatic backups
- Access in Neon dashboard → Backups

### Application Logs
- Vercel: Project Settings → Logs
- Database: Neon Console → Monitoring

### Security Checklist
- ✅ Environment variables hidden from repository
- ✅ Password hashing via Better Auth
- ✅ Session-based authentication
- ✅ User ID scoping on all queries
- ✅ HTTPS enforced by Vercel
- ✅ Audit logs tracked

## Common Issues

### "DATABASE_URL not set"
- Add to `.env.local` locally
- Add to Vercel Environment Variables for production

### "BETTER_AUTH_SECRET not set"
- Generate with: `openssl rand -base64 32`
- Add to environment variables

### Cookies not working in preview
- This is expected and handled by the development cookie configuration
- Works perfectly in production

### Build fails with module errors
- Clear `.next`: `rm -rf .next`
- Reinstall: `rm -rf node_modules && npm install`
- Rebuild: `npm run build`

## Database Operations

### Access Database Directly

Via `psql`:
```bash
psql "postgresql://user:password@host/dbname"
```

Via Neon Console:
1. Go to [console.neon.tech](https://console.neon.tech)
2. Select your project
3. Use SQL Editor

### Common Queries

**Get all doctors:**
```sql
SELECT * FROM doctors;
```

**Get pending leave requests:**
```sql
SELECT * FROM leave_requests WHERE status = 'pending';
```

**Get user sessions:**
```sql
SELECT * FROM session WHERE userId = 'user-id';
```

## Scaling & Performance

### Database Optimization
- Indexes are already created on frequently queried columns
- Connection pooling via Neon
- Drizzle ORM uses prepared statements

### Application Optimization
- Next.js 16 with Turbopack (fast builds)
- React 19 with concurrent features
- Tailwind CSS v4 for minimal CSS
- Server-side rendering where appropriate

### Monitoring
- Use Vercel Analytics for performance metrics
- Check Neon dashboard for query performance
- Review audit logs for security

## Cost Optimization

**Neon Pricing:**
- Free tier: Enough for development
- Hobby: $5/month for small projects
- Professional: Pay-as-you-go

**Vercel Pricing:**
- Free tier: 100GB data transfer, good for demos
- Pro: $20/month for production apps
- Enterprise: Custom pricing

## Next Steps

1. **Customize branding** in `components/dashboard.tsx`
2. **Add more features** following the server action pattern
3. **Set up CI/CD** for automatic deployments on git push
4. **Configure custom domain** in Vercel settings
5. **Enable analytics** to track user behavior

## Support Resources

- [Neon Docs](https://neon.tech/docs)
- [Next.js Docs](https://nextjs.org/docs)
- [Better Auth Docs](https://www.better-auth.com)
- [Drizzle ORM Docs](https://orm.drizzle.team)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

## Rollback Procedure

If you need to go back to the old version:

```bash
git checkout main
npm install
npm run dev
```

The old version is still available on the `main` branch.

---

**Your app is production-ready!** 🚀

The database is secure, data persists across sessions, and the system scales with your hospital's needs.
