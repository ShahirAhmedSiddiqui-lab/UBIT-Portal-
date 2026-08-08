export type UserRole = 'student' | 'teacher' | 'cr';

export interface Profile {
  id: string;
  role: UserRole;
  full_name: string;
  email: string;
  student_number?: string;
  designation?: string;
  semester?: string;
  section?: string;
  avatar_url?: string;
  is_active: boolean;
}

export interface Course {
  id: string;
  code: string;
  name: string;
  semester: string;
  teacher_name: string;
  teacher_id: string;
}

export interface ResultItem {
  id: string;
  student_id: string;
  student_name: string;
  student_number: string;
  course_id: string;
  course_code: string;
  course_name: string;
  assessment_name: string;
  marks: number;
  max_marks: number;
  grade: string;
  semester: string;
  is_published: boolean;
}

export interface MaterialItem {
  id: string;
  course_id: string;
  course_code: string;
  course_name: string;
  uploaded_by: string;
  teacher_name: string;
  title: string;
  description: string;
  file_name: string;
  file_size: string;
  file_type: string;
  created_at: string;
  is_published: boolean;
}

export interface AssignmentItem {
  id: string;
  course_id: string;
  course_code: string;
  course_name: string;
  created_by: string;
  teacher_name: string;
  title: string;
  description: string;
  deadline: string;
  attachment_name?: string;
  is_published: boolean;
}

export interface AnnouncementItem {
  id: string;
  title: string;
  content: string;
  author_name: string;
  author_role: string;
  is_pinned: boolean;
  is_published: boolean;
  published_at: string;
  attachment_name?: string;
}

export interface ScheduleItem {
  id: string;
  course_code: string;
  course_name: string;
  teacher_name: string;
  day_of_week: number; // 1 = Mon, 2 = Tue, etc.
  day_name: string;
  start_time: string;
  end_time: string;
  room: string;
  notes?: string;
}

export interface ActivityLog {
  id: string;
  actor_name: string;
  actor_role: string;
  action: string;
  details: string;
  created_at: string;
}

// ----------------------------------------------------
// Mock Data Sets
// ----------------------------------------------------

export const MOCK_COURSES: Course[] = [
  { id: 'c1', code: 'CS-501', name: 'Advanced Operating Systems', semester: 'Semester 6', teacher_name: 'Dr. Nadeem Mahmood', teacher_id: 't1' },
  { id: 'c2', code: 'CS-503', name: 'Database Systems & Architecture', semester: 'Semester 6', teacher_name: 'Dr. Humera Tariq', teacher_id: 't2' },
  { id: 'c3', code: 'CS-505', name: 'Web Application Engineering', semester: 'Semester 6', teacher_name: 'Prof. Muhammad Sadiq', teacher_id: 't3' },
  { id: 'c4', code: 'CS-507', name: 'Software Architecture & Design', semester: 'Semester 6', teacher_name: 'Dr. Asim Ali', teacher_id: 't4' },
  { id: 'c5', code: 'CS-509', name: 'Artificial Intelligence', semester: 'Semester 6', teacher_name: 'Dr. Farheen Ahmed', teacher_id: 't5' },
];

export const MOCK_USERS: Profile[] = [
  // CR Accounts (2)
  { id: 'cr1', role: 'cr', full_name: 'Shaheer Ahmed (CR)', email: 'cr1@ubit.uok.edu.pk', student_number: 'B21110006001', semester: 'BS CS 6th', section: 'A', is_active: true },
  { id: 'cr2', role: 'cr', full_name: 'Ayesha Khan (CR)', email: 'cr2@ubit.uok.edu.pk', student_number: 'B21110006002', semester: 'BS CS 6th', section: 'A', is_active: true },

  // Teacher Accounts (7)
  { id: 't1', role: 'teacher', full_name: 'Dr. Nadeem Mahmood', email: 'nadeem@ubit.uok.edu.pk', designation: 'Professor & Chairman', is_active: true },
  { id: 't2', role: 'teacher', full_name: 'Dr. Humera Tariq', email: 'humera@ubit.uok.edu.pk', designation: 'Associate Professor', is_active: true },
  { id: 't3', role: 'teacher', full_name: 'Prof. Muhammad Sadiq', email: 'sadiq@ubit.uok.edu.pk', designation: 'Assistant Professor', is_active: true },
  { id: 't4', role: 'teacher', full_name: 'Dr. Asim Ali', email: 'asim@ubit.uok.edu.pk', designation: 'Assistant Professor', is_active: true },
  { id: 't5', role: 'teacher', full_name: 'Dr. Farheen Ahmed', email: 'farheen@ubit.uok.edu.pk', designation: 'Assistant Professor', is_active: true },
  { id: 't6', role: 'teacher', full_name: 'Engr. Syed Faisal', email: 'faisal@ubit.uok.edu.pk', designation: 'Lecturer', is_active: true },
  { id: 't7', role: 'teacher', full_name: 'Ms. Zainab Siddiqui', email: 'zainab@ubit.uok.edu.pk', designation: 'Lecturer', is_active: true },

  // Primary Student Account
  { id: 's1', role: 'student', full_name: 'Hamza Malik', email: 'student@ubit.uok.edu.pk', student_number: 'B21110006045', semester: 'BS CS 6th', section: 'A', is_active: true },

  // Representative subset of 45 students
  { id: 's2', role: 'student', full_name: 'Bilal Hussain', email: 'bilal@ubit.uok.edu.pk', student_number: 'B21110006003', semester: 'BS CS 6th', section: 'A', is_active: true },
  { id: 's3', role: 'student', full_name: 'Fatima Fatima', email: 'fatima@ubit.uok.edu.pk', student_number: 'B21110006004', semester: 'BS CS 6th', section: 'A', is_active: true },
  { id: 's4', role: 'student', full_name: 'Zaid Siddiqui', email: 'zaid@ubit.uok.edu.pk', student_number: 'B21110006005', semester: 'BS CS 6th', section: 'A', is_active: true },
  { id: 's5', role: 'student', full_name: 'Mariam Omer', email: 'mariam@ubit.uok.edu.pk', student_number: 'B21110006006', semester: 'BS CS 6th', section: 'A', is_active: true },
];

export const MOCK_SCHEDULE: ScheduleItem[] = [
  { id: 'sc1', course_code: 'CS-501', course_name: 'Advanced Operating Systems', teacher_name: 'Dr. Nadeem Mahmood', day_of_week: 1, day_name: 'Monday', start_time: '09:00 AM', end_time: '10:30 AM', room: 'Lab 302 (UBIT Main)' },
  { id: 'sc2', course_code: 'CS-503', course_name: 'Database Systems & Architecture', teacher_name: 'Dr. Humera Tariq', day_of_week: 1, day_name: 'Monday', start_time: '11:00 AM', end_time: '12:30 PM', room: 'Lecture Hall 101' },
  { id: 'sc3', course_code: 'CS-505', course_name: 'Web Application Engineering', teacher_name: 'Prof. Muhammad Sadiq', day_of_week: 2, day_name: 'Tuesday', start_time: '09:00 AM', end_time: '10:30 AM', room: 'Software Lab 2' },
  { id: 'sc4', course_code: 'CS-507', course_name: 'Software Architecture & Design', teacher_name: 'Dr. Asim Ali', day_of_week: 3, day_name: 'Wednesday', start_time: '10:00 AM', end_time: '11:30 AM', room: 'Lecture Hall 104' },
  { id: 'sc5', course_code: 'CS-509', course_name: 'Artificial Intelligence', teacher_name: 'Dr. Farheen Ahmed', day_of_week: 4, day_name: 'Thursday', start_time: '08:30 AM', end_time: '10:00 AM', room: 'AI & Data Lab' },
];

export const MOCK_ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'an1',
    title: 'Midterm Examination Schedule Released — Spring 2026',
    content: 'The official Midterm examination date sheet for BS CS 6th Semester has been published. Exams begin next Monday at 09:00 AM in Room 101 and Main Auditorium.',
    author_name: 'Shaheer Ahmed (CR)',
    author_role: 'CR',
    is_pinned: true,
    is_published: true,
    published_at: '2026-08-07 10:00 AM',
    attachment_name: 'BSCS_6th_Midterm_Datesheet.pdf'
  },
  {
    id: 'an2',
    title: 'Guest Lecture on Cloud Native & Kubernetes',
    content: 'All BS CS students are invited to a special guest session by Google Developer Student Club on Saturday at 11:00 AM in UBIT Auditorium.',
    author_name: 'Ayesha Khan (CR)',
    author_role: 'CR',
    is_pinned: false,
    is_published: true,
    published_at: '2026-08-05 02:15 PM'
  }
];

export const MOCK_MATERIALS: MaterialItem[] = [
  {
    id: 'm1',
    course_id: 'c1',
    course_code: 'CS-501',
    course_name: 'Advanced Operating Systems',
    uploaded_by: 't1',
    teacher_name: 'Dr. Nadeem Mahmood',
    title: 'Lecture 06 — Process Synchronization & Semaphores',
    description: 'Detailed slides covering Peterson Solution, Mutex Locks, and Classic Synchronization problems.',
    file_name: 'AOS_Lec6_Synchronization.pdf',
    file_size: '4.2 MB',
    file_type: 'PDF Document',
    created_at: '2026-08-06',
    is_published: true
  },
  {
    id: 'm2',
    course_id: 'c2',
    course_code: 'CS-503',
    course_name: 'Database Systems & Architecture',
    uploaded_by: 't2',
    teacher_name: 'Dr. Humera Tariq',
    title: 'Query Optimization & B+ Tree Indexing',
    description: 'Handouts on physical database design, B+ Tree indexing structures, and cost estimation.',
    file_name: 'DBS_Indexing_Optimization.pdf',
    file_size: '2.8 MB',
    file_type: 'PDF Document',
    created_at: '2026-08-04',
    is_published: true
  },
  {
    id: 'm3',
    course_id: 'c3',
    course_code: 'CS-505',
    course_name: 'Web Application Engineering',
    uploaded_by: 't3',
    teacher_name: 'Prof. Muhammad Sadiq',
    title: 'Next.js App Router & Server Actions Lab Guide',
    description: 'Step-by-step code walkthrough for building fullstack React applications using Server Components.',
    file_name: 'NextJS_App_Router_Lab.pdf',
    file_size: '1.9 MB',
    file_type: 'PDF Document',
    created_at: '2026-08-02',
    is_published: true
  }
];

export const MOCK_ASSIGNMENTS: AssignmentItem[] = [
  {
    id: 'as1',
    course_id: 'c2',
    course_code: 'CS-503',
    course_name: 'Database Systems & Architecture',
    created_by: 't2',
    teacher_name: 'Dr. Humera Tariq',
    title: 'Assignment 2 — Complex SQL Queries & Stored Procedures',
    description: 'Implement complex aggregations, window functions, and Row Level Security policies as described in the attachment.',
    deadline: '2026-08-15 11:59 PM',
    attachment_name: 'CS503_Assignment_2.pdf',
    is_published: true
  },
  {
    id: 'as2',
    course_id: 'c5',
    course_code: 'CS-509',
    course_name: 'Artificial Intelligence',
    created_by: 't5',
    teacher_name: 'Dr. Farheen Ahmed',
    title: 'Project Milestone 1 — A* Search & Minimax Implementation',
    description: 'Submit your Python codebase along with benchmark metrics comparing A* heuristic search vs Dijkstra.',
    deadline: '2026-08-20 05:00 PM',
    attachment_name: 'AI_Project_Milestone1.pdf',
    is_published: true
  }
];

export const MOCK_RESULTS: ResultItem[] = [
  {
    id: 'r1',
    student_id: 's1',
    student_name: 'Hamza Malik',
    student_number: 'B21110006045',
    course_id: 'c1',
    course_code: 'CS-501',
    course_name: 'Advanced Operating Systems',
    assessment_name: 'Midterm Exam',
    marks: 26,
    max_marks: 30,
    grade: 'A',
    semester: 'BS CS 6th',
    is_published: true
  },
  {
    id: 'r2',
    student_id: 's1',
    student_name: 'Hamza Malik',
    student_number: 'B21110006045',
    course_id: 'c2',
    course_code: 'CS-503',
    course_name: 'Database Systems & Architecture',
    assessment_name: 'Quiz 1 & Lab Task',
    marks: 9,
    max_marks: 10,
    grade: 'A+',
    semester: 'BS CS 6th',
    is_published: true
  },
  {
    id: 'r3',
    student_id: 's1',
    student_name: 'Hamza Malik',
    student_number: 'B21110006045',
    course_id: 'c3',
    course_code: 'CS-505',
    course_name: 'Web Application Engineering',
    assessment_name: 'Assignment 1',
    marks: 18,
    max_marks: 20,
    grade: 'A',
    semester: 'BS CS 6th',
    is_published: true
  }
];

export const MOCK_ACTIVITY_LOGS: ActivityLog[] = [
  { id: 'act1', actor_name: 'Shaheer Ahmed (CR)', actor_role: 'CR', action: 'Published Announcement', details: 'Published Midterm Examination Schedule', created_at: '2026-08-07 10:00 AM' },
  { id: 'act2', actor_name: 'Dr. Nadeem Mahmood', actor_role: 'Teacher', action: 'Uploaded Material', details: 'Uploaded AOS_Lec6_Synchronization.pdf', created_at: '2026-08-06 04:30 PM' },
  { id: 'act3', actor_name: 'Dr. Humera Tariq', actor_role: 'Teacher', action: 'Published Results', details: 'Updated Quiz 1 results for CS-503', created_at: '2026-08-04 11:20 AM' },
  { id: 'act4', actor_name: 'Ayesha Khan (CR)', actor_role: 'CR', action: 'Updated Schedule', details: 'Rescheduled Web Engineering Lab to Software Lab 2', created_at: '2026-08-03 01:15 PM' },
];
