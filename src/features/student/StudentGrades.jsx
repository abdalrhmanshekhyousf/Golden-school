import React, { useState, useEffect } from 'react';
import {
  Award,
  Sparkles,
  BookOpen,
  CheckCircle2,
  TrendingUp,
  FileText,
  Star
} from 'lucide-react';
import Sidebar from '../../components/Sidbar';
import Navbar from '../../components/Navbar';

export default function StudentGrades() {
  // جلب سجل العلامات من الـ localStorage (المشترك مع لوحة المعلم)، أو الاعتماد على البيانات الافتراضية
  const [gradesData, setGradesData] = useState(() => {
    const saved = localStorage.getItem('school_student_grades');
    return saved ? JSON.parse(saved) : [
      { id: 1, subject: 'رياضيات (جبر وهندسة)', examName: 'اختبار الشهر الأول', score: 28, maxScore: 30, percentage: 93, status: 'ممتاز', date: '2026-08-20' },
      { id: 2, subject: 'لغة إنجليزية', examName: 'اختبار القواعد والمهارات', score: 24, maxScore: 25, percentage: 96, status: 'ممتاز', date: '2026-08-25' },
      { id: 3, subject: 'حاسوب وتكنولوجيا', examName: 'مشروع تطبيق الويب (React)', score: 48, maxScore: 50, percentage: 96, status: 'ممتاز', date: '2026-09-02' },
      { id: 4, subject: 'علوم وحياة', examName: 'الاختبار القصير الأول', score: 18, maxScore: 20, percentage: 90, status: 'جيد جداً', date: '2026-09-03' },
    ];
  });

  // تحديث التخزين المحلي لضمان التزامن
  useEffect(() => {
    localStorage.setItem('school_student_grades', JSON.stringify(gradesData));
  }, [gradesData]);

  // حساب المعدل العام والتقديرات
  const totalScoreSum = gradesData.reduce((acc, curr) => acc + curr.score, 0);
  const totalMaxSum = gradesData.reduce((acc, curr) => acc + curr.maxScore, 0);
  const overallPercentage = totalMaxSum > 0 ? Math.round((totalScoreSum / totalMaxSum) * 100) : 0;

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans" dir="rtl">
      {/* السايدبار */}
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        {/* النافبار */}
        <Navbar />

        <main className="p-6 lg:p-8 space-y-8 max-w-7xl mx-auto w-full">
         
          {/* بانر الترحيب والمعدل العام */}
          <div className="bg-gradient-to-r from-emerald-950 via-teal-900 to-emerald-900 p-8 rounded-3xl text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
            <div className="absolute -left-12 -bottom-12 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>
           
            <div className="relative z-10 space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-200 text-xs font-bold border border-emerald-400/20">
                <Sparkles className="w-3.5 h-3.5 text-amber-300" /> التقارير الأكاديمية والدرجات
              </div>
              <h1 className="text-3xl font-black">سجل العلامات والتقييمات</h1>
              <p className="text-emerald-100/80 text-sm">تابع درجاتك في الاختبارات والمشاريع الفصلية، واطلع على تحليلات أدائك الدراسي.</p>
            </div>

            <div className="flex items-center gap-4 relative z-10">
              <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/10 text-center">
                <span className="block text-3xl font-black text-amber-300">{overallPercentage}%</span>
                <span className="text-[10px] text-emerald-200 font-bold">المعدل التراكمي العام</span>
              </div>
            </div>
          </div>

          {/* محتوى جدول العلامات */}
          <div className="bg-white p-6 lg:p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <div>
                <h3 className="text-lg font-black text-gray-900">تفاصيل الدرجات والاختبارات</h3>
                <p className="text-xs text-gray-500 font-medium mt-0.5">تتحدث هذه العلامات فور رصدها من قِبل أساتذة المواد.</p>
              </div>

              <span className="text-xs font-bold bg-emerald-50 text-emerald-700 px-3.5 py-2 rounded-xl flex items-center gap-1.5">
                <Award className="w-4 h-4 text-emerald-600" /> إجمالي التقييمات: {gradesData.length}
              </span>
            </div>

            {/* عرض الكروت أو الجدول */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {gradesData.map((item) => (
                <div key={item.id} className="p-5 rounded-3xl bg-gray-50 border border-gray-100 space-y-4 flex flex-col justify-between hover:border-gray-200 transition-all">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] bg-emerald-50 text-emerald-700 px-3 py-1 rounded-xl font-bold">
                        {item.subject}
                      </span>
                      <span className="text-xs font-bold text-gray-400">
                        تاريخ الرصد: {item.date}
                      </span>
                    </div>

                    <h4 className="text-base font-black text-gray-900">{item.examName}</h4>
                  </div>

                  <div className="pt-3 border-t border-gray-200/60 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-9 h-9 rounded-xl bg-emerald-100/70 text-emerald-800 flex items-center justify-center font-black text-xs shadow-sm">
                        <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                      </div>
                      <div>
                        <span className="text-xs text-gray-400 block font-bold">الدرجة المحصلة</span>
                        <span className="text-sm font-black text-gray-900">{item.score} <span className="text-xs text-gray-400">/ {item.maxScore}</span></span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-xs font-black px-3.5 py-1.5 rounded-xl bg-blue-50 text-blue-700">
                        {item.percentage}%
                      </span>
                      <span className="text-xs font-bold px-3.5 py-1.5 rounded-xl bg-emerald-100/80 text-emerald-800">
                        {item.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </main>
      </div>
    </div>
  );
}