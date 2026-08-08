'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { RequireRole } from '@/components/role-guard';
import {
  Upload,
  FileText,
  CheckCircle2,
  Pencil,
  Trash2,
  ArrowLeft
} from 'lucide-react';

type Tab = 'upload' | 'manage';

export default function TeacherMaterialsPage() {
  const { currentUser, courses, materials, addMaterial, updateMaterial, deleteMaterial } = useAuth();

  const myCourses = courses.filter(c => c.teacher_id === currentUser.id);
  const myMaterials = materials.filter(m => m.uploaded_by === currentUser.id).sort((a, b) => b.created_at.localeCompare(a.created_at));

  const [tab, setTab] = useState<Tab>('upload');
  const [statusMsg, setStatusMsg] = useState('');

  // Upload form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [courseId, setCourseId] = useState(myCourses[0]?.id ?? courses[0]?.id ?? '');
  const [fileName, setFileName] = useState('');
  const [fileType, setFileType] = useState('PDF Document');
  const [fileSize, setFileSize] = useState('1.0 MB');

  // Edit state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDesc, setEditDesc] = useState('');

  const flash = (msg: string) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 3000);
  };

  const handleUpload = (e: React.FormEvent) => {
    e.preventDefault();
    const course = courses.find(c => c.id === courseId);
    if (!course) return;
    addMaterial({
      course_id: course.id,
      course_code: course.code,
      course_name: course.name,
      uploaded_by: currentUser.id,
      teacher_name: currentUser.full_name,
      title,
      description,
      file_name: fileName || `${title.replace(/\s+/g, '_')}.pdf`,
      file_size: fileSize,
      file_type: fileType,
      is_published: true
    });
    setTitle('');
    setDescription('');
    setFileName('');
    flash('Study material published to the class!');
  };

  const startEdit = (id: string) => {
    const m = myMaterials.find(x => x.id === id);
    if (!m) return;
    setEditingId(id);
    setEditTitle(m.title);
    setEditDesc(m.description ?? '');
  };

  const saveEdit = () => {
    if (!editingId) return;
    updateMaterial(editingId, { title: editTitle, description: editDesc });
    setEditingId(null);
    flash('Material updated successfully!');
  };

  const confirmDelete = (id: string) => {
    const m = myMaterials.find(x => x.id === id);
    if (window.confirm(`Delete "${m?.title}"? This cannot be undone.`)) {
      deleteMaterial(id);
      flash('Material deleted.');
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
              <Upload className="w-5 h-5 text-amber-600" />
              Study Materials
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">Publish lecture slides and manage your existing uploads.</p>
          </div>

          <div className="bg-gray-100 p-1 rounded-xl flex items-center border border-gray-200 text-xs font-bold">
            <button onClick={() => setTab('upload')} className={`flex-1 py-2 text-center rounded-lg transition-all ${tab === 'upload' ? 'bg-[hsl(348,83%,28%)] text-white shadow-xs' : 'text-gray-600 hover:text-gray-900'}`}>
              <Upload className="w-3.5 h-3.5 inline mr-1" /> Upload Material
            </button>
            <button onClick={() => setTab('manage')} className={`flex-1 py-2 text-center rounded-lg transition-all ${tab === 'manage' ? 'bg-[hsl(348,83%,28%)] text-white shadow-xs' : 'text-gray-600 hover:text-gray-900'}`}>
              <FileText className="w-3.5 h-3.5 inline mr-1" /> My Materials ({myMaterials.length})
            </button>
          </div>
        </div>

        {statusMsg && (
          <div className="p-4 bg-emerald-50 text-emerald-900 border border-emerald-300 rounded-xl text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" /> {statusMsg}
          </div>
        )}

        {tab === 'upload' ? (
          <form onSubmit={handleUpload} className="bg-white border border-gray-200/80 rounded-2xl p-5 shadow-xs space-y-4">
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
                placeholder="e.g. Lecture 07 — Virtual Memory"
                className="w-full text-xs px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[hsl(348,83%,28%)] focus:border-transparent outline-hidden font-medium text-gray-900"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                placeholder="Brief summary of the material..."
                className="w-full text-xs px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[hsl(348,83%,28%)] focus:border-transparent outline-hidden font-medium text-gray-900 resize-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">File Name</label>
                <input
                  type="text"
                  value={fileName}
                  onChange={(e) => setFileName(e.target.value)}
                  placeholder="Optional — defaults to title"
                  className="w-full text-xs px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[hsl(348,83%,28%)] focus:border-transparent outline-hidden font-medium text-gray-900"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">File Size</label>
                <input
                  type="text"
                  value={fileSize}
                  onChange={(e) => setFileSize(e.target.value)}
                  placeholder="e.g. 2.5 MB"
                  className="w-full text-xs px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[hsl(348,83%,28%)] focus:border-transparent outline-hidden font-medium text-gray-900"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">File Type</label>
              <select
                value={fileType}
                onChange={(e) => setFileType(e.target.value)}
                className="w-full text-xs px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl outline-hidden font-medium text-gray-900"
              >
                <option>PDF Document</option>
                <option>PowerPoint Presentation</option>
                <option>Word Document</option>
                <option>Excel Spreadsheet</option>
                <option>Image / Diagram</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-[hsl(348,83%,28%)] hover:bg-[hsl(348,83%,22%)] text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-2 shadow-xs transition-all"
            >
              <Upload className="w-4 h-4" /> Publish Material to Class
            </button>
          </form>
        ) : (
          <div className="space-y-3">
            {myMaterials.length > 0 ? myMaterials.map(item => (
              <div key={item.id} className="bg-white border border-gray-200/80 rounded-2xl p-4 shadow-xs space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <Link href={`/materials/${item.id}`} className="flex items-start gap-3 flex-1 min-w-0 group">
                    <div className="w-9 h-9 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-[10px] font-extrabold uppercase bg-red-100 text-[hsl(348,83%,28%)] px-2 py-0.5 rounded-md">
                        {item.course_code}
                      </span>
                      <h4 className="text-xs font-bold text-gray-900 mt-1 group-hover:text-[hsl(348,83%,28%)] transition-colors">{item.title}</h4>
                      <div className="text-[10px] text-gray-500 mt-0.5">{item.created_at} • {item.file_size}</div>
                    </div>
                  </Link>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => startEdit(item.id)}
                      className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
                      aria-label="Edit material"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => confirmDelete(item.id)}
                      className="p-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 transition-colors"
                      aria-label="Delete material"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            )) : (
              <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center text-xs text-gray-500">
                You have not uploaded any materials yet.
              </div>
            )}
          </div>
        )}

        {/* Edit Modal */}
        {editingId && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-5 max-w-sm w-full space-y-4 animate-scale-up">
              <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                <Pencil className="w-4 h-4 text-[hsl(348,83%,28%)]" /> Edit Material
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