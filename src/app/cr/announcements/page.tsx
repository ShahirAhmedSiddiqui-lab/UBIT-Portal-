'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { RequireRole } from '@/components/role-guard';
import {
  Bell,
  PlusCircle,
  ArrowLeft,
  CheckCircle2,
  Pencil,
  Trash2,
  Pin,
  PinOff
} from 'lucide-react';

export default function CRAnnouncementsPage() {
  const { announcements, addAnnouncement, updateAnnouncement, deleteAnnouncement } = useAuth();
  const [statusMsg, setStatusMsg] = useState('');

  // Create state
  const [showCreate, setShowCreate] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [isPinned, setIsPinned] = useState(false);
  const [attachment, setAttachment] = useState('');

  // Edit state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');

  const flash = (msg: string) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 3000);
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    addAnnouncement({
      title,
      content,
      author_name: 'Shaheer Ahmed (CR)',
      author_role: 'CR',
      is_pinned: isPinned,
      is_published: true,
      attachment_name: attachment || undefined
    });
    setTitle('');
    setContent('');
    setIsPinned(false);
    setAttachment('');
    setShowCreate(false);
    flash('Notice published to the class!');
  };

  const togglePin = (id: string) => {
    const a = announcements.find(x => x.id === id);
    if (!a) return;
    updateAnnouncement(id, { is_pinned: !a.is_pinned });
    flash(a.is_pinned ? 'Notice unpinned.' : 'Notice pinned to top.');
  };

  const startEdit = (id: string) => {
    const a = announcements.find(x => x.id === id);
    if (!a) return;
    setEditingId(id);
    setEditTitle(a.title);
    setEditContent(a.content);
  };

  const saveEdit = () => {
    if (!editingId) return;
    updateAnnouncement(editingId, { title: editTitle, content: editContent });
    setEditingId(null);
    flash('Notice updated.');
  };

  const confirmDelete = (id: string) => {
    const a = announcements.find(x => x.id === id);
    if (window.confirm(`Delete notice "${a?.title}"? This cannot be undone.`)) {
      deleteAnnouncement(id);
      flash('Notice deleted.');
    }
  };

  const sorted = [...announcements].sort((a, b) => Number(b.is_pinned) - Number(a.is_pinned));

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
                <Bell className="w-5 h-5 text-amber-600" />
                Manage Announcements
              </h2>
              <p className="text-xs text-gray-500 mt-0.5">Publish official notices, pin important updates, and moderate content.</p>
            </div>
            <button
              onClick={() => setShowCreate(true)}
              className="inline-flex items-center gap-1.5 text-xs font-bold bg-[hsl(348,83%,28%)] text-white px-4 py-2.5 rounded-xl hover:bg-[hsl(348,83%,22%)] transition-colors shadow-xs shrink-0"
            >
              <PlusCircle className="w-4 h-4" /> <span className="hidden sm:inline">New Notice</span><span className="sm:hidden">Notice</span>
            </button>
          </div>
        </div>

        {statusMsg && (
          <div className="p-4 bg-emerald-50 text-emerald-900 border border-emerald-300 rounded-xl text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" /> {statusMsg}
          </div>
        )}

        <div className="space-y-3">
          {sorted.length > 0 ? sorted.map(item => (
            <div key={item.id} className={`bg-white border rounded-2xl p-4 shadow-xs space-y-2 ${item.is_pinned ? 'border-amber-400 bg-amber-50/20' : 'border-gray-200/80'}`}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                    <Bell className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    {item.is_pinned && (
                      <span className="text-[9px] font-black uppercase text-amber-800 bg-amber-100 px-1.5 py-0.5 rounded-xs inline-block mb-1">
                        <Pin className="w-2.5 h-2.5 inline fill-amber-700 -mt-0.5" /> Pinned
                      </span>
                    )}
                    <h3 className="text-xs font-bold text-gray-900">{item.title}</h3>
                    <p className="text-[11px] text-gray-600 mt-1 line-clamp-2">{item.content}</p>
                    <div className="text-[10px] text-gray-400 mt-1">{item.author_name} • {item.published_at}</div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button onClick={() => togglePin(item.id)} className="p-2 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-600 transition-colors" aria-label="Toggle pin">
                    {item.is_pinned ? <PinOff className="w-4 h-4" /> : <Pin className="w-4 h-4" />}
                  </button>
                  <button onClick={() => startEdit(item.id)} className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors" aria-label="Edit notice">
                    <Pencil className="w-4 h-4" />
                  </button>
                  <button onClick={() => confirmDelete(item.id)} className="p-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 transition-colors" aria-label="Delete notice">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )) : (
            <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center text-xs text-gray-500">
              No announcements yet. Publish the first class notice!
            </div>
          )}
        </div>

        {/* Create Modal */}
        {showCreate && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-5 max-w-sm w-full space-y-4 animate-scale-up">
              <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                <PlusCircle className="w-4 h-4 text-[hsl(348,83%,28%)]" /> Publish New Notice
              </h3>
              <form onSubmit={handleCreate} className="space-y-3 text-xs">
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Title</label>
                  <input type="text" required value={title} onChange={(e) => setTitle(e.target.value)} className="w-full p-2 bg-gray-50 border border-gray-300 rounded-xl outline-hidden" placeholder="Official notice headline" />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Content</label>
                  <textarea rows={4} required value={content} onChange={(e) => setContent(e.target.value)} className="w-full p-2 bg-gray-50 border border-gray-300 rounded-xl outline-hidden" placeholder="Notice body..." />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Attachment Name (optional)</label>
                  <input type="text" value={attachment} onChange={(e) => setAttachment(e.target.value)} className="w-full p-2 bg-gray-50 border border-gray-200 rounded-xl outline-hidden" placeholder="e.g. Datesheet.pdf" />
                </div>
                <label className="flex items-center gap-2 font-semibold text-gray-700 bg-gray-50 border border-gray-200 rounded-xl p-3 cursor-pointer">
                  <input type="checkbox" checked={isPinned} onChange={(e) => setIsPinned(e.target.checked)} className="accent-[hsl(348,83%,28%)] w-4 h-4" />
                  Pin this notice to the top
                </label>
                <div className="flex gap-2 pt-1">
                  <button type="button" onClick={() => setShowCreate(false)} className="flex-1 py-2 text-gray-600 bg-gray-100 rounded-xl font-bold hover:bg-gray-200">Cancel</button>
                  <button type="submit" className="flex-1 py-2 bg-[hsl(348,83%,28%)] text-white rounded-xl font-bold hover:bg-[hsl(348,83%,22%)]">Publish Notice</button>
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
                <Pencil className="w-4 h-4 text-[hsl(348,83%,28%)]" /> Edit Notice
              </h3>
              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Title</label>
                  <input type="text" value={editTitle} onChange={(e) => setEditTitle(e.target.value)} className="w-full p-2 bg-gray-50 border border-gray-300 rounded-xl outline-hidden" />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Content</label>
                  <textarea rows={4} value={editContent} onChange={(e) => setEditContent(e.target.value)} className="w-full p-2 bg-gray-50 border border-gray-300 rounded-xl outline-hidden" />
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