'use client';

import React, { useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { Award, Search, CheckCircle2, FileSpreadsheet } from 'lucide-react';

export default function ResultsPage() {
  const { results, currentUser } = useAuth();
  const [search, setSearch] = useState('');
  const role = currentUser.role;

  // Filter for student results
  const studentResults = role === 'student'
    ? results.filter(r => r.student_id === currentUser.id || r.student_name === currentUser.full_name)
    : results;

  const filteredResults = studentResults.filter(r =>
    r.course_code.toLowerCase().includes(search.toLowerCase()) ||
    r.course_name.toLowerCase().includes(search.toLowerCase()) ||
    r.assessment_name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 border border-gray-200/80 rounded-2xl shadow-xs">
        <div>
          <h2 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-500" />
            Academic Examination Results
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            BS CS 6th Semester • Official Midterm & Assignment Marks
          </p>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Search by course code..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:w-56 text-xs pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-1 focus:ring-[hsl(348,83%,28%)] outline-hidden"
          />
        </div>
      </div>

      {/* Results List: Mobile Cards / Spreadsheet Hybrid */}
      <div className="space-y-3">
        {filteredResults.length > 0 ? (
          filteredResults.map((item) => {
            const percentage = Math.round((item.marks / item.max_marks) * 100);
            return (
              <div
                key={item.id}
                className="bg-white border border-gray-200/80 rounded-2xl p-4 shadow-xs hover:border-gray-300 transition-all"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase bg-red-100 text-[hsl(348,83%,28%)] px-2 py-0.5 rounded-md">
                      {item.course_code}
                    </span>
                    <h3 className="text-xs font-bold text-gray-900 mt-1">
                      {item.course_name}
                    </h3>
                    <p className="text-[11px] font-semibold text-gray-600 mt-0.5">
                      Assessment: {item.assessment_name}
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="inline-block px-2.5 py-1 text-xs font-black rounded-lg bg-emerald-100 text-emerald-900 border border-emerald-300">
                      Grade: {item.grade}
                    </span>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
                  <div className="text-xs font-bold text-gray-700">
                    Score: <span className="text-[hsl(348,83%,28%)] text-sm font-black">{item.marks}</span> / {item.max_marks}
                    <span className="text-[11px] font-normal text-gray-400 ml-1.5">({percentage}%)</span>
                  </div>
                  <div className="text-[10px] text-gray-400 font-mono">
                    Semester: {item.semester}
                  </div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center space-y-2">
            <FileSpreadsheet className="w-8 h-8 text-gray-300 mx-auto" />
            <p className="text-xs font-bold text-gray-700">No results found</p>
            <p className="text-[11px] text-gray-500">Your faculty members haven&apos;t uploaded results matching your query.</p>
          </div>
        )}
      </div>
    </div>
  );
}
