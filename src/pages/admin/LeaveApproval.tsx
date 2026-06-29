import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { LeaveRequest, Department } from '../../types';
import { DEPARTMENTS_LIST } from '../../data/mockData';
import {
  CheckSquare,
  Search,
  CheckCircle2,
  XCircle,
  Clock,
  CalendarDays,
  X,
  MessageSquareWarning
} from 'lucide-react';

export const LeaveApproval: React.FC = () => {
  const { leaves, approveLeave, rejectLeave } = useApp();

  // Multi-criteria filters
  const [searchName, setSearchName] = useState('');
  const [filterDept, setFilterDept] = useState<string>('All');
  const [filterDate, setFilterDate] = useState<string>('');
  const [filterType, setFilterType] = useState<string>('All');
  const [filterStatus, setFilterStatus] = useState<string>('Pending');

  // Rejection modal
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [rejectRemarks, setRejectRemarks] = useState('');

  const openRejectModal = (id: string) => {
    setRejectingId(id);
    setRejectRemarks('');
  };

  const confirmReject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rejectingId) return;
    rejectLeave(rejectingId, rejectRemarks);
    setRejectingId(null);
  };

  const filteredLeaves = leaves.filter((l: LeaveRequest) => {
    const matchName = l.doctorName.toLowerCase().includes(searchName.toLowerCase()) || l.doctorId.toLowerCase().includes(searchName.toLowerCase());
    const matchDept = filterDept === 'All' || l.department === filterDept;
    const matchType = filterType === 'All' || l.leaveType === filterType;
    const matchStatus = filterStatus === 'All' || l.status === filterStatus;
    const matchDate = !filterDate || l.fromDate <= filterDate && l.toDate >= filterDate || l.appliedDate.startsWith(filterDate);

    return matchName && matchDept && matchType && matchStatus && matchDate;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center font-bold">
            <CheckSquare className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">Leave Approval & Request Center</h2>
            <p className="text-xs text-slate-500 font-medium">Review doctor leave applications, maintain duty rosters, and add rejection remarks</p>
          </div>
        </div>

        <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-bold self-start sm:self-auto">
          {['All', 'Pending', 'Approved', 'Rejected'].map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3.5 py-1.5 rounded-lg transition cursor-pointer ${
                filterStatus === st
                  ? 'bg-white text-teal-900 shadow-sm font-black'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {st} {st === 'Pending' ? `(${leaves.filter((l) => l.status === 'Pending').length})` : ''}
            </button>
          ))}
        </div>
      </div>

      {/* Multi-Criteria Filters Bar */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Doctor Name Search */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
              placeholder="Doctor Name or ID..."
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

          {/* Department Filter */}
          <select
            value={filterDept}
            onChange={(e) => setFilterDept(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700"
          >
            <option value="All">All Departments</option>
            {DEPARTMENTS_LIST.map((dept: Department) => (
              <option key={dept} value={dept}>{dept}</option>
            ))}
          </select>

          {/* Leave Type Filter */}
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold text-slate-700"
          >
            <option value="All">All Leave Types</option>
            <option value="Casual Leave (CL)">Casual Leave (CL)</option>
            <option value="Sick Leave (SL)">Sick Leave (SL)</option>
            <option value="Emergency Leave">Emergency Leave</option>
            <option value="Half Day Leave">Half Day Leave</option>
            <option value="Compensatory Off">Compensatory Off</option>
          </select>

          {/* Date Filter */}
          <div className="flex items-center space-x-1.5">
            <input
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium text-slate-700"
              title="Filter by active leave date"
            />
            {filterDate && (
              <button
                onClick={() => setFilterDate('')}
                className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl text-xs font-bold shrink-0"
                title="Clear date"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Leave Requests Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {filteredLeaves.length === 0 ? (
          <div className="p-12 text-center text-sm text-slate-400">
            No leave applications match the selected filter criteria.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                  <th className="py-3.5 px-4">Doctor & Department</th>
                  <th className="py-3.5 px-4">Leave Type & Dates</th>
                  <th className="py-3.5 px-4">Reason & Emergency Contact</th>
                  <th className="py-3.5 px-4">Applied Date</th>
                  <th className="py-3.5 px-4">Status & Remarks</th>
                  <th className="py-3.5 px-4 text-right">Approval Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs text-slate-700 font-medium">
                {filteredLeaves.map((l: LeaveRequest) => (
                  <tr key={l.id} className="hover:bg-slate-50 transition">
                    <td className="py-4 px-4 whitespace-nowrap">
                      <p className="font-extrabold text-slate-900 text-sm">{l.doctorName}</p>
                      <div className="flex items-center space-x-1.5 mt-0.5">
                        <span className="text-[11px] text-teal-700 font-bold">{l.department}</span>
                        <span className="text-[10px] px-1 py-0.2 bg-slate-100 font-mono rounded text-slate-500">
                          {l.doctorId}
                        </span>
                      </div>
                    </td>

                    <td className="py-4 px-4 whitespace-nowrap">
                      <span className="font-extrabold text-teal-900 block">{l.leaveType}</span>
                      <div className="flex items-center space-x-1 text-slate-600 mt-1">
                        <CalendarDays className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{l.fromDate} → {l.toDate}</span>
                        <span className="ml-1 px-1.5 py-0.2 bg-indigo-50 text-indigo-700 font-bold rounded text-[10px]">
                          {l.totalDays}d
                        </span>
                      </div>
                    </td>

                    <td className="py-4 px-4 max-w-xs">
                      <p className="line-clamp-2 text-slate-800 italic font-normal" title={l.reason}>
                        "{l.reason}"
                      </p>
                      <p className="text-[11px] text-slate-400 mt-1 font-mono">Contact: {l.contactNumber}</p>
                    </td>

                    <td className="py-4 px-4 whitespace-nowrap text-slate-500">
                      {l.appliedDate}
                    </td>

                    <td className="py-4 px-4 whitespace-nowrap">
                      <span
                        className={`px-2.5 py-1 rounded-full font-extrabold inline-flex items-center text-[11px] ${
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
                      {l.remarks && (
                        <p className="text-[10px] text-slate-500 mt-1 max-w-xs line-clamp-2" title={l.remarks}>
                          <strong>Remarks:</strong> {l.remarks}
                        </p>
                      )}
                    </td>

                    <td className="py-4 px-4 text-right whitespace-nowrap">
                      {l.status === 'Pending' ? (
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            onClick={() => approveLeave(l.id)}
                            className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold rounded-xl shadow-sm transition cursor-pointer flex items-center text-xs"
                            title="Approve Leave Request"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> Approve
                          </button>

                          <button
                            onClick={() => openRejectModal(l.id)}
                            className="px-3.5 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-extrabold rounded-xl transition cursor-pointer flex items-center text-xs"
                            title="Reject Request with Remarks"
                          >
                            <XCircle className="w-3.5 h-3.5 mr-1" /> Reject
                          </button>
                        </div>
                      ) : (
                        <span className="text-[11px] text-slate-400 font-mono">
                          {l.approvedBy ? `Reviewed by ${l.approvedBy}` : 'Processed'}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Reject with Remarks Modal */}
      {rejectingId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 bg-rose-600 text-white flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <MessageSquareWarning className="w-5 h-5" />
                <h3 className="text-base font-extrabold">Reject Leave Request</h3>
              </div>
              <button
                onClick={() => setRejectingId(null)}
                className="p-1 hover:bg-white/20 rounded-lg transition text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={confirmReject} className="p-6 space-y-4">
              <p className="text-xs text-slate-600 font-medium">
                You are about to reject Leave ID <strong className="font-mono text-slate-900">{rejectingId}</strong>. Please enter mandatory remarks / clinical reason for the doctor:
              </p>

              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-1.5">
                  Rejection Remarks
                </label>
                <textarea
                  required
                  rows={3}
                  value={rejectRemarks}
                  onChange={(e) => setRejectRemarks(e.target.value)}
                  placeholder="e.g. Critical shortage of senior staff in ICU during surgery week. Please reschedule..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-rose-500"
                />
              </div>

              <div className="pt-2 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setRejectingId(null)}
                  className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-extrabold shadow transition cursor-pointer"
                >
                  Confirm Rejection
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
