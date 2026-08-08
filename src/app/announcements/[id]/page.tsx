'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { ArrowLeft, Bell, Pin, Download, User, Calendar } from 'lucide-react';

export default function AnnouncementDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { announcements } = useAuth();
  const announcement = announcements.find(a => a.id === id);

  if (!announcement) {
    return (
      <div className="max-w-md mx-auto mt-12 bg-white border border-gray-200/80 rounded-2xl p-8 text-center space-y-3 animate-fade-in">
        <Bell className="w-8 h-8 text-gray-300 mx-auto" />
        <h2 className="text-sm font-extrabold text-gray-900">Notice not found</h2>
        <p className="text-xs text-gray-500">This announcement may have been archived.</p>
        <Link href="/announcements" className="inline-flex items-center gap-1.5 text-xs font-bold text-[hsl(348,83%,28%)] hover:underline">
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Notices
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Back Link */}
      <Link href="/announcements" className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-600 hover:text-gray-900 transition-colors">
        <ArrowLeft className="w-4 h-4" /> All Notices
      </Link>

      {/* Announcement Body */}
      <div className="bg-white border border-gray-200/80 rounded-2xl p-5 shadow-xs space-y-4">
        {announcement.is_pinned && (
          <div className="flex items-center gap-1 text-[10px] font-black uppercase text-amber-800 bg-amber-100 px-2 py-1 rounded-md w-max">
            <Pin className="w-3 h-3 fill-amber-700" /> Pinned Notice
          </div>
        )}

        <h2 className="text-lg font-extrabold text-gray-900 leading-snug">{announcement.title}</h2>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-gray-500">
          <span className="flex items-center gap-1 font-semibold text-gray-700">
            <User className="w-3.5 h-3.5 text-gray-400" /> {announcement.author_name} ({announcement.author_role})
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-gray-400" /> {announcement.published_at}
          </span>
        </div>

        <div className="pt-4 border-t border-gray-100">
          <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">{announcement.content}</p>
        </div>

        {announcement.attachment_name && (
          <button
            onClick={() => alert(`Simulating download of ${announcement.attachment_name}`)}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-900 bg-amber-100/80 hover:bg-amber-200 px-3 py-2 rounded-xl border border-amber-300/60 transition-colors"
          >
            <Download className="w-3.5 h-3.5" /> Attachment: {announcement.attachment_name}
          </button>
        )}
      </div>
    </div>
  );
}
