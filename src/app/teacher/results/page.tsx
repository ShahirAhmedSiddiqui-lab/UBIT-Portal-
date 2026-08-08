'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { RequireRole } from '@/components/role-guard';
import {
  Award,
  CheckCircle2,
  Trash2,
  ArrowLeft,
  UserPlus,
  Eye,
  EyeOff
} from 'lucide-react';

type Tab = 'upload' | 'manage';

export default function TeacherResultsPage() {
  const { courses, users, results, addResult, updateResult, deleteResult } = useAuth();

  const students = users.filter(u => u.role === 'student' && u.is_active);

  const [tab, setTab] = useState<Tab>('upload');
  const [statusMsg, setStatusMsg] = useState('');

  // Upload form state
  const [courseId, setCourseId] = useState(courses[0]?.id ?? '');
  const [assessmentName, setAssessmentName] = useState('Quiz 2');
  const [studentId, setStudentId] = useState(students[0]?.id ?? '');
  const [marks, setMarks] = useState('9');
  const [maxMarks, setMaxMarks] = useState('10');

  const flash = (msg: string) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(''), 3000);
  };

  const handleSaveResult = (e: React.FormEvent) => {
    e.preventDefault();
    const course = courses.find(c => c.id === courseId);
    const student = users.find(u => u.id === studentId);
    if (!course || !student) return;

    const m = parseFloat(marks);
    const mx = parseFloat(maxMarks);
    const ratio = m / mx;
    const grade = ratio >= 0.9 ? 'A+' : ratio >= 0.8 ? 'A' : ratio >= 0.7 ? 'B+' : ratio >= 0.6 ? 'B' : ratio >= 0.5 ? 'C' : ratio >= 0.4 ? 'D' : 'F';

    addResult({
      student_id: student.id,
      student_name: student.full_name,
      student_number: student.student_number ?? '-',
      course_id: course.id,
      course_code: course.code,
      course_name: course.name,
      assessment_name: assessmentName,
      marks: m,
      max_marks: mx,
      grade,
      semester: 'BS CS 6th',
      is_published: true
    });
    setMarks('');
    setMaxMarks('');
    flash(`Result saved: ${student.full_name} — ${assessmentName} (${grade})`);
  };

  const togglePublish = (id: string) => {
    const r = results.find(x => x.id === id);
    if (!r) return;
    updateResult(id, { is_published: !r.is_published });
    flash(r.is_published ? 'Result hidden from students.' : 'Result published to students.');
  };

  const confirmDelete = (id: string) => {
    if (window.confirm('Delete this result record? This cannot be undone.')) {
      deleteResult(id);
      flash('Result record deleted.');
    }
  };

  const allResults = results;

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
              <Award className="w-5 h-5 text-emerald-600" />
              Course Results
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">Upload assessment marks and manage published result records.</p>
          </div>

          <div className="bg-gray-100 p-1 rounded-xl flex items-center border border-gray-200 text-xs font-bold">
            <button onClick={() => setTab('upload')} className={`flex-1 py-2 text-center rounded-lg transition-all ${tab === 'upload' ? 'bg-[hsl(348,83%,28%)] text-white shadow-xs' : 'text-gray-600 hover:text-gray-900'}`}>
              <UserPlus className="w-3.5 h-3.5 inline mr-1" /> Upload Result
            </button>
            <button onClick={() => setTab('manage')} className={`flex-1 py-2 text-center rounded-lg transition-all ${tab === 'manage' ? 'bg-[hsl(348,83%,28%)] text-white shadow-xs' : 'text-gray-600 hover:text-gray-900'}`}>
              <Award className="w-3.5 h-3.5 inline mr-1" /> All Results ({allResults.length})
            </button>
          </div>
        </div>

        {statusMsg && (
          <div className="p-4 bg-emerald-50 text-emerald-900 border border-emerald-300 rounded-xl text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" /> {statusMsg}
          </div>
        )}

        {tab === 'upload' ? (
          <form onSubmit={handleSaveResult} className="bg-white border border-gray-200/80 rounded-2xl p-5 shadow-xs space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Course</label>
                <select
                  value={courseId}
                  onChange={(e) => setCourseId(e.target.value)}
                  required
                  className="w-full text-xs px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[hsl(348,83%,28%)] focus:border-transparent outline-hidden font-medium text-gray-900"
                >
                  {courses.map(course => (
                    <option key={course.id} value={course.id}>{course.code} — {course.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Assessment</label>
                <input
                  type="text"
                  value={assessmentName}
                  onChange={(e) => setAssessmentName(e.target.value)}
                  required
                  placeholder="e.g. Quiz 2, Midterm..."
                  className="w-full text-xs px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[hsl(348,83%,28%)] focus:border-transparent outline-hidden font-medium text-gray-900"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Student</label>
              <select
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                required
                className="w-full text-xs px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl outline-hidden font-medium text-gray-900"
              >
                {students.map(student => (
                  <option key={student.id} value={student.id}>
                    {student.full_name} — {student.student_number}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Marks Obtained</label>
                <input
                  type="number"
                  min="0"
                  step="0.5"
                  value={marks}
                  onChange={(e) => setMarks(e.target.value)}
                  required
                  className="w-full text-xs px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[hsl(348,83%,28%)] focus:border-transparent outline-hidden font-medium text-gray-900"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1">Max Marks</label>
                <input
                  type="number"
                  min="1"
                  step="0.5"
                  value={maxMarks}
                  onChange={(e) => setMaxMarks(e.target.value)}
                  required
                  className="w-full text-xs px-3 py-2.5 bg-gray-50 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[hsl(348,83%,28%)] focus:border-transparent outline-hidden font-medium text-gray-900"
                />
              </div>
            </div>

            {marks && maxMarks && parseFloat(maxMarks) > 0 && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-900 font-semibold">
                Grade preview: <strong>{((parseFloat(marks) / parseFloat(maxMarks)) >= 0.9 ? 'A+' : (parseFloat(marks) / parseFloat(maxMarks)) >= 0.8 ? 'A' : (parseFloat(marks) / parseFloat(maxMarks)) >= 0.7 ? 'B+' : (parseFloat(marks) / parseFloat(maxMarks)) >= 0.6 ? 'B' : (parseFloat(marks) / parseFloat(maxMarks)) >= 0.5 ? 'C' : (parseFloat(marks) / parseFloat(maxMarks)) >= 0.4 ? 'D' : 'F')}</strong>
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-[hsl(348,83%,28%)] hover:bg-[hsl(348,83%,22%)] text-white font-bold py-3 rounded-xl text-xs flex items-center justify-center gap-2 shadow-xs transition-all"
            >
              <Award className="w-4 h-4" /> Publish Result Record
            </button>
          </form>
        ) : (
          <div className="space-y-3">
            {allResults.length > 0 ? allResults.map(item => {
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
                      <div className="text-[11px] text-gray-500 mt-0.5">
                        {item.student_name} ({item.student_number})
                      </div>
                      <div className="text-xs font-extrabold text-gray-900 mt-1">
                        {item.marks} / {item.max_marks} <span className="font-medium text-gray-400">({pct}%)</span>
                        <span className="ml-2 text-[10px] font-black px-2 py-0.5 rounded-md bg-amber-100 text-amber-900">
                          {item.grade}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => togglePublish(item.id)}
                        className="p-2 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-600 transition-colors"
                        aria-label={item.is_published ? 'Hide result' : 'Publish result'}
                      >
                        {item.is_published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                      <button
                        onClick={() => confirmDelete(item.id)}
                        className="p-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 transition-colors"
                        aria-label="Delete result"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            }) : (
              <div className="bg-white border border-gray-200 rounded-2xl p-8 text-center text-xs text-gray-500">
                No result records yet. Upload the first result from the Upload tab.
              </div>
            )}
          </div>
        )}

        {/* Side note for demo */}
        <div className="p-3 bg-gray-50 border border-gray-200 rounded-xl text-[11px] text-gray-500">
          <strong className="text-gray-700">Demo note:</strong> Results are stored in browser memory for this build. Your current courses are {courses.map(c => c.code).join(', ')}.
        </div>
      </div>
    </RequireRole>
  );
}