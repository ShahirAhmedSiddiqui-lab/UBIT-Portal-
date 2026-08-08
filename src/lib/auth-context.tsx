'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  Profile,
  UserRole,
  MOCK_USERS,
  MaterialItem,
  AssignmentItem,
  AnnouncementItem,
  ScheduleItem,
  ResultItem,
  ActivityLog,
  MOCK_MATERIALS,
  MOCK_ASSIGNMENTS,
  MOCK_ANNOUNCEMENTS,
  MOCK_SCHEDULE,
  MOCK_RESULTS,
  MOCK_ACTIVITY_LOGS
} from '@/lib/mock-data';

interface AuthContextType {
  currentUser: Profile;
  setRole: (role: UserRole) => void;
  materials: MaterialItem[];
  assignments: AssignmentItem[];
  announcements: AnnouncementItem[];
  schedule: ScheduleItem[];
  results: ResultItem[];
  activityLogs: ActivityLog[];
  users: Profile[];
  addMaterial: (item: Omit<MaterialItem, 'id' | 'created_at'>) => void;
  addAssignment: (item: Omit<AssignmentItem, 'id'>) => void;
  addAnnouncement: (item: Omit<AnnouncementItem, 'id' | 'published_at'>) => void;
  addResult: (item: Omit<ResultItem, 'id'>) => void;
  updateScheduleItem: (id: string, updated: Partial<ScheduleItem>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<Profile>(MOCK_USERS[8]); // Default: Student Hamza
  const [users] = useState<Profile[]>(MOCK_USERS);
  const [materials, setMaterials] = useState<MaterialItem[]>(MOCK_MATERIALS);
  const [assignments, setAssignments] = useState<AssignmentItem[]>(MOCK_ASSIGNMENTS);
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>(MOCK_ANNOUNCEMENTS);
  const [schedule, setSchedule] = useState<ScheduleItem[]>(MOCK_SCHEDULE);
  const [results, setResults] = useState<ResultItem[]>(MOCK_RESULTS);
  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(MOCK_ACTIVITY_LOGS);

  const setRole = (role: UserRole) => {
    let target = MOCK_USERS.find(u => u.role === role);
    if (!target) target = MOCK_USERS[0];
    setCurrentUser(target);
  };

  const addMaterial = (item: Omit<MaterialItem, 'id' | 'created_at'>) => {
    const newMaterial: MaterialItem = {
      ...item,
      id: `m_${Date.now()}`,
      created_at: new Date().toISOString().split('T')[0]
    };
    setMaterials(prev => [newMaterial, ...prev]);

    const log: ActivityLog = {
      id: `act_${Date.now()}`,
      actor_name: currentUser.full_name,
      actor_role: currentUser.role.toUpperCase(),
      action: 'Uploaded Material',
      details: `Uploaded ${newMaterial.title} for ${newMaterial.course_code}`,
      created_at: new Date().toLocaleString()
    };
    setActivityLogs(prev => [log, ...prev]);
  };

  const addAssignment = (item: Omit<AssignmentItem, 'id'>) => {
    const newAssign: AssignmentItem = {
      ...item,
      id: `as_${Date.now()}`
    };
    setAssignments(prev => [newAssign, ...prev]);

    const log: ActivityLog = {
      id: `act_${Date.now()}`,
      actor_name: currentUser.full_name,
      actor_role: currentUser.role.toUpperCase(),
      action: 'Created Assignment',
      details: `Published assignment ${newAssign.title} for ${newAssign.course_code}`,
      created_at: new Date().toLocaleString()
    };
    setActivityLogs(prev => [log, ...prev]);
  };

  const addAnnouncement = (item: Omit<AnnouncementItem, 'id' | 'published_at'>) => {
    const newAnnounce: AnnouncementItem = {
      ...item,
      id: `an_${Date.now()}`,
      published_at: new Date().toLocaleString()
    };
    setAnnouncements(prev => [newAnnounce, ...prev]);

    const log: ActivityLog = {
      id: `act_${Date.now()}`,
      actor_name: currentUser.full_name,
      actor_role: currentUser.role.toUpperCase(),
      action: 'Published Announcement',
      details: `Published notice: ${newAnnounce.title}`,
      created_at: new Date().toLocaleString()
    };
    setActivityLogs(prev => [log, ...prev]);
  };

  const addResult = (item: Omit<ResultItem, 'id'>) => {
    const newRes: ResultItem = {
      ...item,
      id: `r_${Date.now()}`
    };
    setResults(prev => [newRes, ...prev]);

    const log: ActivityLog = {
      id: `act_${Date.now()}`,
      actor_name: currentUser.full_name,
      actor_role: currentUser.role.toUpperCase(),
      action: 'Published Result',
      details: `Uploaded ${newRes.assessment_name} marks for ${newRes.student_name}`,
      created_at: new Date().toLocaleString()
    };
    setActivityLogs(prev => [log, ...prev]);
  };

  const updateScheduleItem = (id: string, updated: Partial<ScheduleItem>) => {
    setSchedule(prev => prev.map(s => s.id === id ? { ...s, ...updated } : s));

    const log: ActivityLog = {
      id: `act_${Date.now()}`,
      actor_name: currentUser.full_name,
      actor_role: currentUser.role.toUpperCase(),
      action: 'Updated Schedule',
      details: `Modified class schedule for item #${id}`,
      created_at: new Date().toLocaleString()
    };
    setActivityLogs(prev => [log, ...prev]);
  };

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        setRole,
        materials,
        assignments,
        announcements,
        schedule,
        results,
        activityLogs,
        users,
        addMaterial,
        addAssignment,
        addAnnouncement,
        addResult,
        updateScheduleItem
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
