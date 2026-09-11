import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, BrowserRouter } from 'react-router-dom';

// 1. استيراد صفحات المصادقة (Auth)
import Login from './features/auth/Login';
import Schedules from './features/admin/Schedules';
// 2. استيراد لوحات التحكم (Dashboards)
// (قم بإلغاء التعليق واستبدال المسارات لاحقاً عند إنشاء الملفات الحقيقية)
 import AdminDashboard from './features/admin/Admin';
 import UsersManagement from './features/admin/Usermangment';
import CoursesDashboard from './features/admin/Courses';
import TeacherDashboard from './features/teacher/TeacherDashboard';
import TeacherSchedule from './features/teacher/TeacherSchedule';
import TeacherAttendance from './features/teacher/TeacherAttendance';
import TeacherGrades from './features/teacher/TeacherGrades';
import StudentDashboard from './features/student/StudentDashboard';
import StudentTimetable from './features/student/StudentTimeTable';
import StudentAssignments from './features/student/StudentAssignments';
import StudentGrades from './features/student/StudentGrades';
// import TeacherDashboard from './features/teacher/TeacherDashboard';
// import StudentDashboard from './features/student/StudentDashboard';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* التوجيه التلقائي من الصفحة الرئيسية إلى صفحة تسجيل الدخول */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />

        {/* مسارات لوحات التحكم الخاصة بالمنصة */}
        <Route
          path='/admin' element={<AdminDashboard/>}/>
          <Route path='/usermangment' element={<UsersManagement/>}/>
          <Route path='/Schedules' element={<Schedules/>}
        />
        <Route path='/courses' element={<CoursesDashboard/>}
        />
        <Route path='/teacher' element={<TeacherDashboard/>}
        />
         <Route path='/teacher/schedule' element={<TeacherSchedule/>}
        />
        <Route path='/teacher/attendance' element={<TeacherAttendance/>}/>
        <Route path='/teacher/grades' element={<TeacherGrades/>}/>
       <Route path='/student' element={<StudentDashboard/>}/>
       <Route path='/student/schedule' element={<StudentTimetable/>}/>
       <Route path='/student/assignments' element={<StudentAssignments/>}/>
        <Route path='/student/grades' element={<StudentGrades/>}
        />
        <Route
          path="*"
          element={<Navigate to="/Login" replace/>}
        />
       
        

        {/* إعادة توجيه أي مسار غير معروف إلى صفحة تسجيل الدخول */}
       
      </Routes>
    </BrowserRouter>
  );
}