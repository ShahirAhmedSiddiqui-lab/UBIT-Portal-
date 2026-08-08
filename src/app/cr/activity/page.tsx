'use client';

import React from 'react';
import { useAuth } from '@/lib/auth-context';
import { Activity, Clock, ShieldAlert } from 'lucide-react';

export default function ActivityLogsPage() {
  const { activityLogs } = useAuth();

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="bg-white p-4 border border-gray-200/80 rounded-2xl shadow-xs">
        <h2 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
          <Activity className="w-5 h-5 text-rose-600" />
          System Activity & Audit Logs
        </h2>
        <p className="text-xs text-gray-500 mt-0.5">
          Real-time record of teacher uploads, CR schedule edits, and portal events
        </p>
      </div>

      {/* Logs List */}
      <div className="space-y-2.5">
        {activityLogs.map((log) => (
          <div key={log.id} className="bg-white border border-gray-200/80 rounded-xl p-3.5 shadow-xs flex items-start gap-3 text-xs">
            <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-800 flex items-center justify-center shrink-0 font-bold mt-0.5">
              <Clock className="w-4 h-4 text-slate-600" />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-gray-900">{log.actor_name}</span>
                <span className="text-[10px] font-mono text-gray-400">{log.created_at}</span>
              </div>

              <div className="mt-0.5 flex items-center gap-1.5">
                <span className="text-[9px] font-black uppercase bg-slate-100 text-slate-700 px-1.5 py-0.2 rounded-xs">
                  {log.action}
                </span>
                <p className="text-[11px] text-gray-600 truncate">{log.details}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
