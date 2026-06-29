"use client";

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
} from "lucide-react";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isOpen: boolean;
  userRole: string;
}

export default function Sidebar({
  activeTab,
  setActiveTab,
  isOpen,
  userRole,
}: SidebarProps) {
  const doctorMenu = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "apply-leave", label: "Apply Leave", icon: CalendarPlus },
    { id: "leave-history", label: "Leave History", icon: History },
    { id: "calendar", label: "Calendar", icon: Calendar },
    { id: "profile", label: "Profile", icon: User },
    { id: "change-password", label: "Change Password", icon: KeyRound },
  ];

  const adminMenu = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "leave-approval", label: "Leave Approval", icon: CheckSquare },
    { id: "doctor-mgmt", label: "Doctor Management", icon: Users },
    { id: "attendance", label: "Attendance Reports", icon: FileSpreadsheet },
    { id: "calendar", label: "Hospital Calendar", icon: CalendarDays },
    { id: "analytics", label: "Reports & Analytics", icon: BarChart3 },
    { id: "holidays", label: "Holiday Settings", icon: Settings },
    { id: "audit-logs", label: "Audit Logs", icon: ShieldAlert },
    { id: "profile", label: "Profile", icon: User },
  ];

  const menu = userRole === "admin" ? adminMenu : doctorMenu;

  if (!isOpen) return null;

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col shrink-0 border-r border-slate-800 hidden lg:flex">
      <div className="p-4 flex-1 overflow-y-auto">
        <div className="mb-6">
          <span className="text-xs font-bold tracking-wider uppercase text-slate-500 block mb-4">
            {userRole === "admin" ? "Admin Panel" : "Doctor Menu"}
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
                className={`w-full flex items-center px-4 py-3 rounded-lg text-sm font-medium transition ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-slate-400 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <Icon className="w-5 h-5 mr-3" />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Role Badge */}
      <div className="p-4 m-3 rounded-lg bg-slate-800 border border-slate-700">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs font-bold text-slate-300 uppercase">
            Secure Session
          </span>
        </div>
      </div>
    </aside>
  );
}
