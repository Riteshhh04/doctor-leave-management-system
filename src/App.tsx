import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Login } from './components/Login';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { NotificationToast } from './components/NotificationToast';

// Doctor Pages
import { DoctorDashboard } from './pages/doctor/DoctorDashboard';
import { ApplyLeave } from './pages/doctor/ApplyLeave';
import { LeaveHistory } from './pages/doctor/LeaveHistory';
import { DoctorProfile } from './pages/doctor/DoctorProfile';
import { ChangePassword } from './pages/doctor/ChangePassword';

// Admin Pages
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { DoctorManagement } from './pages/admin/DoctorManagement';
import { LeaveApproval } from './pages/admin/LeaveApproval';
import { AttendanceReports } from './pages/admin/AttendanceReports';
import { AdminCalendar } from './pages/admin/AdminCalendar';
import { HolidaySettings } from './pages/admin/HolidaySettings';
import { AuditLogsPage } from './pages/admin/AuditLogsPage';
import { AnalyticsReports } from './pages/admin/AnalyticsReports';

const AppContent: React.FC = () => {
  const { currentUser, activeTab } = useApp();

  if (!currentUser) {
    return <Login />;
  }

  const renderActivePage = () => {
    if (currentUser.role === 'Doctor') {
      switch (activeTab) {
        case 'dashboard':
          return <DoctorDashboard />;
        case 'apply-leave':
          return <ApplyLeave />;
        case 'leave-history':
          return <LeaveHistory />;
        case 'calendar':
          return <AdminCalendar />;
        case 'profile':
          return <DoctorProfile />;
        case 'change-password':
          return <ChangePassword />;
        default:
          return <DoctorDashboard />;
      }
    } else {
      // Admin
      switch (activeTab) {
        case 'dashboard':
          return <AdminDashboard />;
        case 'leave-approval':
          return <LeaveApproval />;
        case 'doctor-mgmt':
          return <DoctorManagement />;
        case 'attendance':
          return <AttendanceReports />;
        case 'calendar':
          return <AdminCalendar />;
        case 'analytics':
          return <AnalyticsReports />;
        case 'holidays':
          return <HolidaySettings />;
        case 'audit-logs':
          return <AuditLogsPage />;
        case 'profile':
          return <DoctorProfile />;
        case 'change-password':
          return <ChangePassword />;
        default:
          return <AdminDashboard />;
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans selection:bg-teal-500 selection:text-white">
      <Navbar />
      <div className="flex flex-col md:flex-row flex-1 max-w-7xl w-full mx-auto sm:px-4 lg:px-8 py-4 sm:py-6 gap-6">
        <Sidebar />
        <main className="flex-1 px-4 sm:px-0 min-w-0 pb-12">
          {renderActivePage()}
        </main>
      </div>
      <NotificationToast />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
