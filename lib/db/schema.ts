import {
  pgTable,
  text,
  timestamp,
  boolean,
  serial,
  date,
  jsonb,
  uniqueIndex,
  index,
} from "drizzle-orm/pg-core";

// ============================================
// Better Auth Tables
// ============================================

export const user = pgTable(
  "user",
  {
    id: text("id").primaryKey(),
    email: text("email").notNull().unique(),
    emailVerified: boolean("emailVerified").notNull().default(false),
    name: text("name"),
    image: text("image"),
    role: text("role").default("doctor"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().notNull(),
  },
  (table) => [uniqueIndex("user_email_unique").on(table.email)]
);

export const session = pgTable(
  "session",
  {
    id: text("id").primaryKey(),
    userId: text("userId").notNull(),
    expiresAt: timestamp("expiresAt").notNull(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().notNull(),
  },
  (table) => [index("session_userId_idx").on(table.userId)]
);

export const account = pgTable(
  "account",
  {
    id: text("id").primaryKey(),
    userId: text("userId").notNull(),
    accountId: text("accountId").notNull(),
    providerId: text("providerId").notNull(),
    accessToken: text("accessToken"),
    refreshToken: text("refreshToken"),
    accessTokenExpiresAt: timestamp("accessTokenExpiresAt"),
    refreshTokenExpiresAt: timestamp("refreshTokenExpiresAt"),
    scope: text("scope"),
    password: text("password"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().notNull(),
  },
  (table) => [index("account_userId_idx").on(table.userId)]
);

export const verification = pgTable(
  "verification",
  {
    id: text("id").primaryKey(),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: timestamp("expiresAt").notNull(),
    createdAt: timestamp("createdAt").defaultNow(),
    updatedAt: timestamp("updatedAt").defaultNow(),
  },
  (table) => [index("verification_identifier_idx").on(table.identifier)]
);

// ============================================
// App-Specific Tables
// ============================================

export const doctors = pgTable(
  "doctors",
  {
    id: serial("id").primaryKey(),
    userId: text("userId").notNull().unique(),
    name: text("name").notNull(),
    specialization: text("specialization").notNull(),
    licenseNumber: text("licenseNumber").unique(),
    department: text("department").notNull(),
    joinDate: date("joinDate"),
    status: text("status").default("active"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().notNull(),
  },
  (table) => [
    uniqueIndex("doctors_userId_unique").on(table.userId),
    index("doctors_department_idx").on(table.department),
  ]
);

export const leaveRequests = pgTable(
  "leave_requests",
  {
    id: serial("id").primaryKey(),
    doctorId: serial("doctorId").notNull(),
    userId: text("userId").notNull(),
    leaveType: text("leaveType").notNull(),
    startDate: date("startDate").notNull(),
    endDate: date("endDate").notNull(),
    reason: text("reason"),
    status: text("status").default("pending"),
    approvedBy: text("approvedBy"),
    rejectionReason: text("rejectionReason"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().notNull(),
  },
  (table) => [
    index("leave_requests_userId_idx").on(table.userId),
    index("leave_requests_status_idx").on(table.status),
    index("leave_requests_doctorId_idx").on(table.doctorId),
  ]
);

export const holidays = pgTable(
  "holidays",
  {
    id: serial("id").primaryKey(),
    name: text("name").notNull(),
    date: date("date").notNull().unique(),
    type: text("type").default("national"),
    description: text("description"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().notNull(),
  },
  (table) => [uniqueIndex("holidays_date_unique").on(table.date)]
);

export const attendanceRecords = pgTable(
  "attendance_records",
  {
    id: serial("id").primaryKey(),
    doctorId: serial("doctorId").notNull(),
    userId: text("userId").notNull(),
    date: date("date").notNull(),
    checkInTime: timestamp("checkInTime"),
    checkOutTime: timestamp("checkOutTime"),
    status: text("status").default("present"),
    notes: text("notes"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().notNull(),
  },
  (table) => [
    index("attendance_records_userId_idx").on(table.userId),
    index("attendance_records_date_idx").on(table.date),
  ]
);

export const auditLogs = pgTable(
  "audit_logs",
  {
    id: serial("id").primaryKey(),
    userId: text("userId").notNull(),
    action: text("action").notNull(),
    entityType: text("entityType").notNull(),
    entityId: text("entityId"),
    changes: jsonb("changes"),
    ipAddress: text("ipAddress"),
    userAgent: text("userAgent"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
  },
  (table) => [
    index("audit_logs_userId_idx").on(table.userId),
    index("audit_logs_createdAt_idx").on(table.createdAt),
  ]
);

export const notifications = pgTable(
  "notifications",
  {
    id: serial("id").primaryKey(),
    userId: text("userId").notNull(),
    title: text("title").notNull(),
    message: text("message").notNull(),
    type: text("type").default("info"),
    read: boolean("read").default(false),
    relatedEntityType: text("relatedEntityType"),
    relatedEntityId: text("relatedEntityId"),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt").defaultNow().notNull(),
  },
  (table) => [
    index("notifications_userId_idx").on(table.userId),
    index("notifications_read_idx").on(table.read),
  ]
);
