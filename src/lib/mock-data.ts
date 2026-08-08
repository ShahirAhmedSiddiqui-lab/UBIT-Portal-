export type UserRole = 'student' | 'teacher' | 'cr';

export interface Profile {
  id: string;
  role: UserRole;
  full_name: string;
  email: string;
  student_number?: string;
  designation?: string;
  bio?: string;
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

// Full class roster of 45 students (starter set = 44 + primary student above)
const STUDENT_ROSTER = [
  'Bilal Hussain', 'Fatima Zahra', 'Zaid Siddiqui', 'Mariam Omer', 'Usman Ghani',
  'Hira Baig', 'Ali Raza', 'Sana Javed', 'Omar Farooq', 'Khadija Bano',
  'Rehan Akhtar', 'Iqra Naeem', 'Danish Khan', 'Areeba Anjum', 'Salman Yousuf',
  'Nimra Tariq', 'Fahad Mustafa', 'Yusra Kamal', 'Talha Imran', 'Madiha Raza',
  'Abbas Hassan', 'Zara Qureshi', 'Noman Waseem', 'Rubina Aslam', 'Hamza Iqbal',
  'Laiba Usmani', 'Tayyab Riaz', 'Seema Gul', 'Muneeb Anwar', 'Anmol Sahib',
  'Faizan Durrani', 'Manahil Kafeel', 'Shahmir Ali', 'Eman Khalid', 'Hassan Jaffri',
  'Maha Zubair', 'Waqas Younis', 'Rameen Shaikh', 'Ahsan Rauf', 'Bushra Imtiaz',
  'Saad Munawar', 'Dua Zehra', 'Zeeshan Hyder', 'Aliza Farooq'
];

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
  {
    id: 't1', role: 'teacher', full_name: 'Dr. Nadeem Mahmood', email: 'nadeem@ubit.uok.edu.pk', designation: 'Professor & Chairman', is_active: true,
    bio: 'Professor and Chairman of the Department of Computer Science. Research interests include distributed systems, operating systems and high-performance computing.'
  },
  {
    id: 't2', role: 'teacher', full_name: 'Dr. Humera Tariq', email: 'humera@ubit.uok.edu.pk', designation: 'Associate Professor', is_active: true,
    bio: 'Associate Professor with research focus on database systems, data mining and information retrieval. Teaches advanced database architecture.'
  },
  {
    id: 't3', role: 'teacher', full_name: 'Prof. Muhammad Sadiq', email: 'sadiq@ubit.uok.edu.pk', designation: 'Assistant Professor', is_active: true,
    bio: 'Assistant Professor with 12+ years of industry experience in web engineering. Leads the web application engineering track.'
  },
  {
    id: 't4', role: 'teacher', full_name: 'Dr. Asim Ali', email: 'asim@ubit.uok.edu.pk', designation: 'Assistant Professor', is_active: true,
    bio: 'Assistant Professor specializing in software architecture, quality assurance and design patterns.'
  },
  {
    id: 't5', role: 'teacher', full_name: 'Dr. Farheen Ahmed', email: 'farheen@ubit.uok.edu.pk', designation: 'Assistant Professor', is_active: true,
    bio: 'Assistant Professor with research interests in artificial intelligence, machine learning and natural language processing.'
  },
  {
    id: 't6', role: 'teacher', full_name: 'Engr. Syed Faisal', email: 'faisal@ubit.uok.edu.pk', designation: 'Lecturer', is_active: true,
    bio: 'Lecturer in the department. Teaches programming fundamentals, data structures and computer networks.'
  },
  {
    id: 't7', role: 'teacher', full_name: 'Ms. Zainab Siddiqui', email: 'zainab@ubit.uok.edu.pk', designation: 'Lecturer', is_active: true,
    bio: 'Lecturer guiding students in software engineering projects and final year capstone work.'
  },

  // Student Accounts (45)
  { id: 's1', role: 'student', full_name: 'Hamza Malik', email: 'student@ubit.uok.edu.pk', student_number: 'B21110006045', semester: 'BS CS 6th', section: 'A', is_active: true },
  ...STUDENT_ROSTER.map((name, i) => ({
    id: `s${i + 2}`,
    role: 'student' as UserRole,
    full_name: name,
    email: `${name.toLowerCase().replace(/[^a-z]+/g, '.').replace(/^\.|\.$/g, '')}@ubit.uok.edu.pk`,
    student_number: `B211100060${String(i + 3).padStart(2, '0')}`,
    semester: 'BS CS 6th',
    section: 'A',
    is_active: true
  }))
];

export const MOCK_SCHEDULE: ScheduleItem[] = [
  { id: 'sc1', course_code: 'CS-501', course_name: 'Advanced Operating Systems', teacher_name: 'Dr. Nadeem Mahmood', day_of_week: 1, day_name: 'Monday', start_time: '09:00 AM', end_time: '10:30 AM', room: 'Lab 302 (UBIT Main)' },
  { id: 'sc2', course_code: 'CS-503', course_name: 'Database Systems & Architecture', teacher_name: 'Dr. Humera Tariq', day_of_week: 1, day_name: 'Monday', start_time: '11:00 AM', end_time: '12:30 PM', room: 'Lecture Hall 101' },
  { id: 'sc3', course_code: 'CS-505', course_name: 'Web Application Engineering', teacher_name: 'Prof. Muhammad Sadiq', day_of_week: 2, day_name: 'Tuesday', start_time: '09:00 AM', end_time: '10:30 AM', room: 'Software Lab 2' },
  { id: 'sc4', course_code: 'CS-507', course_name: 'Software Architecture & Design', teacher_name: 'Dr. Asim Ali', day_of_week: 3, day_name: 'Wednesday', start_time: '10:00 AM', end_time: '11:30 AM', room: 'Lecture Hall 104' },
  { id: 'sc5', course_code: 'CS-509', course_name: 'Artificial Intelligence', teacher_name: 'Dr. Farheen Ahmed', day_of_week: 4, day_name: 'Thursday', start_time: '08:30 AM', end_time: '10:00 AM', room: 'AI & Data Lab' },
  { id: 'sc6', course_code: 'CS-501', course_name: 'Advanced Operating Systems', teacher_name: 'Dr. Nadeem Mahmood', day_of_week: 3, day_name: 'Wednesday', start_time: '02:00 PM', end_time: '03:30 PM', room: 'Lab 302 (UBIT Main)' },
  { id: 'sc7', course_code: 'CS-503', course_name: 'Database Systems & Architecture', teacher_name: 'Dr. Humera Tariq', day_of_week: 4, day_name: 'Thursday', start_time: '11:00 AM', end_time: '12:30 PM', room: 'Lecture Hall 101' },
  { id: 'sc8', course_code: 'CS-505', course_name: 'Web Application Engineering', teacher_name: 'Prof. Muhammad Sadiq', day_of_week: 5, day_name: 'Friday', start_time: '09:00 AM', end_time: '10:30 AM', room: 'Software Lab 2' },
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
  },
  {
    id: 'an3',
    title: 'Software Engineering Workshop — Git & CI/CD',
    content: 'Hands-on workshop covering version control, pull request workflows, and continuous deployment pipelines. Bring your laptops; attendance will be recorded.',
    author_name: 'Shaheer Ahmed (CR)',
    author_role: 'CR',
    is_pinned: false,
    is_published: true,
    published_at: '2026-08-03 12:00 PM'
  },
  {
    id: 'an4',
    title: 'Final Year Project Orientation — Fall 2026',
    content: 'Orientation session for FYP groups. Course mapping and supervisor allocation details will be announced by the department office.',
    author_name: 'Dr. Nadeem Mahmood',
    author_role: 'Teacher',
    is_pinned: false,
    is_published: false,
    published_at: '2026-08-01 09:30 AM'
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
  },
  {
    id: 'm4',
    course_id: 'c4',
    course_code: 'CS-507',
    course_name: 'Software Architecture & Design',
    uploaded_by: 't4',
    teacher_name: 'Dr. Asim Ali',
    title: 'Design Patterns Cheat Sheet',
    description: 'Concise reference for creational, structural and behavioral design patterns with UML examples.',
    file_name: 'Design_Patterns_Cheat_Sheet.pdf',
    file_size: '1.2 MB',
    file_type: 'PDF Document',
    created_at: '2026-07-30',
    is_published: true
  },
  {
    id: 'm5',
    course_id: 'c5',
    course_code: 'CS-509',
    course_name: 'Artificial Intelligence',
    uploaded_by: 't5',
    teacher_name: 'Dr. Farheen Ahmed',
    title: 'Lecture 04 — Search Algorithms in Depth',
    description: 'Uninformed vs informed search strategies, heuristics, and constraint satisfaction problems.',
    file_name: 'AI_Lec4_Search_Algorithms.pptx',
    file_size: '6.8 MB',
    file_type: 'PowerPoint Presentation',
    created_at: '2026-07-28',
    is_published: true
  },
  {
    id: 'm6',
    course_id: 'c2',
    course_code: 'CS-503',
    course_name: 'Database Systems & Architecture',
    uploaded_by: 't2',
    teacher_name: 'Dr. Humera Tariq',
    title: 'Lab 04 — Normalization Practice Set',
    description: 'Practice problems for normalization up to BCNF with sample schemas and expected solutions.',
    file_name: 'DBS_Lab4_Normalization.pdf',
    file_size: '0.9 MB',
    file_type: 'PDF Document',
    created_at: '2026-07-25',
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
  },
  {
    id: 'as3',
    course_id: 'c1',
    course_code: 'CS-501',
    course_name: 'Advanced Operating Systems',
    created_by: 't1',
    teacher_name: 'Dr. Nadeem Mahmood',
    title: 'Assignment 1 — CPU Scheduling Simulator',
    description: 'Implement a simulator for FCFS, SJF, Round Robin and Priority scheduling. Compare turnaround and waiting times.',
    deadline: '2026-08-10 11:59 PM',
    attachment_name: 'AOS_Assignment1_Scheduling.pdf',
    is_published: true
  },
  {
    id: 'as4',
    course_id: 'c5',
    course_code: 'CS-509',
    course_name: 'Artificial Intelligence',
    created_by: 't5',
    teacher_name: 'Dr. Farheen Ahmed',
    title: 'Extra Credit — Constraint Satisfaction Puzzles',
    description: 'Optional challenge problems: N-Queens with backtracking, Sudoku solver, and map coloring. Awarded bonus marks.',
    deadline: '2026-08-30 11:59 PM',
    is_published: false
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
  },
  {
    id: 'r4',
    student_id: 's1',
    student_name: 'Hamza Malik',
    student_number: 'B21110006045',
    course_id: 'c2',
    course_code: 'CS-503',
    course_name: 'Database Systems & Architecture',
    assessment_name: 'Midterm Exam',
    marks: 24,
    max_marks: 30,
    grade: 'B+',
    semester: 'BS CS 6th',
    is_published: true
  },
  {
    id: 'r5',
    student_id: 's1',
    student_name: 'Hamza Malik',
    student_number: 'B21110006045',
    course_id: 'c5',
    course_code: 'CS-509',
    course_name: 'Artificial Intelligence',
    assessment_name: 'Quiz 1',
    marks: 8,
    max_marks: 10,
    grade: 'B+',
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
