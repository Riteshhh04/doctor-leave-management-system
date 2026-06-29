import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Holiday } from '../../types';
import { Calendar, Plus, Trash2, CalendarPlus, ShieldCheck } from 'lucide-react';

export const HolidaySettings: React.FC = () => {
  const { holidays, addHoliday, deleteHoliday } = useApp();

  const [title, setTitle] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [type, setType] = useState<'Public Holiday' | 'Hospital Holiday'>('Public Holiday');
  const [description, setDescription] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !date) return;

    addHoliday({
      title,
      date,
      type,
      description
    });

    setTitle('');
    setDescription('');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center space-x-3">
        <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center font-bold">
          <Calendar className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-lg font-extrabold text-slate-900">Holiday Calendar Management</h2>
          <p className="text-xs text-slate-500 font-medium">Add Public Holidays & Hospital Holidays. The system automatically blocks leave dates overlapping these.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Add Holiday Form */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm self-start">
          <h3 className="text-sm font-extrabold text-slate-900 mb-4 flex items-center">
            <CalendarPlus className="w-4 h-4 mr-2 text-teal-600" />
            Add New Holiday
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4 text-sm">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Holiday Title
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Hospital Annual Day"
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Holiday Date
              </label>
              <input
                type="date"
                required
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Category
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as 'Public Holiday' | 'Hospital Holiday')}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
              >
                <option value="Public Holiday">Public Holiday</option>
                <option value="Hospital Holiday">Hospital Holiday</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                Description / Clinical Instructions
              </label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Optional notes regarding emergency OPD..."
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white rounded-xl text-xs font-extrabold shadow transition cursor-pointer flex items-center justify-center"
            >
              <Plus className="w-4 h-4 mr-1.5" /> Save Holiday
            </button>
          </form>
        </div>

        {/* Existing Holidays Table */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-slate-900">Configured Holidays ({holidays.length})</h3>
            <span className="text-[11px] text-teal-600 font-bold flex items-center">
              <ShieldCheck className="w-3.5 h-3.5 mr-1" /> Auto-sync active
            </span>
          </div>

          <div className="divide-y divide-slate-100 max-h-[500px] overflow-y-auto custom-scrollbar flex-1">
            {holidays.length === 0 ? (
              <div className="p-8 text-center text-xs text-slate-400">No holidays added yet.</div>
            ) : (
              holidays.map((h: Holiday) => (
                <div key={h.id} className="p-4 hover:bg-slate-50 flex items-center justify-between gap-4 transition">
                  <div className="flex items-start space-x-3.5">
                    <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-100 flex flex-col items-center justify-center font-black shrink-0 text-teal-800">
                      <span className="text-[10px] uppercase">{new Date(h.date).toLocaleDateString('en-US', { month: 'short' })}</span>
                      <span className="text-base leading-none mt-0.5">{new Date(h.date).getDate()}</span>
                    </div>
                    <div>
                      <p className="text-sm font-extrabold text-slate-900">{h.title}</p>
                      <span className={`inline-block px-2 py-0.5 mt-1 rounded text-[10px] font-bold ${h.type === 'Public Holiday' ? 'bg-indigo-100 text-indigo-800' : 'bg-purple-100 text-purple-800'}`}>
                        {h.type}
                      </span>
                      {h.description && <p className="text-xs text-slate-500 mt-1 line-clamp-2">{h.description}</p>}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      if (window.confirm(`Delete holiday "${h.title}"?`)) {
                        deleteHoliday(h.id);
                      }
                    }}
                    className="p-2 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded-lg transition shrink-0"
                    title="Remove Holiday"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
