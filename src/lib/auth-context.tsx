'use client';

import React, { createContext, useContext, useState } from 'react';
import {
  Profile,
  UserRole,
  MOCK_USERS,
  Course,
  MaterialItem,
  AssignmentItem,
  AnnouncementItem,
  ScheduleItem,
  ResultItem,
  ActivityLog,
  MOCK_COURSES,
  MOCK_MATERIALS,
  MOCK_ASSIGNMENTS,
  MOCK_ANNOUNCEMENTS,
  MOCK_SCHEDULE,
  MOCK_RESULTS,
  MOCK_ACTIVITY_LOGS
} from '@/lib/mock-data';

const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

interface AuthContextType {
  currentUser: Profile;
  setRole: (role: UserRole) => void;
  setUserById: (id: string) => void;
  signIn: (emailOrId: string, password: string) => { ok: boolean; error?: string };
  logout: () => void;
  updateProfile: (patch: Partial<Profile>) => void;
  users: Profile[];
  addStudent: (data: { full_name: string; email: string; student_number: string }) => void;
  updateUser: (id: string, patch: Partial<Profile>) => void;
  toggleUserActive: (id: string) => void;
  courses: Course[];
  assignCourseTeacher: (courseId: string, teacherId: string) => void;
  materials: MaterialItem[];
  addMaterial: (item: Omit<MaterialItem, 'id' | 'created_at'>) => void;
  updateMaterial: (id: string, patch: Partial<MaterialItem>) => void;
  deleteMaterial: (id: string) => void;
  assignments: AssignmentItem[];
  addAssignment: (item: Omit<AssignmentItem, 'id'>) => void;
  updateAssignment: (id: string, patch: Partial<AssignmentItem>) => void;
  deleteAssignment: (id: string) => void;
  announcements: AnnouncementItem[];
  addAnnouncement: (item: Omit<AnnouncementItem, 'id' | 'published_at'>) => void;
  updateAnnouncement: (id: string, patch: Partial<AnnouncementItem>) => void;
  deleteAnnouncement: (id: string) => void;
  results: ResultItem[];
  addResult: (item: Omit<ResultItem, 'id'>) => void;
  updateResult: (id: string, patch: Partial<ResultItem>) => void;
  deleteResult: (id: string) => void;
  schedule: ScheduleItem[];
  addScheduleEntry: (item: Omit<ScheduleItem, 'id'>) => void;
  updateScheduleItem: (id: string, updated: Partial<ScheduleItem>) => void;
  deleteScheduleItem: (id: string) => void;
  activityLogs: ActivityLog[];
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<Profile>(MOCK_USERS[9]); // Default: Student Hamza
  const [users, setUsers] = useState<Profile[]>(MOCK_USERS);
  const [courses, setCourses] = useState<Course[]>(MOCK_COURSES);
  const [materials, setMaterials] = useState<MaterialItem[]>(MOCK_MATERIALS);
  const [assignments, setAssignments] = useState<AssignmentItem[]>(MOCK_ASSIGNMENTS);
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>(MOCK_ANNOUNCEMENTS);
  const [schedule, setSchedule] = useState<ScheduleItem[]>(MOCK_SCHEDULE);
  const [results, setResults] = useState<ResultItem[]>(MOCK_RESULTS);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(MOCK_ACTIVITY_LOGS);

  const log = (action: string, details: string) => {
    setActivityLogs(prev => [{
      id: `act_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      actor_name: currentUser.full_name,
      actor_role: currentUser.role.toUpperCase(),
      action,
      details,
      created_at: new Date().toLocaleString()
    }, ...prev]);
  };

  // ---- Auth / Profile ----

  const stripRoleSuffix = (name: string) => name.replace(/\s*\(CR\)\s*$/i, '').trim();

  const setRole = (role: UserRole) => {
    // Prefer an active account of the requested role; fall back to any account of that role.
    const target = users.find(u => u.role === role && u.is_active) ?? users.find(u => u.role === role);
    if (target) setCurrentUser(target);
  };

  const setUserById = (id: string) => {
    const target = users.find(u => u.id === id);
    if (target) setCurrentUser(target);
  };

  const signIn = (emailOrId: string, password: string) => {
    const query = emailOrId.trim().toLowerCase();
    const target = users.find(u =>
      (u.email ?? '').toLowerCase() === query ||
      (u.student_number ?? '').toLowerCase() === query
    );
    if (!target) return { ok: false, error: 'No account found with that email or student ID.' };
    if (!target.is_active) return { ok: false, error: 'This account has been deactivated. Contact your CR.' };
    if (password.trim().length < 4) return { ok: false, error: 'Incorrect password.' };
    setCurrentUser(target);
    log('Signed In', `${stripRoleSuffix(target.full_name)} signed in to the portal`);
    return { ok: true };
  };

  const logout = () => {
    log('Signed Out', `${stripRoleSuffix(currentUser.full_name)} signed out of the portal`);
    // reset to default demo student
    const fallback = users.find(u => u.id === 's1') ?? users.find(u => u.role === 'student');
    if (fallback) setCurrentUser(fallback);
  };

  const updateProfile = (patch: Partial<Profile>) => {
    setCurrentUser(prev => ({ ...prev, ...patch }));
    setUsers(prev => prev.map(u => (u.id === currentUser.id ? { ...u, ...patch } : u)));
    log('Updated Profile', `Updated profile details for ${currentUser.full_name}`);
  };

  // ---- User Management (CR) ----

  const addStudent = (data: { full_name: string; email: string; student_number: string }) => {
    const id = `s_${Date.now()}`;
    setUsers(prev => [{
      id,
      role: 'student',
      full_name: data.full_name,
      email: data.email,
      student_number: data.student_number,
      semester: 'BS CS 6th',
      section: 'A',
      is_active: true
    }, ...prev]);
    log('Added Student', `Created student account for ${data.full_name} (${data.student_number})`);
  };

  const updateUser = (id: string, patch: Partial<Profile>) => {
    setUsers(prev => prev.map(u => (u.id === id ? { ...u, ...patch } : u)));
    if (currentUser.id === id) setCurrentUser(prev => ({ ...prev, ...patch }));
    const target = users.find(u => u.id === id);
    log('Updated User', `Updated ${target?.full_name ?? 'user'} account record`);
  };

  const toggleUserActive = (id: string) => {
    setUsers(prev => prev.map(u => (u.id === id ? { ...u, is_active: !u.is_active } : u)));
    const target = users.find(u => u.id === id);
    if (target) log(target.is_active ? 'Deactivated User' : 'Activated User', `${target.full_name} account ${target.is_active ? 'deactivated' : 'reactivated'}`);
  };

  // ---- Courses (CR) ----

  const assignCourseTeacher = (courseId: string, teacherId: string) => {
    const course = courses.find(c => c.id === courseId);
    const teacher = users.find(u => u.id === teacherId);
    setCourses(prev => prev.map(c => (c.id === courseId ? {
      ...c,
      teacher_id: teacherId,
      teacher_name: teacher?.full_name ?? c.teacher_name
    } : c)));
    if (course) log('Updated Course', `Assigned ${course.code} to ${teacher?.full_name ?? 'teacher'}`);
  };

  // ---- Materials ----

  const addMaterial = (item: Omit<MaterialItem, 'id' | 'created_at'>) => {
    setMaterials(prev => [{
      ...item,
      id: `m_${Date.now()}`,
      created_at: new Date().toISOString().split('T')[0]
    }, ...prev]);
    log('Uploaded Material', `Uploaded ${item.title} for ${item.course_code}`);
  };

  const updateMaterial = (id: string, patch: Partial<MaterialItem>) => {
    setMaterials(prev => prev.map(m => (m.id === id ? { ...m, ...patch } : m)));
    log('Updated Material', `Edited material record ${patch.title ?? id}`);
  };

  const deleteMaterial = (id: string) => {
    const target = materials.find(m => m.id === id);
    setMaterials(prev => prev.filter(m => m.id !== id));
    if (target) log('Deleted Material', `Removed ${target.title} from ${target.course_code}`);
  };

  // ---- Assignments ----

  const addAssignment = (item: Omit<AssignmentItem, 'id'>) => {
    setAssignments(prev => [{
      ...item,
      id: `as_${Date.now()}`
    }, ...prev]);
    log('Created Assignment', `Published assignment ${item.title} for ${item.course_code}`);
  };

  const updateAssignment = (id: string, patch: Partial<AssignmentItem>) => {
    setAssignments(prev => prev.map(a => (a.id === id ? { ...a, ...patch } : a)));
    log('Updated Assignment', `Edited assignment ${patch.title ?? id}`);
  };

  const deleteAssignment = (id: string) => {
    const target = assignments.find(a => a.id === id);
    setAssignments(prev => prev.filter(a => a.id !== id));
    if (target) log('Deleted Assignment', `Removed assignment ${target.title}`);
  };

  // ---- Announcements ----

  const addAnnouncement = (item: Omit<AnnouncementItem, 'id' | 'published_at'>) => {
    setAnnouncements(prev => [{
      ...item,
      id: `an_${Date.now()}`,
      published_at: new Date().toLocaleString()
    }, ...prev]);
    log('Published Announcement', `Published notice: ${item.title}`);
  };

  const updateAnnouncement = (id: string, patch: Partial<AnnouncementItem>) => {
    setAnnouncements(prev => prev.map(a => (a.id === id ? { ...a, ...patch } : a)));
    log('Updated Announcement', `Edited notice ${patch.title ?? id}`);
  };

  const deleteAnnouncement = (id: string) => {
    const target = announcements.find(a => a.id === id);
    setAnnouncements(prev => prev.filter(a => a.id !== id));
    if (target) log('Deleted Announcement', `Removed notice ${target.title}`);
  };

  // ---- Results ----

  const addResult = (item: Omit<ResultItem, 'id'>) => {
    setResults(prev => [{
      ...item,
      id: `r_${Date.now()}`
    }, ...prev]);
    log('Published Result', `Uploaded ${item.assessment_name} marks for ${item.student_name}`);
  };

  const updateResult = (id: string, patch: Partial<ResultItem>) => {
    setResults(prev => prev.map(r => (r.id === id ? { ...r, ...patch } : r)));
    log('Updated Result', `Edited result ${patch.assessment_name ?? id}`);
  };

  const deleteResult = (id: string) => {
    const target = results.find(r => r.id === id);
    setResults(prev => prev.filter(r => r.id !== id));
    if (target) log('Deleted Result', `Removed ${target.assessment_name} result for ${target.student_name}`);
  };

  // ---- Schedule ----

  const addScheduleEntry = (item: Omit<ScheduleItem, 'id'>) => {
    setSchedule(prev => [...prev, { ...item, id: `sc_${Date.now()}` }]);
    log('Added Schedule', `Scheduled ${item.course_code} on ${item.day_name} at ${item.start_time}`);
  };

  const updateScheduleItem = (id: string, updated: Partial<ScheduleItem>) => {
    setSchedule(prev => prev.map(s => (s.id === id ? { ...s, ...updated } : s)));
    log('Updated Schedule', `Modified class schedule entry ${updated.course_code ?? id}`);
  };

  const deleteScheduleItem = (id: string) => {
    const target = schedule.find(s => s.id === id);
    setSchedule(prev => prev.filter(s => s.id !== id));
    if (target) log('Deleted Schedule', `Removed ${target.course_code} on ${target.day_name}`);
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        setRole,
        setUserById,
        signIn,
        logout,
        updateProfile,
        users,
        addStudent,
        updateUser,
        toggleUserActive,
        courses,
        assignCourseTeacher,
        materials,
        addMaterial,
        updateMaterial,
        deleteMaterial,
        assignments,
        addAssignment,
        updateAssignment,
        deleteAssignment,
        announcements,
        addAnnouncement,
        updateAnnouncement,
        deleteAnnouncement,
        results,
        addResult,
        updateResult,
        deleteResult,
        schedule,
        addScheduleEntry,
        updateScheduleItem,
        deleteScheduleItem,
        activityLogs
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export { DAY_NAMES };
