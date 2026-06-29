import { Doctor, LeaveRequest, AttendanceRecord, Holiday, AuditLog, Department } from '../types';

export const ADMIN_USER = {
  id: 'ADM001',
  name: 'Dr. Robert Sterling (MD)',
  role: 'Medical Services Head',
  email: 'admin.mshead@hospital.org',
  department: 'Medical Administration',
};

export const INITIAL_DOCTORS: Doctor[] = [
  {
    id: 'DOC101',
    name: 'Dr. Sarah Jenkins',
    department: 'Cardiology',
    email: 's.jenkins@hospital.org',
    mobile: '+1 (555) 234-5678',
    joiningDate: '2021-03-15',
    password: 'password123',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=300&q=80',
    leaveBalance: {
      'Casual Leave (CL)': 10,
      'Sick Leave (SL)': 8,
      'Emergency Leave': 4,
      'Half Day Leave': 6,
      'Compensatory Off': 3,
    },
  },
  {
    id: 'DOC102',
    name: 'Dr. Marcus Vance',
    department: 'ICU',
    email: 'm.vance@hospital.org',
    mobile: '+1 (555) 345-6789',
    joiningDate: '2019-08-01',
    password: 'password123',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=300&q=80',
    leaveBalance: {
      'Casual Leave (CL)': 11,
      'Sick Leave (SL)': 9,
      'Emergency Leave': 5,
      'Half Day Leave': 8,
      'Compensatory Off': 2,
    },
  },
  {
    id: 'DOC103',
    name: 'Dr. Emily Chen',
    department: 'Pediatrics',
    email: 'e.chen@hospital.org',
    mobile: '+1 (555) 456-7890',
    joiningDate: '2022-01-10',
    password: 'password123',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1594824813585-1393693240e8?auto=format&fit=crop&w=300&q=80',
    leaveBalance: {
      'Casual Leave (CL)': 12,
      'Sick Leave (SL)': 10,
      'Emergency Leave': 5,
      'Half Day Leave': 8,
      'Compensatory Off': 4,
    },
  },
  {
    id: 'DOC104',
    name: 'Dr. Alexander Wright',
    department: 'Orthopedics',
    email: 'a.wright@hospital.org',
    mobile: '+1 (555) 567-8901',
    joiningDate: '2018-05-20',
    password: 'password123',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=300&q=80',
    leaveBalance: {
      'Casual Leave (CL)': 9,
      'Sick Leave (SL)': 7,
      'Emergency Leave': 3,
      'Half Day Leave': 5,
      'Compensatory Off': 1,
    },
  },
  {
    id: 'DOC105',
    name: 'Dr. Priya Patel',
    department: 'Radiology',
    email: 'p.patel@hospital.org',
    mobile: '+1 (555) 678-9012',
    joiningDate: '2023-02-14',
    password: 'password123',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&w=300&q=80',
    leaveBalance: {
      'Casual Leave (CL)': 12,
      'Sick Leave (SL)': 10,
      'Emergency Leave': 5,
      'Half Day Leave': 8,
      'Compensatory Off': 4,
    },
  },
  {
    id: 'DOC106',
    name: 'Dr. David Martinez',
    department: 'Emergency Medicine',
    email: 'd.martinez@hospital.org',
    mobile: '+1 (555) 789-0123',
    joiningDate: '2020-11-01',
    password: 'password123',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=300&q=80',
    leaveBalance: {
      'Casual Leave (CL)': 8,
      'Sick Leave (SL)': 6,
      'Emergency Leave': 2,
      'Half Day Leave': 4,
      'Compensatory Off': 0,
    },
  },
  {
    id: 'DOC107',
    name: 'Dr. James Holloway',
    department: 'Surgery',
    email: 'j.holloway@hospital.org',
    mobile: '+1 (555) 890-1234',
    joiningDate: '2017-04-12',
    password: 'password123',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    leaveBalance: {
      'Casual Leave (CL)': 11,
      'Sick Leave (SL)': 10,
      'Emergency Leave': 5,
      'Half Day Leave': 7,
      'Compensatory Off': 3,
    },
  },
  {
    id: 'DOC108',
    name: 'Dr. Rebecca Foster',
    department: 'Medicine',
    email: 'r.foster@hospital.org',
    mobile: '+1 (555) 901-2345',
    joiningDate: '2021-09-01',
    password: 'password123',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
    leaveBalance: {
      'Casual Leave (CL)': 12,
      'Sick Leave (SL)': 9,
      'Emergency Leave': 4,
      'Half Day Leave': 8,
      'Compensatory Off': 2,
    },
  },
  {
    id: 'DOC109',
    name: 'Dr. Sophia Rodriguez',
    department: 'Gynecology',
    email: 's.rodriguez@hospital.org',
    mobile: '+1 (555) 012-3456',
    joiningDate: '2019-12-15',
    password: 'password123',
    status: 'Active',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    leaveBalance: {
      'Casual Leave (CL)': 10,
      'Sick Leave (SL)': 8,
      'Emergency Leave': 3,
      'Half Day Leave': 6,
      'Compensatory Off': 2,
    },
  },
  {
    id: 'DOC110',
    name: 'Dr. Kenneth Thorne',
    department: 'Cardiology',
    email: 'k.thorne@hospital.org',
    mobile: '+1 (555) 123-9876',
    joiningDate: '2023-06-01',
    password: 'password123',
    status: 'Inactive',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    leaveBalance: {
      'Casual Leave (CL)': 12,
      'Sick Leave (SL)': 10,
      'Emergency Leave': 5,
      'Half Day Leave': 8,
      'Compensatory Off': 4,
    },
  }
];

export const todayStr = new Date().toISOString().split('T')[0];

export const getRelativeDate = (daysOffset: number) => {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return d.toISOString().split('T')[0];
};

export const INITIAL_LEAVES: LeaveRequest[] = [
  {
    id: 'L-2026-001',
    doctorId: 'DOC101',
    doctorName: 'Dr. Sarah Jenkins',
    department: 'Cardiology',
    leaveType: 'Casual Leave (CL)',
    fromDate: todayStr,
    toDate: getRelativeDate(1),
    totalDays: 2,
    reason: 'Attending National Cardiology Medical Conference in Boston.',
    contactNumber: '+1 (555) 234-5678',
    status: 'Approved',
    appliedDate: getRelativeDate(-4) + ' 09:30',
    approvedBy: 'Dr. Robert Sterling',
    remarks: 'Approved. Ensure Dr. Thorne covers ward rounds.',
  },
  {
    id: 'L-2026-002',
    doctorId: 'DOC102',
    doctorName: 'Dr. Marcus Vance',
    department: 'ICU',
    leaveType: 'Emergency Leave',
    fromDate: todayStr,
    toDate: todayStr,
    totalDays: 1,
    reason: 'Family medical emergency requiring immediate travel.',
    contactNumber: '+1 (555) 345-6789',
    status: 'Approved',
    appliedDate: getRelativeDate(-1) + ' 16:45',
    approvedBy: 'Dr. Robert Sterling',
    remarks: 'Approved on urgent basis. Take care.',
  },
  {
    id: 'L-2026-003',
    doctorId: 'DOC103',
    doctorName: 'Dr. Emily Chen',
    department: 'Pediatrics',
    leaveType: 'Sick Leave (SL)',
    fromDate: getRelativeDate(2),
    toDate: getRelativeDate(4),
    totalDays: 3,
    reason: 'Scheduled dental surgery and recovery.',
    contactNumber: '+1 (555) 456-7890',
    status: 'Pending',
    appliedDate: getRelativeDate(-1) + ' 11:15',
  },
  {
    id: 'L-2026-004',
    doctorId: 'DOC104',
    doctorName: 'Dr. Alexander Wright',
    department: 'Orthopedics',
    leaveType: 'Casual Leave (CL)',
    fromDate: getRelativeDate(5),
    toDate: getRelativeDate(7),
    totalDays: 3,
    reason: 'Personal family vacation.',
    contactNumber: '+1 (555) 567-8901',
    status: 'Pending',
    appliedDate: todayStr + ' 08:20',
  },
  {
    id: 'L-2026-005',
    doctorId: 'DOC106',
    doctorName: 'Dr. David Martinez',
    department: 'Emergency Medicine',
    leaveType: 'Half Day Leave',
    fromDate: getRelativeDate(-2),
    toDate: getRelativeDate(-2),
    totalDays: 0.5,
    reason: 'Personal banking and documentation work.',
    contactNumber: '+1 (555) 789-0123',
    status: 'Approved',
    appliedDate: getRelativeDate(-5) + ' 10:00',
    approvedBy: 'Dr. Robert Sterling',
    remarks: 'Approved for afternoon shift.',
  },
  {
    id: 'L-2026-006',
    doctorId: 'DOC107',
    doctorName: 'Dr. James Holloway',
    department: 'Surgery',
    leaveType: 'Casual Leave (CL)',
    fromDate: getRelativeDate(-10),
    toDate: getRelativeDate(-8),
    totalDays: 3,
    reason: 'Attending brother wedding out of state.',
    contactNumber: '+1 (555) 890-1234',
    status: 'Rejected',
    appliedDate: getRelativeDate(-15) + ' 14:10',
    approvedBy: 'Dr. Robert Sterling',
    remarks: 'Rejected due to critical shortage of senior surgeons during joint inspection week.',
  },
  {
    id: 'L-2026-007',
    doctorId: 'DOC109',
    doctorName: 'Dr. Sophia Rodriguez',
    department: 'Gynecology',
    leaveType: 'Compensatory Off',
    fromDate: getRelativeDate(3),
    toDate: getRelativeDate(3),
    totalDays: 1,
    reason: 'Comp off against Sunday emergency surgical duty.',
    contactNumber: '+1 (555) 012-3456',
    status: 'Pending',
    appliedDate: todayStr + ' 10:05',
  }
];

export const INITIAL_HOLIDAYS: Holiday[] = [
  {
    id: 'H-001',
    title: 'New Year Day',
    date: '2026-01-01',
    type: 'Public Holiday',
    description: 'National Public Holiday',
  },
  {
    id: 'H-002',
    title: 'Hospital Foundation Day',
    date: '2026-02-24',
    type: 'Hospital Holiday',
    description: 'Annual celebrations & awards ceremony',
  },
  {
    id: 'H-003',
    title: 'Good Friday',
    date: '2026-04-03',
    type: 'Public Holiday',
    description: 'National Public Holiday',
  },
  {
    id: 'H-004',
    title: 'Memorial Day',
    date: '2026-05-25',
    type: 'Public Holiday',
    description: 'National Public Holiday',
  },
  {
    id: 'H-005',
    title: 'Independence Day',
    date: '2026-07-04',
    type: 'Public Holiday',
    description: 'National Public Holiday',
  },
  {
    id: 'H-006',
    title: 'Labor Day',
    date: '2026-09-07',
    type: 'Public Holiday',
    description: 'National Public Holiday',
  },
  {
    id: 'H-007',
    title: 'Annual Hospital Maintenance Day',
    date: '2026-10-15',
    type: 'Hospital Holiday',
    description: 'Routine major sanitization and equipment upgrades (OPD closed)',
  },
  {
    id: 'H-008',
    title: 'Thanksgiving Day',
    date: '2026-11-26',
    type: 'Public Holiday',
    description: 'National Public Holiday',
  },
  {
    id: 'H-009',
    title: 'Christmas Day',
    date: '2026-12-25',
    type: 'Public Holiday',
    description: 'National Public Holiday',
  }
];

export const INITIAL_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'LOG-001',
    actorName: 'Dr. Sarah Jenkins',
    actorRole: 'Doctor',
    action: 'Applied for Casual Leave (CL) (2 days)',
    timestamp: getRelativeDate(-4) + ' 09:30:12',
    details: 'From ' + todayStr + ' to ' + getRelativeDate(1),
  },
  {
    id: 'LOG-002',
    actorName: 'Dr. Robert Sterling',
    actorRole: 'Admin',
    action: 'Approved Leave Request L-2026-001 for Dr. Sarah Jenkins',
    timestamp: getRelativeDate(-3) + ' 10:15:00',
    details: 'Remarks: Approved. Ensure Dr. Thorne covers ward rounds.',
  },
  {
    id: 'LOG-003',
    actorName: 'Dr. Marcus Vance',
    actorRole: 'Doctor',
    action: 'Applied for Emergency Leave (1 day)',
    timestamp: getRelativeDate(-1) + ' 16:45:22',
    details: 'From ' + todayStr + ' to ' + todayStr,
  },
  {
    id: 'LOG-004',
    actorName: 'Dr. Robert Sterling',
    actorRole: 'Admin',
    action: 'Approved Leave Request L-2026-002 for Dr. Marcus Vance',
    timestamp: getRelativeDate(-1) + ' 17:02:11',
    details: 'Remarks: Approved on urgent basis. Take care.',
  },
  {
    id: 'LOG-005',
    actorName: 'Dr. Emily Chen',
    actorRole: 'Doctor',
    action: 'Applied for Sick Leave (SL) (3 days)',
    timestamp: getRelativeDate(-1) + ' 11:15:44',
    details: 'From ' + getRelativeDate(2) + ' to ' + getRelativeDate(4),
  },
  {
    id: 'LOG-006',
    actorName: 'Dr. Alexander Wright',
    actorRole: 'Doctor',
    action: 'Applied for Casual Leave (CL) (3 days)',
    timestamp: todayStr + ' 08:20:10',
    details: 'From ' + getRelativeDate(5) + ' to ' + getRelativeDate(7),
  },
  {
    id: 'LOG-007',
    actorName: 'Dr. Sophia Rodriguez',
    actorRole: 'Doctor',
    action: 'Applied for Compensatory Off (1 day)',
    timestamp: todayStr + ' 10:05:30',
    details: 'From ' + getRelativeDate(3) + ' to ' + getRelativeDate(3),
  }
];

// Generate attendance records for past 7 days up to today
export const INITIAL_ATTENDANCE: AttendanceRecord[] = [];
for (let i = -7; i <= 0; i++) {
  const d = getRelativeDate(i);
  INITIAL_DOCTORS.forEach((doc) => {
    if (doc.status === 'Inactive') return;
    // Check if doctor had approved leave on this date
    const onLeave = INITIAL_LEAVES.some(
      (l) => l.doctorId === doc.id && l.status === 'Approved' && l.fromDate <= d && l.toDate >= d
    );
    let status: 'Present' | 'On Leave' | 'Half Day' = 'Present';
    if (onLeave) {
      status = 'On Leave';
    } else if (i === -2 && doc.id === 'DOC106') {
      status = 'Half Day';
    }
    INITIAL_ATTENDANCE.push({
      id: `ATT-${doc.id}-${d}`,
      doctorId: doc.id,
      doctorName: doc.name,
      department: doc.department,
      date: d,
      status,
      checkInTime: status === 'Present' ? '08:' + (10 + Math.floor(Math.random() * 20)) : undefined,
    });
  });
}

export const DEPARTMENTS_LIST: Department[] = [
  'Cardiology',
  'ICU',
  'Pediatrics',
  'Orthopedics',
  'Radiology',
  'Emergency Medicine',
  'Surgery',
  'Medicine',
  'Gynecology',
];
