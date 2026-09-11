import React, { useState } from 'react';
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

export default function StudentDashboard() {
  // بيانات الواجبات الخاصة بالطالب
  const [assignments, setAssignments] = useState([
    { id: 1, title: 'وظيفية الجبر رقم (3)', subject: 'رياضيات', dueDate: '2026-09-12', totalMarks: 20, status: 'مطلوب التسليم', grade: null, feedback: null },
    { id: 2, title: 'اختبار قصير - المعادلات', subject: 'رياضيات', dueDate: '2026-09-15', totalMarks: 30, status: 'مطلوب التسليم', grade: null, feedback: null },
    { id: 3, title: 'مشروع تقنيات الويب', subject: 'حاسوب وتكنولوجيا', dueDate: '2026-09-05', totalMarks: 50, status: 'تم التسليم', grade: 48, feedback: 'ممتاز ومرتب جداً' },
  ]);

  // حساب الإحصائيات بشكل ديناميكي وتفاعلي
  const pendingCount = assignments.filter(item => item.status === 'مطلوب التسليم').length;
  const completedCount = assignments.filter(item => item.status.includes('تم التسليم')).length;

  // حالة رفع الحل أو تسليمه
  const [activeTab, setActiveTab] = useState('pending'); // 'pending' or 'completed'
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [studentAnswerText, setStudentAnswerText] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  // فتح نافذة تسليم الواجب
  const handleOpenSubmitModal = (assignment) => {
    setSelectedAssignment(assignment);
    setStudentAnswerText('');
    setSubmitSuccess(false);
  };

  // إرسال حل الواجب من قبل الطالب (هنا يحدث التفاعل)
  const handleSubmitAssignment = (e) => {
    e.preventDefault();
    if (!selectedAssignment) return;

    // تحديث حالة الواجب في المصفوفة
    setAssignments(assignments.map(item => {
      if (item.id === selectedAssignment.id) {
        return { ...item, status: 'تم التسليم (بانتظار التصحيح)' };
      }
      return item;
    }));

    setSubmitSuccess(true);
   
    // إغلاق النافذة بعد ثانيتين
    setTimeout(() => {
      setSubmitSuccess(false);
      setSelectedAssignment(null);
      // توجيه الطالب لتبويب الواجبات المسلمة لرؤية واجبه
      setActiveTab('completed');
    }, 2000);
  };

  // فلترة الواجبات حسب التبويب النشط
  const filteredAssignments = assignments.filter(item => {
    if (activeTab === 'pending') return item.status === 'مطلوب التسليم';
    return item.status.includes('تم التسليم');
  });

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans" dir="rtl">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />

        <main className="p-6 lg:p-8 space-y-8 max-w-7xl mx-auto w-full">
         
          {/* بانر الترحيب بالطالب */}
          <div className="bg-gradient-to-r from-indigo-950 via-blue-900 to-indigo-900 p-8 rounded-3xl text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
            <div className="absolute -left-12 -bottom-12 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
           
            <div className="relative z-10 space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-200 text-xs font-bold border border-blue-400/20">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" /> بوابة الطالب الأكاديمية
              </div>
              <h1 className="text-3xl font-black">أهلاً بك، سارة خالد</h1>
              <p className="text-blue-100/80 text-sm">تابع واجباتك الدراسية، استعرض درجاتك، واطلع على تقييمات معلميك بكل سهولة.</p>
            </div>

            <div className="flex items-center gap-4 relative z-10">
              <div className="bg-white/10 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/10 text-center">
                <span className="block text-2xl font-black text-emerald-300">96.5%</span>
                <span className="text-[10px] text-blue-200 font-bold">المعدل التراكمي</span>
              </div>
              <div className="bg-white/10 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/10 text-center transition-all duration-500">
                {/* هنا يظهر الرقم التفاعلي للواجبات المعلقة */}
                <span className={`block text-2xl font-black ${pendingCount > 0 ? 'text-amber-300 animate-pulse' : 'text-gray-300'}`}>
                  {pendingCount}
                </span>
                <span className="text-[10px] text-blue-200 font-bold">واجبات معلقة</span>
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
                <span className="text-xs text-gray-400 font-bold block">المواد المسجلة</span>
                <span className="text-lg font-black text-gray-900">8 مقررات</span>
              </div>
            </div>

            <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-black">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-gray-400 font-bold block">الواجبات المسلمة</span>
                {/* هنا يظهر الرقم التفاعلي للواجبات المسلمة */}
                <span className="text-lg font-black text-gray-900 transition-all">{completedCount} واجب</span>
              </div>
            </div>

            <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-black">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-gray-400 font-bold block">بانتظار التسليم</span>
                {/* هنا يظهر الرقم التفاعلي للواجبات المعلقة */}
                <span className="text-lg font-black text-gray-900 transition-all">{pendingCount} واجب</span>
              </div>
            </div>

            <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-black">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-gray-400 font-bold block">التقدير العام</span>
                <span className="text-lg font-black text-indigo-600">ممتاز (أ)</span>
              </div>
            </div>
          </div>

          {/* قسم الواجبات والمهام */}
          <div className="bg-white p-6 lg:p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-100 pb-6">
              <div>
                <h3 className="text-lg font-black text-gray-900">الواجبات والمهام الدراسية</h3>
                <p className="text-xs text-gray-500 font-medium mt-0.5">تابع الواجبات المطلوبة منك وقم بتسليم الحلول في موعدها.</p>
              </div>

              {/* أزرار التبديل */}
              <div className="flex items-center bg-gray-100 p-1 rounded-2xl gap-1">
                <button
                  onClick={() => setActiveTab('pending')}
                  className={`px-5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                    activeTab === 'pending' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  الواجبات المطلوبة ({pendingCount})
                </button>
                <button
                  onClick={() => setActiveTab('completed')}
                  className={`px-5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                    activeTab === 'completed' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  الواجبات المسلمة ({completedCount})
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
                  <p className="text-xs font-bold text-gray-400">لا توجد واجبات في هذا القسم حالياً.</p>
                </div>
              ) : (
                filteredAssignments.map((item) => (
                  <div key={item.id} className="p-5 rounded-3xl bg-gray-50 border border-gray-100 space-y-4 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] bg-blue-50 text-blue-700 px-3 py-1 rounded-xl font-bold">
                          {item.subject}
                        </span>
                        <span className="text-xs font-bold text-gray-400">
                          العلامة: {item.totalMarks} درجات
                        </span>
                      </div>

                      <h4 className="text-base font-black text-gray-900">{item.title}</h4>
                      <p className="text-xs text-gray-500 font-medium">آخر موعد للتسليم: <span className="font-bold text-rose-600">{item.dueDate}</span></p>
                    </div>

                    <div className="pt-3 border-t border-gray-200/60 flex items-center justify-between">
                      <span className={`text-[10px] sm:text-xs font-bold px-3 py-1 rounded-xl ${
                        item.status === 'مطلوب التسليم' ? 'bg-amber-50 text-amber-700' :
                        item.status.includes('بانتظار التصحيح') ? 'bg-blue-50 text-blue-700' : 'bg-emerald-50 text-emerald-700'
                      }`}>
                        {item.status}
                      </span>

                      {item.status === 'مطلوب التسليم' ? (
                        <button
                          onClick={() => handleOpenSubmitModal(item)}
                          className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-xl text-xs transition-all shadow-md shadow-blue-600/20 cursor-pointer"
                        >
                          تسليم الحل ←
                        </button>
                      ) : (
                        <div className="text-xs font-black text-gray-600 flex items-center gap-1">
                          <CheckCircle className={`w-3.5 h-3.5 ${item.grade ? 'text-emerald-600' : 'text-blue-500'}`} />
                          {item.grade ? `العلامة: ${item.grade} / ${item.totalMarks}` : 'قيد المراجعة'}
                        </div>
                      )}
                    </div>

                    {item.feedback && (
                      <div className="bg-indigo-50/60 p-3 rounded-2xl text-xs text-indigo-900 font-medium border border-indigo-100">
                        <span className="font-bold block mb-0.5">ملاحظة المعلم:</span>
                        {item.feedback}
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
              <h3 className="text-base font-black text-gray-900">تسليم حل الواجب</h3>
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
                <h4 className="text-base font-black text-gray-900">تم تسليم الواجب بنجاح!</h4>
                <p className="text-xs text-gray-500">تم إرسال حلك إلى المعلم بانتظار التصحيح والرصد.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmitAssignment} className="space-y-4">
                <div className="space-y-1">
                  <span className="text-xs text-blue-600 font-bold">{selectedAssignment.subject}</span>
                  <h4 className="text-sm font-black text-gray-900">{selectedAssignment.title}</h4>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700">اكتب إجابتك أو أضف رابط الحل (GitHub / Vercel أو ملف نصي)</label>
                  <textarea
                    rows="4"
                    required
                    placeholder="اكتب الإجابة هنا أو الصق الروابط المطلوبة..."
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
                    إلغاء
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-2xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all cursor-pointer"
                  >
                    إرسال الحل للمعلم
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