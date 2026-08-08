'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { ArrowLeft, UserCheck, Mail, BookOpen, Award, GraduationCap } from 'lucide-react';

export default function TeacherDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { users, courses } = useAuth();
  const teacher = users.find(u => u.id === id && u.role === 'teacher');

  if (!teacher) {
    return (
      <div className="max-w-md mx-auto mt-12 bg-white border border-gray-200/80 rounded-2xl p-8 text-center space-y-3 animate-fade-in">
        <UserCheck className="w-8 h-8 text-gray-300 mx-auto" />
        <h2 className="text-sm font-extrabold text-gray-900">Teacher not found</h2>
        <p className="text-xs text-gray-500">This faculty member may not be part of the class.</p>
        <Link href="/teachers" className="inline-flex items-center gap-1.5 text-xs font-bold text-[hsl(348,83%,28%)] hover:underline">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Teachers
        </Link>
      </div>
    );
  }

  const teacherCourses = courses.filter(c => c.teacher_id === teacher.id);
  const initials = teacher.full_name.split(' ').map(n => n[0]).join('');

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Back Link */}
      <Link href="/teachers" className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-600 hover:text-gray-900 transition-colors">
        <ArrowLeft className="w-4 h-4" /> All Teachers
      </Link>

      {/* Profile Card */}
      <div className="bg-white border border-gray-200/80 rounded-2xl p-6 shadow-xs text-center space-y-3">
        <div className="w-20 h-20 mx-auto rounded-full bg-[hsl(348,83%,28%)] text-white text-2xl font-black flex items-center justify-center border-4 border-red-50 shadow-md">
          {initials}
        </div>
        <div>
          <h2 className="text-base font-extrabold text-gray-900">{teacher.full_name}</h2>
          <span className="inline-block mt-1 text-xs font-bold px-3 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
            {teacher.designation}
          </span>
        </div>

        {teacher.bio && (
          <p className="text-xs text-gray-600 leading-relaxed bg-gray-50 border border-gray-100 rounded-xl p-3">
            {teacher.bio}
          </p>
        )}

        <div className="p-3 bg-gray-50 border border-gray-200/60 rounded-xl flex items-center gap-2.5 text-xs">
          <Mail className="w-4 h-4 text-gray-400 shrink-0" />
          <a href={`mailto:${teacher.email}`} className="font-semibold text-[hsl(348,83%,28%)] hover:underline font-mono truncate">
            {teacher.email}
          </a>
        </div>
      </div>

      {/* Courses Taught */}
      <div className="bg-white border border-gray-200/80 rounded-2xl p-5 shadow-xs">
        <h3 className="text-xs font-black uppercase tracking-wide text-gray-400 mb-3 flex items-center gap-1.5">
          <BookOpen className="w-3.5 h-3.5" /> Courses This Semester
        </h3>

        {teacherCourses.length > 0 ? (
          <div className="space-y-2.5">
            {teacherCourses.map(course => (
              <div key={course.id} className="p-3 border border-gray-100 rounded-xl bg-gray-50/70 flex items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-extrabold uppercase bg-red-100 text-[hsl(348,83%,28%)] px-2 py-0.5 rounded-md">
                    {course.code}
                  </span>
                  <div className="text-xs font-bold text-gray-900 mt-1">{course.name}</div>
                  <div className="text-[10px] text-gray-500 mt-0.5">{course.semester}</div>
                </div>
                <Award className="w-4 h-4 text-gray-300 shrink-0" />
              </div>
            ))}
          </div>
        ) : (
          <div className="p-6 text-center text-xs text-gray-500 flex flex-col items-center gap-2">
            <GraduationCap className="w-6 h-6 text-gray-300" />
            No courses assigned for this semester.
          </div>
        )}
      </div>
    </div>
  );
}
