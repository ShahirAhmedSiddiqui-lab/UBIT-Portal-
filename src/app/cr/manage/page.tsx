'use client';

import React, { useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { ShieldCheck, Bell, Calendar, PlusCircle, CheckCircle2, Pin } from 'lucide-react';
import { MOCK_COURSES } from '@/lib/mock-data';

export default function CRManagePage() {
  const { addAnnouncement, updateScheduleItem, schedule } = useAuth();
  const [activeTab, setActiveTab] = useState<'notice' | 'schedule'>('notice');
  const [statusMsg, setStatusMsg] = useState('');

  // Notice Form State
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isPinned, setIsPinned] = useState(false);

  // Schedule Edit State
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newRoom, setNewRoom] = useState('');
  const [newTime, setNewTime] = useState('');

  const handleNoticeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addAnnouncement({
      title,
      content,
      author_name: 'Shaheer Ahmed (CR)',
      author_role: 'CR',
      is_pinned: isPinned,
      is_published: true
    });
    setTitle('');
    setContent('');
    setIsPinned(false);
    setStatusMsg('Official CR notice published to class!');
    setTimeout(() => setStatusMsg(''), 3000);
  };

  const handleScheduleSave = (id: string) => {
    updateScheduleItem(id, { room: newRoom || undefined, start_time: newTime || undefined });
    setEditingId(null);
    setStatusMsg('Class timetable updated!');
    setTimeout(() => setStatusMsg(''), 3000);
  };

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="bg-white p-4 border border-gray-200/80 rounded-2xl shadow-xs">
        <h2 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-[hsl(348,83%,28%)]" />
          Class Representative Management Panel
        </h2>
        <p className="text-xs text-gray-500 mt-0.5">
          Control portal announcements, update class schedules, and review portal logs
        </p>
      </div>

      {statusMsg && (
        <div className="p-4 bg-emerald-50 text-emerald-900 border border-emerald-300 rounded-xl text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" /> {statusMsg}
        </div>
      )}

      {/* Selector Tabs */}
      <div className="bg-gray-100 p-1 rounded-xl flex items-center border border-gray-200 text-xs font-bold">
        <button
          onClick={() => setActiveTab('notice')}
          className={`flex-1 py-2 text-center rounded-lg transition-all ${
            activeTab === 'notice' ? 'bg-gray-900 text-white shadow-xs' : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Bell className="w-3.5 h-3.5 inline mr-1" /> Post Official Notice
        </button>
        <button
          onClick={() => setActiveTab('schedule')}
          className={`flex-1 py-2 text-center rounded-lg transition-all ${
            activeTab === 'schedule' ? 'bg-gray-900 text-white shadow-xs' : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Calendar className="w-3.5 h-3.5 inline mr-1" /> Update Schedule
        </button>
      </div>

      {/* Notice Form */}
      {activeTab === 'notice' && (
        <form onSubmit={handleNoticeSubmit} className="bg-white border border-gray-200/80 rounded-2xl p-5 shadow-xs space-y-4 text-xs">
          <h3 className="font-bold text-sm text-gray-900">Publish Class Notice</h3>
          <div>
            <label className="block text-gray-700 font-bold mb-1">Notice Title</label>
            <input
              type="text"
              required
              placeholder="e.g., Midterm Date Sheet Update"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-2.5 bg-gray-50 border border-gray-300 rounded-xl outline-hidden"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-bold mb-1">Announcement Body</label>
            <textarea
              required
              rows={4}
              placeholder="Details regarding class venue, timing changes, or datesheet..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full p-2.5 bg-gray-50 border border-gray-300 rounded-xl outline-hidden"
            />
          </div>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="pin"
              checked={isPinned}
              onChange={(e) => setIsPinned(e.target.checked)}
              className="rounded-md text-[hsl(348,83%,28%)] focus:ring-[hsl(348,83%,28%)]"
            />
            <label htmlFor="pin" className="font-bold text-gray-800 flex items-center gap-1">
              <Pin className="w-3.5 h-3.5 text-amber-600" /> Pin Notice to Top of Dashboard
            </label>
          </div>
          <button
            type="submit"
            className="w-full bg-gray-900 text-white font-bold py-2.5 rounded-xl hover:bg-black"
          >
            Post Notice to Class
          </button>
        </form>
      )}

      {/* Schedule Edit Panel */}
      {activeTab === 'schedule' && (
        <div className="bg-white border border-gray-200/80 rounded-2xl p-5 shadow-xs space-y-3">
          <h3 className="font-bold text-sm text-gray-900">Edit Today&apos;s Class Rooms & Timings</h3>
          <div className="space-y-3">
            {schedule.map(item => (
              <div key={item.id} className="p-3 border border-gray-200/80 rounded-xl bg-gray-50 flex items-center justify-between gap-3 text-xs">
                <div>
                  <span className="font-bold text-gray-900">{item.course_code}: {item.course_name}</span>
                  <div className="text-[11px] text-gray-500 font-mono mt-0.5">{item.day_name} • {item.start_time} • {item.room}</div>
                </div>

                {editingId === item.id ? (
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="New Room"
                      value={newRoom}
                      onChange={(e) => setNewRoom(e.target.value)}
                      className="w-24 p-1.5 bg-white border border-gray-300 rounded-lg text-xs"
                    />
                    <button
                      onClick={() => handleScheduleSave(item.id)}
                      className="px-3 py-1.5 bg-emerald-600 text-white rounded-lg font-bold"
                    >
                      Save
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setEditingId(item.id);
                      setNewRoom(item.room);
                      setNewTime(item.start_time);
                    }}
                    className="px-3 py-1.5 bg-gray-200 text-gray-800 rounded-lg font-bold hover:bg-gray-300"
                  >
                    Edit
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
