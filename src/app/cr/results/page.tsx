'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { RequireRole } from '@/components/role-guard';
import {
  Award,
  Search,
  ArrowLeft,
  CheckCircle2,
  Pencil,
  Trash2,
  Eye,
  EyeOff
} from 'lucide-react';

export default function CRResultsPage() {
  const { results, updateResult, deleteResult } = useAuth();
  const [search, setSearch] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editMarks, setEditMarks] = useState('');
  const [editMax, setEditMax] = useState('');
  const [editAssessment, setEditAssessment] = useState('');

  const filtered = results.filter(r =>
    r.course_code.toLowerCase().includes(search.toLowerCase()) ||
    r.student_name.toLowerCase().includes(search.toLowerCase()) ||
    r.assessment_name.toLowerCase().includes(search.toLowerCase())
  );

  const flash = (msg: string) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 3000);
  };

  const togglePublished = (id: string) => {
    const r = results.find(x => x.id === id);
    if (!r) return;
    updateResult(id, { is_published: !r.is_published });
    flash(r.is_published ? 'Result hidden from students.' : 'Result published to students.');
  };

  const startEdit = (id: string) => {
    const r = results.find(x => x.id === id);
    if (!r) return;
    setEditingId(id);
    setEditMarks(String(r.marks));
    setEditMax(String(r.max_marks));
    setEditAssessment(r.assessment_name);
  };

  const saveEdit = () => {
    if (!editingId) return;
    const r = results.find(x => x.id === editingId);
    if (!r) return;
    const marks = parseFloat(editMarks);
    const maxMarks = parseFloat(editMax);
    const ratio = marks / maxMarks;
    const grade = ratio >= 0.9 ? 'A+' : ratio >= 0.8 ? 'A' : ratio >= 0.7 ? 'B+' : ratio >= 0.6 ? 'B' : ratio >= 0.5 ? 'C' : ratio >= 0.4 ? 'D' : 'F';
    updateResult(editingId, { marks, max_marks: maxMarks, grade, assessment_name: editAssessment });
    setEditingId(null);
    flash('Result record updated.');
  };

  const confirmDelete = (id: string) => {
    if (window.confirm('Delete this result record? This cannot be undone.')) {
      deleteResult(id);
      flash('Result record deleted.');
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
              <Award className="w-5 h-5 text-emerald-600" />
              Manage Results
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">Verify result records across courses and control student visibility.</p>
          </div>
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search by course, student, assessment..."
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
          {filtered.length > 0 ? filtered.map(item => {
            const pct = Math.round((item.marks / item.max_marks) * 100);
            return (
              <div key={item.id} className="bg-white border border-gray-200/80 rounded-2xl p-4 shadow-xs space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-[10px] font-extrabold uppercase bg-emerald-100 text-emerald-900 px-2 py-0.5 rounded-md">
                        {item.course_code}
                      </span>
                      <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-xs ${item.is_published ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-200 text-gray-600'}`}>
                        {item.is_published ? 'Published' : 'Hidden'}
                      </span>
                    </div>
                    <h3 className="text-xs font-bold text-gray-900 mt-1">{item.assessment_name}</h3>
                    <div className="text-[11px] text-gray-500 mt-0.5">{item.student_name} ({item.student_number})</div>
                    <div className="text-xs font-extrabold text-gray-900 mt-1">
                      {item.marks} / {item.max_marks} <span className="font-medium text-gray-400">({pct}%)</span>
                      <span className="ml-2 text-[10px] font-black px-2 py-0.5 rounded-md bg-amber-100 text-amber-900">{item.grade}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button onClick={() => togglePublished(item.id)} className="p-2 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-600 transition-colors" aria-label="Toggle published state">
                      {item.is_published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                    <button onClick={() => startEdit(item.id)} className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors" aria-label="Edit result">
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button onClick={() => confirmDelete(item.id)} className="p-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 transition-colors" aria-label="Delete result">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          }) : (
            <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center text-xs text-gray-500">
              No result records match your search.
            </div>
          )}
        </div>

        {/* Edit Modal */}
        {editingId && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-5 max-w-sm w-full space-y-4 animate-scale-up">
              <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                <Pencil className="w-4 h-4 text-[hsl(348,83%,28%)]" /> Edit Result Record
              </h3>
              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Assessment</label>
                  <input type="text" value={editAssessment} onChange={(e) => setEditAssessment(e.target.value)} className="w-full p-2 bg-gray-50 border border-gray-300 rounded-xl outline-hidden" />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-1">Marks</label>
                    <input type="number" min="0" step="0.5" value={editMarks} onChange={(e) => setEditMarks(e.target.value)} className="w-full p-2 bg-gray-50 border border-gray-300 rounded-xl outline-hidden" />
                  </div>
                  <div>
                    <label className="block text-gray-700 font-semibold mb-1">Max Marks</label>
                    <input type="number" min="1" step="0.5" value={editMax} onChange={(e) => setEditMax(e.target.value)} className="w-full p-2 bg-gray-50 border border-gray-300 rounded-xl outline-hidden" />
                  </div>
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