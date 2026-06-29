import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  CalendarPlus,
  Clock,
  CheckCircle2,
  Calendar,
  ArrowRight,
  TrendingUp,
  Stethoscope,
  Building2,
  CalendarDays
} from 'lucide-react';
import { Doctor, LeaveRequest, Holiday } from '../../types';

export const DoctorDashboard: React.FC = () => {
  const { currentUser, leaves, holidays, setActiveTab } = useApp();

  if (!currentUser || currentUser.role !== 'Doctor') return null;

  const doc = currentUser.data as Doctor;
  const myLeaves: LeaveRequest[] = leaves.filter((l: LeaveRequest) => l.doctorId === doc.id);

  const pendingRequests = myLeaves.filter((l: LeaveRequest) => l.status === 'Pending').length;
  const approvedLeavesCount = myLeaves.filter((l: LeaveRequest) => l.status === 'Approved').length;
  
  const totalLeaveTaken = myLeaves
    .filter((l: LeaveRequest) => l.status === 'Approved')
    .reduce((acc: number, curr: LeaveRequest) => acc + curr.totalDays, 0);

  const remainingLeaveBalance = Object.values(doc.leaveBalance).reduce((a: number, b: number) => a + b, 0);

  const upcomingHolidays: Holiday[] = holidays
    .filter((h: Holiday) => h.date >= new Date().toISOString().split('T')[0])
    .slice(0, 3);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-teal-800 via-teal-700 to-emerald-700 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="relative z-10">
          <div className="flex items-center space-x-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-full bg-white/10 backdrop-blur text-xs font-semibold uppercase tracking-wider text-teal-100 flex items-center">
              <Stethoscope className="w-3.5 h-3.5 mr-1" /> {doc.department} Department
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-200 text-xs font-semibold">
              ID: {doc.id}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Welcome back, {doc.name}
          </h2>
          <p className="text-teal-100/90 text-sm mt-1 max-w-xl font-medium">
            Manage your duty schedule, submit online leave applications, and track attendance records effortlessly.
          </p>
        </div>

        <div className="relative z-10 shrink-0">
          <button
            onClick={() => setActiveTab('apply-leave')}
            className="w-full md:w-auto px-5 py-3 bg-white text-teal-900 hover:bg-teal-50 rounded-xl font-bold text-sm shadow-md transition flex items-center justify-center cursor-pointer group"
          >
            <CalendarPlus className="w-4 h-4 mr-2 text-teal-600 group-hover:scale-110 transition" />
            Apply Online Leave
            <ArrowRight className="w-4 h-4 ml-1.5 opacity-60 group-hover:translate-x-1 transition" />
          </button>
        </div>
      </div>

      {/* Required Dashboard Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Total Leave Taken</p>
            <p className="text-3xl font-black text-slate-900 mt-1">{totalLeaveTaken} <span className="text-sm font-semibold text-slate-500">days</span></p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Pending Requests</p>
            <p className="text-3xl font-black text-amber-600 mt-1">{pendingRequests}</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-600">
            <Clock className="w-6 h-6 animate-pulse" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Approved Leaves</p>
            <p className="text-3xl font-black text-emerald-600 mt-1">{approvedLeavesCount}</p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Remaining Balance</p>
            <p className="text-3xl font-black text-teal-600 mt-1">{remainingLeaveBalance} <span className="text-sm font-semibold text-slate-500">days</span></p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-teal-50 flex items-center justify-center text-teal-600">
            <Calendar className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Leave Balance Breakdown */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
        <h3 className="text-base font-extrabold text-slate-900 mb-4 flex items-center">
          <CalendarDays className="w-5 h-5 mr-2 text-teal-600" />
          Your Leave Balance Breakdown
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {Object.entries(doc.leaveBalance).map(([type, bal]) => (
            <div key={type} className="bg-slate-50 border border-slate-100 p-4 rounded-xl text-center">
              <p className="text-xs font-bold text-slate-600 line-clamp-1" title={type}>{type}</p>
              <p className="text-2xl font-black text-teal-700 mt-1">{bal} <span className="text-xs text-slate-400 font-normal">days</span></p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Leave Requests */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-base font-extrabold text-slate-900">Recent Leave Requests</h3>
            <button
              onClick={() => setActiveTab('leave-history')}
              className="text-xs text-teal-600 hover:text-teal-700 font-bold flex items-center"
            >
              View All <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </button>
          </div>

          <div className="divide-y divide-slate-100 flex-1">
            {myLeaves.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-400">
                No leave requests found. Click "Apply Online Leave" to submit your first request.
              </div>
            ) : (
              myLeaves.slice(0, 4).map((l: LeaveRequest) => (
                <div key={l.id} className="p-4 sm:p-5 hover:bg-slate-50 transition flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-bold text-slate-900">{l.leaveType}</span>
                      <span className="text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded font-mono">
                        {l.id}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">
                      Dates: <strong className="text-slate-700">{l.fromDate}</strong> to <strong className="text-slate-700">{l.toDate}</strong> ({l.totalDays} {l.totalDays === 1 ? 'day' : 'days'})
                    </p>
                    {l.reason && <p className="text-xs text-slate-600 mt-1 italic">"{l.reason}"</p>}
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3">
                    <span
                      className={`text-xs px-2.5 py-1 rounded-full font-bold inline-flex items-center ${
                        l.status === 'Approved'
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                          : l.status === 'Rejected'
                          ? 'bg-rose-100 text-rose-800 border border-rose-200'
                          : l.status === 'Cancelled'
                          ? 'bg-slate-100 text-slate-600 border border-slate-200'
                          : 'bg-amber-100 text-amber-800 border border-amber-200'
                      }`}
                    >
                      {l.status === 'Pending' && <Clock className="w-3 h-3 mr-1 animate-spin" />}
                      {l.status === 'Approved' && <CheckCircle2 className="w-3 h-3 mr-1" />}
                      {l.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Upcoming Holidays Widget */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-base font-extrabold text-slate-900">Upcoming Holidays</h3>
            <button
              onClick={() => setActiveTab('calendar')}
              className="text-xs text-teal-600 hover:text-teal-700 font-bold"
            >
              Full Calendar
            </button>
          </div>

          <div className="p-5 space-y-3 flex-1">
            {upcomingHolidays.length === 0 ? (
              <p className="text-xs text-slate-400 text-center py-4">No upcoming holidays scheduled.</p>
            ) : (
              upcomingHolidays.map((h: Holiday) => (
                <div key={h.id} className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex items-start space-x-3">
                  <div className="w-10 h-10 rounded-lg bg-teal-100 text-teal-700 flex flex-col items-center justify-center font-bold text-xs shrink-0">
                    <span>{new Date(h.date).toLocaleDateString('en-US', { month: 'short' })}</span>
                    <span className="text-sm leading-none">{new Date(h.date).getDate()}</span>
                  </div>
                  <div>
                    <p className="text-xs font-extrabold text-slate-800">{h.title}</p>
                    <p className="text-[10px] text-teal-600 font-semibold">{h.type}</p>
                    {h.description && <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">{h.description}</p>}
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="p-4 bg-slate-50 border-t border-slate-100 text-[11px] text-slate-500 flex items-center">
            <Building2 className="w-4 h-4 mr-2 text-teal-600 shrink-0" />
            <span>The system automatically highlights these dates when applying for leave.</span>
          </div>
        </div>
      </div>
    </div>
  );
};
