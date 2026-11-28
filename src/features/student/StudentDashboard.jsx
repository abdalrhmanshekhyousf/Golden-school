import React from 'react';
import { useStudentAssignments } from '../../hooks/useStudentAssignments';
import { useAuth } from '../../context/AuthContext';
import { useSchoolCollection } from '../../hooks/useSchoolCollection';
import { gradeLabel } from '../../services/grades';
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Award,
  FileText,
  Sparkles,
  CheckCircle
} from 'lucide-react';
import Sidebar from '../../components/Sidbar';
import Navbar from '../../components/Navbar';
import { t, dir } from '../../i18n';

export default function StudentDashboard() {
  const {
    filteredAssignments, pendingCount, completedCount,
    activeTab, setActiveTab, selectedAssignment, setSelectedAssignment,
    studentAnswerText, setStudentAnswerText, submitSuccess,
    handleOpenSubmitModal, handleSubmitAssignment,
  } = useStudentAssignments();

  // إحصائيات حقيقية: المعدل من العلامات، والمواد من جدول الصف
  const { user } = useAuth();
  const { data: allGrades } = useSchoolCollection('grades', { field: 'studentId', value: user?.id });
  const { data: schedules } = useSchoolCollection('schedules', { field: 'className', value: user?.class });
  const myGrades = allGrades.filter((g) => g.studentId === user.id);
  const scoreSum = myGrades.reduce((s, g) => s + (Number(g.score) || 0), 0);
  const maxSum = myGrades.reduce((s, g) => s + (Number(g.maxScore) || 0), 0);
  const average = maxSum ? Math.round((scoreSum / maxSum) * 1000) / 10 : null;
  const subjectsCount = new Set(schedules.filter((s) => s.className === user.class).map((s) => s.subject)).size;

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans" dir={dir()}>
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />

        <main className="p-6 lg:p-8 space-y-8 max-w-7xl mx-auto w-full">
         
          {/* بانر الترحيب بالطالب */}
          <div className="bg-gradient-to-r from-indigo-950 via-blue-900 to-indigo-900 p-8 rounded-3xl text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
            <div className="absolute -end-12 -bottom-12 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
           
            <div className="relative z-10 space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-200 text-xs font-bold border border-blue-400/20">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" /> {t('بوابة الطالب الأكاديمية')}
              </div>
              <h1 className="text-3xl font-black">{t('أهلاً بك')} {user?.name}</h1>
              <p className="text-blue-100/80 text-sm">{t('تابع واجباتك الدراسية، استعرض درجاتك، واطلع على تقييمات معلميك بكل سهولة.')}</p>
            </div>

            <div className="flex items-center gap-4 relative z-10">
              <div className="bg-white/10 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/10 text-center">
                <span className="block text-2xl font-black text-emerald-300">{average === null ? '—' : `${average}%`}</span>
                <span className="text-[10px] text-blue-200 font-bold">{t('المعدل التراكمي')}</span>
              </div>
              <div className="bg-white/10 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/10 text-center transition-all duration-500">
                {/* هنا يظهر الرقم التفاعلي للواجبات المعلقة */}
                <span className={`block text-2xl font-black ${pendingCount > 0 ? 'text-amber-300 animate-pulse' : 'text-gray-300'}`}>
                  {t(pendingCount)}
                </span>
                <span className="text-[10px] text-blue-200 font-bold">{t('واجبات معلقة')}</span>
              </div>
            </div>
          </div>

          {/* الإحصائيات السريعة التفاعلية */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-black">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-gray-400 font-bold block">{t('المواد المسجلة')}</span>
                <span className="text-lg font-black text-gray-900">{t(subjectsCount)} {t('مقررات')}</span>
              </div>
            </div>

            <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-black">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-gray-400 font-bold block">{t('الواجبات المسلمة')}</span>
                {/* هنا يظهر الرقم التفاعلي للواجبات المسلمة */}
                <span className="text-lg font-black text-gray-900 transition-all">{t(completedCount)} {t('واجب')}</span>
              </div>
            </div>

            <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-black">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-gray-400 font-bold block">{t('بانتظار التسليم')}</span>
                {/* هنا يظهر الرقم التفاعلي للواجبات المعلقة */}
                <span className="text-lg font-black text-gray-900 transition-all">{t(pendingCount)} {t('واجب')}</span>
              </div>
            </div>

            <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-black">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-gray-400 font-bold block">{t('التقدير العام')}</span>
                <span className="text-lg font-black text-indigo-600">{average === null ? t('لا يوجد بعد') : gradeLabel(average)}</span>
              </div>
            </div>
          </div>

          {/* قسم الواجبات والمهام */}
          <div className="bg-white p-6 lg:p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-6">
              <div>
                <h3 className="text-lg font-black text-gray-900">{t('الواجبات والمهام الدراسية')}</h3>
                <p className="text-xs text-gray-500 font-medium mt-0.5">{t('تابع الواجبات المطلوبة منك وقم بتسليم الحلول في موعدها.')}</p>
              </div>

              {/* أزرار التبديل */}
              <div className="flex items-center bg-gray-100 p-1 rounded-2xl gap-1">
                <button
                  onClick={() => setActiveTab('pending')}
                  className={`px-5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                    activeTab === 'pending' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  {t('الواجبات المطلوبة (')}{t(pendingCount)})
                </button>
                <button
                  onClick={() => setActiveTab('completed')}
                  className={`px-5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                    activeTab === 'completed' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  {t('الواجبات المسلمة (')}{t(completedCount)})
                </button>
              </div>
            </div>

            {/* قائمة الواجبات */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredAssignments.length === 0 ? (
                <div className="col-span-full py-12 text-center space-y-3">
                  <div className="w-12 h-12 bg-gray-50 text-gray-300 rounded-full flex items-center justify-center mx-auto">
                    <FileText className="w-6 h-6" />
                  </div>
                  <p className="text-xs font-bold text-gray-400">{t('لا توجد واجبات في هذا القسم حالياً.')}</p>
                </div>
              ) : (
                filteredAssignments.map((item) => (
                  <div key={item.id} className="p-5 rounded-3xl bg-gray-50 border border-gray-100 space-y-4 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] bg-blue-50 text-blue-700 px-3 py-1 rounded-xl font-bold">
                          {t(item.subject)}
                        </span>
                        <span className="text-xs font-bold text-gray-400">
                          {t('العلامة:')} {t(item.totalMarks)} {t('درجات')}
                        </span>
                      </div>

                      <h4 className="text-base font-black text-gray-900">{t(item.title)}</h4>
                      <p className="text-xs text-gray-500 font-medium">{t('آخر موعد للتسليم:')} <span className="font-bold text-rose-600">{t(item.dueDate)}</span></p>
                    </div>

                    <div className="pt-3 border-t border-gray-200/60 flex items-center justify-between">
                      <span className={`text-[10px] sm:text-xs font-bold px-3 py-1 rounded-xl ${
                        item.status === 'مطلوب التسليم' ? 'bg-amber-50 text-amber-700' :
                        item.status.includes('بانتظار التصحيح') ? 'bg-blue-50 text-blue-700' : 'bg-emerald-50 text-emerald-700'
                      }`}>
                        {t(item.status)}
                      </span>

                      {item.status === 'مطلوب التسليم' ? (
                        <button
                          onClick={() => handleOpenSubmitModal(item)}
                          className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-xl text-xs transition-all shadow-md shadow-blue-600/20 cursor-pointer"
                        >
                          {t('تسليم الحل ←')}
                        </button>
                      ) : (
                        <div className="text-xs font-black text-gray-600 flex items-center gap-1">
                          <CheckCircle className={`w-3.5 h-3.5 ${item.grade ? 'text-emerald-600' : 'text-blue-500'}`} />
                          {item.grade ? t(`العلامة: ${item.grade} / ${item.totalMarks}`) : t('قيد المراجعة')}
                        </div>
                      )}
                    </div>

                    {item.feedback && (
                      <div className="bg-indigo-50/60 p-3 rounded-2xl text-xs text-indigo-900 font-medium border border-indigo-100">
                        <span className="font-bold block mb-0.5">{t('ملاحظة المعلم:')}</span>
                        {t(item.feedback)}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>

          </div>

        </main>
      </div>

      {/* نافذة منبثقة لتسليم الواجب */}
      {selectedAssignment && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-gray-100 animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <h3 className="text-base font-black text-gray-900">{t('تسليم حل الواجب')}</h3>
              <button
                onClick={() => setSelectedAssignment(null)}
                className="w-8 h-8 rounded-xl bg-gray-50 text-gray-400 hover:text-gray-700 flex items-center justify-center transition-colors"
              >
                ✕
              </button>
            </div>

            {submitSuccess ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto animate-bounce">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h4 className="text-base font-black text-gray-900">{t('تم تسليم الواجب بنجاح!')}</h4>
                <p className="text-xs text-gray-500">{t('تم إرسال حلك إلى المعلم بانتظار التصحيح والرصد.')}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmitAssignment} className="space-y-4">
                <div className="space-y-1">
                  <span className="text-xs text-blue-600 font-bold">{t(selectedAssignment.subject)}</span>
                  <h4 className="text-sm font-black text-gray-900">{t(selectedAssignment.title)}</h4>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700">{t('اكتب إجابتك أو أضف رابط الحل (GitHub / Vercel أو ملف نصي)')}</label>
                  <textarea
                    rows="4"
                    required
                    placeholder={t('اكتب الإجابة هنا أو الصق الروابط المطلوبة...')}
                    value={studentAnswerText}
                    onChange={(e) => setStudentAnswerText(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-2xl p-4 text-xs font-bold text-gray-800 focus:outline-none focus:border-blue-600"
                  ></textarea>
                </div>

                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedAssignment(null)}
                    className="px-5 py-2.5 rounded-2xl text-xs font-bold bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
                  >
                    {t('إلغاء')}
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-2xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all cursor-pointer"
                  >
                    {t('إرسال الحل للمعلم')}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}