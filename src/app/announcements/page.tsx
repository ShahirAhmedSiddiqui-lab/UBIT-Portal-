'use client';

import React from 'react';
import { useAuth } from '@/lib/auth-context';
import { Bell, Pin, Download, Calendar, User } from 'lucide-react';

export default function AnnouncementsPage() {
  const { announcements } = useAuth();

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="bg-white p-4 border border-gray-200/80 rounded-2xl shadow-xs">
        <h2 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
          <Bell className="w-5 h-5 text-amber-600" />
          Class Announcements & Notices
        </h2>
        <p className="text-xs text-gray-500 mt-0.5">
          Official notifications published by CRs and Faculty
        </p>
      </div>

      {/* Announcements Feed */}
      <div className="space-y-3">
        {announcements.map((item) => (
          <div
            key={item.id}
            className={`bg-white border rounded-2xl p-4 shadow-xs space-y-2 relative ${
              item.is_pinned ? 'border-amber-400 bg-amber-50/20' : 'border-gray-200/80'
            }`}
          >
            {item.is_pinned && (
              <div className="flex items-center gap-1 text-[10px] font-black uppercase text-amber-800 bg-amber-100 px-2 py-0.5 rounded-md w-max mb-1">
                <Pin className="w-3 h-3 fill-amber-700" /> Pinned Notice
              </div>
            )}

            <h3 className="text-xs font-bold text-gray-900">{item.title}</h3>
            <p className="text-xs text-gray-700 leading-relaxed whitespace-pre-line">{item.content}</p>

            {item.attachment_name && (
              <div className="pt-2">
                <button
                  onClick={() => alert(`Simulating download of ${item.attachment_name}`)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-900 bg-amber-100/80 hover:bg-amber-200 px-3 py-1.5 rounded-xl border border-amber-300/60 transition-colors"
                >
                  <Download className="w-3.5 h-3.5" /> Attachment: {item.attachment_name}
                </button>
              </div>
            )}

            <div className="pt-2 border-t border-gray-100 flex items-center justify-between text-[10px] text-gray-500">
              <span className="flex items-center gap-1 font-semibold text-gray-700">
                <User className="w-3 h-3 text-gray-400" /> {item.author_name} ({item.author_role})
              </span>
              <span>{item.published_at}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
