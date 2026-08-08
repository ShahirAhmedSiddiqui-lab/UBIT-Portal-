'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { RequireRole } from '@/components/role-guard';
import {
  UserCheck,
  ArrowLeft,
  CheckCircle2,
  Pencil,
  ShieldOff,
  ShieldCheck,
  Search
} from 'lucide-react';

export default function CRTeachersPage() {
  const { users, courses, updateUser, toggleUserActive, assignCourseTeacher } = useAuth();
  const [search, setSearch] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  // Edit state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editDesignation, setEditDesignation] = useState('');
  const [editBio, setEditBio] = useState('');

  // Course assign state
  const [assigningId, setAssigningId] = useState<string | null>(null);
  const [assignCourseId, setAssignCourseId] = useState('');

  const teachers = users.filter(u => u.role === 'teacher').filter(t =>
    t.full_name.toLowerCase().includes(search.toLowerCase()) ||
    (t.designation ?? '').toLowerCase().includes(search.toLowerCase())
  );

  const flash = (msg: string) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 3000);
  };

  const startEdit = (id: string) => {
    const t = users.find(u => u.id === id);
    if (!t) return;
    setEditingId(id);
    setEditName(t.full_name);
    setEditEmail(t.email);
    setEditDesignation(t.designation ?? '');
    setEditBio(t.bio ?? '');
  };

  const saveEdit = () => {
    if (!editingId) return;
    updateUser(editingId, { full_name: editName, email: editEmail, designation: editDesignation, bio: editBio });
    setEditingId(null);
    flash('Teacher profile updated.');
  };

  const handleToggle = (id: string) => {
    toggleUserActive(id);
    flash('Teacher account status updated.');
  };

  const handleAssign = (id: string) => {
    if (!assignCourseId) return;
    assignCourseTeacher(assignCourseId, id);
    setAssigningId(null);
    setAssignCourseId('');
    flash('Course assigned successfully.');
  };

  return (
    <RequireRole roles={['cr']}>
      <div className="space-y-5 animate-fade-in">
        <div className="bg-white p-4 border border-gray-200/80 rounded-2xl shadow-xs space-y-3">
          <Link href="/cr/manage" className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-600 hover:text-gray-900 transition-colors">
            <ArrowLeft className="w-4 h-4" /> CR Hub
          </Link>
          <div>
            <h2 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-emerald-600" />
              Manage Teachers
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">Edit faculty profiles, assign courses, and manage access.</p>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search teachers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full text-xs pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-1 focus:ring-[hsl(348,83%,28%)] outline-hidden"
            />
          </div>
        </div>

        {statusMsg && (
          <div className="p-4 bg-emerald-50 text-emerald-900 border border-emerald-300 rounded-xl text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" /> {statusMsg}
          </div>
        )}

        <div className="space-y-2.5">
          {teachers.map(teacher => {
            const teacherCourses = courses.filter(c => c.teacher_id === teacher.id);
            return (
              <div key={teacher.id} className="bg-white border border-gray-200/80 rounded-2xl p-4 shadow-xs space-y-3">
                <div className="flex items-center gap-3">
                  <div className={`w-11 h-11 rounded-full text-white text-sm font-bold flex items-center justify-center shrink-0 ${teacher.is_active ? 'bg-[hsl(348,83%,28%)]' : 'bg-gray-400'}`}>
                    {teacher.full_name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-xs font-bold text-gray-900 truncate">{teacher.full_name}</h3>
                    <p className="text-[11px] text-gray-500">{teacher.designation}</p>
                    <p className="text-[11px] font-mono text-gray-400 truncate">{teacher.email}</p>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => { setAssigningId(teacher.id); setAssignCourseId(''); }}
                      className="p-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600 transition-colors"
                      aria-label="Assign course"
                    >
                      <UserCheck className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => startEdit(teacher.id)}
                      className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
                      aria-label="Edit teacher"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleToggle(teacher.id)}
                      className={`p-2 rounded-lg transition-colors ${teacher.is_active ? 'bg-rose-50 hover:bg-rose-100 text-rose-600' : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-600'}`}
                      aria-label={teacher.is_active ? 'Deactivate teacher' : 'Activate teacher'}
                    >
                      {teacher.is_active ? <ShieldOff className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {teacherCourses.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pl-1">
                    {teacherCourses.map(course => (
                      <span key={course.id} className="text-[10px] font-bold text-[hsl(348,83%,28%)] bg-red-50 border border-red-200/60 px-2 py-0.5 rounded-md">
                        {course.code}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Edit Teacher Modal */}
        {editingId && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-5 max-w-sm w-full space-y-4 animate-scale-up">
              <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                <Pencil className="w-4 h-4 text-[hsl(348,83%,28%)]" /> Edit Teacher Profile
              </h3>
              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Full Name</label>
                  <input type="text" value={editName} onChange={(e) => setEditName(e.target.value)} className="w-full p-2 bg-gray-50 border border-gray-300 rounded-xl outline-hidden" />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Email</label>
                  <input type="email" value={editEmail} onChange={(e) => setEditEmail(e.target.value)} className="w-full p-2 bg-gray-50 border border-gray-300 rounded-xl outline-hidden" />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Designation</label>
                  <input type="text" value={editDesignation} onChange={(e) => setEditDesignation(e.target.value)} className="w-full p-2 bg-gray-50 border border-gray-300 rounded-xl outline-hidden" />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Bio</label>
                  <textarea rows={3} value={editBio} onChange={(e) => setEditBio(e.target.value)} className="w-full p-2 bg-gray-50 border border-gray-300 rounded-xl outline-hidden" />
                </div>
              </div>
              <div className="flex gap-2 pt-1">
                <button onClick={() => setEditingId(null)} className="flex-1 py-2 text-gray-600 bg-gray-100 rounded-xl font-bold hover:bg-gray-200">Cancel</button>
                <button onClick={saveEdit} className="flex-1 py-2 bg-[hsl(348,83%,28%)] text-white rounded-xl font-bold hover:bg-[hsl(348,83%,22%)]">Save Changes</button>
              </div>
            </div>
          </div>
        )}

        {/* Assign Course Modal */}
        {assigningId && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-5 max-w-sm w-full space-y-4 animate-scale-up">
              <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-[hsl(348,83%,28%)]" /> Assign Course to Teacher
              </h3>
              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Course</label>
                  <select
                    value={assignCourseId}
                    onChange={(e) => setAssignCourseId(e.target.value)}
                    className="w-full p-2 bg-gray-50 border border-gray-300 rounded-xl outline-hidden"
                  >
                    <option value="">Select a course...</option>
                    {courses.map(course => (
                      <option key={course.id} value={course.id}>
                        {course.code} — {course.name} {course.teacher_id === assigningId ? '(already assigned)' : ''}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex gap-2 pt-1">
                <button onClick={() => setAssigningId(null)} className="flex-1 py-2 text-gray-600 bg-gray-100 rounded-xl font-bold hover:bg-gray-200">Cancel</button>
                <button onClick={() => handleAssign(assigningId)} className="flex-1 py-2 bg-[hsl(348,83%,28%)] text-white rounded-xl font-bold hover:bg-[hsl(348,83%,22%)]">Assign Course</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </RequireRole>
  );
}