'use client';

import React from 'react';
import Image from 'next/image';
import { useAuth } from '@/lib/auth-context';
import { UserRole } from '@/lib/mock-data';
import { ShieldCheck, UserCheck, GraduationCap, Bell } from 'lucide-react';

export function Header({ title }: { title?: string }) {
  const { currentUser, users, setRole, setUserById } = useAuth();

  const demoUsersOfRole = users.filter(u => u.role === currentUser.role);

  return (
    <header className="relative z-40 glass-header px-4 py-3 shadow-xs">
      <div className="max-w-4xl mx-auto flex items-center justify-between gap-3">
        {/* Brand Crest & Title */}
        <div className="flex items-center gap-3">
          <div className="relative w-10 h-10 shrink-0 bg-white rounded-full p-0.5 border border-amber-500/30 shadow-xs">
            <Image
              src="/branding/dcs-ubit-logo.png"
              alt="DCS UBIT Crest"
              fill
              className="object-contain p-0.5"
              priority
            />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold tracking-wide text-xs text-[hsl(348,83%,28%)] uppercase">
                UBIT Portal
              </span>
              <span className="text-[10px] bg-amber-100 text-amber-900 font-semibold px-1.5 py-0.5 rounded-full border border-amber-200">
                BS CS 6th
              </span>
            </div>
            <h1 className="text-sm font-bold text-gray-900 leading-tight">
              {title || 'Department of Computer Science'}
            </h1>
          </div>
        </div>

        {/* Live Demo Role Switcher */}
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center bg-gray-100 p-1 rounded-lg border border-gray-200 text-xs">
            <button
              onClick={() => setRole('student')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-all font-medium ${
                currentUser.role === 'student'
                  ? 'bg-[hsl(348,83%,28%)] text-white shadow-xs'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              Student
            </button>
            <button
              onClick={() => setRole('teacher')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-all font-medium ${
                currentUser.role === 'teacher'
                  ? 'bg-[hsl(348,83%,28%)] text-white shadow-xs'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              Teacher
            </button>
            <button
              onClick={() => setRole('cr')}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-all font-medium ${
                currentUser.role === 'cr'
                  ? 'bg-[hsl(348,83%,28%)] text-white shadow-xs'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              CR
            </button>
          </div>

          {/* Mobile Role Switch Selector */}
          <select
            value={currentUser.role}
            onChange={(e) => setRole(e.target.value as UserRole)}
            className="sm:hidden text-xs bg-gray-100 border border-gray-300 text-gray-800 font-semibold px-2 py-1.5 rounded-lg focus:ring-1 focus:ring-[hsl(348,83%,28%)] outline-hidden"
          >
            <option value="student">🎓 Student View</option>
            <option value="teacher">👨‍🏫 Teacher View</option>
            <option value="cr">⚡ CR View</option>
          </select>

          {/* Demo account picker: switch between users of the current role */}
          {demoUsersOfRole.length > 1 && (
            <select
              value={currentUser.id}
              onChange={(e) => setUserById(e.target.value)}
              aria-label="Switch demo account"
              title="Switch demo account"
              className="hidden sm:block text-xs bg-gray-100 border border-gray-300 text-gray-800 font-semibold px-2 py-1.5 rounded-lg focus:ring-1 focus:ring-[hsl(348,83%,28%)] outline-hidden max-w-[140px]"
            >
              {demoUsersOfRole.map(user => (
                <option key={user.id} value={user.id}>
                  {user.full_name.replace(/\s*\(CR\)\s*$/i, '')}
                </option>
              ))}
            </select>
          )}

          <button className="relative p-2 text-gray-600 hover:text-gray-900 rounded-full hover:bg-gray-100 transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-600 rounded-full ring-2 ring-white" />
          </button>
        </div>
      </div>
    </header>
  );
}
