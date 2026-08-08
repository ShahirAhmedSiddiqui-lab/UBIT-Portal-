'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import {
  Calendar,
  BookOpen,
  FileCheck,
  Award,
  Bell,
  ArrowRight,
  Clock,
  MapPin,
  Sparkles,
  ShieldCheck,
  Upload,
  PlusCircle,
  TrendingUp,
  FileText
} from 'lucide-react';

export default function DashboardPage() {
  const { currentUser, announcements, schedule, assignments, materials, results } = useAuth();
  const role = currentUser.role;

  // Filter today's classes (Monday default for demo)
  const todayClasses = schedule.filter(s => s.day_of_week === 1 || s.day_of_week === 2);
  const pinnedNotices = announcements.filter(a => a.is_pinned || a.is_published);
  const upcomingAssignments = assignments.slice(0, 2);
  const recentMaterials = materials.slice(0, 2);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Dynamic Welcome Hero Banner */}
      <div className="bg-gradient-to-r from-[hsl(348,83%,24%)] via-[hsl(348,83%,28%)] to-red-950 text-white rounded-2xl p-5 md:p-6 shadow-md border border-red-900/40 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="bg-amber-400/20 text-amber-300 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-amber-400/30 flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                {role === 'student' ? 'Student Workspace' : role === 'teacher' ? 'Faculty Portal' : 'Class Administration'}
              </span>
            </div>
            <h2 className="text-xl md:text-2xl font-black tracking-tight">
              Welcome back, {currentUser.full_name.split(' ')[0]}! 👋
            </h2>
            <p className="text-xs md:text-sm text-red-100/90 mt-1 max-w-md">
              {role === 'student'
                ? "Here is your academic briefing for today at Department of Computer Science."
                : role === 'teacher'
                ? "Manage your courses, post lecture slides, and upload course results."
                : "Manage class users, maintain the daily schedule, and publish official notices."}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/20 font-mono font-medium">
              {currentUser.student_number || currentUser.designation || 'CR Admin'}
            </span>
          </div>
        </div>
      </div>

      {/* Primary Mobile Quick Actions Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Link
          href="/schedule"
          className="flex items-center gap-3 p-3.5 bg-white border border-gray-200/80 rounded-xl hover:shadow-md transition-all group"
        >
          <div className="w-9 h-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-gray-900">Schedule</div>
            <div className="text-[10px] text-gray-500">Today&apos;s lectures</div>
          </div>
        </Link>

        <Link
          href="/results"
          className="flex items-center gap-3 p-3.5 bg-white border border-gray-200/80 rounded-xl hover:shadow-md transition-all group"
        >
          <div className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-gray-900">Results</div>
            <div className="text-[10px] text-gray-500">Marks & Grades</div>
          </div>
        </Link>

        <Link
          href="/materials"
          className="flex items-center gap-3 p-3.5 bg-white border border-gray-200/80 rounded-xl hover:shadow-md transition-all group"
        >
          <div className="w-9 h-9 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-gray-900">Materials</div>
            <div className="text-[10px] text-gray-500">Lecture slides</div>
          </div>
        </Link>

        <Link
          href="/assignments"
          className="flex items-center gap-3 p-3.5 bg-white border border-gray-200/80 rounded-xl hover:shadow-md transition-all group"
        >
          <div className="w-9 h-9 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
            <FileCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-gray-900">Assignments</div>
            <div className="text-[10px] text-gray-500">Tasks & deadlines</div>
          </div>
        </Link>
      </div>

      {/* Role-Specific Shortcuts (Teacher / CR) */}
      {role === 'teacher' && (
        <div className="bg-amber-500/10 border border-amber-300/60 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-xs font-bold text-amber-950 uppercase tracking-wide">Teacher Publishing Panel</h3>
            <p className="text-xs text-amber-900">Quickly upload lecture slides, announce tasks, or post grades.</p>
          </div>
          <div className="flex gap-2">
            <Link href="/teacher/manage" className="inline-flex items-center gap-1.5 text-xs font-bold bg-[hsl(348,83%,28%)] text-white px-3 py-1.5 rounded-lg shadow-xs hover:bg-[hsl(348,83%,22%)]">
              <Upload className="w-3.5 h-3.5" /> Upload Material
            </Link>
          </div>
        </div>
      )}

      {role === 'cr' && (
        <div className="bg-red-950/5 border border-red-900/20 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-xs font-bold text-red-950 uppercase tracking-wide flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[hsl(348,83%,28%)]" /> CR Control Hub
            </h3>
            <p className="text-xs text-gray-600">Post official notices, edit timetable entries, and view logs.</p>
          </div>
          <div className="flex gap-2">
            <Link href="/cr/manage" className="inline-flex items-center gap-1.5 text-xs font-bold bg-gray-900 text-white px-3 py-1.5 rounded-lg shadow-xs hover:bg-black">
              <PlusCircle className="w-3.5 h-3.5" /> Manage Portal
            </Link>
          </div>
        </div>
      )}

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column: Today's Classes & Announcements (2 Cols) */}
        <div className="md:col-span-2 space-y-6">
          {/* Today's Schedule Card */}
          <div className="bg-white border border-gray-200/80 rounded-2xl p-4 shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <h3 className="text-sm font-bold text-gray-900">Today&apos;s Lectures</h3>
              </div>
              <Link href="/schedule" className="text-xs font-semibold text-[hsl(348,83%,28%)] hover:underline flex items-center gap-1">
                Full Timetable <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="space-y-3">
              {todayClasses.length > 0 ? (
                todayClasses.map((item) => (
                  <div key={item.id} className="p-3.5 bg-gray-50 border border-gray-200/60 rounded-xl hover:bg-gray-100/80 transition-colors">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wide bg-red-100 text-[hsl(348,83%,28%)] px-2 py-0.5 rounded-md">
                          {item.course_code}
                        </span>
                        <h4 className="text-xs font-bold text-gray-900 mt-1">{item.course_name}</h4>
                        <p className="text-[11px] text-gray-600 mt-0.5">{item.teacher_name}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <div className="flex items-center gap-1 text-xs font-semibold text-gray-800">
                          <Clock className="w-3.5 h-3.5 text-gray-400" /> {item.start_time}
                        </div>
                        <div className="flex items-center gap-1 text-[11px] text-gray-500 mt-1">
                          <MapPin className="w-3 h-3 text-red-500" /> {item.room}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-6 text-gray-500 text-xs">No lectures scheduled for today.</div>
              )}
            </div>
          </div>

          {/* Announcements Feed */}
          <div className="bg-white border border-gray-200/80 rounded-2xl p-4 shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-amber-600" />
                <h3 className="text-sm font-bold text-gray-900">Latest Class Notices</h3>
              </div>
              <Link href="/announcements" className="text-xs font-semibold text-[hsl(348,83%,28%)] hover:underline flex items-center gap-1">
                All Notices <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            <div className="space-y-3">
              {pinnedNotices.map((ann) => (
                <div key={ann.id} className="p-3.5 bg-amber-50/60 border border-amber-200/80 rounded-xl relative">
                  {ann.is_pinned && (
                    <span className="absolute top-3 right-3 text-[9px] font-black uppercase bg-amber-200 text-amber-900 px-1.5 py-0.5 rounded-xs">
                      PINNED
                    </span>
                  )}
                  <h4 className="text-xs font-bold text-gray-900 pr-12">{ann.title}</h4>
                  <p className="text-xs text-gray-700 mt-1 line-clamp-2">{ann.content}</p>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-amber-200/50 text-[10px] text-gray-500 font-medium">
                    <span>By {ann.author_name}</span>
                    <span>{ann.published_at}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Upcoming Work & Materials (1 Col) */}
        <div className="space-y-6">
          {/* Upcoming Assignments */}
          <div className="bg-white border border-gray-200/80 rounded-2xl p-4 shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-gray-900">Due Assignments</h3>
              <Link href="/assignments" className="text-xs font-semibold text-[hsl(348,83%,28%)] hover:underline">
                View All
              </Link>
            </div>
            <div className="space-y-3">
              {upcomingAssignments.map((as) => (
                <div key={as.id} className="p-3 border border-gray-100 rounded-xl bg-gray-50/80">
                  <div className="text-[10px] font-bold text-gray-500 uppercase">{as.course_code}</div>
                  <div className="text-xs font-bold text-gray-900 truncate mt-0.5">{as.title}</div>
                  <div className="mt-2 text-[10px] font-semibold text-rose-700 bg-rose-50 border border-rose-200/60 px-2 py-1 rounded-md inline-block">
                    Deadline: {as.deadline}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Materials */}
          <div className="bg-white border border-gray-200/80 rounded-2xl p-4 shadow-xs">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-gray-900">Recent Materials</h3>
              <Link href="/materials" className="text-xs font-semibold text-[hsl(348,83%,28%)] hover:underline">
                View All
              </Link>
            </div>
            <div className="space-y-3">
              {recentMaterials.map((mat) => (
                <div key={mat.id} className="p-3 border border-gray-100 rounded-xl bg-gray-50/80 flex items-start gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-red-50 text-[hsl(348,83%,28%)] flex items-center justify-center shrink-0 mt-0.5">
                    <FileText className="w-4 h-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold text-gray-900 truncate">{mat.title}</div>
                    <div className="text-[10px] text-gray-500 mt-0.5">{mat.course_code} • {mat.file_size}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
