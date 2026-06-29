export type Department =
  | 'Cardiology'
  | 'ICU'
  | 'Pediatrics'
  | 'Orthopedics'
  | 'Radiology'
  | 'Emergency Medicine'
  | 'Surgery'
  | 'Medicine'
  | 'Gynecology';

export type LeaveType =
  | 'Casual Leave (CL)'
  | 'Sick Leave (SL)'
  | 'Emergency Leave'
  | 'Half Day Leave'
  | 'Compensatory Off';

export type LeaveStatus = 'Pending' | 'Approved' | 'Rejected' | 'Cancelled';

export interface LeaveBalances {
  'Casual Leave (CL)': number;
  'Sick Leave (SL)': number;
  'Emergency Leave': number;
  'Half Day Leave': number;
  'Compensatory Off': number;
}

export interface Doctor {
  id: string; // e.g., DOC101
  name: string;
  department: Department;
  email: string;
  mobile: string;
  joiningDate: string;
  password: string;
  status: 'Active' | 'Inactive';
  avatar?: string;
  leaveBalance: LeaveBalances;
}

export interface LeaveRequest {
  id: string; // e.g., L-2026-001
  doctorId: string;
  doctorName: string;
  department: Department;
  leaveType: LeaveType;
  fromDate: string; // YYYY-MM-DD
  toDate: string;   // YYYY-MM-DD
  totalDays: number;
  reason: string;
  contactNumber: string;
  status: LeaveStatus;
  appliedDate: string; // YYYY-MM-DD HH:mm
  approvedBy?: string; // Admin Name / ID
  remarks?: string;
}

export interface AttendanceRecord {
  id: string;
  doctorId: string;
  doctorName: string;
  department: Department;
  date: string; // YYYY-MM-DD
  status: 'Present' | 'On Leave' | 'Half Day' | 'On Duty (Emergency)';
  checkInTime?: string;
}

export interface Holiday {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  type: 'Public Holiday' | 'Hospital Holiday';
  description?: string;
}

export interface AuditLog {
  id: string;
  actorName: string;
  actorRole: 'Admin' | 'Doctor' | 'System';
  action: string;
  timestamp: string; // formatted date string
  details?: string;
}

export interface AppNotification {
  id: string;
  recipientId: string; // 'ALL_ADMINS' or specific doctorId
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'info' | 'success' | 'warning' | 'error';
}

export interface SimulatedEmail {
  id: string;
  to: string;
  subject: string;
  body: string;
  timestamp: string;
}
