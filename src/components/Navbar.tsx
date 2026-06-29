import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Hospital,
  Bell,
  LogOut,
  Clock,
  RotateCcw,
  Shield,
  Stethoscope,
  CheckCheck
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const {
    currentUser,
    logout,
    notifications,
    markNotificationAsRead,
    markAllNotificationsRead,
    sessionRemaining,
    resetSession,
    autoLogoutEnabled,
    setAutoLogoutEnabled
  } = useApp();

  const [showNotifs, setShowNotifs] = useState(false);

  if (!currentUser) return null;

  const unreadNotifs = notifications.filter(
    (n) => !n.read && (n.recipientId === 'ALL_ADMINS' || n.recipientId === currentUser.data.id)
  );

  const myNotifs = notifications.filter(
    (n) => n.recipientId === 'ALL_ADMINS' || n.recipientId === currentUser.data.id
  );

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}m ${s < 10 ? '0' : ''}${s}s`;
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand & Title */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-600 to-emerald-500 flex items-center justify-center text-white shadow-md shadow-teal-500/20">
            <Hospital className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-base font-extrabold text-slate-900 tracking-tight leading-none flex items-center">
              MedLeave <span className="text-teal-600 ml-1">Portal</span>
              <span className="ml-2 hidden sm:inline-block px-1.5 py-0.5 text-[10px] uppercase font-bold bg-slate-100 text-slate-600 rounded">
                DLMS v2.6
              </span>
            </h1>
            <p className="text-[11px] text-slate-500 font-medium hidden sm:block">
              Hospital Doctor Leave & Attendance System
            </p>
          </div>
        </div>

        {/* Right controls */}
        <div className="flex items-center space-x-3 sm:space-x-5">
          {/* Inactivity Session Timer */}
          <div className="hidden md:flex items-center bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-600">
            <Clock className="w-3.5 h-3.5 mr-1.5 text-slate-400" />
            <span className="mr-2">
              Auto-Logout: <strong className={sessionRemaining < 60 ? 'text-rose-600 animate-pulse font-mono' : 'text-slate-800 font-mono'}>{formatTime(sessionRemaining)}</strong>
            </span>
            <button
              onClick={resetSession}
              title="Reset Activity Timer"
              className="p-1 hover:bg-slate-200 text-slate-500 hover:text-slate-800 rounded transition mr-1"
            >
              <RotateCcw className="w-3 h-3" />
            </button>
            <button
              onClick={() => setAutoLogoutEnabled(!autoLogoutEnabled)}
              className={`text-[10px] px-1.5 py-0.5 rounded ${autoLogoutEnabled ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-200 text-slate-600'}`}
              title="Toggle auto logout simulation"
            >
              {autoLogoutEnabled ? 'ON' : 'OFF'}
            </button>
          </div>

          {/* Notifications Bell */}
          <div className="relative">
            <button
              onClick={() => setShowNotifs(!showNotifs)}
              className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg relative transition"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadNotifs.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-white animate-pulse">
                  {unreadNotifs.length}
                </span>
              )}
            </button>

            {/* Notification Drawer Popover */}
            {showNotifs && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 py-3 z-50 animate-fade-in">
                <div className="px-4 pb-2.5 border-b border-slate-100 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Bell className="w-4 h-4 text-teal-600" />
                    <h3 className="text-sm font-bold text-slate-800">Notifications</h3>
                  </div>
                  {unreadNotifs.length > 0 && (
                    <button
                      onClick={markAllNotificationsRead}
                      className="text-xs text-teal-600 hover:text-teal-700 font-semibold flex items-center"
                    >
                      <CheckCheck className="w-3.5 h-3.5 mr-1" /> Mark all read
                    </button>
                  )}
                </div>

                <div className="max-h-80 overflow-y-auto divide-y divide-slate-100 custom-scrollbar">
                  {myNotifs.length === 0 ? (
                    <div className="p-6 text-center text-xs text-slate-400">
                      No notifications available.
                    </div>
                  ) : (
                    myNotifs.map((n) => (
                      <div
                        key={n.id}
                        onClick={() => markNotificationAsRead(n.id)}
                        className={`p-3.5 hover:bg-slate-50 transition cursor-pointer flex items-start space-x-3 ${!n.read ? 'bg-teal-50/40' : ''}`}
                      >
                        <div
                          className={`w-2 h-2 mt-1.5 rounded-full shrink-0 ${
                            n.type === 'success'
                              ? 'bg-emerald-500'
                              : n.type === 'error'
                              ? 'bg-rose-500'
                              : n.type === 'warning'
                              ? 'bg-amber-500'
                              : 'bg-blue-500'
                          }`}
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <p className={`text-xs font-bold ${!n.read ? 'text-slate-900' : 'text-slate-700'}`}>
                              {n.title}
                            </p>
                            <span className="text-[10px] text-slate-400 shrink-0 ml-2">
                              {n.timestamp}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 mt-0.5 leading-snug break-words">
                            {n.message}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="h-6 w-px bg-slate-200 hidden sm:block" />

          {/* User Info & Role */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-full bg-teal-100 border-2 border-teal-500 flex items-center justify-center overflow-hidden">
                {'avatar' in currentUser.data && currentUser.data.avatar ? (
                  <img src={currentUser.data.avatar} alt={currentUser.data.name} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-xs font-bold text-teal-700">
                    {currentUser.data.name.charAt(0)}
                  </span>
                )}
              </div>
              <div className="hidden lg:block text-left">
                <p className="text-xs font-bold text-slate-800 leading-tight">
                  {currentUser.data.name}
                </p>
                <p className="text-[11px] text-slate-500 font-medium flex items-center">
                  {currentUser.role === 'Admin' ? (
                    <span className="text-purple-600 font-semibold flex items-center">
                      <Shield className="w-3 h-3 mr-1 inline" /> Medical Services Head
                    </span>
                  ) : (
                    <span className="text-teal-600 font-semibold flex items-center">
                      <Stethoscope className="w-3 h-3 mr-1 inline" /> {currentUser.data.department}
                    </span>
                  )}
                </p>
              </div>
            </div>

            <button
              onClick={logout}
              className="p-2 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition flex items-center"
              title="Secure Sign Out"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
