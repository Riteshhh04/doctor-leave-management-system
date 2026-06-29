import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Doctor, LeaveRequest } from '../../types';
import { History, Clock, CheckCircle2, XCircle, CalendarDays, Ban, Filter } from 'lucide-react';

export const LeaveHistory: React.FC = () => {
  const { currentUser, leaves, cancelLeave } = useApp();
  const [statusFilter, setStatusFilter] = useState<string>('All');

  if (!currentUser || currentUser.role !== 'Doctor') return null;
  const doc = currentUser.data as Doctor;

  const myLeaves: LeaveRequest[] = leaves.filter((l: LeaveRequest) => l.doctorId === doc.id);

  const filteredLeaves = statusFilter === 'All'
    ? myLeaves
    : myLeaves.filter((l: LeaveRequest) => l.status === statusFilter);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center font-bold">
            <History className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">My Leave History & Status</h2>
            <p className="text-xs text-slate-500 font-medium">Track your online leave requests and review approvals</p>
          </div>
        </div>

        {/* Status Filter */}
        <div className="flex items-center space-x-2">
          <Filter className="w-4 h-4 text-slate-400 shrink-0" />
          <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-bold">
            {['All', 'Pending', 'Approved', 'Rejected', 'Cancelled'].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
                  statusFilter === st
                    ? 'bg-white text-teal-800 shadow-sm font-extrabold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Leave List */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {filteredLeaves.length === 0 ? (
          <div className="p-12 text-center text-sm text-slate-400">
            No leave requests matching "{statusFilter}".
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  <th className="py-3.5 px-4">Leave ID</th>
                  <th className="py-3.5 px-4">Leave Type</th>
                  <th className="py-3.5 px-4">Duration & Dates</th>
                  <th className="py-3.5 px-4">Reason & Contact</th>
                  <th className="py-3.5 px-4">Status & Remarks</th>
                  <th className="py-3.5 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs text-slate-700 font-medium">
                {filteredLeaves.map((l: LeaveRequest) => (
                  <tr key={l.id} className="hover:bg-slate-50/80 transition">
                    <td className="py-4 px-4 font-mono font-bold text-slate-900 whitespace-nowrap">
                      {l.id}
                      <span className="block text-[10px] text-slate-400 font-sans mt-0.5">{l.appliedDate}</span>
                    </td>

                    <td className="py-4 px-4 font-bold text-teal-800 whitespace-nowrap">
                      {l.leaveType}
                    </td>

                    <td className="py-4 px-4 whitespace-nowrap">
                      <div className="flex items-center space-x-1.5 text-slate-800 font-bold">
                        <CalendarDays className="w-3.5 h-3.5 text-slate-400" />
                        <span>{l.fromDate} → {l.toDate}</span>
                      </div>
                      <span className="inline-block px-1.5 py-0.5 mt-1 bg-slate-100 text-slate-600 font-bold rounded text-[10px]">
                        {l.totalDays} {l.totalDays === 1 ? 'day' : 'days'}
                      </span>
                    </td>

                    <td className="py-4 px-4 max-w-xs">
                      <p className="line-clamp-2 text-slate-800 italic font-normal">"{l.reason}"</p>
                      <p className="text-[10px] text-slate-400 mt-1">Contact: {l.contactNumber}</p>
                    </td>

                    <td className="py-4 px-4">
                      <span
                        className={`px-2.5 py-1 rounded-full font-bold inline-flex items-center text-[11px] ${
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
                        {l.status === 'Rejected' && <XCircle className="w-3 h-3 mr-1" />}
                        {l.status === 'Cancelled' && <Ban className="w-3 h-3 mr-1" />}
                        {l.status}
                      </span>
                      {l.remarks && (
                        <p className="text-[11px] text-slate-500 mt-1 max-w-xs leading-snug">
                          <strong>Remarks:</strong> {l.remarks}
                        </p>
                      )}
                    </td>

                    <td className="py-4 px-4 text-right whitespace-nowrap">
                      {l.status === 'Pending' ? (
                        <button
                          onClick={() => cancelLeave(l.id)}
                          className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold rounded-lg border border-rose-200 transition cursor-pointer flex items-center ml-auto text-[11px]"
                        >
                          <Ban className="w-3 h-3 mr-1" /> Cancel Request
                        </button>
                      ) : (
                        <span className="text-[10px] text-slate-400 italic">No action</span>
                      )}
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
