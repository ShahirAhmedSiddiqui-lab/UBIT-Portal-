'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { UserRole } from '@/lib/mock-data';
import { ShieldX, ArrowLeft } from 'lucide-react';

export function RequireRole({ roles, children }: { roles: UserRole[]; children: React.ReactNode }) {
  const { currentUser } = useAuth();

  if (roles.includes(currentUser.role)) {
    return <>{children}</>;
  }

  return (
    <div className="max-w-sm mx-auto mt-12 bg-white border border-gray-200/80 rounded-2xl p-6 shadow-xs text-center space-y-3 animate-fade-in">
      <div className="w-12 h-12 mx-auto rounded-full bg-rose-50 text-rose-600 flex items-center justify-center">
        <ShieldX className="w-6 h-6" />
      </div>
      <h2 className="text-sm font-extrabold text-gray-900">Access Restricted</h2>
      <p className="text-xs text-gray-500 leading-relaxed">
        This area requires a <strong>{roles.join(' / ')}</strong> account.
        You are signed in as <strong>{currentUser.role}</strong>.
      </p>
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-[hsl(348,83%,28%)] hover:underline"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Dashboard
      </Link>
    </div>
  );
}
