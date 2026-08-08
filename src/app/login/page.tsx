'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { UserRole } from '@/lib/mock-data';
import { Lock, Mail, ShieldAlert, ArrowRight } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const { setRole } = useAuth();
  const [selectedRole, setSelectedRole] = useState<UserRole>('student');
  const [email, setEmail] = useState('student@ubit.uok.edu.pk');
  const [password, setPassword] = useState('••••••••••••');

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    if (role === 'student') setEmail('student@ubit.uok.edu.pk');
    else if (role === 'teacher') setEmail('nadeem@ubit.uok.edu.pk');
    else if (role === 'cr') setEmail('cr1@ubit.uok.edu.pk');
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setRole(selectedRole);
    router.push('/');
  };

  return (
    <div className="min-h-[80vh] flex flex-col justify-center items-center py-6 px-4">
      <div className="w-full max-w-sm space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="relative w-20 h-20 mx-auto bg-white rounded-full p-2 border-2 border-amber-500/40 shadow-md">
            <Image
              src="/branding/dcs-ubit-logo.png"
              alt="DCS UBIT Crest"
              fill
              className="object-contain p-1"
              priority
            />
          </div>
          <h1 className="text-xl font-black tracking-tight text-gray-900 mt-3">
            UBIT STUDENT PORTAL
          </h1>
          <p className="text-xs text-gray-500 font-medium">
            Department of Computer Science • University of Karachi
          </p>
        </div>

        {/* Role Quick Selector */}
        <div className="bg-gray-100 p-1 rounded-xl flex items-center border border-gray-200 text-xs font-semibold">
          <button
            type="button"
            onClick={() => handleRoleSelect('student')}
            className={`flex-1 py-2 text-center rounded-lg transition-all ${
              selectedRole === 'student'
                ? 'bg-[hsl(348,83%,28%)] text-white shadow-xs'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            🎓 Student
          </button>
          <button
            type="button"
            onClick={() => handleRoleSelect('teacher')}
            className={`flex-1 py-2 text-center rounded-lg transition-all ${
              selectedRole === 'teacher'
                ? 'bg-[hsl(348,83%,28%)] text-white shadow-xs'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            👨‍🏫 Teacher
          </button>
          <button
            type="button"
            onClick={() => handleRoleSelect('cr')}
            className={`flex-1 py-2 text-center rounded-lg transition-all ${
              selectedRole === 'cr'
                ? 'bg-[hsl(348,83%,28%)] text-white shadow-xs'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            ⚡ CR
          </button>
        </div>

        {/* Login Card Form */}
        <form onSubmit={handleLogin} className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm space-y-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
              {selectedRole === 'student' ? 'Student ID / Email' : 'Institutional Email'}
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full text-xs pl-9 pr-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[hsl(348,83%,28%)] focus:border-transparent outline-hidden font-medium text-gray-900"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full text-xs pl-9 pr-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[hsl(348,83%,28%)] focus:border-transparent outline-hidden font-medium text-gray-900"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[hsl(348,83%,28%)] hover:bg-[hsl(348,83%,22%)] text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-2 shadow-xs transition-all"
          >
            <span>Sign In to Portal</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Security Warning Notice */}
        <div className="p-3 bg-amber-50 border border-amber-200/80 rounded-xl flex items-start gap-2 text-[11px] text-amber-900">
          <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <strong>Class-Only Portal Notice:</strong> Public signups are disabled. Pre-provisioned accounts exist for 45 Students, 7 Teachers, and 2 CRs.
          </div>
        </div>
      </div>
    </div>
  );
}
