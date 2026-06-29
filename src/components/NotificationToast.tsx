import React from 'react';
import { useApp } from '../context/AppContext';
import { Mail, X, CheckCircle } from 'lucide-react';

export const NotificationToast: React.FC = () => {
  const { latestEmailToast, closeEmailToast } = useApp();

  if (!latestEmailToast) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-md w-full bg-slate-900 text-white rounded-xl shadow-2xl border border-slate-700 overflow-hidden animate-fade-in transition-all">
      <div className="bg-gradient-to-r from-teal-600 to-emerald-600 px-4 py-2.5 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Mail className="w-4 h-4 text-white animate-bounce" />
          <span className="text-xs font-semibold uppercase tracking-wider text-white">
            Simulated Email Sent
          </span>
        </div>
        <button
          onClick={closeEmailToast}
          className="text-white/80 hover:text-white p-1 rounded transition"
          title="Close"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4 space-y-2">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs text-slate-400">To:</p>
            <p className="text-sm font-medium text-teal-300 font-mono">{latestEmailToast.to}</p>
          </div>
          <span className="text-[10px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded border border-slate-700">
            {latestEmailToast.timestamp}
          </span>
        </div>

        <div>
          <p className="text-xs text-slate-400">Subject:</p>
          <p className="text-sm font-semibold text-white leading-snug">
            {latestEmailToast.subject}
          </p>
        </div>

        <div className="bg-slate-950/80 p-3 rounded-lg border border-slate-800 text-xs text-slate-300 whitespace-pre-wrap max-h-36 overflow-y-auto font-sans custom-scrollbar">
          {latestEmailToast.body}
        </div>

        <div className="pt-1 flex items-center justify-between text-xs text-slate-400">
          <span className="flex items-center text-emerald-400">
            <CheckCircle className="w-3.5 h-3.5 mr-1" /> Delivered instantly
          </span>
          <button
            onClick={closeEmailToast}
            className="text-teal-400 hover:text-teal-300 font-medium flex items-center"
          >
            Dismiss <X className="w-3 h-3 ml-1" />
          </button>
        </div>
      </div>
    </div>
  );
};
