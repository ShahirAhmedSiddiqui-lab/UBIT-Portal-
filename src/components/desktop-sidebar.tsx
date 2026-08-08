'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import {
  Home,
  BookOpen,
  FileCheck,
  Bell,
  Calendar,
  Users,
  UserCheck,
  User,
  Sliders,
  Award,
  Activity,
  LogOut,
  Upload
} from 'lucide-react';

export function DesktopSidebar() {
  const pathname = usePathname();
  const { currentUser, logout } = useAuth();
  const role = currentUser.role;

  const links = [
    { href: '/', label: 'Dashboard', icon: Home, roles: ['student', 'teacher', 'cr'] },
    { href: '/schedule', label: 'Schedule', icon: Calendar, roles: ['student', 'teacher', 'cr'] },
    { href: '/results', label: 'Results', icon: Award, roles: ['student', 'teacher', 'cr'] },
    { href: '/materials', label: 'Materials', icon: BookOpen, roles: ['student', 'teacher', 'cr'] },
    { href: '/assignments', label: 'Assignments', icon: FileCheck, roles: ['student', 'teacher', 'cr'] },
    { href: '/announcements', label: 'Notices', icon: Bell, roles: ['student', 'teacher', 'cr'] },
    { href: '/teachers', label: 'Teachers', icon: UserCheck, roles: ['student', 'teacher', 'cr'] },
    { href: '/students', label: 'Class Roster', icon: Users, roles: ['student', 'teacher', 'cr'] },
    { href: '/teacher/materials', label: 'Upload Materials', icon: Upload, roles: ['teacher'] },
    { href: '/teacher/assignments', label: 'My Assignments', icon: FileCheck, roles: ['teacher'] },
    { href: '/teacher/results', label: 'My Results', icon: Award, roles: ['teacher'] },
    { href: '/teacher/manage', label: 'Teacher Portal', icon: Sliders, roles: ['teacher', 'cr'] },
    { href: '/cr/manage', label: 'CR Management', icon: Sliders, roles: ['cr'] },
    { href: '/cr/activity', label: 'Activity Logs', icon: Activity, roles: ['cr'] },
    { href: '/profile', label: 'My Profile', icon: User, roles: ['student', 'teacher', 'cr'] },
  ].filter(link => link.roles.includes(role));

  return (
    <aside className="hidden md:flex flex-col w-64 border-r border-gray-200 bg-white min-h-screen sticky top-0">
      {/* Brand Header */}
      <div className="p-5 border-b border-gray-100 flex items-center gap-3">
        <div className="relative w-11 h-11 shrink-0 bg-white rounded-full p-1 border border-amber-500/30 shadow-xs">
          <Image
            src="/branding/dcs-ubit-logo.png"
            alt="UBIT Crest"
            fill
            className="object-contain p-0.5"
            priority
          />
        </div>
        <div>
          <h2 className="font-extrabold text-sm text-[hsl(348,83%,28%)] tracking-tight">
            UBIT PORTAL
          </h2>
          <p className="text-xs text-gray-500 font-medium">BS CS 6th Semester</p>
        </div>
      </div>

      {/* User Info Capsule */}
      <div className="mx-4 my-3 p-3 bg-slate-50 border border-slate-200/80 rounded-xl">
        <p className="text-xs font-semibold text-gray-900 truncate">{currentUser.full_name}</p>
        <div className="flex items-center justify-between mt-1">
          <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-[hsl(348,83%,28%)] text-white">
            {currentUser.role}
          </span>
          <span className="text-[11px] text-gray-500 font-mono">
            {currentUser.student_number || currentUser.designation || 'DCS Staff'}
          </span>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 py-2 space-y-1">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = link.href === '/'
            ? pathname === '/' || pathname === '/dashboard'
            : pathname === link.href || pathname.startsWith(link.href);

          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-[hsl(348,83%,28%)] text-white shadow-xs'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-100">
        <Link
          href="/login"
          onClick={() => logout()}
          className="flex items-center gap-2 text-xs font-semibold text-rose-700 hover:bg-rose-50 p-2.5 rounded-xl transition-colors w-full"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </Link>
      </div>
    </aside>
  );
}
