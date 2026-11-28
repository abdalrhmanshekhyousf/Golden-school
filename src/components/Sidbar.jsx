import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import AnimatedLogo from './AnimatedLogo';
import {
  LayoutDashboard,
  Users,
  Calendar,
  BookOpen,
  CheckSquare,
  FileText,
  LogOut,
  Award
} from 'lucide-react';
import { t, dir } from '../i18n';

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, school, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };
 
  // التحقق من الدور بناءً على المسار الحالي
  const isTeacherRoute = user?.role === 'teacher';
  const isStudentRoute = user?.role === 'student';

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
    <>
    <aside className="w-64 bg-gray-950 text-white min-h-screen p-6 flex flex-col justify-between hidden lg:flex border-e border-gray-900" dir={dir()}>
      <div className="space-y-8">
       
        {/* الشعار واسم المنصة */}
        <div className="flex items-center gap-3 px-2">
          <AnimatedLogo size={40} />
          <div>
            <span className="text-lg font-black tracking-wider bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent block">
              {school?.name || 'Golden School'}
            </span>
            <span className="text-[10px] text-gray-400 font-semibold block">
              {t(getRoleTitle())}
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
                    : 'text-gray-400 hover:text-white hover:bg-gray-900/60 hover:-translate-x-1'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{t(item.name)}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* زر تسجيل الخروج في أسفل السايدبار */}
      <div className="pt-4 border-t border-gray-900">
        <button
          type="button"
          onClick={handleLogout}
          className="w-full cursor-pointer flex items-center gap-3 px-4 py-3.5 rounded-2xl text-xs font-bold text-red-400 hover:bg-red-500/10 transition-all"
        >
          <LogOut className="w-4 h-4" />
          <span>{t('تسجيل الخروج')}</span>
        </button>
      </div>
    </aside>

    {/* شريط تنقل سفلي للموبايل (السايدبار مخفي على الشاشات الصغيرة) */}
    <nav
      className="lg:hidden fixed bottom-0 inset-x-0 z-50 bg-gray-950 border-t border-gray-900 grid px-1 pt-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))]"
      style={{ gridTemplateColumns: `repeat(${currentMenuItems.length + 1}, minmax(0, 1fr))` }}
      dir={dir()}
    >
      {currentMenuItems.map((item) => {
        const Icon = item.icon;
        const isActive = location.pathname === item.path;
        return (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center gap-1 py-1.5 rounded-xl text-[10px] font-bold transition-colors ${
              isActive ? 'text-blue-400' : 'text-gray-400 hover:text-white'
            }`}
          >
            <Icon className="w-5 h-5" />
            <span className="truncate max-w-full">{t(item.name)}</span>
          </Link>
        );
      })}
      <button
        type="button"
        onClick={handleLogout}
        className="flex flex-col items-center gap-1 py-1.5 rounded-xl text-[10px] font-bold text-red-400 cursor-pointer"
      >
        <LogOut className="w-5 h-5" />
        <span className="truncate max-w-full">{t('تسجيل الخروج')}</span>
      </button>
    </nav>
    </>
  );
}