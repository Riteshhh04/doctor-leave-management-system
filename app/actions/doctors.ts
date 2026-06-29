"use server";

import { auth } from "@/lib/auth";
import { db } from "@/lib/db";
import {
  doctors,
  leaveRequests,
  attendanceRecords,
  notifications,
} from "@/lib/db/schema";
import { eq, and, desc, gte, lte } from "drizzle-orm";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";

async function getUserId() {
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session?.user) throw new Error("Unauthorized");
  return session.user.id;
}

// Doctor Management
export async function getDoctors() {
  return await db.query.doctors.findMany();
}

export async function getDoctorByUserId(userId: string) {
  return await db.query.doctors.findFirst({
    where: eq(doctors.userId, userId),
  });
}

export async function createDoctor(data: {
  name: string;
  specialization: string;
  licenseNumber: string;
  department: string;
  joinDate: string;
}) {
  const userId = await getUserId();

  const existingDoctor = await db.query.doctors.findFirst({
    where: eq(doctors.userId, userId),
  });

  if (existingDoctor) {
    throw new Error("Doctor profile already exists for this user");
  }

  const result = await db.insert(doctors).values({
    userId,
    name: data.name,
    specialization: data.specialization,
    licenseNumber: data.licenseNumber,
    department: data.department,
    joinDate: new Date(data.joinDate),
    status: "active",
  });

  revalidatePath("/");
  return result;
}

export async function updateDoctor(data: {
  name: string;
  specialization: string;
  licenseNumber: string;
  department: string;
  joinDate: string;
  status: string;
}) {
  const userId = await getUserId();

  const doctor = await db.query.doctors.findFirst({
    where: eq(doctors.userId, userId),
  });

  if (!doctor) {
    throw new Error("Doctor profile not found");
  }

  const result = await db
    .update(doctors)
    .set({
      name: data.name,
      specialization: data.specialization,
      licenseNumber: data.licenseNumber,
      department: data.department,
      joinDate: new Date(data.joinDate),
      status: data.status,
      updatedAt: new Date(),
    })
    .where(eq(doctors.userId, userId));

  revalidatePath("/");
  return result;
}

// Leave Requests
export async function getLeaveRequests() {
  const userId = await getUserId();
  const doctor = await getDoctorByUserId(userId);

  if (!doctor) {
    throw new Error("Doctor profile not found");
  }

  return await db.query.leaveRequests.findMany({
    where: eq(leaveRequests.doctorId, doctor.id),
  });
}

export async function createLeaveRequest(data: {
  leaveType: string;
  startDate: string;
  endDate: string;
  reason: string;
}) {
  const userId = await getUserId();
  const doctor = await getDoctorByUserId(userId);

  if (!doctor) {
    throw new Error("Doctor profile not found");
  }

  const result = await db.insert(leaveRequests).values({
    doctorId: doctor.id,
    userId,
    leaveType: data.leaveType,
    startDate: new Date(data.startDate),
    endDate: new Date(data.endDate),
    reason: data.reason,
    status: "pending",
  });

  // Create notification for admin
  await db.insert(notifications).values({
    userId, // Notify the doctor
    title: "Leave Request Submitted",
    message: `Your ${data.leaveType} leave request from ${data.startDate} to ${data.endDate} has been submitted.`,
    type: "info",
    relatedEntityType: "leave_request",
    relatedEntityId: "new",
  });

  revalidatePath("/");
  return result;
}

export async function updateLeaveRequestStatus(
  leaveRequestId: number,
  status: string,
  rejectionReason?: string
) {
  const userId = await getUserId();

  const updateData: any = {
    status,
    approvedBy: userId,
    updatedAt: new Date(),
  };

  if (rejectionReason) {
    updateData.rejectionReason = rejectionReason;
  }

  const result = await db
    .update(leaveRequests)
    .set(updateData)
    .where(eq(leaveRequests.id, leaveRequestId));

  revalidatePath("/");
  return result;
}

// Attendance
export async function getAttendanceRecords(startDate?: string, endDate?: string) {
  const userId = await getUserId();
  const doctor = await getDoctorByUserId(userId);

  if (!doctor) {
    throw new Error("Doctor profile not found");
  }

  let query = db.query.attendanceRecords.findMany({
    where: eq(attendanceRecords.doctorId, doctor.id),
  });

  return await query;
}

export async function recordAttendance(data: {
  date: string;
  checkInTime?: string;
  checkOutTime?: string;
  status: string;
  notes?: string;
}) {
  const userId = await getUserId();
  const doctor = await getDoctorByUserId(userId);

  if (!doctor) {
    throw new Error("Doctor profile not found");
  }

  const result = await db.insert(attendanceRecords).values({
    doctorId: doctor.id,
    userId,
    date: new Date(data.date),
    checkInTime: data.checkInTime ? new Date(data.checkInTime) : null,
    checkOutTime: data.checkOutTime ? new Date(data.checkOutTime) : null,
    status: data.status,
    notes: data.notes,
  });

  revalidatePath("/");
  return result;
}

// Notifications
export async function getNotifications() {
  const userId = await getUserId();
  return await db.query.notifications.findMany({
    where: eq(notifications.userId, userId),
    orderBy: desc(notifications.createdAt),
  });
}

export async function markNotificationAsRead(notificationId: number) {
  const userId = await getUserId();

  const result = await db
    .update(notifications)
    .set({ read: true })
    .where(
      and(
        eq(notifications.id, notificationId),
        eq(notifications.userId, userId)
      )
    );

  revalidatePath("/");
  return result;
}
