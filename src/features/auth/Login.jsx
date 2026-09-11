import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  GraduationCap,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
  UserCheck,
  BookOpen,
  ArrowRight,
  Sparkles
} from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    console.log({ email, password, role });

    if (role === 'admin') {
      navigate('/admin');
    } else if (role === 'teacher') {
      navigate('/teacher');
    } else {
      navigate('/student');
    }
  };

  // بيانات أزرار الأدوار مع الأيقونات الخاصة بكل دور
  const roles = [
    { id: 'admin', label: 'مدير', icon: ShieldCheck, desc: 'إدارة النظام' },
    { id: 'teacher', label: 'مدرس', icon: UserCheck, desc: 'الصفوف والدرجات' },
    { id: 'student', label: 'طالب', icon: BookOpen, desc: 'الجدول والواجبات' },
  ];

  return (
    <div className="min-h-screen flex bg-gray-50 font-sans" dir="rtl">
      {/* القسم الأيمن (البانر الجمالي الترحيبي) */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-indigo-900 via-blue-900 to-indigo-950 p-12 flex-col justify-between text-white overflow-hidden shadow-2xl">
        {/* تأثيرات خلفية جمالية */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* الشعار العلوي */}
        <div className="flex items-center gap-3 relative z-10">
             
         </div>
            
   
          

        {/* محتوى البانر */}
        <div className="max-w-lg relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300 text-xs font-semibold backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5" />
            منصة إدارة مدرسية متكاملة بـ React
          </div>
          <h1 className="text-5xl font-black tracking-tight leading-tight">
            مستقبل التعليم الذكي يبدأ من هنا
          </h1>
          <p className="text-blue-100/80 text-base leading-relaxed">
            نظام متطور يجمع الإدارة، المعلمين، والطلاب في بيئة رقمية واحدة سلسة، تتيح متابعة الحضور، رصد العلامات، والواجبات بكل كفاءة واحترافية.
          </p>
        </div>

        {/* حقوق النشر */}
        <div className="text-xs text-blue-300/60 relative z-10">
          © 2026 Golden School. Crafted with passion for portfolios.
        </div>
      </div>

      {/* القسم الأيسر: نموذج تسجيل الدخول */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12">
        <div className="max-w-md w-full bg-white p-8 sm:p-10 rounded-3xl shadow-xl shadow-blue-900/5 border border-gray-100/80 transition-all">
         
          {/* رأس النموذج */}
          <div className="text-center mb-8">
            <div className="lg:hidden w-12 h-12 mx-auto mb-4 rounded-2xl bg-blue-600 flex items-center justify-center shadow-md shadow-blue-600/30">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">أهلاً بك مجدداً</h2>
            <p className="text-sm text-gray-500 mt-2">اختر صفوتك وسجل دخولك لمعاينة اللوحة مباشرة</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
           
            {/* أزرار اختيار الأدوار المحدثة بالأيقونات */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2.5">
                اختر الدور للتجربة السريعة
              </label>
              <div className="grid grid-cols-3 gap-3">
                {roles.map((item) => {
                  const IconComponent = item.icon;
                  const isSelected = role === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setRole(item.id)}
                      className={`flex flex-col items-center justify-center p-3 rounded-2xl border-2 transition-all duration-200 group ${
                        isSelected
                          ? 'border-blue-600 bg-blue-50/60 text-blue-700 shadow-sm shadow-blue-100 scale-[1.02]'
                          : 'border-gray-100 bg-gray-50/50 text-gray-600 hover:border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      <IconComponent className={`w-5 h-5 mb-1.5 transition-colors ${isSelected ? 'text-blue-600' : 'text-gray-400 group-hover:text-gray-600'}`} />
                      <span className="text-xs font-bold">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* حقل البريد الإلكتروني */}
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-gray-700">البريد الإلكتروني</label>
              <div className="relative">
                <span className="absolute inset-y-0 right-0 flex items-center pr-3.5 pointer-events-none text-gray-400">
                  <Mail className="w-5 h-5" />
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@schoolflow.com"
                  className="w-full pr-11 pl-4 py-3 rounded-xl border border-gray-200 bg-gray-50/30 text-gray-800 text-sm focus:bg-white focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 outline-none transition-all"
                />
              </div>
            </div>

            {/* حقل كلمة المرور */}
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-gray-700">كلمة المرور</label>
              <div className="relative">
                <span className="absolute inset-y-0 right-0 flex items-center pr-3.5 pointer-events-none text-gray-400">
                  <Lock className="w-5 h-5" />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pr-11 pl-12 py-3 rounded-xl border border-gray-200 bg-gray-50/30 text-gray-800 text-sm focus:bg-white focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 outline-none transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* تلميح تجريبي للمعرض */}
            <div className="flex items-start gap-2.5 bg-blue-50/80 border border-blue-100 p-3.5 rounded-2xl text-xs text-blue-800">
              <Sparkles className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold block mb-0.5">جاهز للمعاينة السريعة:</span>
                حدد الدور المطلوب بالأعلى واضغط زر الدخول مباشرة دون الحاجة لكتابة بيانات معقدة.
              </div>
            </div>

            {/* زر تسجيل الدخول */}
            <button
              type="submit"
              className="w-full group relative inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-blue-600/25 hover:shadow-xl hover:shadow-blue-600/35 active:scale-[0.99] transition-all duration-200"
            >
              <span>تسجيل الدخول للنظام</span>
              <ArrowRight className="w-4 h-4 rotate-180 group-hover:-translate-x-1 transition-transform" />
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}