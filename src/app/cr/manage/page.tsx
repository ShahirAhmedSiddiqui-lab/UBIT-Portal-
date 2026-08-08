'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { RequireRole } from '@/components/role-guard';
import {
  ShieldCheck,
  GraduationCap,
  UserCheck,
  FileText,
  FileCheck,
  Award,
  Bell,
  Calendar,
  Activity,
  ChevronRight,
  Users
} from 'lucide-react';

export default function CRManagePage() {
  const { users, materials, assignments, announcements, schedule, results, activityLogs } = useAuth();

  const studentCount = users.filter(u => u.role === 'student').length;
  const teacherCount = users.filter(u => u.role === 'teacher').length;

  const sections = [
    {
      href: '/cr/students',
      title: 'Manage Students',
      desc: `${studentCount} class members — edit records, activate/deactivate`,
      icon: GraduationCap,
      color: 'bg-blue-50 text-blue-600'
    },
    {
      href: '/cr/teachers',
      title: 'Manage Teachers',
      desc: `${teacherCount} faculty profiles · assign courses`,
      icon: UserCheck,
      color: 'bg-emerald-50 text-emerald-600'
    },
    {
      href: '/cr/materials',
      title: 'Manage Materials',
      desc: `${materials.length} materials · edit, publish, delete`,
      icon: FileText,
      color: 'bg-amber-50 text-amber-600'
    },
    {
      href: '/cr/assignments',
      title: 'Manage Assignments',
      desc: `${assignments.length} assignments · drafts & published`,
      icon: FileCheck,
      color: 'bg-purple-50 text-purple-600'
    },
    {
      href: '/cr/results',
      title: 'Manage Results',
      desc: `${results.length} result records · verify & publish`,
      icon: Award,
      color: 'bg-emerald-50 text-emerald-600'
    },
    {
      href: '/cr/announcements',
      title: 'Manage Announcements',
      desc: `${announcements.length} notices · publish, pin, archive`,
      icon: Bell,
      color: 'bg-amber-50 text-amber-600'
    },
    {
      href: '/cr/schedule',
      title: 'Manage Schedule',
      desc: `${schedule.length} timetable entries · add or edit`,
      icon: Calendar,
      color: 'bg-blue-50 text-blue-600'
    },
    {
      href: '/cr/activity',
      title: 'Activity Logs',
      desc: `${activityLogs.length} recorded events`,
      icon: Activity,
      color: 'bg-slate-50 text-slate-600'
    }
  ];

  return (
    <RequireRole roles={['cr']}>
      <div className="space-y-5 animate-fade-in">
        {/* Header */}
        <div className="bg-white p-4 border border-gray-200/80 rounded-2xl shadow-xs">
          <h2 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[hsl(348,83%,28%)]" />
            CR Management Hub
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Class: BS CS 6th · {studentCount} Students · {teacherCount} Teachers
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {sections.map(section => {
            const Icon = section.icon;
            return (
              <Link
                key={section.href}
                href={section.href}
                className="bg-white border border-gray-200/80 rounded-2xl p-4 shadow-xs flex items-center gap-3 hover:border-gray-300 transition-all group"
              >
                <div className={`w-11 h-11 rounded-xl ${section.color} flex items-center justify-center shrink-0`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xs font-bold text-gray-900 group-hover:text-[hsl(348,83%,28%)] transition-colors">
                    {section.title}
                  </h3>
                  <p className="text-[11px] text-gray-500 mt-0.5">{section.desc}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-300 shrink-0 group-hover:text-[hsl(348,83%,28%)] transition-colors" />
              </Link>
            );
          })}
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-white border border-gray-200/80 rounded-2xl p-4 text-center shadow-xs">
            <Users className="w-5 h-5 text-blue-600 mx-auto" />
            <div className="text-lg font-black text-gray-900 mt-1">{studentCount}</div>
            <div className="text-[10px] text-gray-500 font-semibold uppercase">Students</div>
          </div>
          <div className="bg-white border border-gray-200/80 rounded-2xl p-4 text-center shadow-xs">
            <UserCheck className="w-5 h-5 text-emerald-600 mx-auto" />
            <div className="text-lg font-black text-gray-900 mt-1">{teacherCount}</div>
            <div className="text-[10px] text-gray-500 font-semibold uppercase">Teachers</div>
          </div>
          <div className="bg-white border border-gray-200/80 rounded-2xl p-4 text-center shadow-xs">
            <FileText className="w-5 h-5 text-amber-600 mx-auto" />
            <div className="text-lg font-black text-gray-900 mt-1">{materials.length}</div>
            <div className="text-[10px] text-gray-500 font-semibold uppercase">Materials</div>
          </div>
          <div className="bg-white border border-gray-200/80 rounded-2xl p-4 text-center shadow-xs">
            <Bell className="w-5 h-5 text-amber-600 mx-auto" />
            <div className="text-lg font-black text-gray-900 mt-1">{announcements.length}</div>
            <div className="text-[10px] text-gray-500 font-semibold uppercase">Notices</div>
          </div>
        </div>
      </div>
    </RequireRole>
  );
}