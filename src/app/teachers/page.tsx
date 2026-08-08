'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { UserCheck, Mail, ChevronRight } from 'lucide-react';

export default function TeachersPage() {
  const { users } = useAuth();
  const teachers = users.filter(u => u.role === 'teacher');

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="bg-white p-4 border border-gray-200/80 rounded-2xl shadow-xs">
        <h2 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
          <UserCheck className="w-5 h-5 text-emerald-600" />
          Department Faculty Directory
        </h2>
        <p className="text-xs text-gray-500 mt-0.5">
          Teachers & Instructors for BS CS 6th Semester
        </p>
      </div>

      {/* Teachers Directory */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
{teachers.map((t) => (
          <Link key={t.id} href={`/teachers/${t.id}`} className="bg-white border border-gray-200/80 rounded-2xl p-4 shadow-xs flex items-start gap-3 hover:border-gray-300 transition-all group">
            <div className="w-11 h-11 rounded-full bg-[hsl(348,83%,28%)] text-white font-bold text-sm flex items-center justify-center shrink-0">
              {t.full_name.split(' ').map(n => n[0]).join('')}
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="text-xs font-bold text-gray-900 truncate group-hover:text-[hsl(348,83%,28%)] transition-colors">{t.full_name}</h3>
              <p className="text-[11px] font-medium text-amber-900 bg-amber-50 px-2 py-0.5 rounded-md inline-block mt-0.5">
                {t.designation}
              </p>

              <div className="mt-2 text-[11px] text-gray-600 flex items-center gap-1.5 truncate">
                <Mail className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                <span className="font-mono">{t.email}</span>
              </div>
            </div>

            <ChevronRight className="w-4 h-4 text-gray-300 mt-2 shrink-0 group-hover:text-[hsl(348,83%,28%)] transition-colors" />
          </Link>
        ))}
      </div>
    </div>
  );
}
