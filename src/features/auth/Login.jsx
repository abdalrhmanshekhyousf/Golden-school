import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import AnimatedLogo from '../../components/AnimatedLogo';
import HeroIllustration from '../../components/HeroIllustration';
import { ROLE_HOME } from '../../services/users';
import { t, dir } from '../../i18n';
import PrefsToggles from '../../components/PrefsToggles';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const { login, resetPassword } = useAuth();
  const [info, setInfo] = useState('');

  const handleForgot = async () => {
    setError('');
    setInfo('');
    if (!email.trim()) return setError('اكتب بريدك الإلكتروني أولاً ثم اضغط "نسيت كلمة السر"');
    const result = await resetPassword(email);
    // نفس الرسالة سواء الإيميل مسجل أو لا، حتى ما نكشف الحسابات الموجودة
    if (result.success) setInfo('إذا كان البريد مسجلاً، ستصلك رسالة لإعادة تعيين كلمة السر خلال دقائق.');
    else setError(result.message);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    const result = await login(email, password);
    setSubmitting(false);
    if (result.success) {
      navigate(ROLE_HOME[result.role] || '/login', { replace: true });
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-50 font-sans" dir={dir()}>
      {/* القسم الأيمن (البانر الجمالي الترحيبي) */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-indigo-900 via-blue-900 to-indigo-950 p-12 flex-col justify-between text-white overflow-hidden shadow-2xl">
        {/* تأثيرات خلفية جمالية */}
        <div className="absolute -top-24 -start-24 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -end-24 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* الشعار العلوي */}
        <motion.div
          className="flex items-center gap-3 relative z-10"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <AnimatedLogo size={44} />
          <span className="text-xl font-black tracking-wide">Golden School</span>
        </motion.div>

        {/* رسم متحرك */}
        <div className="relative z-10 py-4">
          <HeroIllustration />
        </div>

        {/* محتوى البانر */}
        <motion.div
          className="max-w-lg relative z-10 space-y-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300 text-xs font-semibold backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5" />
            {t('منصة إدارة مدرسية متكاملة')}
          </div>
          <h1 className="text-4xl xl:text-5xl font-black tracking-tight leading-tight">
            {t('مستقبل التعليم الذكي')}{' '}
            <span className="bg-gradient-to-l from-amber-200 via-amber-400 to-orange-400 bg-clip-text text-transparent">{t('يبدأ من هنا')}</span>
          </h1>
          <p className="text-blue-100/80 text-base leading-relaxed">
            {t('نظام متطور يجمع الإدارة، المعلمين، والطلاب في بيئة رقمية واحدة سلسة، تتيح متابعة الحضور، رصد العلامات، والواجبات بكل كفاءة واحترافية.')}
          </p>
        </motion.div>

        {/* حقوق النشر */}
        <div className="text-xs text-blue-300/60 relative z-10">
          © 2026 Golden School. Crafted with passion for portfolios.
        </div>
      </div>

      {/* القسم الأيسر: نموذج تسجيل الدخول */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12">
        <motion.div
          className="max-w-md w-full bg-white p-8 sm:p-10 rounded-3xl shadow-xl shadow-blue-900/5 border border-gray-100/80"
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
         
          <div className="flex justify-end mb-4">
            <PrefsToggles />
          </div>

          {/* رأس النموذج */}
          <div className="text-center mb-8">
            <div className="lg:hidden w-20 h-20 mx-auto mb-4">
              <AnimatedLogo size={80} />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">{t('أهلاً بك مجدداً')}</h2>
            <p className="text-sm text-gray-500 mt-2">{t('سجّل دخولك بالحساب الذي أعطتك إياه إدارة المدرسة')}</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
           
            {/* حقل البريد الإلكتروني */}
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-gray-700">{t('البريد الإلكتروني')}</label>
              <div className="relative">
                <span className="absolute inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none text-gray-400">
                  <Mail className="w-5 h-5" />
                </span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@schoolflow.com"
                  className="w-full ps-11 pe-4 py-3 rounded-xl border border-gray-200 bg-gray-50/30 text-gray-800 text-sm focus:bg-white focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 outline-none transition-all"
                />
              </div>
            </div>

            {/* حقل كلمة المرور */}
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-gray-700">{t('كلمة المرور')}</label>
              <div className="relative">
                <span className="absolute inset-y-0 start-0 flex items-center ps-3.5 pointer-events-none text-gray-400">
                  <Lock className="w-5 h-5" />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full ps-11 pe-12 py-3 rounded-xl border border-gray-200 bg-gray-50/30 text-gray-800 text-sm focus:bg-white focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 outline-none transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 end-0 flex items-center pe-3.5 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex justify-start -mt-2">
              <button
                type="button"
                onClick={handleForgot}
                className="text-xs font-bold text-blue-600 hover:text-blue-800 hover:underline"
              >
                {t('نسيت كلمة السر؟')}
              </button>
            </div>

            {info && (
              <div className="bg-emerald-50 border border-emerald-100 p-3.5 rounded-2xl text-sm text-emerald-700 font-semibold">
                {t(info)}
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-100 p-3.5 rounded-2xl text-sm text-red-700 font-semibold">
                {t(error)}
              </div>
            )}

            {/* زر تسجيل الدخول */}
            <button
              type="submit"
              disabled={submitting}
              className="disabled:opacity-60 w-full group relative inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-blue-600/25 hover:shadow-xl hover:shadow-blue-600/35 active:scale-[0.99] transition-all duration-200"
            >
              <span>{submitting ? t('جاري الدخول...') : t('تسجيل الدخول للنظام')}</span>
              <ArrowRight className="w-4 h-4 rotate-180 group-hover:-translate-x-1 transition-transform" />
            </button>
          </form>

          {/* الوضع التجريبي فقط: حسابات جاهزة للدخول بضغطة */}
          {import.meta.env.MODE === 'demo' && (
            <div className="mt-6 bg-amber-50 border border-amber-200 rounded-2xl p-4 space-y-2">
              <div className="text-xs font-black text-amber-800">{t('وضع تجريبي: بيانات وهمية (كلمة السر لكل الحسابات: demo123)')}</div>
              <div className="grid grid-cols-2 gap-2">
                {[
                  ['مدير التطبيق', 'super@demo.com'],
                  ['مدير المدرسة', 'admin@demo.com'],
                  ['مدرس', 'teacher@demo.com'],
                  ['طالب', 'student@demo.com'],
                ].map(([label, mail]) => (
                  <button
                    key={mail}
                    type="button"
                    onClick={() => { setEmail(mail); setPassword('demo123'); }}
                    className="text-start bg-white hover:bg-amber-100 border border-amber-200 rounded-xl px-3 py-2 transition-colors cursor-pointer"
                  >
                    <div className="text-xs font-black text-gray-900">{t(label)}</div>
                    <div className="text-[10px] text-gray-500" dir="ltr">{t(mail)}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

        </motion.div>
      </div>
    </div>
  );
}