'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import {
  ArrowLeft,
  BookOpen,
  Download,
  FileText,
  User,
  Calendar,
  HardDrive,
  FileType2
} from 'lucide-react';

export default function MaterialDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { materials } = useAuth();
  const material = materials.find(m => m.id === id);

  if (!material) {
    return (
      <div className="max-w-md mx-auto mt-12 bg-white border border-gray-200/80 rounded-2xl p-8 text-center space-y-3 animate-fade-in">
        <BookOpen className="w-8 h-8 text-gray-300 mx-auto" />
        <h2 className="text-sm font-extrabold text-gray-900">Material not found</h2>
        <p className="text-xs text-gray-500">This study material may have been removed.</p>
        <Link href="/materials" className="inline-flex items-center gap-1.5 text-xs font-bold text-[hsl(348,83%,28%)] hover:underline">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Materials
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Back Link */}
      <Link href="/materials" className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-600 hover:text-gray-900 transition-colors">
        <ArrowLeft className="w-4 h-4" /> All Materials
      </Link>

      {/* Material Header Card */}
      <div className="bg-white border border-gray-200/80 rounded-2xl p-5 shadow-xs">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
            <FileText className="w-6 h-6" />
          </div>
          <div className="min-w-0 flex-1">
            <span className="text-[10px] font-extrabold uppercase bg-red-100 text-[hsl(348,83%,28%)] px-2 py-0.5 rounded-md">
              {material.course_code}
            </span>
            <h2 className="text-base font-extrabold text-gray-900 mt-1.5 leading-snug">{material.title}</h2>
            <p className="text-xs text-gray-500 mt-1">{material.course_name}</p>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className="bg-white border border-gray-200/80 rounded-2xl p-5 shadow-xs">
        <h3 className="text-xs font-black uppercase tracking-wide text-gray-400 mb-2">Description</h3>
        <p className="text-sm text-gray-700 leading-relaxed">{material.description || 'No description provided by the instructor.'}</p>
      </div>

      {/* File Metadata */}
      <div className="bg-white border border-gray-200/80 rounded-2xl p-5 shadow-xs space-y-3">
        <h3 className="text-xs font-black uppercase tracking-wide text-gray-400">File Details</h3>

        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="p-3 bg-gray-50 rounded-xl flex items-center gap-2.5">
            <FileType2 className="w-4 h-4 text-gray-400 shrink-0" />
            <div>
              <div className="text-[10px] text-gray-500 font-semibold">File Type</div>
              <div className="font-bold text-gray-900">{material.file_type}</div>
            </div>
          </div>
          <div className="p-3 bg-gray-50 rounded-xl flex items-center gap-2.5">
            <HardDrive className="w-4 h-4 text-gray-400 shrink-0" />
            <div>
              <div className="text-[10px] text-gray-500 font-semibold">File Size</div>
              <div className="font-bold text-gray-900">{material.file_size}</div>
            </div>
          </div>
        </div>

        <div className="p-3 bg-gray-50 rounded-xl flex items-center gap-2.5 text-xs">
          <Calendar className="w-4 h-4 text-gray-400 shrink-0" />
          <div>
            <div className="text-[10px] text-gray-500 font-semibold">Uploaded On</div>
            <div className="font-bold text-gray-900">{material.created_at}</div>
          </div>
        </div>

        <div className="p-3 bg-gray-50 rounded-xl flex items-center gap-2.5 text-xs">
          <User className="w-4 h-4 text-gray-400 shrink-0" />
          <div>
            <div className="text-[10px] text-gray-500 font-semibold">Uploaded By</div>
            <Link href={`/teachers/${material.uploaded_by}`} className="font-bold text-[hsl(348,83%,28%)] hover:underline">
              {material.teacher_name}
            </Link>
          </div>
        </div>

        <button
          onClick={() => alert(`Simulating download of: ${material.file_name}`)}
          className="w-full bg-[hsl(348,83%,28%)] hover:bg-[hsl(348,83%,22%)] text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-2 shadow-xs transition-all"
        >
          <Download className="w-4 h-4" /> Download {material.file_name}
        </button>
      </div>
    </div>
  );
}
