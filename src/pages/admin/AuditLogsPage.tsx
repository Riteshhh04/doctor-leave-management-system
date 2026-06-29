import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { AuditLog } from '../../types';
import { ShieldAlert, Search, Clock } from 'lucide-react';

export const AuditLogsPage: React.FC = () => {
  const { auditLogs } = useApp();
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('All');

  const filtered = auditLogs.filter((l: AuditLog) => {
    const matchSearch =
      l.actorName.toLowerCase().includes(search.toLowerCase()) ||
      l.action.toLowerCase().includes(search.toLowerCase()) ||
      (l.details || '').toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === 'All' || l.actorRole === roleFilter;
    return matchSearch && matchRole;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-900">Security & Action Audit Logs</h2>
            <p className="text-xs text-slate-500 font-medium">Immutable timeline of who applied, who approved, and timestamp of every action</p>
          </div>
        </div>

        <div className="flex bg-slate-100 p-1 rounded-xl text-xs font-bold self-start sm:self-auto">
          {['All', 'Admin', 'Doctor'].map((rl) => (
            <button
              key={rl}
              onClick={() => setRoleFilter(rl)}
              className={`px-3.5 py-1.5 rounded-lg transition cursor-pointer ${
                roleFilter === rl ? 'bg-white text-purple-900 shadow-sm font-black' : 'text-slate-600'
              }`}
            >
              {rl}
            </button>
          ))}
        </div>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex items-center space-x-3">
        <Search className="w-4 h-4 text-slate-400 ml-2 shrink-0" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Filter audit trail by doctor name, action description, or dates..."
          className="w-full bg-transparent text-xs font-medium focus:outline-none"
        />
      </div>

      {/* Logs Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-12 text-center text-sm text-slate-400">No audit logs matching "{search}".</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                  <th className="py-3.5 px-4">Date & Time</th>
                  <th className="py-3.5 px-4">Actor / User</th>
                  <th className="py-3.5 px-4">Role</th>
                  <th className="py-3.5 px-4">Action Performed</th>
                  <th className="py-3.5 px-4">Additional Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs text-slate-700 font-medium">
                {filtered.map((l: AuditLog) => (
                  <tr key={l.id} className="hover:bg-slate-50 transition font-mono">
                    <td className="py-4 px-4 text-slate-500 whitespace-nowrap">
                      <div className="flex items-center text-slate-800 font-bold">
                        <Clock className="w-3.5 h-3.5 mr-1.5 text-slate-400" />
                        <span>{l.timestamp}</span>
                      </div>
                    </td>

                    <td className="py-4 px-4 font-bold font-sans text-slate-900 whitespace-nowrap">
                      {l.actorName}
                    </td>

                    <td className="py-4 px-4 whitespace-nowrap font-sans">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${l.actorRole === 'Admin' ? 'bg-purple-100 text-purple-800' : 'bg-blue-100 text-blue-800'}`}>
                        {l.actorRole}
                      </span>
                    </td>

                    <td className="py-4 px-4 font-sans font-bold text-teal-900">
                      {l.action}
                    </td>

                    <td className="py-4 px-4 text-slate-500 font-sans max-w-sm">
                      {l.details || '—'}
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
