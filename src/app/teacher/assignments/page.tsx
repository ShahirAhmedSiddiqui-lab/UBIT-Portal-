'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { RequireRole } from '@/components/role-guard';
import {
  FileCheck,
  CheckCircle2,
  Pencil,
  Trash2,
  ArrowLeft,
  PlusCircle,
  Eye,
  EyeOff,
  Paperclip
} from 'lucide-react';

type Tab = 'create' | 'manage';

export default function TeacherAssignmentsPage() {
  const { currentUser, courses, assignments, addAssignment, updateAssignment, deleteAssignment } = useAuth();

  const myCourses = courses.filter(c => c.teacher_id === currentUser.id);
  const myAssignments = assignments.filter(a => a.created_by === currentUser.id);

  const [tab, setTab] = useState<Tab>('create');
  const [statusMsg, setStatusMsg] = useState('');

  // Create form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [deadline, setDeadline] = useState('');
  const [courseId, setCourseId] = useState(myCourses[0]?.id ?? courses[0]?.id ?? '');
  const [attachment, setAttachment] = useState('');
  const [publishNow, setPublishNow] = useState(true);

  // Edit state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [editDeadline, setEditDeadline] = useState('');

  const flash = (msg: string) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 3000);
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const course = courses.find(c => c.id === courseId);
    if (!course) return;
    addAssignment({
      course_id: course.id,
      course_code: course.code,
      course_name: course.name,
      created_by: currentUser.id,
      teacher_name: currentUser.full_name,
      title,
      description,
      deadline: deadline || '2026-08-25 11:59 PM',
      attachment_name: attachment || undefined,
      is_published: publishNow
    });
    setTitle('');
    setDescription('');
    setDeadline('');
    setAttachment('');
    flash(publishNow ? 'Assignment published to the class!' : 'Assignment saved as draft.');
  };

  const togglePublish = (id: string) => {
    const a = myAssignments.find(x => x.id === id);
    if (!a) return;
    updateAssignment(id, { is_published: !a.is_published });
    flash(a.is_published ? 'Assignment moved to draft.' : 'Assignment published!');
  };

  const startEdit = (id: string) => {
    const a = myAssignments.find(x => x.id === id);
    if (!a) return;
    setEditingId(id);
    setEditTitle(a.title);
    setEditDesc(a.description);
    setEditDeadline(a.deadline);
  };

  const saveEdit = () => {
    if (!editingId) return;
    updateAssignment(editingId, { title: editTitle, description: editDesc, deadline: editDeadline });
    setEditingId(null);
    flash('Assignment updated!');
  };

  const confirmDelete = (id: string) => {
    const a = myAssignments.find(x => x.id === id);
    if (window.confirm(`Delete assignment "${a?.title}"? This cannot be undone.`)) {
      deleteAssignment(id);
      flash('Assignment deleted.');
    }
  };

  return (
    <RequireRole roles={['teacher', 'cr']}>
      <div className="space-y-5 animate-fade-in">
        {/* Header */}
        <div className="bg-white p-4 border border-gray-200/80 rounded-2xl shadow-xs space-y-3">
          <Link href="/teacher/manage" className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-600 hover:text-gray-900 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Teacher Portal
          </Link>
          <div>
            <h2 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-purple-600" />
              Assignments
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">Create tasks for your courses and manage drafts vs published.</p>
          </div>

          <div className="bg-gray-100 p-1 rounded-xl flex items-center border border-gray-200 text-xs font-bold">
            <button onClick={() => setTab('create')} className={`flex-1 py-2 text-center rounded-lg transition-all ${tab === 'create' ? 'bg-[hsl(348,83%,28%)] text-white shadow-xs' : 'text-gray-600 hover:text-gray-900'}`}>
              <PlusCircle className="w-3.5 h-3.5 inline mr-1" /> Create Assignment
            </button>
            <button onClick={() => setTab('manage')} className={`flex-1 py-2 text-center rounded-lg transition-all ${tab === 'manage' ? 'bg-[hsl(348,83%,28%)] text-white shadow-xs' : 'text-gray-600 hover:text-gray-900'}`}>
              <FileCheck className="w-3.5 h-3.5 inline mr-1" /> Manage ({myAssignments.length})
            </button>
          </div>
        </div>

        {statusMsg && (
          <div className="p-4 bg-emerald-50 text-emerald-900 border border-emerald-300 rounded-xl text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" /> {statusMsg}
          </div>
        )}

        {tab === 'create' ? (
          <form onSubmit={handleCreate} className="bg-white border border-gray-200/80 rounded-2xl p-5 shadow-xs space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Course</label>
              <select
                value={courseId}
                onChange={(e) => setCourseId(e.target.value)}
                required
                className="w-full text-xs px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[hsl(348,83%,28%)] focus:border-transparent outline-hidden font-medium text-gray-900"
              >
                {myCourses.length > 0 ? myCourses.map(course => (
                  <option key={course.id} value={course.id}>{course.code} — {course.name}</option>
                )) : courses.map(course => (
                  <option key={course.id} value={course.id}>{course.code} — {course.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                placeholder="e.g. Assignment 2 — Query Optimization"
                className="w-full text-xs px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[hsl(348,83%,28%)] focus:border-transparent outline-hidden font-medium text-gray-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                placeholder="Task instructions..."
                className="w-full text-xs px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[hsl(348,83%,28%)] focus:border-transparent outline-hidden font-medium text-gray-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Deadline</label>
              <input
                type="text"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                placeholder="e.g. 2026-08-20 05:00 PM"
                className="w-full text-xs px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[hsl(348,83%,28%)] focus:border-transparent outline-hidden font-medium text-gray-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Attachment Name (optional)</label>
              <input
                type="text"
                value={attachment}
                onChange={(e) => setAttachment(e.target.value)}
                placeholder="e.g. CS503_Assignment_2.pdf"
                className="w-full text-xs px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[hsl(348,83%,28%)] focus:border-transparent outline-hidden font-medium text-gray-900"
              />
            </div>

            <label className="flex items-center gap-2 text-xs font-semibold text-gray-700 bg-gray-50 border border-gray-200 rounded-xl p-3 cursor-pointer">
              <input
                type="checkbox"
                checked={publishNow}
                onChange={(e) => setPublishNow(e.target.checked)}
                className="accent-[hsl(348,83%,28%)] w-4 h-4"
              />
              Publish immediately — visible to all students
            </label>

            <button
              type="submit"
              className="w-full bg-[hsl(348,83%,28%)] hover:bg-[hsl(348,83%,22%)] text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-2 shadow-xs transition-all"
            >
              <PlusCircle className="w-4 h-4" /> {publishNow ? 'Publish Assignment' : 'Save as Draft'}
            </button>
          </form>
        ) : (
          <div className="space-y-3">
            {myAssignments.length > 0 ? myAssignments.map(item => (
              <div key={item.id} className="bg-white border border-gray-200/80 rounded-2xl p-4 shadow-xs space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                      <FileCheck className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[10px] font-extrabold uppercase bg-purple-100 text-purple-900 px-2 py-0.5 rounded-md">
                          {item.course_code}
                        </span>
                        <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-xs ${item.is_published ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-200 text-gray-600'}`}>
                          {item.is_published ? 'Published' : 'Draft'}
                        </span>
                      </div>
                      <h3 className="text-xs font-bold text-gray-900 mt-1">{item.title}</h3>
                      <div className="text-[10px] text-rose-600 font-semibold mt-0.5">Due: {item.deadline}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => togglePublish(item.id)}
                      className="p-2 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-600 transition-colors"
                      aria-label={item.is_published ? 'Move to draft' : 'Publish'}
                    >
                      {item.is_published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                    <button
                      onClick={() => startEdit(item.id)}
                      className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
                      aria-label="Edit assignment"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => confirmDelete(item.id)}
                      className="p-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 transition-colors"
                      aria-label="Delete assignment"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {item.attachment_name && (
                  <div className="pt-2 border-t border-gray-100 flex items-center gap-1.5 text-[11px] text-gray-500">
                    <Paperclip className="w-3.5 h-3.5 text-gray-400" /> {item.attachment_name}
                  </div>
                )}
              </div>
            )) : (
              <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center text-xs text-gray-500">
                You have not created any assignments yet.
              </div>
            )}
          </div>
        )}

        {/* Edit Modal */}
        {editingId && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-5 max-w-sm w-full space-y-4 animate-scale-up">
              <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                <Pencil className="w-4 h-4 text-[hsl(348,83%,28%)]" /> Edit Assignment
              </h3>
              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Title</label>
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full p-2 bg-gray-50 border border-gray-300 rounded-xl outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Description</label>
                  <textarea
                    rows={3}
                    value={editDesc}
                    onChange={(e) => setEditDesc(e.target.value)}
                    className="w-full p-2 bg-gray-50 border border-gray-300 rounded-xl outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Deadline</label>
                  <input
                    type="text"
                    value={editDeadline}
                    onChange={(e) => setEditDeadline(e.target.value)}
                    className="w-full p-2 bg-gray-50 border border-gray-300 rounded-xl outline-hidden"
                  />
                </div>
              </div>
              <div className="flex gap-2 pt-1">
                <button onClick={() => setEditingId(null)} className="flex-1 py-2 text-gray-600 bg-gray-100 rounded-xl font-bold hover:bg-gray-200">
                  Cancel
                </button>
                <button onClick={saveEdit} className="flex-1 py-2 bg-[hsl(348,83%,28%)] text-white rounded-xl font-bold hover:bg-[hsl(348,83%,22%)]">
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </RequireRole>
  );
}