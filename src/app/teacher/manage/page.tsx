'use client';

import React, { useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { Upload, PlusCircle, Award, CheckCircle2, Sliders } from 'lucide-react';
import { MOCK_COURSES } from '@/lib/mock-data';

export default function TeacherManagePage() {
  const { addMaterial, addAssignment, addResult, currentUser, users } = useAuth();
  const [activeTab, setActiveTab] = useState<'material' | 'assignment' | 'result'>('material');
  const [statusMsg, setStatusMsg] = useState('');

  // Form States
  const [matTitle, setMatTitle] = useState('');
  const [matDesc, setMatDesc] = useState('');
  const [matCourse, setMatCourse] = useState('c1');

  const [asTitle, setAsTitle] = useState('');
  const [asDesc, setAsDesc] = useState('');
  const [asDeadline, setAsDeadline] = useState('');
  const [asCourse, setAsCourse] = useState('c1');

  const studentUsers = users.filter((u) => u.role === 'student');
  const [resStudent, setResStudent] = useState(studentUsers[0]?.full_name || 'Hamza Malik');
  const [resAssessment, setResAssessment] = useState('Quiz 2');
  const [resMarks, setResMarks] = useState('9');
  const [resMax, setResMax] = useState('10');
  const [resCourse, setResCourse] = useState('c1');

  const handleMaterialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const courseObj = MOCK_COURSES.find(c => c.id === matCourse) || MOCK_COURSES[0];
    addMaterial({
      course_id: courseObj.id,
      course_code: courseObj.code,
      course_name: courseObj.name,
      uploaded_by: currentUser.id,
      teacher_name: currentUser.full_name,
      title: matTitle,
      description: matDesc,
      file_name: `${matTitle.replace(/\s+/g, '_')}.pdf`,
      file_size: '2.5 MB',
      file_type: 'PDF Document',
      is_published: true
    });
    setMatTitle('');
    setMatDesc('');
    setStatusMsg('Study material published to class successfully!');
    setTimeout(() => setStatusMsg(''), 3000);
  };

  const handleAssignmentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const courseObj = MOCK_COURSES.find(c => c.id === asCourse) || MOCK_COURSES[0];
    addAssignment({
      course_id: courseObj.id,
      course_code: courseObj.code,
      course_name: courseObj.name,
      created_by: currentUser.id,
      teacher_name: currentUser.full_name,
      title: asTitle,
      description: asDesc,
      deadline: asDeadline || '2026-08-25 11:59 PM',
      is_published: true
    });
    setAsTitle('');
    setAsDesc('');
    setAsDeadline('');
    setStatusMsg('New assignment published successfully!');
    setTimeout(() => setStatusMsg(''), 3000);
  };

  const handleResultSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const courseObj = MOCK_COURSES.find(c => c.id === resCourse) || MOCK_COURSES[0];
    const m = parseFloat(resMarks);
    const mx = parseFloat(resMax);
    const grade = (m / mx) >= 0.85 ? 'A+' : (m / mx) >= 0.75 ? 'A' : 'B';

    const selectedStudent = studentUsers.find((student) => student.full_name === resStudent);
    addResult({
      student_id: selectedStudent?.id ?? 's1',
      student_name: resStudent,
      student_number: selectedStudent?.student_number ?? 'B21110006045',
      course_id: courseObj.id,
      course_code: courseObj.code,
      course_name: courseObj.name,
      assessment_name: resAssessment,
      marks: m,
      max_marks: mx,
      grade,
      semester: 'BS CS 6th',
      is_published: true
    });
    setStatusMsg('Student result published!');
    setTimeout(() => setStatusMsg(''), 3000);
  };

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="bg-white p-4 border border-gray-200/80 rounded-2xl shadow-xs">
        <h2 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
          <Sliders className="w-5 h-5 text-[hsl(348,83%,28%)]" />
          Faculty Course Management Panel
        </h2>
        <p className="text-xs text-gray-500 mt-0.5">
          Publish study material, announce assignments, and upload marks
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
          onClick={() => setActiveTab('material')}
          className={`flex-1 py-2 text-center rounded-lg transition-all ${
            activeTab === 'material' ? 'bg-[hsl(348,83%,28%)] text-white shadow-xs' : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Upload className="w-3.5 h-3.5 inline mr-1" /> Post Material
        </button>
        <button
          onClick={() => setActiveTab('assignment')}
          className={`flex-1 py-2 text-center rounded-lg transition-all ${
            activeTab === 'assignment' ? 'bg-[hsl(348,83%,28%)] text-white shadow-xs' : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <PlusCircle className="w-3.5 h-3.5 inline mr-1" /> New Task
        </button>
        <button
          onClick={() => setActiveTab('result')}
          className={`flex-1 py-2 text-center rounded-lg transition-all ${
            activeTab === 'result' ? 'bg-[hsl(348,83%,28%)] text-white shadow-xs' : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          <Award className="w-3.5 h-3.5 inline mr-1" /> Upload Grade
        </button>
      </div>

      {/* Form Panes */}
      <div className="bg-white border border-gray-200/80 rounded-2xl p-5 shadow-xs">
        {activeTab === 'material' && (
          <form onSubmit={handleMaterialSubmit} className="space-y-4 text-xs">
            <h3 className="font-bold text-sm text-gray-900">Upload Course Material</h3>
            <div>
              <label className="block text-gray-700 font-bold mb-1">Target Course</label>
              <select
                value={matCourse}
                onChange={(e) => setMatCourse(e.target.value)}
                className="w-full p-2.5 bg-gray-50 border border-gray-300 rounded-xl outline-hidden font-medium"
              >
                {MOCK_COURSES.map(c => (
                  <option key={c.id} value={c.id}>{c.code} — {c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-gray-700 font-bold mb-1">Material Title</label>
              <input
                type="text"
                required
                placeholder="e.g., Lecture 07 — Multi-Threading"
                value={matTitle}
                onChange={(e) => setMatTitle(e.target.value)}
                className="w-full p-2.5 bg-gray-50 border border-gray-300 rounded-xl outline-hidden"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-bold mb-1">Description / Key Notes</label>
              <textarea
                required
                rows={3}
                placeholder="Brief summary of lecture slides..."
                value={matDesc}
                onChange={(e) => setMatDesc(e.target.value)}
                className="w-full p-2.5 bg-gray-50 border border-gray-300 rounded-xl outline-hidden"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[hsl(348,83%,28%)] text-white font-bold py-2.5 rounded-xl hover:bg-[hsl(348,83%,22%)]"
            >
              Publish Material
            </button>
          </form>
        )}

        {activeTab === 'assignment' && (
          <form onSubmit={handleAssignmentSubmit} className="space-y-4 text-xs">
            <h3 className="font-bold text-sm text-gray-900">Create New Assignment</h3>
            <div>
              <label className="block text-gray-700 font-bold mb-1">Course</label>
              <select
                value={asCourse}
                onChange={(e) => setAsCourse(e.target.value)}
                className="w-full p-2.5 bg-gray-50 border border-gray-300 rounded-xl outline-hidden font-medium"
              >
                {MOCK_COURSES.map(c => (
                  <option key={c.id} value={c.id}>{c.code} — {c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-gray-700 font-bold mb-1">Assignment Title</label>
              <input
                type="text"
                required
                placeholder="e.g., Assignment 3 — Indexing"
                value={asTitle}
                onChange={(e) => setAsTitle(e.target.value)}
                className="w-full p-2.5 bg-gray-50 border border-gray-300 rounded-xl outline-hidden"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-bold mb-1">Deadline Date & Time</label>
              <input
                type="text"
                placeholder="e.g., 2026-08-25 11:59 PM"
                value={asDeadline}
                onChange={(e) => setAsDeadline(e.target.value)}
                className="w-full p-2.5 bg-gray-50 border border-gray-300 rounded-xl outline-hidden"
              />
            </div>
            <div>
              <label className="block text-gray-700 font-bold mb-1">Instructions</label>
              <textarea
                required
                rows={3}
                placeholder="Assignment guidelines..."
                value={asDesc}
                onChange={(e) => setAsDesc(e.target.value)}
                className="w-full p-2.5 bg-gray-50 border border-gray-300 rounded-xl outline-hidden"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-[hsl(348,83%,28%)] text-white font-bold py-2.5 rounded-xl hover:bg-[hsl(348,83%,22%)]"
            >
              Publish Assignment
            </button>
          </form>
        )}

        {activeTab === 'result' && (
          <form onSubmit={handleResultSubmit} className="space-y-4 text-xs">
            <h3 className="font-bold text-sm text-gray-900">Upload Examination Result</h3>
            <div>
              <label className="block text-gray-700 font-bold mb-1">Course</label>
              <select
                value={resCourse}
                onChange={(e) => setResCourse(e.target.value)}
                className="w-full p-2.5 bg-gray-50 border border-gray-300 rounded-xl outline-hidden font-medium"
              >
                {MOCK_COURSES.map(c => (
                  <option key={c.id} value={c.id}>{c.code} — {c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-gray-700 font-bold mb-1">Student Name</label>
              <select
                value={resStudent}
                onChange={(e) => setResStudent(e.target.value)}
                className="w-full p-2.5 bg-gray-50 border border-gray-300 rounded-xl outline-hidden"
              >
                {studentUsers.map((student) => (
                  <option key={student.id} value={student.full_name}>
                    {student.full_name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-gray-700 font-bold mb-1">Assessment Name</label>
              <input
                type="text"
                required
                placeholder="e.g., Midterm Exam"
                value={resAssessment}
                onChange={(e) => setResAssessment(e.target.value)}
                className="w-full p-2.5 bg-gray-50 border border-gray-300 rounded-xl outline-hidden"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-gray-700 font-bold mb-1">Marks Obtained</label>
                <input
                  type="number"
                  required
                  value={resMarks}
                  onChange={(e) => setResMarks(e.target.value)}
                  className="w-full p-2.5 bg-gray-50 border border-gray-300 rounded-xl outline-hidden"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-bold mb-1">Total Marks</label>
                <input
                  type="number"
                  required
                  value={resMax}
                  onChange={(e) => setResMax(e.target.value)}
                  className="w-full p-2.5 bg-gray-50 border border-gray-300 rounded-xl outline-hidden"
                />
              </div>
            </div>
            <button
              type="submit"
              className="w-full bg-[hsl(348,83%,28%)] text-white font-bold py-2.5 rounded-xl hover:bg-[hsl(348,83%,22%)]"
            >
              Upload Marks
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
