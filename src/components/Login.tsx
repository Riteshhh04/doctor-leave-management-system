import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ShieldCheck, Lock, User, Eye, EyeOff, KeyRound, CheckCircle2, ArrowRight, Hospital } from 'lucide-react';

export const Login: React.FC = () => {
  const { login } = useApp();
  const [empId, setEmpId] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!empId.trim()) {
      setError('Please enter your Employee ID');
      return;
    }
    if (!password) {
      setError('Please enter your Password');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const res = login(empId, password);
      if (!res.success && res.error) {
        setError(res.error);
      }
      setLoading(false);
    }, 400);
  };

  const fillDemo = (id: string, pass: string) => {
    setEmpId(id);
    setPassword(pass);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-teal-950 flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none translate-x-1/3 translate-y-1/3" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4">
        <div className="flex justify-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-teal-500 to-emerald-400 flex items-center justify-center shadow-lg shadow-teal-500/30">
            <Hospital className="w-10 h-10 text-white" />
          </div>
        </div>
        <h2 className="mt-6 text-center text-3xl font-extrabold text-white tracking-tight">
          MedLeave Portal
        </h2>
        <p className="mt-2 text-center text-sm text-teal-200/80 font-medium">
          Hospital Doctor Leave & Attendance Management System
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-xl relative z-10 px-4">
        <div className="bg-white/95 backdrop-blur-xl py-8 px-6 shadow-2xl sm:rounded-2xl sm:px-10 border border-white/20">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="empId" className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                Employee / Doctor ID
              </label>
              <div className="mt-1.5 relative rounded-xl shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  id="empId"
                  name="empId"
                  type="text"
                  autoComplete="username"
                  required
                  value={empId}
                  onChange={(e) => setEmpId(e.target.value)}
                  placeholder="e.g. DOC101 or ADM001"
                  className="block w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition text-sm font-medium"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-xs font-bold uppercase tracking-wider text-slate-600">
                Secure Password
              </label>
              <div className="mt-1.5 relative rounded-xl shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-slate-400" />
                </div>
                <input
                  id="password"
                  name="password"
                  type={showPass ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="block w-full pl-11 pr-11 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition text-sm font-medium"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 focus:outline-none"
                >
                  {showPass ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {error && (
              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-medium flex items-center animate-fade-in">
                <div className="w-2 h-2 rounded-full bg-rose-500 mr-2.5 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center items-center py-3.5 px-4 border border-transparent rounded-xl shadow-lg text-sm font-bold text-white bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition-all cursor-pointer disabled:opacity-50"
              >
                {loading ? (
                  <span className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-2.5 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Authenticating & Verifying Session...
                  </span>
                ) : (
                  <span className="flex items-center">
                    Secure Sign In <ArrowRight className="ml-2 w-4 h-4" />
                  </span>
                )}
              </button>
            </div>
          </form>

          {/* Quick Demo Credentials */}
          <div className="mt-8 pt-6 border-t border-slate-100">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-500 flex items-center">
                <KeyRound className="w-3.5 h-3.5 mr-1.5 text-teal-600" /> 1-Click Test Credentials
              </span>
              <span className="text-[10px] bg-teal-50 text-teal-700 px-2 py-0.5 rounded-full font-semibold">
                Instant Fill
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => fillDemo('ADM001', 'admin123')}
                className="p-3 bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-300 rounded-xl text-left transition group flex items-center justify-between"
              >
                <div>
                  <p className="text-xs font-bold text-slate-800 group-hover:text-teal-900">
                    Medical Services Head
                  </p>
                  <p className="text-[11px] text-slate-500 font-mono">ADM001 (Admin)</p>
                </div>
                <span className="text-[10px] px-1.5 py-0.5 bg-purple-100 text-purple-800 rounded font-semibold">
                  Admin
                </span>
              </button>

              <button
                type="button"
                onClick={() => fillDemo('DOC101', 'password123')}
                className="p-3 bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-300 rounded-xl text-left transition group flex items-center justify-between"
              >
                <div>
                  <p className="text-xs font-bold text-slate-800 group-hover:text-teal-900">
                    Dr. Sarah Jenkins
                  </p>
                  <p className="text-[11px] text-slate-500 font-mono">DOC101 (Cardiology)</p>
                </div>
                <span className="text-[10px] px-1.5 py-0.5 bg-blue-100 text-blue-800 rounded font-semibold">
                  Doctor
                </span>
              </button>

              <button
                type="button"
                onClick={() => fillDemo('DOC102', 'password123')}
                className="p-3 bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-300 rounded-xl text-left transition group flex items-center justify-between"
              >
                <div>
                  <p className="text-xs font-bold text-slate-800 group-hover:text-teal-900">
                    Dr. Marcus Vance
                  </p>
                  <p className="text-[11px] text-slate-500 font-mono">DOC102 (ICU)</p>
                </div>
                <span className="text-[10px] px-1.5 py-0.5 bg-blue-100 text-blue-800 rounded font-semibold">
                  Doctor
                </span>
              </button>

              <button
                type="button"
                onClick={() => fillDemo('DOC103', 'password123')}
                className="p-3 bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-300 rounded-xl text-left transition group flex items-center justify-between"
              >
                <div>
                  <p className="text-xs font-bold text-slate-800 group-hover:text-teal-900">
                    Dr. Emily Chen
                  </p>
                  <p className="text-[11px] text-slate-500 font-mono">DOC103 (Pediatrics)</p>
                </div>
                <span className="text-[10px] px-1.5 py-0.5 bg-blue-100 text-blue-800 rounded font-semibold">
                  Doctor
                </span>
              </button>
            </div>
          </div>

          {/* Security & System Features Banner */}
          <div className="mt-6 pt-6 border-t border-slate-100 grid grid-cols-2 gap-3 text-[11px] text-slate-500">
            <div className="flex items-center">
              <ShieldCheck className="w-4 h-4 text-emerald-500 mr-1.5 shrink-0" />
              <span>Password Encryption Active</span>
            </div>
            <div className="flex items-center">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 mr-1.5 shrink-0" />
              <span>Role-Based Access Control</span>
            </div>
            <div className="flex items-center">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 mr-1.5 shrink-0" />
              <span>Auto Logout Inactivity Guard</span>
            </div>
            <div className="flex items-center">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 mr-1.5 shrink-0" />
              <span>Daily Automated Backups</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
