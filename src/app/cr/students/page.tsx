'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { RequireRole } from '@/components/role-guard';
import {
  GraduationCap,
  Search,
  ShieldOff,
  ShieldCheck,
  UserPlus,
  ArrowLeft,
  CheckCircle2,
  Pencil
} from 'lucide-react';

export default function CRStudentsPage() {
  const { users, addStudent, updateUser, toggleUserActive } = useAuth();
  const [search, setSearch] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newNumber, setNewNumber] = useState('');

  // Edit state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editEmail, setEditEmail] = useState('');
  const [editNumber, setEditNumber] = useState('');

  const students = users.filter(u => u.role === 'student' || u.role === 'cr').filter(s =>
    s.full_name.toLowerCase().includes(search.toLowerCase()) ||
    (s.student_number ?? '').toLowerCase().includes(search.toLowerCase())
  );

  const flash = (msg: string) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 3000);
  };

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    addStudent({ full_name: newName, email: newEmail, student_number: newNumber });
    setNewName('');
    setNewEmail('');
    setNewNumber('');
    setShowAdd(false);
    flash('Student account added to the class roster!');
  };

  const startEdit = (id: string) => {
    const s = users.find(u => u.id === id);
    if (!s) return;
    setEditingId(id);
    setEditName(s.full_name);
    setEditEmail(s.email);
    setEditNumber(s.student_number ?? '');
  };

  const saveEdit = () => {
    if (!editingId) return;
    updateUser(editingId, { full_name: editName, email: editEmail, student_number: editNumber });
    setEditingId(null);
    flash('Student record updated.');
  };

  const handleToggle = (id: string) => {
    toggleUserActive(id);
    flash('Account status updated.');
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
              <GraduationCap className="w-5 h-5 text-blue-600" />
              Manage Students
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">Edit class member records and control account access.</p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search by name or roll number..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full text-xs pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-1 focus:ring-[hsl(348,83%,28%)] outline-hidden"
              />
            </div>
            <button
              onClick={() => setShowAdd(true)}
              className="inline-flex items-center justify-center gap-1.5 text-xs font-bold bg-[hsl(348,83%,28%)] text-white px-4 py-2 rounded-xl hover:bg-[hsl(348,83%,22%)] transition-all shadow-xs"
            >
              <UserPlus className="w-4 h-4" /> Add Student
            </button>
          </div>
        </div>

        {statusMsg && (
          <div className="p-4 bg-emerald-50 text-emerald-900 border border-emerald-300 rounded-xl text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" /> {statusMsg}
          </div>
        )}

        <div className="space-y-2.5">
          {students.map(student => (
            <div key={student.id} className="bg-white border border-gray-200/80 rounded-2xl p-4 shadow-xs flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full text-white text-xs font-bold flex items-center justify-center shrink-0 ${student.is_active ? 'bg-blue-600' : 'bg-gray-400'}`}>
                {student.full_name.split(' ').map(n => n[0]).join('').slice(0, 2)}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <h3 className="text-xs font-bold text-gray-900 truncate">{student.full_name}</h3>
                  {student.role === 'cr' && (
                    <span className="text-[9px] font-black uppercase bg-amber-100 text-amber-900 px-1.5 py-0.2 rounded-xs">CR</span>
                  )}
                  <span className={`text-[9px] font-black uppercase px-1.5 py-0.2 rounded-xs ${student.is_active ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-700'}`}>
                    {student.is_active ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <p className="text-[11px] font-mono text-gray-500 mt-0.5">{student.student_number} • {student.semester} • Section {student.section}</p>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={() => startEdit(student.id)}
                  className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
                  aria-label="Edit student"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleToggle(student.id)}
                  className={`p-2 rounded-lg transition-colors ${student.is_active ? 'bg-rose-50 hover:bg-rose-100 text-rose-600' : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-600'}`}
                  aria-label={student.is_active ? 'Deactivate student' : 'Activate student'}
                >
                  {student.is_active ? <ShieldOff className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Add Student Modal */}
        {showAdd && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl p-5 max-w-sm w-full space-y-4 animate-scale-up">
              <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                <UserPlus className="w-4 h-4 text-[hsl(348,83%,28%)]" /> Add Student Account
              </h3>
              <form onSubmit={handleAdd} className="space-y-3 text-xs">
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Full Name</label>
                  <input type="text" required value={newName} onChange={(e) => setNewName(e.target.value)} className="w-full p-2 bg-gray-50 border border-gray-300 rounded-xl outline-hidden" placeholder="e.g. Ahmed Faraz" />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Institutional Email</label>
                  <input type="email" required value={newEmail} onChange={(e) => setNewEmail(e.target.value)} className="w-full p-2 bg-gray-50 border border-gray-300 rounded-xl outline-hidden" placeholder="ahmed@ubit.uok.edu.pk" />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-1">Student Number</label>
                  <input type="text" required value={newNumber} onChange={(e) => setNewNumber(e.target.value)} className="w-full p-2 bg-gray-50 border border-gray-300 rounded-xl outline-hidden" placeholder="B21110006046" />
                </div>
                <div className="flex gap-2 pt-1">
                  <button type="button" onClick={() => setShowAdd(false)} className="flex-1 py-2 text-gray-600 bg-gray-100 rounded-xl font-bold hover:bg-gray-200">Cancel</button>
                  <button type="submit" className="flex-1 py-2 bg-[hsl(348,83%,28%)] text-white rounded-xl font-bold hover:bg-[hsl(348,83%,22%)]">Add Student</button>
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
                <Pencil className="w-4 h-4 text-[hsl(348,83%,28%)]" /> Edit Student Record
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
                  <label className="block text-gray-700 font-semibold mb-1">Roll Number</label>
                  <input type="text" value={editNumber} onChange={(e) => setEditNumber(e.target.value)} className="w-full p-2 bg-gray-50 border border-gray-300 rounded-xl outline-hidden" />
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