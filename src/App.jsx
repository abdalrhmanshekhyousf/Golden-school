import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import InstallPrompt from './components/InstallPrompt';
import SplashScreen from './components/SplashScreen';
import Login from './features/auth/Login';
import { t } from './i18n';

// كل صفحة تُحمَّل عند الحاجة فقط (حجم تحميل أولي أصغر)
const SuperAdmin = lazy(() => import('./features/superadmin/SuperAdmin'));
const AdminDashboard = lazy(() => import('./features/admin/Admin'));
const UsersManagement = lazy(() => import('./features/admin/Usermangment'));
const Schedules = lazy(() => import('./features/admin/Schedules'));
const CoursesDashboard = lazy(() => import('./features/admin/Courses'));
const TeacherDashboard = lazy(() => import('./features/teacher/TeacherDashboard'));
const TeacherSchedule = lazy(() => import('./features/teacher/TeacherSchedule'));
const TeacherAttendance = lazy(() => import('./features/teacher/TeacherAttendance'));
const TeacherGrades = lazy(() => import('./features/teacher/TeacherGrades'));
const StudentDashboard = lazy(() => import('./features/student/StudentDashboard'));
const StudentTimetable = lazy(() => import('./features/student/StudentTimeTable'));
const StudentAssignments = lazy(() => import('./features/student/StudentAssignments'));
const StudentGrades = lazy(() => import('./features/student/StudentGrades'));

const guard = (roles, element) => <ProtectedRoute roles={roles}>{t(element)}</ProtectedRoute>;
const SUPER = ['superadmin'];
const ADMIN = ['admin'];
const TEACHER = ['teacher'];
const STUDENT = ['student'];

export default function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<SplashScreen />}>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<Login />} />

          {/* المدير العام للمنصة */}
          <Route path="/super-admin" element={guard(SUPER, <SuperAdmin />)} />

          {/* مدير المدرسة */}
          <Route path="/admin" element={guard(ADMIN, <AdminDashboard />)} />
          <Route path="/usermangment" element={guard(ADMIN, <UsersManagement />)} />
          <Route path="/schedules" element={guard(ADMIN, <Schedules />)} />
          <Route path="/courses" element={guard(ADMIN, <CoursesDashboard />)} />

          {/* المدرس */}
          <Route path="/teacher" element={guard(TEACHER, <TeacherDashboard />)} />
          <Route path="/teacher/schedule" element={guard(TEACHER, <TeacherSchedule />)} />
          <Route path="/teacher/attendance" element={guard(TEACHER, <TeacherAttendance />)} />
          <Route path="/teacher/grades" element={guard(TEACHER, <TeacherGrades />)} />

          {/* الطالب */}
          <Route path="/student" element={guard(STUDENT, <StudentDashboard />)} />
          <Route path="/student/schedule" element={guard(STUDENT, <StudentTimetable />)} />
          <Route path="/student/assignments" element={guard(STUDENT, <StudentAssignments />)} />
          <Route path="/student/grades" element={guard(STUDENT, <StudentGrades />)} />

          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Suspense>
      <InstallPrompt />
    </BrowserRouter>
  );
}
