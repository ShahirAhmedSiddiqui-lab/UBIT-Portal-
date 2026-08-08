'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { DAY_NAMES } from '@/lib/auth-context';
import { RequireRole } from '@/components/role-guard';
import {
  Calendar,
  PlusCircle,
  ArrowLeft,
  CheckCircle2,
  Pencil,
  Trash2,
  Clock,
  MapPin,
  User
} from 'lucide-react';

const DAYS = [
  { id: 1, name: 'Monday' },
  { id: 2, name: 'Tuesday' },
  { id: 3, name: 'Wednesday' },
  { id: 4, name: 'Thursday' },
  { id: 5, name: 'Friday' }
];

export default function CRSchedulePage() {
  const { courses, users, schedule, addScheduleEntry, updateScheduleItem, deleteScheduleItem } = useAuth();
  const [statusMsg, setStatusMsg] = useState('');

  // Create state
  const [showCreate, setShowCreate] = useState(false);
  const [courseId, setCourseId] = useState(courses[0]?.id ?? '');
  const [teacherId, setTeacherId] = useState('');
  const [dayOfWeek, setDayOfWeek] = useState(1);
  const [startTime, setStartTime] = useState('09:00 AM');
  const [endTime, setEndTime] = useState('10:30 AM');
  const [room, setRoom] = useState('');
  const [notes, setNotes] = useState('');

  // Edit state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editRoom, setEditRoom] = useState('');
  const [editStart, setEditStart] = useState('');
  const [editEnd, setEditEnd] = useState('');

  const teachers = users.filter(u => u.role === 'teacher' && u.is_active);

  const flash = (msg: string) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 3000);
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const course = courses.find(c => c.id === courseId);
    const teacher = users.find(u => u.id === teacherId);
    if (!course) return;
    addScheduleEntry({
      course_code: course.code,
      course_name: course.name,
      teacher_name: teacher?.full_name ?? course.teacher_name,
      day_of_week: dayOfWeek,
      day_name: DAY_NAMES[dayOfWeek] ?? 'Monday',
      start_time: startTime,
      end_time: endTime,
      room,
      notes: notes || undefined
    });
    setShowCreate(false);
    setRoom('');
    setNotes('');
    flash('Timetable entry added!');
  };

  const startEdit = (id: string) => {
    const s = schedule.find(x => x.id === id);
    if (!s) return;
    setEditingId(id);
    setEditRoom(s.room);
    setEditStart(s.start_time);
    setEditEnd(s.end_time);
  };

  const saveEdit = () => {
    if (!editingId) return;
    updateScheduleItem(editingId, { room: editRoom, start_time: editStart, end_time: editEnd });
    setEditingId(null);
    flash('Timetable entry updated.');
  };

  const confirmDelete = (id: string) => {
    const s = schedule.find(x => x.id === id);
    if (window.confirm(`Remove ${s?.course_code} on ${s?.day_name}? This cannot be undone.`)) {
      deleteScheduleItem(id);
      flash('Timetable entry removed.');
    }
  };

  const sorted = [...schedule].sort((a, b) => a.day_of_week - b.day_of_week);

  return (
    <RequireRole roles={['cr']}>
      <div className="space-y-5 animate-fade-in">
        <div className="bg-white p-4 border border-gray-200/80 rounded-2xl shadow-xs space-y-3">
          <Link href="/cr/manage" className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-600 hover:text-gray-900 transition-colors">
            <ArrowLeft className="w-4 h-4" /> CR Hub
          </Link>
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" />
                Manage Schedule
              </h2>
              <p className="text-xs text-gray-500 mt-0.5">Add lectures, fix timings and room assignments for the class timetable.</p>
            </div>
            <button
              onClick={() => setShowCreate(true)}
              className="inline-flex items-center gap-1.5 text-xs font-bold bg-[hsl(348,83%,28%)] text-white px-4 py-2.5 rounded-xl hover:bg-[hsl(348,83%,22%)] transition-colors shadow-xs shrink-0"
            >
              <PlusCircle className="w-4 h-4" /> <span className="hidden sm:inline">Add Lecture</span><span className="sm:hidden">Add</span>
            </button>
          </div>
        </div>

        {statusMsg && (
          <div className="p-4 bg-emerald-50 text-emerald-900 border border-emerald-300 rounded-xl text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" /> {statusMsg}
          </div>
        )}

        {/* Group by day */}
        {DAYS.map(day => {
          const dayEntries = sorted.filter(s => s.day_of_week === day.id);
          return (
            <div key={day.id} className="bg-white border border-gray-200/80 rounded-2xl p-4 shadow-xs">
              <h3 className="text-xs font-black uppercase tracking-wide text-gray-400 mb-3">{day.name}</h3>
              <div className="space-y-2.5">
                {dayEntries.length > 0 ? dayEntries.map(item => (
                  <div key={item.id} className="p-3 border border-gray-100 rounded-xl bg-gray-50/70 space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="text-[10px] font-extrabold uppercase bg-red-100 text-[hsl(348,83%,28%)] px-2 py-0.5 rounded-md">
                            {item.course_code}
                          </span>
                          <span className="flex items-center gap-1 text-[10px] font-semibold text-blue-700">
                            <Clock className="w-3 h-3" /> {item.start_time} – {item.end_time}
                          </span>
                        </div>
                        <h4 className="text-xs font-bold text-gray-900 mt-1">{item.course_name}</h4>
                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-gray-500">
                          <span className="flex items-center gap-1"><User className="w-3 h-3 text-gray-400" /> {item.teacher_name}</span>
                          <span className="flex items-center gap-1 font-semibold text-rose-700"><MapPin className="w-3 h-3" /> {item.room}</span>
                        </div>
                        {item.notes && <div className="text-[10px] text-gray-400 mt-1 italic">{item.notes}</div>}
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button onClick={() => startEdit(item.id)} className="p-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-700 transition-colors" aria-label="Edit entry">
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button onClick={() => confirmDelete(item.id)} className="p-2 rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-700 transition-colors" aria-label="Delete entry">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                )) : (
                  <div className="text-center py-4 text-[11px] text-gray-400 font-medium">
                    No lectures scheduled.
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Create Modal */}
        {showCreate && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
            <div className="bg-white rounded-2xl p-5 max-w-sm w-full space-y-4 animate-scale-up my-8">
              <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                <PlusCircle className="w-4 h-4 text-[hsl(348,83%,28%)]" /> Add Timetable Entry
              </h3>
              <form onSubmit={handleCreate} className="space-y-3 text-xs">
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Course</label>
                  <select value={courseId} onChange={(e) => setCourseId(e.target.value)} className="w-full p-2 bg-gray-50 border border-gray-200 rounded-xl outline-hidden">
                    {courses.map(course => (
                      <option key={course.id} value={course.id}>{course.code} — {course.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Teacher</label>
                  <select value={teacherId} onChange={(e) => setTeacherId(e.target.value)} className="w-full p-2 bg-gray-50 border border-gray-200 rounded-xl outline-hidden">
                    <option value="">Auto (course default)</option>
                    {teachers.map(teacher => (
                      <option key={teacher.id} value={teacher.id}>{teacher.full_name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Day</label>
                  <div className="flex flex-wrap gap-1.5">
                    {DAYS.map(day => (
                      <button
                        type="button"
                        key={day.id}
                        onClick={() => setDayOfWeek(day.id)}
                        className={`px-2.5 py-1.5 rounded-lg font-bold transition-all ${dayOfWeek === day.id ? 'bg-[hsl(348,83%,28%)] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                      >
                        {day.name.slice(0, 3)}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-1">Start Time</label>
                    <input type="text" required value={startTime} onChange={(e) => setStartTime(e.target.value)} className="w-full p-2 bg-gray-50 border border-gray-200 rounded-xl outline-hidden" placeholder="09:00 AM" />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-1">End Time</label>
                    <input type="text" required value={endTime} onChange={(e) => setEndTime(e.target.value)} className="w-full p-2 bg-gray-50 border border-gray-200 rounded-xl outline-hidden" placeholder="10:30 AM" />
                  </div>
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Room</label>
                  <input type="text" required value={room} onChange={(e) => setRoom(e.target.value)} className="w-full p-2 bg-gray-50 border border-gray-200 rounded-xl outline-hidden" placeholder="e.g. Lecture Hall 101" />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Notes (optional)</label>
                  <input type="text" value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full p-2 bg-gray-50 border border-gray-200 rounded-xl outline-hidden" placeholder="e.g. Bring laptops" />
                </div>
                <div className="flex gap-2 pt-1">
                  <button type="button" onClick={() => setShowCreate(false)} className="flex-1 py-2 text-gray-600 bg-gray-100 rounded-xl font-bold hover:bg-gray-200">Cancel</button>
                  <button type="submit" className="flex-1 py-2 bg-[hsl(348,83%,28%)] text-white rounded-xl font-bold hover:bg-[hsl(348,83%,22%)]">Add to Timetable</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* Edit Modal */}
        {editingId && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-5 max-w-sm w-full space-y-4 animate-scale-up">
              <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                <Pencil className="w-4 h-4 text-[hsl(348,83%,28%)]" /> Edit Timetable Entry
              </h3>
              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Start Time</label>
                  <input type="text" value={editStart} onChange={(e) => setEditStart(e.target.value)} className="w-full p-2 bg-gray-50 border border-gray-300 rounded-xl outline-hidden" />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">End Time</label>
                  <input type="text" value={editEnd} onChange={(e) => setEditEnd(e.target.value)} className="w-full p-2 bg-gray-50 border border-gray-300 rounded-xl outline-hidden" />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Room</label>
                  <input type="text" value={editRoom} onChange={(e) => setEditRoom(e.target.value)} className="w-full p-2 bg-gray-50 border border-gray-300 rounded-xl outline-hidden" />
                </div>
              </div>
              <div className="flex gap-2 pt-1">
                <button onClick={() => setEditingId(null)} className="flex-1 py-2 text-gray-600 bg-gray-100 rounded-xl font-bold hover:bg-gray-200">Cancel</button>
                <button onClick={saveEdit} className="flex-1 py-2 bg-[hsl(348,83%,28%)] text-white rounded-xl font-bold hover:bg-[hsl(348,83%,22%)]">Save Changes</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </RequireRole>
  );
}