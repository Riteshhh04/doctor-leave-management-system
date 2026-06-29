import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Users,
  UserCheck,
  UserX,
  Clock,
  CheckCircle2,
  XCircle,
  Building2,
  ArrowRight,
  UserPlus,
  FileSpreadsheet
} from 'lucide-react';
import { Doctor, LeaveRequest } from '../../types';

export const AdminDashboard: React.FC = () => {
  const { doctors, leaves, setActiveTab } = useApp();

  const activeDoctors = doctors.filter((d: Doctor) => d.status === 'Active');
  const todayStr = new Date().toISOString().split('T')[0];

  // Doctors on leave today
  const onLeaveTodayLeaves = leaves.filter(
    (l: LeaveRequest) => l.status === 'Approved' && l.fromDate <= todayStr && l.toDate >= todayStr
  );
  const onLeaveTodayCount = new Set(onLeaveTodayLeaves.map((l: LeaveRequest) => l.doctorId)).size;
  const presentTodayCount = Math.max(0, activeDoctors.length - onLeaveTodayCount);

  // Leave stats
  const pendingCount = leaves.filter((l: LeaveRequest) => l.status === 'Pending').length;
  const approvedCount = leaves.filter((l: LeaveRequest) => l.status === 'Approved').length;
  const rejectedCount = leaves.filter((l: LeaveRequest) => l.status === 'Rejected').length;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-teal-950 rounded-2xl p-6 text-white shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="px-2.5 py-1 bg-purple-500/20 text-purple-200 rounded-md text-[10px] font-extrabold tracking-wider uppercase inline-block mb-2">
            Medical Services Head Control Panel
          </span>
          <h2 className="text-2xl sm:text-3xl font-black">
            Hospital Leave & Roster Dashboard
          </h2>
          <p className="text-slate-300 text-sm mt-1 max-w-xl font-medium">
            Monitor real-time doctor attendance, manage department coverage, and process pending leave requests securely.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5 shrink-0">
          <button
            onClick={() => setActiveTab('leave-approval')}
            className="px-4 py-2.5 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white rounded-xl text-xs font-extrabold shadow transition cursor-pointer flex items-center"
          >
            Review Pending Leaves ({pendingCount})
          </button>
          <button
            onClick={() => setActiveTab('doctor-mgmt')}
            className="px-4 py-2.5 bg-white/10 hover:bg-white/20 backdrop-blur text-white rounded-xl text-xs font-bold transition cursor-pointer flex items-center"
          >
            <UserPlus className="w-3.5 h-3.5 mr-1.5" /> Add Doctor
          </button>
        </div>
      </div>

      {/* Required Admin Dashboard Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <div
          onClick={() => setActiveTab('doctor-mgmt')}
          className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:border-teal-300 transition cursor-pointer flex flex-col justify-between group"
        >
          <div className="flex justify-between items-start">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Total Doctors</p>
            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-110 transition">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-3xl font-black text-slate-900">{doctors.length}</p>
            <p className="text-[10px] text-emerald-600 font-bold mt-1">
              {activeDoctors.length} Active / {doctors.length - activeDoctors.length} Inactive
            </p>
          </div>
        </div>

        <div
          onClick={() => setActiveTab('attendance')}
          className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:border-emerald-300 transition cursor-pointer flex flex-col justify-between group"
        >
          <div className="flex justify-between items-start">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Present Today</p>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:scale-110 transition">
              <UserCheck className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-3xl font-black text-emerald-600">{presentTodayCount}</p>
            <p className="text-[10px] text-slate-400 mt-1">On duty across departments</p>
          </div>
        </div>

        <div
          onClick={() => setActiveTab('calendar')}
          className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:border-amber-300 transition cursor-pointer flex flex-col justify-between group"
        >
          <div className="flex justify-between items-start">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">On Leave Today</p>
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center group-hover:scale-110 transition">
              <UserX className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-3xl font-black text-amber-600">{onLeaveTodayCount}</p>
            <p className="text-[10px] text-slate-400 mt-1">View today's calendar roster</p>
          </div>
        </div>

        <div
          onClick={() => setActiveTab('leave-approval')}
          className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:border-amber-300 transition cursor-pointer flex flex-col justify-between group"
        >
          <div className="flex justify-between items-start">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Pending Requests</p>
            <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center group-hover:scale-110 transition">
              <Clock className="w-5 h-5 animate-pulse" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-3xl font-black text-amber-600">{pendingCount}</p>
            <p className="text-[10px] text-amber-700 font-bold mt-1">Requires immediate review</p>
          </div>
        </div>

        <div
          onClick={() => setActiveTab('leave-approval')}
          className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:border-emerald-300 transition cursor-pointer flex flex-col justify-between group"
        >
          <div className="flex justify-between items-start">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Approved Leaves</p>
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:scale-110 transition">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-3xl font-black text-emerald-600">{approvedCount}</p>
            <p className="text-[10px] text-slate-400 mt-1">Total approved history</p>
          </div>
        </div>

        <div
          onClick={() => setActiveTab('leave-approval')}
          className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm hover:border-rose-300 transition cursor-pointer flex flex-col justify-between group"
        >
          <div className="flex justify-between items-start">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">Rejected Leaves</p>
            <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center group-hover:scale-110 transition">
              <XCircle className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-4">
            <p className="text-3xl font-black text-rose-600">{rejectedCount}</p>
            <p className="text-[10px] text-slate-400 mt-1">Total rejected history</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Doctors on Leave Today Widget */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <UserX className="w-4 h-4 text-amber-600" />
              <h3 className="text-base font-black text-slate-900">Doctors on Leave Today ({todayStr})</h3>
            </div>
            <button
              onClick={() => setActiveTab('calendar')}
              className="text-xs text-teal-600 hover:text-teal-700 font-bold flex items-center"
            >
              Open Calendar <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </button>
          </div>

          <div className="p-5 flex-1">
            {onLeaveTodayLeaves.length === 0 ? (
              <div className="py-8 text-center text-sm text-slate-400 font-medium">
                All active doctors are present or on scheduled shifts today.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {onLeaveTodayLeaves.map((l: LeaveRequest) => (
                  <div key={l.id} className="p-3.5 bg-amber-50/60 border border-amber-200/80 rounded-xl flex items-center justify-between">
                    <div>
                      <p className="text-xs font-black text-slate-900">{l.doctorName}</p>
                      <p className="text-[11px] text-amber-800 font-semibold">{l.department}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] font-bold px-2 py-0.5 bg-amber-100 text-amber-900 rounded">
                        {l.leaveType}
                      </span>
                      <p className="text-[10px] text-slate-500 mt-0.5 font-mono">{l.fromDate} → {l.toDate}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden p-5 flex flex-col justify-between space-y-4">
          <div>
            <h3 className="text-base font-black text-slate-900 mb-3 flex items-center">
              <Building2 className="w-4 h-4 mr-2 text-teal-600" /> Quick Admin Shortcuts
            </h3>
            <div className="space-y-2.5">
              <button
                onClick={() => setActiveTab('leave-approval')}
                className="w-full p-3 bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-300 rounded-xl text-left transition flex items-center justify-between text-xs font-bold text-slate-800"
              >
                <span>Approve / Reject Requests</span>
                <span className="px-1.5 py-0.5 bg-amber-500 text-white rounded text-[10px] font-black">
                  {pendingCount} Pending
                </span>
              </button>

              <button
                onClick={() => setActiveTab('attendance')}
                className="w-full p-3 bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-300 rounded-xl text-left transition flex items-center justify-between text-xs font-bold text-slate-800"
              >
                <span className="flex items-center"><FileSpreadsheet className="w-3.5 h-3.5 mr-2 text-teal-600" /> Export Attendance Reports</span>
                <span className="text-slate-400">PDF/Excel</span>
              </button>

              <button
                onClick={() => setActiveTab('analytics')}
                className="w-full p-3 bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-300 rounded-xl text-left transition flex items-center justify-between text-xs font-bold text-slate-800"
              >
                <span>View Leave Utilization</span>
                <span className="text-teal-600 font-extrabold">Charts</span>
              </button>
            </div>
          </div>

          <div className="p-3.5 bg-gradient-to-r from-teal-50 to-emerald-50 rounded-xl border border-teal-100 text-xs text-teal-900">
            <strong>System Notification:</strong> Automatic daily database backups and password encryption are actively running.
          </div>
        </div>
      </div>
    </div>
  );
};
