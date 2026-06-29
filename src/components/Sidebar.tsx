import React from 'react';
import { useApp } from '../context/AppContext';
import {
  LayoutDashboard,
  CalendarPlus,
  History,
  Calendar,
  User,
  KeyRound,
  Users,
  CheckSquare,
  FileSpreadsheet,
  Settings,
  BarChart3,
  ShieldAlert,
  CalendarDays,
  LucideIcon
} from 'lucide-react';

interface MenuItem {
  id: string;
  label: string;
  icon: LucideIcon;
  badge?: number;
}

export const Sidebar: React.FC = () => {
  const { currentUser, activeTab, setActiveTab, leaves } = useApp();

  if (!currentUser) return null;

  const pendingCount = leaves.filter((l) => l.status === 'Pending').length;

  const doctorMenu: MenuItem[] = [
    { id: 'dashboard', label: 'Doctor Dashboard', icon: LayoutDashboard },
    { id: 'apply-leave', label: 'Apply Leave', icon: CalendarPlus },
    { id: 'leave-history', label: 'Leave History & Status', icon: History },
    { id: 'calendar', label: 'Holiday & Leave Calendar', icon: Calendar },
    { id: 'profile', label: 'My Profile', icon: User },
    { id: 'change-password', label: 'Change Password', icon: KeyRound },
  ];

  const adminMenu: MenuItem[] = [
    { id: 'dashboard', label: 'Admin Dashboard', icon: LayoutDashboard },
    { id: 'leave-approval', label: 'Leave Approval', icon: CheckSquare, badge: pendingCount },
    { id: 'doctor-mgmt', label: 'Doctor Management', icon: Users },
    { id: 'attendance', label: 'Attendance Reports', icon: FileSpreadsheet },
    { id: 'calendar', label: 'Hospital Calendar', icon: CalendarDays },
    { id: 'analytics', label: 'Reports & Analytics', icon: BarChart3 },
    { id: 'holidays', label: 'Holiday Calendar Settings', icon: Settings },
    { id: 'audit-logs', label: 'Security Audit Logs', icon: ShieldAlert },
    { id: 'profile', label: 'My Profile', icon: User },
    { id: 'change-password', label: 'Change Password', icon: KeyRound },
  ];

  const menu = currentUser.role === 'Admin' ? adminMenu : doctorMenu;

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col shrink-0 border-r border-slate-800 md:min-h-[calc(100vh-4rem)]">
      <div className="p-4 flex-1">
        <div className="mb-3 px-3">
          <span className="text-[10px] font-extrabold tracking-wider uppercase text-slate-500">
            {currentUser.role === 'Admin' ? 'Medical Services Admin' : 'Doctor Portal Menu'}
          </span>
        </div>

        <nav className="space-y-1">
          {menu.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer group ${
                  isActive
                    ? 'bg-gradient-to-r from-teal-600 to-emerald-600 text-white shadow-md shadow-teal-600/20 font-extrabold'
                    : 'text-slate-400 hover:bg-slate-800/80 hover:text-white'
                }`}
              >
                <div className="flex items-center space-x-3 truncate">
                  <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-teal-400'}`} />
                  <span className="truncate">{item.label}</span>
                </div>

                {item.badge !== undefined && item.badge > 0 && (
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-extrabold ${isActive ? 'bg-white text-teal-800' : 'bg-rose-500 text-white animate-pulse'}`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Role Footer Info */}
      <div className="p-4 m-3 rounded-xl bg-slate-800/60 border border-slate-700/60">
        <div className="flex items-center space-x-2.5">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span className="text-[11px] font-bold text-slate-300 uppercase tracking-wide">
            Secure Session Active
          </span>
        </div>
        <p className="text-[10px] text-slate-400 mt-1">
          Role: <strong className="text-teal-300">{currentUser.role === 'Admin' ? 'Medical Services Head' : 'Doctor'}</strong>
        </p>
      </div>
    </aside>
  );
};
