import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Doctor } from '../../types';
import { User, Mail, Phone, Building2, Calendar, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const DoctorProfile: React.FC = () => {
  const { currentUser, updateDoctor } = useApp();
  const [editing, setEditing] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!currentUser) return null;
  const doc = currentUser.data as Doctor;

  const [mobile, setMobile] = useState(doc.mobile || '');
  const [email, setEmail] = useState(doc.email || '');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateDoctor(doc.id, { mobile, email });
    setEditing(false);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      {success && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl flex items-center text-xs font-bold animate-fade-in">
          <CheckCircle2 className="w-4 h-4 mr-2 text-emerald-600 shrink-0" />
          Profile updated successfully!
        </div>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-teal-700 via-teal-600 to-emerald-600 relative">
          <div className="absolute -bottom-10 left-6 w-20 h-20 rounded-full bg-white p-1 shadow-lg">
            <div className="w-full h-full rounded-full bg-teal-100 flex items-center justify-center overflow-hidden border-2 border-teal-500">
              {doc.avatar ? (
                <img src={doc.avatar} alt={doc.name} className="w-full h-full object-cover" />
              ) : (
                <span className="text-2xl font-black text-teal-800">{doc.name.charAt(0)}</span>
              )}
            </div>
          </div>
        </div>

        <div className="pt-12 pb-6 px-6 sm:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-100">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900">{doc.name}</h2>
            <p className="text-xs text-teal-600 font-bold flex items-center mt-0.5">
              <Building2 className="w-3.5 h-3.5 mr-1 inline" /> {doc.department} Department
            </p>
          </div>

          <button
            onClick={() => setEditing(!editing)}
            className="px-4 py-2 bg-slate-100 hover:bg-teal-50 text-slate-700 hover:text-teal-800 rounded-xl text-xs font-bold transition cursor-pointer self-start sm:self-auto"
          >
            {editing ? 'Cancel' : 'Edit Contact Info'}
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6 text-sm">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center">
                <User className="w-3.5 h-3.5 mr-1.5 text-slate-400" /> Doctor Employee ID
              </p>
              <p className="text-base font-black text-slate-900 font-mono mt-1">{doc.id}</p>
            </div>

            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center">
                <Calendar className="w-3.5 h-3.5 mr-1.5 text-slate-400" /> Joining Date
              </p>
              <p className="text-base font-bold text-slate-900 mt-1">{doc.joiningDate || '2021-03-15'}</p>
            </div>
          </div>

          {editing ? (
            <form onSubmit={handleSave} className="space-y-4 bg-slate-50 p-5 rounded-2xl border border-teal-200">
              <h3 className="text-xs font-bold uppercase tracking-wider text-teal-800">Edit Contact Information</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Mobile Number</label>
                  <input
                    type="text"
                    required
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-slate-200 rounded-xl text-sm"
                  />
                </div>
              </div>
              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="px-5 py-2 bg-gradient-to-r from-teal-600 to-emerald-600 text-white font-extrabold rounded-xl text-xs shadow"
                >
                  Save Changes
                </button>
              </div>
            </form>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center">
                  <Mail className="w-3.5 h-3.5 mr-1.5 text-slate-400" /> Official Email
                </p>
                <p className="text-sm font-semibold text-slate-800 mt-1">{doc.email}</p>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center">
                  <Phone className="w-3.5 h-3.5 mr-1.5 text-slate-400" /> Registered Mobile
                </p>
                <p className="text-sm font-semibold text-slate-800 mt-1">{doc.mobile}</p>
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
            <span className="flex items-center text-emerald-600 font-bold">
              <ShieldCheck className="w-4 h-4 mr-1.5" /> Security Status: Active & Authenticated
            </span>
            <span className="font-mono">Account Status: {doc.status}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
