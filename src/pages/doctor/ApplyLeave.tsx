import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Doctor, LeaveType, Holiday } from '../../types';
import { CalendarPlus, AlertCircle, CheckCircle2, Phone, FileText, CalendarDays } from 'lucide-react';

export const ApplyLeave: React.FC = () => {
  const { currentUser, applyLeave, holidays, setActiveTab } = useApp();

  if (!currentUser || currentUser.role !== 'Doctor') return null;
  const doc = currentUser.data as Doctor;

  const [leaveType, setLeaveType] = useState<LeaveType>('Casual Leave (CL)');
  const [fromDate, setFromDate] = useState(new Date().toISOString().split('T')[0]);
  const [toDate, setToDate] = useState(new Date().toISOString().split('T')[0]);
  const [reason, setReason] = useState('');
  const [contactNumber, setContactNumber] = useState(doc.mobile || '');
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // Calculate days
  let totalDays = 1;
  if (leaveType === 'Half Day Leave') {
    totalDays = 0.5;
  } else if (fromDate && toDate) {
    const d1 = new Date(fromDate);
    const d2 = new Date(toDate);
    const diff = Math.floor((d2.getTime() - d1.getTime()) / (1000 * 3600 * 24)) + 1;
    totalDays = diff > 0 ? diff : 0;
  }

  // Check overlapping holidays
  const overlappingHolidays: Holiday[] = holidays.filter(
    (h: Holiday) => h.date >= fromDate && h.date <= toDate
  );

  const currentBalance = doc.leaveBalance[leaveType] || 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    if (totalDays <= 0) {
      setError('To Date must be on or after From Date.');
      return;
    }

    if (totalDays > currentBalance && leaveType !== 'Half Day Leave') {
      setError(`Insufficient leave balance for ${leaveType}. Available: ${currentBalance} days. Requested: ${totalDays} days.`);
      return;
    }

    if (!reason.trim()) {
      setError('Please provide a Reason for Leave.');
      return;
    }

    if (!contactNumber.trim()) {
      setError('Please provide a Contact Number during leave.');
      return;
    }

    const res = applyLeave({
      doctorId: doc.id,
      doctorName: doc.name,
      department: doc.department,
      leaveType,
      fromDate,
      toDate: leaveType === 'Half Day Leave' ? fromDate : toDate,
      totalDays,
      reason,
      contactNumber,
    });

    if (res.success) {
      setSuccess(true);
      setTimeout(() => {
        setActiveTab('leave-history');
      }, 1500);
    } else if (res.error) {
      setError(res.error);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="border-b border-slate-100 pb-4 mb-6 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center font-bold">
              <CalendarPlus className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-slate-900">Apply for Doctor Leave</h2>
              <p className="text-xs text-slate-500 font-medium">Online Leave Application & Duty Handover</p>
            </div>
          </div>
          <div className="text-right">
            <span className="text-xs text-slate-400 block font-medium">Available Balance</span>
            <span className="text-xl font-black text-teal-600">{currentBalance} <span className="text-xs font-semibold">days</span></span>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Leave Type Selector */}
          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-2">
              Select Leave Type
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {(
                [
                  'Casual Leave (CL)',
                  'Sick Leave (SL)',
                  'Emergency Leave',
                  'Half Day Leave',
                  'Compensatory Off',
                ] as LeaveType[]
              ).map((type) => {
                const bal = doc.leaveBalance[type] || 0;
                const isSelected = leaveType === type;
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => {
                      setLeaveType(type);
                      if (type === 'Half Day Leave') setToDate(fromDate);
                    }}
                    className={`p-3.5 rounded-xl border text-left transition cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'bg-teal-50 border-teal-500 text-teal-900 shadow-sm font-bold ring-2 ring-teal-500/20'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span className="text-xs font-extrabold">{type}</span>
                    <span className={`text-[11px] mt-1 font-semibold ${isSelected ? 'text-teal-700' : 'text-slate-500'}`}>
                      Balance: {bal} {bal === 1 ? 'day' : 'days'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-1.5 flex items-center">
                <CalendarDays className="w-3.5 h-3.5 mr-1 text-teal-600" />
                From Date
              </label>
              <input
                type="date"
                required
                value={fromDate}
                onChange={(e) => {
                  setFromDate(e.target.value);
                  if (leaveType === 'Half Day Leave' || toDate < e.target.value) {
                    setToDate(e.target.value);
                  }
                }}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-1.5 flex items-center">
                <CalendarDays className="w-3.5 h-3.5 mr-1 text-teal-600" />
                To Date
              </label>
              <input
                type="date"
                required
                disabled={leaveType === 'Half Day Leave'}
                value={leaveType === 'Half Day Leave' ? fromDate : toDate}
                onChange={(e) => setToDate(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500 transition disabled:opacity-60"
              />
            </div>
          </div>

          {/* Total Days summary */}
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center justify-between">
            <span className="text-xs font-bold text-slate-600">Calculated Duration:</span>
            <span className="text-sm font-black text-slate-900">
              {totalDays} {totalDays === 1 ? 'Day' : 'Days'} ({leaveType})
            </span>
          </div>

          {/* Overlapping Holidays Warning */}
          {overlappingHolidays.length > 0 && (
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl space-y-2 animate-fade-in">
              <div className="flex items-center text-amber-800 text-xs font-bold">
                <AlertCircle className="w-4 h-4 mr-2 shrink-0" />
                <span>Notice: Selected dates overlap with hospital/public holidays:</span>
              </div>
              <ul className="list-disc list-inside text-xs text-amber-700 pl-6 space-y-0.5">
                {overlappingHolidays.map((h: Holiday) => (
                  <li key={h.id}>
                    <strong>{h.date}</strong> — {h.title} ({h.type})
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Reason */}
          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-1.5 flex items-center">
              <FileText className="w-3.5 h-3.5 mr-1 text-teal-600" />
              Reason for Leave & Duty Cover Note
            </label>
            <textarea
              required
              rows={3}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Please describe the reason for your leave and note any doctor covering your emergency rounds..."
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 transition font-medium"
            />
          </div>

          {/* Contact Number */}
          <div>
            <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-1.5 flex items-center">
              <Phone className="w-3.5 h-3.5 mr-1 text-teal-600" />
              Contact Number During Leave
            </label>
            <input
              type="text"
              required
              value={contactNumber}
              onChange={(e) => setContactNumber(e.target.value)}
              placeholder="+1 (555) 000-0000"
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
            />
          </div>

          {error && (
            <div className="p-4 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs font-bold flex items-center animate-fade-in">
              <AlertCircle className="w-4 h-4 mr-2 shrink-0 text-rose-500" />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs font-bold flex items-center animate-fade-in">
              <CheckCircle2 className="w-4 h-4 mr-2 shrink-0 text-emerald-600" />
              <span>Leave request submitted successfully! Redirecting to Leave History...</span>
            </div>
          )}

          <div className="pt-2 flex justify-end space-x-3">
            <button
              type="button"
              onClick={() => setActiveTab('dashboard')}
              className="px-5 py-2.5 border border-slate-300 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white rounded-xl text-xs font-extrabold shadow-md shadow-teal-600/20 transition cursor-pointer"
            >
              Submit Leave Application
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
