'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { RequireRole } from '@/components/role-guard';
import {
  FileCheck,
  Search,
  ArrowLeft,
  CheckCircle2,
  Pencil,
  Trash2,
  Eye,
  EyeOff
} from 'lucide-react';

export default function CRAssignmentsPage() {
  const { assignments, updateAssignment, deleteAssignment } = useAuth();
  const [search, setSearch] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [editDeadline, setEditDeadline] = useState('');

  const filtered = assignments.filter(a =>
    a.title.toLowerCase().includes(search.toLowerCase()) ||
    a.course_code.toLowerCase().includes(search.toLowerCase()) ||
    a.teacher_name.toLowerCase().includes(search.toLowerCase())
  );

  const flash = (msg: string) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 3000);
  };

  const togglePublished = (id: string) => {
    const a = assignments.find(x => x.id === id);
    if (!a) return;
    updateAssignment(id, { is_published: !a.is_published });
    flash(a.is_published ? 'Assignment moved to draft.' : 'Assignment published.');
  };

  const startEdit = (id: string) => {
    const a = assignments.find(x => x.id === id);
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
    flash('Assignment updated.');
  };

  const confirmDelete = (id: string) => {
    const a = assignments.find(x => x.id === id);
    if (window.confirm(`Delete assignment "${a?.title}"? This cannot be undone.`)) {
      deleteAssignment(id);
      flash('Assignment deleted.');
    }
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
              <FileCheck className="w-5 h-5 text-purple-600" />
              Manage Assignments
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">Review all assignments across courses, moderate drafts, and remove stale tasks.</p>
          </div>
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search assignments..."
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

        <div className="space-y-3">
          {filtered.length > 0 ? filtered.map(item => (
            <div key={item.id} className="bg-white border border-gray-200/80 rounded-2xl p-4 shadow-xs space-y-3">
              <div className="flex items-start justify-between gap-3">
                <Link href={`/assignments/${item.id}`} className="flex-1 min-w-0 group">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[10px] font-extrabold uppercase bg-purple-100 text-purple-900 px-2 py-0.5 rounded-md">
                      {item.course_code}
                    </span>
                    <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-xs ${item.is_published ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-200 text-gray-600'}`}>
                      {item.is_published ? 'Published' : 'Draft'}
                    </span>
                  </div>
                  <h3 className="text-xs font-bold text-gray-900 mt-1 group-hover:text-purple-700 transition-colors">{item.title}</h3>
                  <div className="text-[10px] text-gray-500 mt-0.5">{item.teacher_name} • Due {item.deadline}</div>
                </Link>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button onClick={() => togglePublished(item.id)} className="p-2 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-600 transition-colors" aria-label="Toggle published state">
                    {item.is_published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                  <button onClick={() => startEdit(item.id)} className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors" aria-label="Edit assignment">
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button onClick={() => confirmDelete(item.id)} className="p-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 transition-colors" aria-label="Delete assignment">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )) : (
            <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center text-xs text-gray-500">
              No assignments match your search.
            </div>
          )}
        </div>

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
                  <input type="text" value={editTitle} onChange={(e) => setEditTitle(e.target.value)} className="w-full p-2 bg-gray-50 border border-gray-300 rounded-xl outline-hidden" />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Description</label>
                  <textarea rows={3} value={editDesc} onChange={(e) => setEditDesc(e.target.value)} className="w-full p-2 bg-gray-50 border border-gray-300 rounded-xl outline-hidden" />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Deadline</label>
                  <input type="text" value={editDeadline} onChange={(e) => setEditDeadline(e.target.value)} className="w-full p-2 bg-gray-50 border border-gray-300 rounded-xl outline-hidden" />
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