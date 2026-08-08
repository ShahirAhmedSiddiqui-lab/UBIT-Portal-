'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { BookOpen, Search, Download, FileText, User, ChevronRight } from 'lucide-react';

export default function MaterialsPage() {
  const { materials } = useAuth();
  const [search, setSearch] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('ALL');

  const courses = Array.from(new Set(materials.map(m => m.course_code)));

  const filteredMaterials = materials.filter(m => {
    const matchesSearch = m.title.toLowerCase().includes(search.toLowerCase()) ||
                          m.course_code.toLowerCase().includes(search.toLowerCase());
    const matchesCourse = selectedCourse === 'ALL' || m.course_code === selectedCourse;
    return matchesSearch && matchesCourse;
  });

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header & Filter Controls */}
      <div className="bg-white p-4 border border-gray-200/80 rounded-2xl shadow-xs space-y-3">
        <div>
          <h2 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-amber-600" />
            Course Study Materials
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Official lecture slides, lab guides, and reference documents
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search lectures or slides..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full text-xs pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-1 focus:ring-[hsl(348,83%,28%)] outline-hidden"
            />
          </div>

          <select
            value={selectedCourse}
            onChange={(e) => setSelectedCourse(e.target.value)}
            className="text-xs bg-gray-50 border border-gray-200 text-gray-800 font-semibold px-3 py-2 rounded-xl focus:ring-1 focus:ring-[hsl(348,83%,28%)] outline-hidden"
          >
            <option value="ALL">All Courses</option>
            {courses.map(code => (
              <option key={code} value={code}>{code}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Materials List */}
      <div className="space-y-3">
        {filteredMaterials.map((item) => (
          <div key={item.id} className="bg-white border border-gray-200/80 rounded-2xl p-4 shadow-xs hover:border-gray-300 transition-all space-y-3">
            <div className="flex items-start justify-between gap-3">
              <Link href={`/materials/${item.id}`} className="flex items-start gap-3 flex-1 min-w-0 group">
                <div className="w-10 h-10 rounded-xl bg-red-50 text-[hsl(348,83%,28%)] flex items-center justify-center shrink-0 mt-0.5">
                  <FileText className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-extrabold uppercase bg-red-100 text-[hsl(348,83%,28%)] px-2 py-0.5 rounded-md">
                    {item.course_code}
                  </span>
                  <h3 className="text-xs font-bold text-gray-900 mt-1 group-hover:text-[hsl(348,83%,28%)] transition-colors">{item.title}</h3>
                  <p className="text-[11px] text-gray-600 mt-1 line-clamp-2">{item.description}</p>
                </div>
              </Link>
            </div>

            <div className="pt-2 border-t border-gray-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-gray-500">
              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1 font-medium text-gray-700">
                  <User className="w-3.5 h-3.5 text-gray-400" /> {item.teacher_name}
                </span>
                <span>•</span>
                <span>{item.file_size}</span>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  href={`/materials/${item.id}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-gray-700 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-xl border border-gray-200 transition-colors"
                >
                  <ChevronRight className="w-3.5 h-3.5" /> Details
                </Link>
                <a
                  href={`#download_${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    alert(`Simulating download of ${item.file_name}`);
                  }}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[hsl(348,83%,28%)] bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-xl border border-red-200/60 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" /> Download
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
