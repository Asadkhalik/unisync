import type { LucideIcon } from 'lucide-react';
import {
  LayoutDashboard,
  CalendarDays,
  CalendarPlus,
  PlayCircle,
  NotebookText,
  NotebookPen,
  ClipboardCheck,
  FileText,
  MessagesSquare,
  UserCheck,
  TrendingUp,
  Video,
  Library,
  ShieldAlert,
  ChartColumn,
  Building2,
  BookOpen,
  Users,
  GraduationCap,
  Upload,
  ShieldCheck,
  Settings2,
} from 'lucide-react';

export type Role = 'student' | 'teacher' | 'admin';

export interface NavItem {
  label: string;
  /** Relative to the portal base path; '' is the dashboard. */
  path: string;
  icon: LucideIcon;
  /** Build step that delivers this screen (shown on placeholders until then). */
  step: number;
  /** What the screen will show, used for its empty/placeholder state. */
  description: string;
}

export interface PortalUser {
  name: string;
  initials: string;
  email: string;
  /** Second line under the name, e.g. reg no + section. */
  detail: string;
}

export interface PortalConfig {
  role: Role;
  label: string;
  basePath: `/${Role}`;
  /** Demo identity until real sign-in arrives in Step 3. */
  user: PortalUser;
  nav: NavItem[];
}

export const PORTALS: Record<Role, PortalConfig> = {
  student: {
    role: 'student',
    label: 'Student',
    basePath: '/student',
    user: {
      name: 'Ayesha Siddiqui',
      initials: 'AS',
      email: 'fa22-bse-041@students.cuisahiwal.edu.pk',
      detail: 'FA22-BSE-041 · BSE-5A',
    },
    nav: [
      {
        label: 'Dashboard',
        path: '',
        icon: LayoutDashboard,
        step: 5,
        description: "Today's classes with a Join button, upcoming quizzes and due assignments.",
      },
      {
        label: 'Timetable',
        path: 'timetable',
        icon: CalendarDays,
        step: 5,
        description: 'Your weekly schedule for every section you are enrolled in, in PKT.',
      },
      {
        label: 'Recordings',
        path: 'recordings',
        icon: PlayCircle,
        step: 7,
        description:
          'Recordings of every class you are enrolled in, ready about 10 minutes after class ends.',
      },
      {
        label: 'Lecture notes',
        path: 'notes',
        icon: NotebookText,
        step: 10,
        description: 'Slide-by-slide notes, published by your teacher after each class.',
      },
      {
        label: 'Quizzes',
        path: 'quizzes',
        icon: ClipboardCheck,
        step: 9,
        description: 'Upcoming and past quizzes, with your marks once graded.',
      },
      {
        label: 'Assignments',
        path: 'assignments',
        icon: FileText,
        step: 14,
        description: 'Assignments with due dates, your submissions and feedback.',
      },
      {
        label: 'AI tutor',
        path: 'tutor',
        icon: MessagesSquare,
        step: 13,
        description: 'Ask questions about your course material, in English or Urdu, with sources.',
      },
      {
        label: 'Attendance',
        path: 'attendance',
        icon: UserCheck,
        step: 8,
        description: 'Your attendance per course, class by class, with minutes attended.',
      },
      {
        label: 'Progress',
        path: 'progress',
        icon: TrendingUp,
        step: 15,
        description: 'Marks over time and your weak topics, with notes to revise them.',
      },
    ],
  },
  teacher: {
    role: 'teacher',
    label: 'Teacher',
    basePath: '/teacher',
    user: {
      name: 'Dr. Farhan Aslam',
      initials: 'FA',
      email: 'farhan.aslam@cuisahiwal.edu.pk',
      detail: 'Assistant Professor · Computer Science',
    },
    nav: [
      {
        label: 'Dashboard',
        path: '',
        icon: LayoutDashboard,
        step: 5,
        description:
          "Today's classes with a Start button, notes waiting for review and attendance to confirm.",
      },
      {
        label: 'Schedule',
        path: 'schedule',
        icon: CalendarPlus,
        step: 5,
        description: 'Schedule one-time or weekly classes for your sections, with clash detection.',
      },
      {
        label: 'Classes',
        path: 'classes',
        icon: Video,
        step: 6,
        description: 'Live and past classes for your sections, with recordings and held status.',
      },
      {
        label: 'Attendance',
        path: 'attendance',
        icon: UserCheck,
        step: 8,
        description: 'Attendance calculated after every class. Review, confirm and export it.',
      },
      {
        label: 'Notes review',
        path: 'notes',
        icon: NotebookPen,
        step: 10,
        description:
          'AI-drafted lecture notes waiting for your review before students can see them.',
      },
      {
        label: 'Question bank',
        path: 'questions',
        icon: Library,
        step: 9,
        description: 'Your MCQ, true/false and short-answer questions, tagged by topic.',
      },
      {
        label: 'Quizzes',
        path: 'quizzes',
        icon: ClipboardCheck,
        step: 9,
        description: 'Build, schedule and grade quizzes, with optional proctoring.',
      },
      {
        label: 'Assignments',
        path: 'assignments',
        icon: FileText,
        step: 14,
        description: 'Assignments with due dates, rubrics, late penalties and grading.',
      },
      {
        label: 'Proctoring reports',
        path: 'proctoring',
        icon: ShieldAlert,
        step: 12,
        description: 'Flagged quiz attempts with event timelines, for your final decision.',
      },
      {
        label: 'Analytics',
        path: 'analytics',
        icon: ChartColumn,
        step: 15,
        description: 'Section attendance, quiz results and flagged attempts.',
      },
    ],
  },
  admin: {
    role: 'admin',
    label: 'Admin',
    basePath: '/admin',
    user: {
      name: 'Saima Rehman',
      initials: 'SR',
      email: 'saima.rehman@cuisahiwal.edu.pk',
      detail: 'Academic Coordinator',
    },
    nav: [
      {
        label: 'Dashboard',
        path: '',
        icon: LayoutDashboard,
        step: 7,
        description: 'Classes held today, compliance alerts and attendance by department.',
      },
      {
        label: 'Departments',
        path: 'departments',
        icon: Building2,
        step: 4,
        description: 'Departments and semesters.',
      },
      {
        label: 'Courses and sections',
        path: 'courses',
        icon: BookOpen,
        step: 4,
        description: 'Courses, their sections and the teachers assigned to them.',
      },
      {
        label: 'Teachers',
        path: 'teachers',
        icon: Users,
        step: 4,
        description: 'Teacher accounts and their section assignments.',
      },
      {
        label: 'Students',
        path: 'students',
        icon: GraduationCap,
        step: 4,
        description: 'Student accounts and their enrollments.',
      },
      {
        label: 'Bulk import',
        path: 'import',
        icon: Upload,
        step: 4,
        description:
          'Import teachers, students and enrollments from CSV or Excel, with a preview before saving.',
      },
      {
        label: 'Class compliance',
        path: 'compliance',
        icon: ShieldCheck,
        step: 7,
        description: 'Which classes were held, short, not held or missing a recording.',
      },
      {
        label: 'Reports',
        path: 'reports',
        icon: ChartColumn,
        step: 15,
        description: 'University-level reports, exportable to PDF and Excel.',
      },
      {
        label: 'Settings',
        path: 'settings',
        icon: Settings2,
        step: 4,
        description: 'Attendance, proctoring and class thresholds, editable by the Admin.',
      },
    ],
  },
};

export const ROLES: Role[] = ['student', 'teacher', 'admin'];

/** Full URL path for a nav item, e.g. ('teacher', 'schedule') → '/teacher/schedule'. */
export function navHref(role: Role, path: string): string {
  return path ? `${PORTALS[role].basePath}/${path}` : PORTALS[role].basePath;
}
