'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import {
  ArrowLeft,
  FileCheck,
  User,
  AlertCircle,
  Paperclip
} from 'lucide-react';

export default function AssignmentDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { assignments } = useAuth();
  const assignment = assignments.find(a => a.id === id);

  if (!assignment) {
    return (
      <div className="max-w-md mx-auto mt-12 bg-white border border-gray-200/80 rounded-2xl p-8 text-center space-y-3 animate-fade-in">
        <FileCheck className="w-8 h-8 text-gray-300 mx-auto" />
        <h2 className="text-sm font-extrabold text-gray-900">Assignment not found</h2>
        <p className="text-xs text-gray-500">This assignment may have been removed.</p>
        <Link href="/assignments" className="inline-flex items-center gap-1.5 text-xs font-bold text-[hsl(348,83%,28%)] hover:underline">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Assignments
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Back Link */}
      <Link href="/assignments" className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-600 hover:text-gray-900 transition-colors">
        <ArrowLeft className="w-4 h-4" /> All Assignments
      </Link>

      {/* Assignment Header Card */}
      <div className="bg-white border border-gray-200/80 rounded-2xl p-5 shadow-xs">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
            <FileCheck className="w-6 h-6" />
          </div>
          <div className="min-w-0 flex-1">
            <span className="text-[10px] font-extrabold uppercase bg-purple-100 text-purple-900 px-2 py-0.5 rounded-md">
              {assignment.course_code}
            </span>
            <h2 className="text-base font-extrabold text-gray-900 mt-1.5 leading-snug">{assignment.title}</h2>
            <p className="text-xs text-gray-500 mt-1">{assignment.course_name}</p>
          </div>
        </div>
      </div>

      {/* Deadline Banner */}
      <div className="bg-rose-50 border border-rose-200/80 rounded-2xl p-4 flex items-center gap-3">
        <div className="w-9 h-9 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center shrink-0">
          <AlertCircle className="w-5 h-5" />
        </div>
        <div>
          <div className="text-[10px] font-black uppercase text-rose-500">Submission Deadline</div>
          <div className="text-sm font-extrabold text-rose-900">{assignment.deadline}</div>
        </div>
      </div>

      {/* Description */}
      <div className="bg-white border border-gray-200/80 rounded-2xl p-5 shadow-xs">
        <h3 className="text-xs font-black uppercase tracking-wide text-gray-400 mb-2">Problem Statement</h3>
        <p className="text-sm text-gray-700 leading-relaxed">{assignment.description || 'No description provided.'}</p>
      </div>

      {/* Teacher & Attachment */}
      <div className="bg-white border border-gray-200/80 rounded-2xl p-5 shadow-xs space-y-3">
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl text-xs">
          <span className="flex items-center gap-2 text-gray-500 font-semibold">
            <User className="w-4 h-4 text-gray-400" /> Course Instructor
          </span>
          <Link href={`/teachers/${assignment.created_by}`} className="font-bold text-[hsl(348,83%,28%)] hover:underline">
            {assignment.teacher_name}
          </Link>
        </div>

        {assignment.attachment_name && (
          <button
            onClick={() => alert(`Simulating download of: ${assignment.attachment_name}`)}
            className="w-full bg-gray-900 hover:bg-black text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-2 shadow-xs transition-all"
          >
            <Paperclip className="w-4 h-4" /> Attachment: {assignment.attachment_name}
          </button>
        )}

        {!assignment.is_published && (
          <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-[11px] text-amber-900 font-semibold text-center">
            This assignment is currently a draft and may be revised by the instructor.
          </div>
        )}
      </div>
    </div>
  );
}
