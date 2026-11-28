import React, { useState } from 'react';
import { useClassAttendance } from '../../hooks/useClassAttendance';
import {
  CheckSquare,
  Calendar,
  Search,
  CheckCircle2,
  XCircle,
  Clock,
  Save,
  Users,
  AlertCircle
} from 'lucide-react';
import Sidebar from '../../components/Sidbar';
import Navbar from '../../components/Navbar';
import { t, dir } from '../../i18n';

export default function TeacherAttendance() {
  const {
    loading, classes, selectedClass, setSelectedClass, selectedDate, setSelectedDate,
    students, handleStatusChange, save: handleSave, saving, saved: successMessage,
  } = useClassAttendance();
  const [searchQuery, setSearchQuery] = useState('');

  // تصفية الطلاب حسب البحث
  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // إحصائيات سريعة للرصد الحالي
  const presentCount = students.filter(s => s.status === 'present').length;
  const absentCount = students.filter(s => s.status === 'absent').length;
  const lateCount = students.filter(s => s.status === 'late').length;

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans" dir={dir()}>
      {/* السايدبار الذكي */}
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        {/* النافبار الذكي */}
        <Navbar />

        <main className="p-6 lg:p-8 space-y-8 max-w-7xl mx-auto w-full">
         
          {/* بانر العنوان */}
          <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-blue-950 p-8 rounded-3xl text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
            <div className="absolute -end-12 -bottom-12 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
           
            <div className="relative z-10 space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-200 text-xs font-bold border border-blue-400/20">
                <CheckSquare className="w-3.5 h-3.5" /> {t('السجل اليومي للدوام')}
              </div>
              <h1 className="text-3xl font-black">{t('إدارة الحضور والغياب')}</h1>
              <p className="text-blue-100/80 text-sm">{t('قم برصد وتعديل حضور الطلاب للحصص الدراسية ومتابعة حالات الغياب والتأخير بكل سهولة.')}</p>
            </div>

            {/* إحصائيات سريعة مصغرة */}
            <div className="grid grid-cols-3 gap-3 relative z-10 w-full md:w-auto">
              <div className="bg-white/10 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/10 text-center">
                <span className="block text-xl font-black text-emerald-300">{t(presentCount)}</span>
                <span className="text-[10px] text-blue-200 font-bold">{t('حاضر')}</span>
              </div>
              <div className="bg-white/10 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/10 text-center">
                <span className="block text-xl font-black text-rose-300">{t(absentCount)}</span>
                <span className="text-[10px] text-blue-200 font-bold">{t('غائب')}</span>
              </div>
              <div className="bg-white/10 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/10 text-center">
                <span className="block text-xl font-black text-amber-300">{t(lateCount)}</span>
                <span className="text-[10px] text-blue-200 font-bold">{t('متأخر')}</span>
              </div>
            </div>
          </div>

          {/* أدوات التحكم والفلترة (الصف، التاريخ، البحث) */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 grid grid-cols-1 md:grid-cols-3 gap-4">
           
            {/* اختيار الصف */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
                <Users className="w-4 h-4 text-blue-600" /> {t('اختر الصف الدراسي')}
              </label>
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-xs font-bold text-gray-800 focus:outline-none focus:border-blue-600 transition-all cursor-pointer"
              >
                {classes.length === 0 && <option value="">{loading ? t('جاري التحميل...') : t('لا يوجد طلاب بعد')}</option>}
                {classes.map((c) => <option key={c} value={c}>{t(c)}</option>)}
              </select>
            </div>

            {/* اختيار التاريخ */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-indigo-600" /> {t('تاريخ اليوم')}
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-gray-800 focus:outline-none focus:border-blue-600 transition-all"
              />
            </div>

            {/* البحث عن طالب */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5">
                <Search className="w-4 h-4 text-emerald-600" /> {t('بحث عن طالب')}
              </label>
              <div className="relative">
                <input
                  type="text"
                  placeholder={t('ابحث باسم الطالب...')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-gray-800 focus:outline-none focus:border-blue-600 transition-all"
                />
              </div>
            </div>

          </div>

          {/* جدول تسجيل الحضور الرئيسي */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-black text-gray-900">{t('سجل حضور وتصنيف الطلاب')}</h3>
                <p className="text-xs text-gray-500 font-medium mt-0.5">{t('الصف:')} {t(selectedClass)} {t('• التاريخ:')} {t(selectedDate)}</p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs font-bold bg-blue-50 text-blue-700 px-3 py-1.5 rounded-xl">
                  {t('إجمالي الكشف:')} {t(filteredStudents.length)} {t('طالب')}
                </span>
              </div>
            </div>

            {/* جدول بيانات الطلاب */}
            <div className="overflow-x-auto">
              <table className="w-full text-start">
                <thead>
                  <tr className="border-b border-gray-100 text-gray-400 text-xs font-black">
                    <th className="pb-4 ps-4">#</th>
                    <th className="pb-4">{t('اسم الطالب')}</th>
                    <th className="pb-4">{t('الحالة الحالية')}</th>
                    <th className="pb-4 text-center">{t('أزرار الرصد السريع')}</th>
                    <th className="pb-4">{t('ملاحظات')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm font-bold text-gray-700">
                  {filteredStudents.length > 0 ? (
                    filteredStudents.map((student, index) => (
                      <tr key={student.id} className="hover:bg-gray-50/60 transition-colors">
                        <td className="py-4 ps-4 text-xs text-gray-400 font-semibold">{index + 1}</td>
                        <td className="py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-black text-xs">
                              {student.name.charAt(0)}
                            </div>
                            <span className="text-gray-900 text-xs sm:text-sm">{t(student.name)}</span>
                          </div>
                        </td>
                        <td className="py-4">
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-black ${
                            student.status === 'present' ? 'bg-emerald-50 text-emerald-700' :
                            student.status === 'absent' ? 'bg-rose-50 text-rose-700' : 'bg-amber-50 text-amber-700'
                          }`}>
                            {student.status === 'present' && <CheckCircle2 className="w-3.5 h-3.5" />}
                            {student.status === 'absent' && <XCircle className="w-3.5 h-3.5" />}
                            {student.status === 'late' && <Clock className="w-3.5 h-3.5" />}
                            {student.status === 'present' ? t('حاضر') : student.status === 'absent' ? t('غائب') : t('متأخر')}
                          </span>
                        </td>
                        <td className="py-4 text-center">
                          <div className="inline-flex items-center gap-1 bg-gray-100/80 p-1 rounded-2xl border border-gray-200">
                            <button
                              type="button"
                              onClick={() => handleStatusChange(student.id, 'present')}
                              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                student.status === 'present' ? 'bg-emerald-600 text-white shadow-sm' : 'text-gray-500 hover:text-gray-900'
                              }`}
                            >
                              {t('حاضر')}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleStatusChange(student.id, 'absent')}
                              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                student.status === 'absent' ? 'bg-rose-600 text-white shadow-sm' : 'text-gray-500 hover:text-gray-900'
                              }`}
                            >
                              {t('غائب')}
                            </button>
                            <button
                              type="button"
                              onClick={() => handleStatusChange(student.id, 'late')}
                              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                                student.status === 'late' ? 'bg-amber-500 text-white shadow-sm' : 'text-gray-500 hover:text-gray-900'
                              }`}
                            >
                              {t('متأخر')}
                            </button>
                          </div>
                        </td>
                        <td className="py-4 text-xs text-gray-500 font-medium">
                          {t(student.notes)}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="py-12 text-center text-gray-400 text-xs">
                        {students.length === 0 ? t('لا يوجد طلاب في هذا الصف. يضيفهم مدير المدرسة من إدارة المستخدمين.') : t('لم يتم العثور على أي طالب مطابق للبحث.')}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* شريط الحفظ والرسائل */}
            <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              {successMessage ? (
                <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 px-4 py-2 rounded-2xl text-xs font-bold border border-emerald-200 animate-bounce">
                  <CheckCircle2 className="w-4 h-4" /> {t('تم حفظ سجل الحضور والغياب بنجاح في النظام!')}
                </div>
              ) : (
                <div className="flex items-center gap-2 text-gray-400 text-xs font-medium">
                  <AlertCircle className="w-4 h-4 text-blue-500" /> {t('تأكد من مراجعة حالات الطلاب قبل الضغط على زر حفظ السجل.')}
                </div>
              )}

              <button
                onClick={handleSave}
                disabled={saving || students.length === 0}
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-bold px-8 py-3 rounded-2xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-blue-600/25 transition-all cursor-pointer"
              >
                <Save className="w-4 h-4" /> {saving ? t('جاري الحفظ...') : t('حفظ واعتماد السجل')}
              </button>
            </div>

          </div>

        </main>
      </div>
    </div>
  );
}