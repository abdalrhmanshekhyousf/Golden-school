import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Calendar,
  BookOpen,
  CheckSquare,
  FileText,
  LogOut,
  GraduationCap,
  Award
} from 'lucide-react';

export default function Sidebar() {
  const location = useLocation();
 
  // التحقق من الدور بناءً على المسار الحالي
  const isTeacherRoute = location.pathname.startsWith('/teacher');
  const isStudentRoute = location.pathname.startsWith('/student');

  // قوائم الروابط الخاصة بالإدارة
  const adminMenuItems = [
    { name: 'لوحة التحكم', path: '/admin', icon: LayoutDashboard },
    { name: 'إدارة المستخدمين', path: '/usermangment', icon: Users },
    { name: 'الجداول المدرسية', path: '/schedules', icon: Calendar },
    { name: 'المقررات التعليمية', path: '/courses', icon: BookOpen },
  ];

  // قوائم الروابط الخاصة بالمدرس
  const teacherMenuItems = [
    { name: 'لوحة المعلم', path: '/teacher', icon: LayoutDashboard },
    { name: 'جدول حصصي', path: '/teacher/schedule', icon: Calendar },
    { name: 'الحضور والغياب', path: '/teacher/attendance', icon: CheckSquare },
    { name: 'الواجبات والدرجات', path: '/teacher/grades', icon: FileText },
  ];

  // قوائم الروابط الخاصة بالطالب
  const studentMenuItems = [
    { name: 'نظرة عامة', path: '/student', icon: LayoutDashboard },
    { name: 'جدولي الدراسي', path: '/student/schedule', icon: Calendar },
    { name: 'الواجبات والمهام', path: '/student/assignments', icon: FileText },
    { name: 'سجل العلامات', path: '/student/grades', icon: Award },
  ];

  const currentMenuItems = isStudentRoute
    ? studentMenuItems
    : isTeacherRoute
    ? teacherMenuItems
    : adminMenuItems;

  const getRoleTitle = () => {
    if (isStudentRoute) return 'بوابة الطالب';
    if (isTeacherRoute) return 'بوابة المعلم';
    return 'بوابة الإدارة';
  };

  return (
    <aside className="w-64 bg-gray-950 text-white min-h-screen p-6 flex flex-col justify-between hidden lg:flex border-l border-gray-900" dir="rtl">
      <div className="space-y-8">
       
        {/* الشعار واسم المنصة */}
        <div className="flex items-center gap-3 px-2">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <div>
            <span className="text-lg font-black tracking-wider bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent block">
              Golden School
            </span>
            <span className="text-[10px] text-gray-400 font-semibold block">
              {getRoleTitle()}
            </span>
          </div>
        </div>

        {/* قائمة التنقل الديناميكية */}
        <nav className="space-y-2">
          {currentMenuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl text-xs font-bold transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
                    : 'text-gray-400 hover:text-white hover:bg-gray-900/60'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* زر تسجيل الخروج في أسفل السايدبار */}
      <div className="pt-4 border-t border-gray-900">
        <Link
          to="/login"
          className="flex items-center gap-3 px-4 py-3.5 rounded-2xl text-xs font-bold text-red-400 hover:bg-red-500/10 transition-all"
        >
          <LogOut className="w-4 h-4" />
          <span>تسجيل الخروج</span>
        </Link>
      </div>
    </aside>
  );
}