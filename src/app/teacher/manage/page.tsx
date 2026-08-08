'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { RequireRole } from '@/components/role-guard';
import {
  Sliders,
  Upload,
  FileCheck,
  Award,
  FileText,
  ChevronRight,
  BookOpen
} from 'lucide-react';

export default function TeacherManagePage() {
  const { currentUser, materials, assignments, courses } = useAuth();
  const myMaterials = materials.filter(m => m.uploaded_by === currentUser.id);
  const myAssignments = assignments.filter(a => a.created_by === currentUser.id);
  const myCourses = courses.filter(c => c.teacher_id === currentUser.id);

  const actions = [
    {
      href: '/teacher/materials',
      title: 'Study Materials',
      desc: 'Upload lecture slides and manage your uploads',
      icon: Upload,
      color: 'bg-amber-50 text-amber-600',
      count: myMaterials.length
    },
    {
      href: '/teacher/assignments',
      title: 'Assignments',
      desc: 'Create tasks, set deadlines, manage drafts',
      icon: FileCheck,
      color: 'bg-purple-50 text-purple-600',
      count: myAssignments.length
    },
    {
      href: '/teacher/results',
      title: 'Results',
      desc: 'Upload and manage course assessment marks',
      icon: Award,
      color: 'bg-emerald-50 text-emerald-600',
      count: materials.length > 0 ? 1 : 0
    }
  ];

  return (
    <RequireRole roles={['teacher', 'cr']}>
      <div className="space-y-5 animate-fade-in">
        {/* Header */}
        <div className="bg-white p-4 border border-gray-200/80 rounded-2xl shadow-xs">
          <h2 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
            <Sliders className="w-5 h-5 text-[hsl(348,83%,28%)]" />
            Teacher Publishing Portal
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Welcome back, {currentUser.full_name}. Manage your courses, materials, assignments and results.
          </p>
        </div>

        {/* My Courses Summary */}
        <div className="bg-white border border-gray-200/80 rounded-2xl p-4 shadow-xs">
          <h3 className="text-xs font-black uppercase tracking-wide text-gray-400 mb-3 flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5" /> Your Courses This Semester
          </h3>
          <div className="flex flex-wrap gap-2">
            {myCourses.length > 0 ? myCourses.map(course => (
              <span key={course.id} className="text-[11px] font-bold text-[hsl(348,83%,28%)] bg-red-50 border border-red-200/60 px-3 py-1.5 rounded-lg">
                {course.code} — {course.name}
              </span>
            )) : (
              <span className="text-xs text-gray-500">No courses assigned yet.</span>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 gap-3">
          {actions.map(action => {
            const Icon = action.icon;
            return (
              <Link
                key={action.href}
                href={action.href}
                className="bg-white border border-gray-200/80 rounded-2xl p-4 shadow-xs flex items-center gap-3 hover:border-gray-300 transition-all group"
              >
                <div className={`w-11 h-11 rounded-xl ${action.color} flex items-center justify-center shrink-0`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xs font-bold text-gray-900 group-hover:text-[hsl(348,83%,28%)] transition-colors">
                    {action.title}
                  </h3>
                  <p className="text-[11px] text-gray-500 mt-0.5">{action.desc}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-300 shrink-0 group-hover:text-[hsl(348,83%,28%)] transition-colors" />
              </Link>
            );
          })}
        </div>

        {/* Recent Uploads */}
        {myMaterials.length > 0 && (
          <div className="bg-white border border-gray-200/80 rounded-2xl p-4 shadow-xs">
            <h3 className="text-xs font-black uppercase tracking-wide text-gray-400 mb-3">Recent Uploads</h3>
            <div className="space-y-2">
              {myMaterials.slice(0, 3).map(item => (
                <div key={item.id} className="p-3 bg-gray-50 rounded-xl flex items-center gap-2.5">
                  <FileText className="w-4 h-4 text-amber-600 shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold text-gray-900 truncate">{item.title}</div>
                    <div className="text-[10px] text-gray-500">{item.course_code} • {item.created_at}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </RequireRole>
  );
}
