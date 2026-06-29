import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { LeaveRequest, Holiday, Department } from '../../types';
import { DEPARTMENTS_LIST } from '../../data/mockData';
import {
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  UserX,
  Calendar,
  Layers,
  Building2
} from 'lucide-react';

export const AdminCalendar: React.FC = () => {
  const { leaves, holidays } = useApp();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDept, setSelectedDept] = useState<string>('All');

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthName = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const todayStr = new Date().toISOString().split('T')[0];

  // Approved leaves
  const approvedLeaves = leaves.filter(
    (l: LeaveRequest) => l.status === 'Approved' && (selectedDept === 'All' || l.department === selectedDept)
  );

  // Today on leave
  const onLeaveToday = approvedLeaves.filter(
    (l: LeaveRequest) => l.fromDate <= todayStr && l.toDate >= todayStr
  );

  // Upcoming leaves (starts after today)
  const upcomingLeaves = approvedLeaves
    .filter((l: LeaveRequest) => l.fromDate > todayStr)
    .sort((a, b) => a.fromDate.localeCompare(b.fromDate));

  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blanksArray = Array.from({ length: firstDayOfMonth }, (_, i) => i);

  const getLeavesForDate = (dateStr: string) => {
    return approvedLeaves.filter((l) => l.fromDate <= dateStr && l.toDate >= dateStr);
  };

  const getHolidayForDate = (dateStr: string) => {
    return holidays.find((h: Holiday) => h.date === dateStr);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Top Bar */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center font-bold">
            <CalendarDays className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">Hospital Calendar & Department Leave Schedule</h2>
            <p className="text-xs text-slate-500 font-medium">Interactive duty coverage, upcoming doctor leaves, and holiday schedule</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Department selector */}
          <div className="flex items-center space-x-1.5">
            <Building2 className="w-4 h-4 text-slate-400 hidden sm:inline" />
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800"
            >
              <option value="All">All Departments</option>
              {DEPARTMENTS_LIST.map((d: Department) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>

          <button
            onClick={() => setCurrentDate(new Date())}
            className="px-3.5 py-2 bg-slate-100 hover:bg-teal-50 text-slate-700 hover:text-teal-800 rounded-xl text-xs font-bold transition"
          >
            Today
          </button>
          
          <div className="flex items-center bg-slate-100 rounded-xl p-1">
            <button onClick={prevMonth} className="p-1.5 hover:bg-white rounded-lg transition text-slate-700">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-3 text-xs font-black text-slate-900 min-w-[120px] text-center">
              {monthName}
            </span>
            <button onClick={nextMonth} className="p-1.5 hover:bg-white rounded-lg transition text-slate-700">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar Grid */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 overflow-hidden">
          <div className="grid grid-cols-7 gap-2 mb-3 text-center text-xs font-extrabold text-slate-500 uppercase tracking-wider">
            <span>Sun</span>
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
          </div>

          <div className="grid grid-cols-7 gap-2">
            {blanksArray.map((b) => (
              <div key={`blank-${b}`} className="h-24 sm:h-28 bg-slate-50/50 rounded-xl border border-dashed border-slate-100" />
            ))}

            {daysArray.map((day) => {
              const dayStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
              const dayLeaves = getLeavesForDate(dayStr);
              const dayHoliday = getHolidayForDate(dayStr);
              const isToday = dayStr === todayStr;

              return (
                <div
                  key={day}
                  className={`h-24 sm:h-28 p-2 rounded-xl border transition overflow-y-auto custom-scrollbar flex flex-col justify-between ${
                    isToday
                      ? 'bg-teal-50/70 border-teal-500 shadow-sm ring-1 ring-teal-500'
                      : dayHoliday
                      ? 'bg-rose-50/60 border-rose-200'
                      : 'bg-white border-slate-200/80 hover:border-slate-300 hover:bg-slate-50/50'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span
                      className={`text-xs font-black inline-flex items-center justify-center w-6 h-6 rounded-full ${
                        isToday ? 'bg-teal-600 text-white' : 'text-slate-700'
                      }`}
                    >
                      {day}
                    </span>
                    {dayHoliday && (
                      <span className="text-[9px] font-bold px-1.5 py-0.5 bg-rose-200 text-rose-900 rounded truncate max-w-[60px]" title={dayHoliday.title}>
                        Holiday
                      </span>
                    )}
                  </div>

                  {dayHoliday && (
                    <p className="text-[10px] font-bold text-rose-800 line-clamp-1 mt-1" title={dayHoliday.title}>
                      {dayHoliday.title}
                    </p>
                  )}

                  <div className="space-y-1 mt-1 flex-1 overflow-hidden">
                    {dayLeaves.slice(0, 3).map((l) => (
                      <div
                        key={l.id}
                        className="p-1 bg-amber-100 text-amber-950 rounded text-[10px] font-bold truncate leading-none flex items-center justify-between"
                        title={`${l.doctorName} (${l.department}) - ${l.leaveType}`}
                      >
                        <span className="truncate">{l.doctorName.replace('Dr. ', '')}</span>
                        <span className="text-[8px] bg-amber-200 px-1 rounded shrink-0 ml-1">{l.department.substring(0, 3)}</span>
                      </div>
                    ))}
                    {dayLeaves.length > 3 && (
                      <span className="text-[9px] font-extrabold text-teal-700 block text-center">
                        +{dayLeaves.length - 3} more
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Panel: Today on Leave + Upcoming + Department View */}
        <div className="space-y-6">
          {/* Doctors on leave today */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden p-5 space-y-3">
            <h3 className="text-sm font-black text-slate-900 flex items-center">
              <UserX className="w-4 h-4 mr-2 text-amber-600" />
              Doctors on Leave Today ({onLeaveToday.length})
            </h3>
            <div className="max-h-48 overflow-y-auto space-y-2 custom-scrollbar">
              {onLeaveToday.length === 0 ? (
                <p className="text-xs text-slate-400 py-3 text-center">No doctors on leave today.</p>
              ) : (
                onLeaveToday.map((l) => (
                  <div key={l.id} className="p-3 bg-amber-50/70 border border-amber-200 rounded-xl flex justify-between items-center text-xs">
                    <div>
                      <p className="font-extrabold text-slate-900">{l.doctorName}</p>
                      <p className="text-[11px] text-amber-800 font-bold">{l.department}</p>
                    </div>
                    <span className="text-[10px] bg-amber-100 text-amber-900 px-2 py-0.5 rounded font-extrabold">
                      {l.leaveType}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Upcoming Leaves */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden p-5 space-y-3">
            <h3 className="text-sm font-black text-slate-900 flex items-center">
              <Calendar className="w-4 h-4 mr-2 text-teal-600" />
              Upcoming Approved Leaves ({upcomingLeaves.length})
            </h3>
            <div className="max-h-56 overflow-y-auto space-y-2.5 custom-scrollbar">
              {upcomingLeaves.length === 0 ? (
                <p className="text-xs text-slate-400 py-3 text-center">No upcoming scheduled leaves.</p>
              ) : (
                upcomingLeaves.map((l) => (
                  <div key={l.id} className="p-3 bg-slate-50 border border-slate-100 rounded-xl flex justify-between items-start text-xs">
                    <div>
                      <p className="font-extrabold text-slate-900">{l.doctorName}</p>
                      <span className="text-[10px] text-teal-700 font-bold">{l.department}</span>
                      <p className="text-[10px] text-slate-500 mt-1 font-mono">{l.fromDate} → {l.toDate}</p>
                    </div>
                    <span className="text-[10px] bg-teal-100 text-teal-900 px-2 py-0.5 rounded font-extrabold">
                      {l.totalDays}d
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Department Coverage note */}
          <div className="p-4 bg-gradient-to-r from-teal-800 to-emerald-800 rounded-2xl text-white text-xs space-y-1.5">
            <p className="font-extrabold flex items-center">
              <Layers className="w-4 h-4 mr-2 text-teal-300" /> Department Coverage Protection
            </p>
            <p className="text-teal-100/90 leading-snug">
              Medical Administration requires at least 1 senior consultant on emergency rounds in ICU and Emergency Medicine at all times.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
