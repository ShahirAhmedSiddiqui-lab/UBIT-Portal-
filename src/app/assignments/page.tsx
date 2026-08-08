'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { FileCheck, Download, AlertCircle, ChevronRight } from 'lucide-react';

export default function AssignmentsPage() {
  const { assignments } = useAuth();

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="bg-white p-4 border border-gray-200/80 rounded-2xl shadow-xs">
        <h2 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
          <FileCheck className="w-5 h-5 text-purple-600" />
          Class Assignments & Milestones
        </h2>
        <p className="text-xs text-gray-500 mt-0.5">
          Track deadlines and download problem statements
        </p>
      </div>

      {/* Assignments List */}
      <div className="space-y-3">
        {assignments.map((item) => (
          <div key={item.id} className="bg-white border border-gray-200/80 rounded-2xl p-4 shadow-xs space-y-3">
            <div className="flex items-start justify-between">
              <Link href={`/assignments/${item.id}`} className="flex-1 min-w-0 group">
                <span className="text-[10px] font-extrabold uppercase bg-purple-100 text-purple-900 px-2 py-0.5 rounded-md">
                  {item.course_code}
                </span>
                <h3 className="text-xs font-bold text-gray-900 mt-1 group-hover:text-purple-700 transition-colors">{item.title}</h3>
                <p className="text-[11px] text-gray-600 mt-1 line-clamp-2">{item.description}</p>
              </Link>
            </div>

            <div className="pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-rose-700 bg-rose-50 px-2.5 py-1 rounded-lg border border-rose-200/60">
                <AlertCircle className="w-3.5 h-3.5" />
                Due: {item.deadline}
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href={`/assignments/${item.id}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-purple-700 bg-purple-50 hover:bg-purple-100 px-3 py-1.5 rounded-xl border border-purple-200/60 transition-colors"
                >
                  <ChevronRight className="w-3.5 h-3.5" /> Details
                </Link>
                {item.attachment_name && (
                  <button
                    onClick={() => alert(`Simulating download of assignment document: ${item.attachment_name}`)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-gray-800 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-xl border border-gray-200 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" /> {item.attachment_name}
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
