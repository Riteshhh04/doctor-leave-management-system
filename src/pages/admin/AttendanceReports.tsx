import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AttendanceRecord, Doctor, Department } from '../../types';
import { DEPARTMENTS_LIST } from '../../data/mockData';
import {
  FileSpreadsheet,
  Calendar,
  User,
  Download,
  Printer,
  CheckCircle2,
  Clock
} from 'lucide-react';

export const AttendanceReports: React.FC = () => {
  const { attendance, doctors } = useApp();

  const [reportMode, setReportMode] = useState<'daily' | 'monthly' | 'doctor'>('daily');
  const [selectedDate, setSelectedDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [selectedMonth, setSelectedMonth] = useState<string>(new Date().toISOString().substring(0, 7));
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>('DOC101');
  const [selectedDept, setSelectedDept] = useState<string>('All');

  // Filter logic
  const filteredRecords = attendance.filter((att: AttendanceRecord) => {
    const matchDept = selectedDept === 'All' || att.department === selectedDept;

    if (reportMode === 'daily') {
      return matchDept && att.date === selectedDate;
    } else if (reportMode === 'monthly') {
      return matchDept && att.date.startsWith(selectedMonth);
    } else {
      return att.doctorId === selectedDoctorId && (selectedDept === 'All' || att.department === selectedDept);
    }
  });

  // Calculate summary counts
  const presentCount = filteredRecords.filter((r) => r.status === 'Present').length;
  const leaveCount = filteredRecords.filter((r) => r.status === 'On Leave').length;
  const halfDayCount = filteredRecords.filter((r) => r.status === 'Half Day').length;

  const exportExcel = () => {
    const headers = ['Attendance ID', 'Doctor ID', 'Doctor Name', 'Department', 'Date', 'Status', 'Check In Time'];
    const rows = filteredRecords.map((r) => [
      r.id,
      r.doctorId,
      `"${r.doctorName}"`,
      `"${r.department}"`,
      r.date,
      r.status,
      r.checkInTime || 'N/A'
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `DLMS_Attendance_Report_${reportMode}_${selectedDate || selectedMonth}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportPDF = () => {
    window.print();
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header & Mode Select */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center font-bold">
            <FileSpreadsheet className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">Hospital Attendance Reports</h2>
            <p className="text-xs text-slate-500 font-medium">Daily, Monthly & Doctor-wise Roster Verification</p>
          </div>
        </div>

        {/* Report Tabs */}
        <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-bold">
          <button
            onClick={() => setReportMode('daily')}
            className={`px-4 py-2 rounded-lg transition cursor-pointer flex items-center ${
              reportMode === 'daily' ? 'bg-white text-teal-900 shadow-sm font-black' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Calendar className="w-3.5 h-3.5 mr-1.5" /> Daily Report
          </button>
          <button
            onClick={() => setReportMode('monthly')}
            className={`px-4 py-2 rounded-lg transition cursor-pointer flex items-center ${
              reportMode === 'monthly' ? 'bg-white text-teal-900 shadow-sm font-black' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Calendar className="w-3.5 h-3.5 mr-1.5" /> Monthly Report
          </button>
          <button
            onClick={() => setReportMode('doctor')}
            className={`px-4 py-2 rounded-lg transition cursor-pointer flex items-center ${
              reportMode === 'doctor' ? 'bg-white text-teal-900 shadow-sm font-black' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <User className="w-3.5 h-3.5 mr-1.5" /> Doctor-wise
          </button>
        </div>
      </div>

      {/* Filters Card */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4 print:hidden">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-center">
          {reportMode === 'daily' && (
            <div>
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-1">Select Date</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800"
              />
            </div>
          )}

          {reportMode === 'monthly' && (
            <div>
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-1">Select Month</label>
              <input
                type="month"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800"
              />
            </div>
          )}

          {reportMode === 'doctor' && (
            <div>
              <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-1">Select Doctor</label>
              <select
                value={selectedDoctorId}
                onChange={(e) => setSelectedDoctorId(e.target.value)}
                className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800"
              >
                {doctors.map((d: Doctor) => (
                  <option key={d.id} value={d.id}>{d.name} ({d.department})</option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-1">Department Filter</label>
            <select
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-800"
            >
              <option value="All">All Departments</option>
              {DEPARTMENTS_LIST.map((d: Department) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2 flex justify-end items-end space-x-3 pt-4 sm:pt-0">
            <button
              onClick={exportExcel}
              className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-xl shadow text-xs flex items-center transition cursor-pointer"
              title="Export Report to Excel / CSV"
            >
              <Download className="w-4 h-4 mr-1.5" /> Export Excel
            </button>
            <button
              onClick={exportPDF}
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-900 text-white font-extrabold rounded-xl shadow text-xs flex items-center transition cursor-pointer"
              title="Print or Export to PDF"
            >
              <Printer className="w-4 h-4 mr-1.5" /> Export PDF / Print
            </button>
          </div>
        </div>
      </div>

      {/* Summary KPI Cards */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-emerald-50/70 border border-emerald-200/80 p-4 rounded-xl text-center">
          <p className="text-xs font-extrabold text-emerald-800 uppercase">Present Status</p>
          <p className="text-2xl font-black text-emerald-700 mt-1">{presentCount}</p>
        </div>
        <div className="bg-amber-50/70 border border-amber-200/80 p-4 rounded-xl text-center">
          <p className="text-xs font-extrabold text-amber-800 uppercase">On Leave</p>
          <p className="text-2xl font-black text-amber-700 mt-1">{leaveCount}</p>
        </div>
        <div className="bg-blue-50/70 border border-blue-200/80 p-4 rounded-xl text-center">
          <p className="text-xs font-extrabold text-blue-800 uppercase">Half Day</p>
          <p className="text-2xl font-black text-blue-700 mt-1">{halfDayCount}</p>
        </div>
      </div>

      {/* Attendance Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {filteredRecords.length === 0 ? (
          <div className="p-12 text-center text-sm text-slate-400">
            No attendance records found for the selected mode and criteria.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  <th className="py-3.5 px-4">Attendance ID</th>
                  <th className="py-3.5 px-4">Doctor Name & ID</th>
                  <th className="py-3.5 px-4">Department</th>
                  <th className="py-3.5 px-4">Duty Date</th>
                  <th className="py-3.5 px-4">Attendance Status</th>
                  <th className="py-3.5 px-4 text-right">Check-in Time</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs text-slate-700 font-medium">
                {filteredRecords.map((r: AttendanceRecord) => (
                  <tr key={r.id} className="hover:bg-slate-50/80 transition">
                    <td className="py-4 px-4 font-mono font-bold text-slate-800">
                      {r.id}
                    </td>

                    <td className="py-4 px-4 whitespace-nowrap">
                      <p className="font-extrabold text-slate-900">{r.doctorName}</p>
                      <span className="text-[10px] text-slate-400 font-mono">{r.doctorId}</span>
                    </td>

                    <td className="py-4 px-4 font-bold text-teal-800 whitespace-nowrap">
                      {r.department}
                    </td>

                    <td className="py-4 px-4 font-semibold whitespace-nowrap">
                      {r.date}
                    </td>

                    <td className="py-4 px-4 whitespace-nowrap">
                      <span
                        className={`px-2.5 py-1 rounded-full font-bold inline-flex items-center text-[11px] ${
                          r.status === 'Present'
                            ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                            : r.status === 'On Leave'
                            ? 'bg-amber-100 text-amber-800 border border-amber-200'
                            : 'bg-blue-100 text-blue-800 border border-blue-200'
                        }`}
                      >
                        {r.status === 'Present' && <CheckCircle2 className="w-3 h-3 mr-1" />}
                        {r.status === 'On Leave' && <Clock className="w-3 h-3 mr-1" />}
                        {r.status === 'Half Day' && <Clock className="w-3 h-3 mr-1" />}
                        {r.status}
                      </span>
                    </td>

                    <td className="py-4 px-4 text-right font-mono font-bold text-slate-900 whitespace-nowrap">
                      {r.checkInTime || '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
