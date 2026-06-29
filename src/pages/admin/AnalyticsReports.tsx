import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { LeaveRequest, Doctor, Department } from '../../types';
import { DEPARTMENTS_LIST } from '../../data/mockData';
import {
  BarChart3,
  PieChart,
  CalendarDays,
  TrendingUp,
  Download,
  Building2
} from 'lucide-react';

export const AnalyticsReports: React.FC = () => {
  const { doctors, leaves, attendance } = useApp();
  const [reportType, setReportType] = useState<'utilization' | 'department' | 'monthly' | 'attendance'>('utilization');

  // Calculate utilization metrics
  const totalApprovedLeaves = leaves.filter((l: LeaveRequest) => l.status === 'Approved');
  
  // Department leave breakdown
  const deptStats = DEPARTMENTS_LIST.map((dept: Department) => {
    const deptLeaves = totalApprovedLeaves.filter((l) => l.department === dept);
    const totalDays = deptLeaves.reduce((acc, curr) => acc + curr.totalDays, 0);
    const doctorCount = doctors.filter((d) => d.department === dept).length;
    return { dept, totalDays, doctorCount, reqCount: deptLeaves.length };
  }).sort((a, b) => b.totalDays - a.totalDays);

  const maxDeptDays = Math.max(1, ...deptStats.map(s => s.totalDays));

  // Leave utilization by type
  const leaveTypeStats = [
    'Casual Leave (CL)',
    'Sick Leave (SL)',
    'Emergency Leave',
    'Half Day Leave',
    'Compensatory Off'
  ].map((type) => {
    const typeLeaves = totalApprovedLeaves.filter((l) => l.leaveType === type);
    const totalDays = typeLeaves.reduce((acc, curr) => acc + curr.totalDays, 0);
    return { type, totalDays, count: typeLeaves.length };
  });

  const maxTypeDays = Math.max(1, ...leaveTypeStats.map(s => s.totalDays));

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center font-bold">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">Hospital Leave Reports & Analytics</h2>
            <p className="text-xs text-slate-500 font-medium">Generate Monthly, Department-wise, Attendance, and Utilization Analytics</p>
          </div>
        </div>

        {/* Report Selector Tabs */}
        <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-bold flex-wrap">
          <button
            onClick={() => setReportType('utilization')}
            className={`px-3 py-2 rounded-lg transition cursor-pointer flex items-center ${
              reportType === 'utilization' ? 'bg-white text-teal-900 shadow-sm font-black' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5 mr-1.5" /> Leave Utilization
          </button>
          <button
            onClick={() => setReportType('department')}
            className={`px-3 py-2 rounded-lg transition cursor-pointer flex items-center ${
              reportType === 'department' ? 'bg-white text-teal-900 shadow-sm font-black' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Building2 className="w-3.5 h-3.5 mr-1.5" /> Department-wise
          </button>
          <button
            onClick={() => setReportType('monthly')}
            className={`px-3 py-2 rounded-lg transition cursor-pointer flex items-center ${
              reportType === 'monthly' ? 'bg-white text-teal-900 shadow-sm font-black' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <CalendarDays className="w-3.5 h-3.5 mr-1.5" /> Monthly Report
          </button>
          <button
            onClick={() => setReportType('attendance')}
            className={`px-3 py-2 rounded-lg transition cursor-pointer flex items-center ${
              reportType === 'attendance' ? 'bg-white text-teal-900 shadow-sm font-black' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <PieChart className="w-3.5 h-3.5 mr-1.5" /> Doctor Attendance
          </button>
        </div>
      </div>

      {reportType === 'utilization' && (
        <div className="space-y-6 animate-fade-in">
          <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-base font-black text-slate-900">Leave Utilization Report by Leave Type</h3>
              <span className="text-xs text-teal-600 font-bold bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200">
                Total Approved: {totalApprovedLeaves.reduce((a, b) => a + b.totalDays, 0)} days
              </span>
            </div>

            <div className="space-y-5">
              {leaveTypeStats.map((item) => {
                const percent = Math.round((item.totalDays / maxTypeDays) * 100);
                return (
                  <div key={item.type} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-slate-800">{item.type}</span>
                      <span className="text-teal-700 font-mono">
                        {item.totalDays} days ({item.count} applications)
                      </span>
                    </div>
                    <div className="h-3.5 bg-slate-100 rounded-full overflow-hidden p-0.5">
                      <div
                        className="h-full bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full transition-all duration-1000"
                        style={{ width: `${Math.max(8, percent)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {reportType === 'department' && (
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6 animate-fade-in">
          <div className="flex justify-between items-center border-b border-slate-100 pb-4">
            <h3 className="text-base font-black text-slate-900">Department-wise Leave Report</h3>
            <button
              onClick={() => window.print()}
              className="text-xs text-teal-600 hover:text-teal-700 font-bold flex items-center cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 mr-1" /> Export PDF
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              {deptStats.map((st) => {
                const pct = Math.round((st.totalDays / maxDeptDays) * 100);
                return (
                  <div key={st.dept} className="space-y-1">
                    <div className="flex justify-between text-xs font-extrabold">
                      <span className="text-slate-800">{st.dept}</span>
                      <span className="text-teal-800 font-mono">{st.totalDays} days ({st.doctorCount} doctors)</span>
                    </div>
                    <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-teal-600 rounded-full transition-all duration-1000" style={{ width: `${Math.max(5, pct)}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 flex flex-col justify-center text-xs space-y-3">
              <h4 className="font-black text-slate-900 uppercase">Department Analysis Insight</h4>
              <p className="text-slate-600 leading-relaxed">
                The Cardiology and Pediatrics departments currently exhibit the highest leave utilization, primarily driven by annual conferences and medical education workshops.
              </p>
              <div className="pt-2 border-t border-slate-200 flex justify-between font-bold text-slate-800">
                <span>Total Active Doctors:</span>
                <span className="text-teal-700">{doctors.length}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {reportType === 'monthly' && (
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6 animate-fade-in">
          <h3 className="text-base font-black text-slate-900">Monthly Leave Report ({new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })})</h3>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 uppercase tracking-wider text-slate-500 font-extrabold">
                  <th className="p-3">Doctor ID</th>
                  <th className="p-3">Doctor Name</th>
                  <th className="p-3">Department</th>
                  <th className="p-3">Leave Type</th>
                  <th className="p-3">Duration</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {leaves.map((l: LeaveRequest) => (
                  <tr key={l.id} className="hover:bg-slate-50">
                    <td className="p-3 font-mono font-bold text-slate-900">{l.doctorId}</td>
                    <td className="p-3 font-bold">{l.doctorName}</td>
                    <td className="p-3 text-teal-800">{l.department}</td>
                    <td className="p-3 font-semibold">{l.leaveType}</td>
                    <td className="p-3 font-mono">{l.totalDays}d ({l.fromDate})</td>
                    <td className="p-3 font-bold text-emerald-700">{l.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {reportType === 'attendance' && (
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6 animate-fade-in">
          <h3 className="text-base font-black text-slate-900">Doctor Attendance Report Summary</h3>
          <p className="text-xs text-slate-500 font-medium">Aggregated logs across daily check-ins and emergency call attendance.</p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {doctors.map((d: Doctor) => {
              const docAtt = attendance.filter((a) => a.doctorId === d.id);
              const present = docAtt.filter((a) => a.status === 'Present').length;
              const leave = docAtt.filter((a) => a.status === 'On Leave').length;
              return (
                <div key={d.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs flex justify-between items-center">
                  <div>
                    <p className="font-extrabold text-slate-900 text-sm">{d.name}</p>
                    <p className="text-teal-700 font-bold">{d.department}</p>
                    <p className="text-[10px] font-mono text-slate-400 mt-0.5">{d.id}</p>
                  </div>
                  <div className="text-right">
                    <span className="block font-bold text-emerald-700">{present} Present</span>
                    <span className="block font-bold text-amber-700">{leave} On Leave</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
