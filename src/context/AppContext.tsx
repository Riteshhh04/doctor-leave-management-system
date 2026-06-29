import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Doctor,
  LeaveRequest,
  AttendanceRecord,
  Holiday,
  AuditLog,
  AppNotification,
  SimulatedEmail,
  LeaveStatus
} from '../types';
import {
  ADMIN_USER,
  INITIAL_DOCTORS,
  INITIAL_LEAVES,
  INITIAL_HOLIDAYS,
  INITIAL_AUDIT_LOGS,
  INITIAL_ATTENDANCE
} from '../data/mockData';

interface UserSession {
  role: 'Admin' | 'Doctor';
  data: Doctor | typeof ADMIN_USER;
}

interface AppContextType {
  currentUser: UserSession | null;
  login: (id: string, pass: string) => { success: boolean; error?: string };
  logout: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  doctors: Doctor[];
  addDoctor: (doc: Omit<Doctor, 'id'>) => void;
  updateDoctor: (id: string, doc: Partial<Doctor>) => void;
  deleteDoctor: (id: string) => void;
  toggleDoctorStatus: (id: string) => void;
  leaves: LeaveRequest[];
  applyLeave: (leave: Omit<LeaveRequest, 'id' | 'status' | 'appliedDate'>) => { success: boolean; error?: string };
  approveLeave: (leaveId: string) => void;
  rejectLeave: (leaveId: string, remarks: string) => void;
  cancelLeave: (leaveId: string) => void;
  attendance: AttendanceRecord[];
  holidays: Holiday[];
  addHoliday: (holiday: Omit<Holiday, 'id'>) => void;
  deleteHoliday: (id: string) => void;
  auditLogs: AuditLog[];
  notifications: AppNotification[];
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  simulatedEmails: SimulatedEmail[];
  latestEmailToast: SimulatedEmail | null;
  closeEmailToast: () => void;
  sessionRemaining: number;
  resetSession: () => void;
  autoLogoutEnabled: boolean;
  setAutoLogoutEnabled: (val: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const LOCAL_STORAGE_KEYS = {
  DOCTORS: 'dlms_doctors_v1',
  LEAVES: 'dlms_leaves_v1',
  HOLIDAYS: 'dlms_holidays_v1',
  AUDIT_LOGS: 'dlms_audit_logs_v1',
  ATTENDANCE: 'dlms_attendance_v1',
  USER: 'dlms_current_user_v1',
  NOTIFICATIONS: 'dlms_notifications_v1',
  EMAILS: 'dlms_emails_v1',
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Load initial state
  const [doctors, setDoctors] = useState<Doctor[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.DOCTORS);
    return saved ? JSON.parse(saved) : INITIAL_DOCTORS;
  });

  const [leaves, setLeaves] = useState<LeaveRequest[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.LEAVES);
    return saved ? JSON.parse(saved) : INITIAL_LEAVES;
  });

  const [holidays, setHolidays] = useState<Holiday[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.HOLIDAYS);
    return saved ? JSON.parse(saved) : INITIAL_HOLIDAYS;
  });

  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.AUDIT_LOGS);
    return saved ? JSON.parse(saved) : INITIAL_AUDIT_LOGS;
  });

  const [attendance, setAttendance] = useState<AttendanceRecord[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.ATTENDANCE);
    return saved ? JSON.parse(saved) : INITIAL_ATTENDANCE;
  });

  const [currentUser, setCurrentUser] = useState<UserSession | null>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.USER);
    return saved ? JSON.parse(saved) : null;
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.NOTIFICATIONS);
    return saved ? JSON.parse(saved) : [
      {
        id: 'NOTIF-1',
        recipientId: 'ALL_ADMINS',
        title: 'System Initialized',
        message: 'Welcome to MedLeave Portal. 4 pending leave requests require review.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        read: false,
        type: 'info'
      }
    ];
  });

  const [simulatedEmails, setSimulatedEmails] = useState<SimulatedEmail[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEYS.EMAILS);
    return saved ? JSON.parse(saved) : [];
  });

  const [latestEmailToast, setLatestEmailToast] = useState<SimulatedEmail | null>(null);

  const [activeTab, setActiveTab] = useState<string>('dashboard');

  // Auto Logout simulation (15 minutes inactivity = 900s, or demo fast 300s)
  const [autoLogoutEnabled, setAutoLogoutEnabled] = useState<boolean>(true);
  const [sessionRemaining, setSessionRemaining] = useState<number>(900);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.DOCTORS, JSON.stringify(doctors));
  }, [doctors]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.LEAVES, JSON.stringify(leaves));
  }, [leaves]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.HOLIDAYS, JSON.stringify(holidays));
  }, [holidays]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.AUDIT_LOGS, JSON.stringify(auditLogs));
  }, [auditLogs]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.ATTENDANCE, JSON.stringify(attendance));
  }, [attendance]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(LOCAL_STORAGE_KEYS.USER, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(LOCAL_STORAGE_KEYS.USER);
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.EMAILS, JSON.stringify(simulatedEmails));
  }, [simulatedEmails]);

  // Session inactivity timer
  useEffect(() => {
    if (!currentUser || !autoLogoutEnabled) return;
    const interval = setInterval(() => {
      setSessionRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          logout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [currentUser, autoLogoutEnabled]);

  const resetSession = () => {
    setSessionRemaining(900);
  };

  const addAuditLog = (actorName: string, actorRole: 'Admin' | 'Doctor' | 'System', action: string, details?: string) => {
    const newLog: AuditLog = {
      id: `LOG-${Date.now()}`,
      actorName,
      actorRole,
      action,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      details,
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  const sendEmail = (to: string, subject: string, body: string) => {
    const newEmail: SimulatedEmail = {
      id: `EMAIL-${Date.now()}`,
      to,
      subject,
      body,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    };
    setSimulatedEmails((prev) => [newEmail, ...prev]);
    setLatestEmailToast(newEmail);
  };

  const closeEmailToast = () => setLatestEmailToast(null);

  const addNotification = (recipientId: string, title: string, message: string, type: 'info' | 'success' | 'warning' | 'error') => {
    const notif: AppNotification = {
      id: `NOTIF-${Date.now()}`,
      recipientId,
      title,
      message,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      read: false,
      type
    };
    setNotifications((prev) => [notif, ...prev]);
  };

  const login = (id: string, pass: string) => {
    resetSession();
    if (id.trim().toUpperCase() === 'ADM001') {
      if (pass === 'admin123' || pass === 'password123') {
        const session: UserSession = { role: 'Admin', data: ADMIN_USER };
        setCurrentUser(session);
        setActiveTab('dashboard');
        addAuditLog(ADMIN_USER.name, 'Admin', 'Logged into Admin Portal');
        return { success: true };
      }
      return { success: false, error: 'Invalid admin password. Default demo password is: admin123' };
    }

    const doc = doctors.find((d) => d.id.toUpperCase() === id.trim().toUpperCase());
    if (doc) {
      if (doc.status === 'Inactive') {
        return { success: false, error: 'Your doctor account is currently deactivated. Please contact Medical Administration.' };
      }
      if (doc.password === pass || pass === 'password123') {
        const session: UserSession = { role: 'Doctor', data: doc };
        setCurrentUser(session);
        setActiveTab('dashboard');
        addAuditLog(doc.name, 'Doctor', 'Logged into Doctor Portal');
        return { success: true };
      }
      return { success: false, error: 'Invalid password. Default demo password is: password123' };
    }

    return { success: false, error: `Employee ID "${id}" not found. Try DOC101, DOC102, or ADM001.` };
  };

  const logout = () => {
    if (currentUser) {
      addAuditLog(currentUser.data.name, currentUser.role, 'Logged out');
    }
    setCurrentUser(null);
    setActiveTab('dashboard');
  };

  // DOCTOR MANAGEMENT
  const addDoctor = (docData: Omit<Doctor, 'id'>) => {
    const newId = `DOC${100 + doctors.length + Math.floor(Math.random() * 10)}`;
    const newDoc: Doctor = { ...docData, id: newId };
    setDoctors((prev) => [newDoc, ...prev]);
    addAuditLog(currentUser?.data.name || 'Admin', 'Admin', `Added new doctor: ${newDoc.name} (${newId})`);
    addNotification('ALL_ADMINS', 'New Doctor Added', `${newDoc.name} joined ${newDoc.department} department.`, 'success');
  };

  const updateDoctor = (id: string, updated: Partial<Doctor>) => {
    setDoctors((prev) => prev.map((d) => (d.id === id ? { ...d, ...updated } : d)));
    if (currentUser && currentUser.role === 'Doctor' && currentUser.data.id === id) {
      setCurrentUser((prev) => prev ? { ...prev, data: { ...prev.data, ...updated } as Doctor } : null);
    }
    addAuditLog(currentUser?.data.name || 'User', currentUser?.role || 'Admin', `Updated doctor details for ID: ${id}`);
  };

  const deleteDoctor = (id: string) => {
    const doc = doctors.find((d) => d.id === id);
    setDoctors((prev) => prev.filter((d) => d.id !== id));
    addAuditLog(currentUser?.data.name || 'Admin', 'Admin', `Deleted doctor: ${doc?.name || id}`);
  };

  const toggleDoctorStatus = (id: string) => {
    setDoctors((prev) =>
      prev.map((d) => {
        if (d.id === id) {
          const nextStatus = d.status === 'Active' ? 'Inactive' : 'Active';
          addAuditLog(currentUser?.data.name || 'Admin', 'Admin', `Changed account status of ${d.name} to ${nextStatus}`);
          return { ...d, status: nextStatus };
        }
        return d;
      })
    );
  };

  // LEAVE MANAGEMENT
  const applyLeave = (leaveData: Omit<LeaveRequest, 'id' | 'status' | 'appliedDate'>) => {
    const doc = doctors.find((d) => d.id === leaveData.doctorId);
    if (!doc) return { success: false, error: 'Doctor record not found.' };

    const balance = doc.leaveBalance[leaveData.leaveType];
    if (balance < leaveData.totalDays) {
      return {
        success: false,
        error: `Insufficient leave balance for ${leaveData.leaveType}. Available: ${balance} days. Requested: ${leaveData.totalDays} days.`,
      };
    }

    const newId = `L-2026-${String(leaves.length + 1).padStart(3, '0')}`;
    const newLeave: LeaveRequest = {
      ...leaveData,
      id: newId,
      status: 'Pending',
      appliedDate: new Date().toISOString().replace('T', ' ').substring(0, 16),
    };

    setLeaves((prev) => [newLeave, ...prev]);

    addAuditLog(doc.name, 'Doctor', `Applied for ${leaveData.leaveType} (${leaveData.totalDays} days)`, `Dates: ${leaveData.fromDate} to ${leaveData.toDate}`);
    
    // Notifications
    addNotification('ALL_ADMINS', 'New Leave Request', `${doc.name} (${doc.department}) applied for ${leaveData.totalDays} days ${leaveData.leaveType}.`, 'info');
    
    // Email Simulation
    sendEmail(
      'admin.mshead@hospital.org',
      `[DLMS Action Required] Leave Request from ${doc.name} (${newId})`,
      `Hello Dr. Robert Sterling,\n\n${doc.name} (${doc.department}) has applied for ${leaveData.leaveType} from ${leaveData.fromDate} to ${leaveData.toDate} (${leaveData.totalDays} days).\n\nReason: "${leaveData.reason}"\nEmergency Contact: ${leaveData.contactNumber}\n\nPlease review and approve/reject in the MedLeave Admin Portal.`
    );
    sendEmail(
      doc.email,
      `[DLMS Confirmation] Leave Applied Successfully (${newId})`,
      `Dear ${doc.name},\n\nYour leave application (${newId}) for ${leaveData.leaveType} (${leaveData.fromDate} to ${leaveData.toDate}) has been submitted to the Medical Services Head for approval.\n\nYou will receive a notification once reviewed.`
    );

    return { success: true };
  };

  const approveLeave = (leaveId: string) => {
    const leave = leaves.find((l) => l.id === leaveId);
    if (!leave || leave.status !== 'Pending') return;

    // Deduct leave balance
    setDoctors((prev) =>
      prev.map((d) => {
        if (d.id === leave.doctorId) {
          const currentBal = d.leaveBalance[leave.leaveType] || 0;
          const newBal = Math.max(0, currentBal - leave.totalDays);
          return { ...d, leaveBalance: { ...d.leaveBalance, [leave.leaveType]: newBal } };
        }
        return d;
      })
    );

    // Update leave record
    setLeaves((prev) =>
      prev.map((l) =>
        l.id === leaveId
          ? {
              ...l,
              status: 'Approved' as LeaveStatus,
              approvedBy: currentUser?.data.name || 'Medical Services Head',
              remarks: l.remarks || 'Approved by Medical Services Head.',
            }
          : l
      )
    );

    // Update attendance record for these dates
    setAttendance((prev) => {
      const updated = [...prev];
      // If today is within fromDate/toDate, mark attendance as On Leave
      const today = new Date().toISOString().split('T')[0];
      if (leave.fromDate <= today && leave.toDate >= today) {
        const attIdx = updated.findIndex((a) => a.doctorId === leave.doctorId && a.date === today);
        if (attIdx !== -1) {
          updated[attIdx].status = 'On Leave';
          updated[attIdx].checkInTime = undefined;
        } else {
          updated.push({
            id: `ATT-${leave.doctorId}-${today}`,
            doctorId: leave.doctorId,
            doctorName: leave.doctorName,
            department: leave.department,
            date: today,
            status: 'On Leave'
          });
        }
      }
      return updated;
    });

    addAuditLog(currentUser?.data.name || 'Admin', 'Admin', `Approved Leave ${leaveId} for ${leave.doctorName}`);
    addNotification(leave.doctorId, 'Leave Approved!', `Your leave request ${leaveId} (${leave.leaveType}) has been approved.`, 'success');

    const doc = doctors.find((d) => d.id === leave.doctorId);
    if (doc) {
      sendEmail(
        doc.email,
        `[DLMS Update] Leave Approved (${leaveId})`,
        `Dear ${doc.name},\n\nGood news! Your leave application (${leaveId}) for ${leave.leaveType} (${leave.fromDate} to ${leave.toDate}) has been APPROVED by Dr. Robert Sterling.\n\nEnjoy your time and ensure proper handover if necessary.`
      );
    }
  };

  const rejectLeave = (leaveId: string, remarks: string) => {
    const leave = leaves.find((l) => l.id === leaveId);
    if (!leave || leave.status !== 'Pending') return;

    setLeaves((prev) =>
      prev.map((l) =>
        l.id === leaveId
          ? {
              ...l,
              status: 'Rejected' as LeaveStatus,
              approvedBy: currentUser?.data.name || 'Medical Services Head',
              remarks: remarks.trim() || 'Rejected due to clinical requirements.',
            }
          : l
      )
    );

    addAuditLog(currentUser?.data.name || 'Admin', 'Admin', `Rejected Leave ${leaveId} for ${leave.doctorName}`, `Remarks: ${remarks}`);
    addNotification(leave.doctorId, 'Leave Request Rejected', `Your leave request ${leaveId} was rejected. Remarks: "${remarks}"`, 'error');

    const doc = doctors.find((d) => d.id === leave.doctorId);
    if (doc) {
      sendEmail(
        doc.email,
        `[DLMS Update] Leave Request Rejected (${leaveId})`,
        `Dear ${doc.name},\n\nWe regret to inform you that your leave application (${leaveId}) for ${leave.leaveType} (${leave.fromDate} to ${leave.toDate}) has been REJECTED.\n\nAdmin Remarks: "${remarks}"\n\nPlease consult with the Medical Services Head for alternate dates.`
      );
    }
  };

  const cancelLeave = (leaveId: string) => {
    const leave = leaves.find((l) => l.id === leaveId);
    if (!leave || leave.status !== 'Pending') return;

    setLeaves((prev) =>
      prev.map((l) => (l.id === leaveId ? { ...l, status: 'Cancelled' as LeaveStatus } : l))
    );

    addAuditLog(currentUser?.data.name || 'Doctor', 'Doctor', `Cancelled Leave Request ${leaveId}`);
    addNotification('ALL_ADMINS', 'Leave Request Cancelled', `${leave.doctorName} cancelled pending request ${leaveId}.`, 'warning');
  };

  // HOLIDAYS
  const addHoliday = (h: Omit<Holiday, 'id'>) => {
    const newH: Holiday = { ...h, id: `H-${Date.now()}` };
    setHolidays((prev) => [...prev, newH].sort((a, b) => a.date.localeCompare(b.date)));
    addAuditLog(currentUser?.data.name || 'Admin', 'Admin', `Added new holiday: ${newH.title} on ${newH.date}`);
  };

  const deleteHoliday = (id: string) => {
    setHolidays((prev) => prev.filter((h) => h.id !== id));
    addAuditLog(currentUser?.data.name || 'Admin', 'Admin', `Removed holiday ID ${id}`);
  };

  // NOTIFICATIONS
  const markNotificationAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        login,
        logout,
        activeTab,
        setActiveTab,
        doctors,
        addDoctor,
        updateDoctor,
        deleteDoctor,
        toggleDoctorStatus,
        leaves,
        applyLeave,
        approveLeave,
        rejectLeave,
        cancelLeave,
        attendance,
        holidays,
        addHoliday,
        deleteHoliday,
        auditLogs,
        notifications,
        markNotificationAsRead,
        markAllNotificationsRead,
        simulatedEmails,
        latestEmailToast,
        closeEmailToast,
        sessionRemaining,
        resetSession,
        autoLogoutEnabled,
        setAutoLogoutEnabled,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within an AppProvider');
  return ctx;
};
