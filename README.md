# Doctor Leave Management System (DLMS)

A production-ready Next.js 16 application for managing doctor leaves, attendance records, and hospital schedules with Neon PostgreSQL database integration.

## Tech Stack

- **Frontend**: Next.js 16, React 19, Tailwind CSS 4
- **Backend**: Next.js API Routes, Server Actions
- **Database**: Neon PostgreSQL with Drizzle ORM
- **Authentication**: Better Auth with email & password
- **Deployment**: Vercel

## Features

- ✅ Doctor authentication and registration
- ✅ Leave request management (apply, view history, track status)
- ✅ Attendance tracking (check-in/out, daily records)
- ✅ Admin dashboard for approving leaves
- ✅ Holiday calendar management
- ✅ Audit logs for security and compliance
- ✅ Real-time notifications
- ✅ Role-based access control (Doctor/Admin)
- ✅ Responsive design for all devices

## Prerequisites

- Node.js 18+ (LTS)
- npm or your preferred package manager
- A Neon PostgreSQL account
- Vercel account for deployment

## Setup Instructions

### 1. Clone and Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local` and fill in the required variables:

```bash
cp .env.example .env.local
```

**Required environment variables:**

- `DATABASE_URL`: Your Neon PostgreSQL connection string
- `BETTER_AUTH_SECRET`: Generate with: `openssl rand -base64 32`

### 3. Database Setup

The database schema is created automatically via Neon MCP tools. The tables include:

- `user`, `session`, `account`, `verification` (Better Auth tables)
- `doctors`: Doctor profiles and information
- `leave_requests`: Leave application records
- `holidays`: Hospital holiday calendar
- `attendance_records`: Daily attendance logs
- `audit_logs`: Security and change logs
- `notifications`: User notifications

### 4. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Create Your First Account

1. Click "Sign Up" on the login page
2. Register with your email and password
3. You'll be redirected to the dashboard after successful authentication

## Project Structure

```
├── app/
│   ├── api/auth/[...all]/     # Better Auth API routes
│   ├── sign-in/               # Sign-in page
│   ├── sign-up/               # Sign-up page
│   ├── page.tsx               # Home/Dashboard
│   ├── layout.tsx             # Root layout
│   └── globals.css            # Global styles
├── components/
│   ├── dashboard.tsx          # Main dashboard component
│   ├── sidebar.tsx            # Navigation sidebar
│   ├── auth-form.tsx          # Auth form component
│   └── pages/                 # Page components
├── lib/
│   ├── auth.ts                # Better Auth configuration
│   ├── auth-client.ts         # Better Auth client
│   ├── db/
│   │   ├── index.ts           # Drizzle client setup
│   │   └── schema.ts          # Database schema
│   └── db/                    # Database utilities
├── app/actions/               # Server actions
│   └── doctors.ts             # Doctor-related actions
└── scripts/                   # Utility scripts
    └── seed.ts                # Database seeding
```

## Server Actions

All database operations use Next.js Server Actions for type safety and security.

### Doctor Management

```typescript
// Get all doctors
const doctors = await getDoctors();

// Create a new doctor profile
await createDoctor({
  name: "Dr. Smith",
  specialization: "Cardiology",
  licenseNumber: "MED123456",
  department: "Cardiology",
  joinDate: "2024-01-15",
});

// Update doctor profile
await updateDoctor({ /* updated data */ });
```

### Leave Requests

```typescript
// Get user's leave requests
const leaves = await getLeaveRequests();

// Create a leave request
await createLeaveRequest({
  leaveType: "sick",
  startDate: "2024-07-01",
  endDate: "2024-07-05",
  reason: "Medical treatment",
});

// Approve/Reject leave
await updateLeaveRequestStatus(leaveRequestId, "approved");
```

### Attendance

```typescript
// Get attendance records
const records = await getAttendanceRecords();

// Record attendance
await recordAttendance({
  date: "2024-07-01",
  checkInTime: "2024-07-01T09:00:00",
  status: "present",
});
```

## Security Features

- 🔒 Password hashing via Better Auth
- 🔐 Session-based authentication
- 👤 User ID scoping for all queries (no Row Level Security needed)
- 📋 Comprehensive audit logging
- 🛡️ CORS protection with trusted origins
- ✅ Input validation and sanitization

## Deployment to Vercel

### 1. Push to GitHub

```bash
git add .
git commit -m "Initial setup with database integration"
git push
```

### 2. Deploy to Vercel

1. Go to [vercel.com/new](https://vercel.com/new)
2. Select your repository
3. Add environment variables:
   - `DATABASE_URL`
   - `BETTER_AUTH_SECRET`
4. Click "Deploy"

### 3. Post-Deployment

After deployment, run the seed script to populate initial data:

```bash
npm run seed
```

## Database Queries

All queries use Drizzle ORM with type safety. Example:

```typescript
// Get leave requests for a doctor
const requests = await db
  .select()
  .from(leaveRequests)
  .where(
    and(
      eq(leaveRequests.userId, userId),
      eq(leaveRequests.status, "pending")
    )
  );
```

## API Routes

### Authentication

- `POST /api/auth/sign-up` - Register new user
- `POST /api/auth/sign-in` - Login user
- `POST /api/auth/sign-out` - Logout user
- `GET /api/auth/session` - Get current session

## Troubleshooting

### Database Connection Issues

- Verify `DATABASE_URL` is correct
- Check that your Neon project is active
- Ensure you're on the correct network/VPN if required

### Authentication Not Working

- Generate a new `BETTER_AUTH_SECRET` with `openssl rand -base64 32`
- Clear browser cookies and try again
- Check that `BETTER_AUTH_SECRET` is set in environment variables

### Build Errors

- Clear `.next` directory: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`
- Check Node.js version: `node --version` (should be 18+)

## Contributing

When adding new features:

1. Create database schema changes via Neon MCP
2. Update Drizzle schema in `lib/db/schema.ts`
3. Create server actions in `app/actions/`
4. Add components in `components/`
5. Test locally before deploying

## Support

For issues or questions:

1. Check existing GitHub issues
2. Review the [Neon documentation](https://neon.tech/docs)
3. Check the [Better Auth documentation](https://www.better-auth.com)
4. Check the [Next.js documentation](https://nextjs.org/docs)

## License

MIT
