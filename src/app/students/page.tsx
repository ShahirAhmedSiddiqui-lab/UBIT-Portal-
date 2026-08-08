'use client';

import React from 'react';
import { useAuth } from '@/lib/auth-context';
import { Users, GraduationCap } from 'lucide-react';

export default function StudentsPage() {
  const { users } = useAuth();
  const students = users.filter(u => u.role === 'student' || u.role === 'cr');

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="bg-white p-4 border border-gray-200/80 rounded-2xl shadow-xs">
        <h2 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
          <Users className="w-5 h-5 text-blue-600" />
          BS CS 6th Class Roster
        </h2>
        <p className="text-xs text-gray-500 mt-0.5">
          Official Class Members & Representatives
        </p>
      </div>

      {/* Roster Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {students.map((s) => (
          <div key={s.id} className="bg-white border border-gray-200/80 rounded-2xl p-3.5 shadow-xs flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-300 text-slate-800 font-bold text-xs flex items-center justify-center shrink-0">
              <GraduationCap className="w-5 h-5 text-slate-600" />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <h3 className="text-xs font-bold text-gray-900 truncate">{s.full_name}</h3>
                {s.role === 'cr' && (
                  <span className="text-[9px] font-black uppercase bg-amber-100 text-amber-900 px-1.5 py-0.2 rounded-xs">
                    CR
                  </span>
                )}
              </div>
              <p className="text-[11px] font-mono text-gray-500 mt-0.5">{s.student_number}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
