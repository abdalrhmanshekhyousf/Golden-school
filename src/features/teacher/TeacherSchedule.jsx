import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  BookOpen,
  Filter,
  Download,
  Sparkles,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import Sidebar from '../../components/Sidbar';
import Navbar from '../../components/Navbar';

export default function TeacherSchedule() {
  const [selectedDay, setSelectedDay] = useState('الإثنين');

  // أيام الأسبوع
  const days = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'];

  // جدول الحصص الأسبوعي للمعلم
  const weeklySchedule = {
    'الأحد': [
      { id: 1, time: '08:30 ص - 09:15 ص', subject: 'رياضيات', className: 'الصف الثامن (أ)', room: 'قاعة 102', type: 'حصة أساسية' },
      { id: 2, time: '09:30 ص - 10:15 ص', subject: 'جبر وتفاضل', className: 'الصف التاسع (أ)', room: 'قاعة 204', type: 'حصة أساسية' },
      { id: 3, time: '11:00 ص - 11:45 ص', subject: 'نشاط رياضي', className: 'الصف الثامن (ب)', room: 'المثبت الرئيسي', type: 'نشاط لامنهجي' },
    ],
    'الإثنين': [
      { id: 1, time: '08:30 ص - 09:15 ص', subject: 'رياضيات', className: 'الصف الثامن (أ)', room: 'قاعة 102', type: 'حصة أساسية' },
      { id: 2, time: '09:30 ص - 10:15 ص', subject: 'رياضيات', className: 'الصف التاسع (ب)', room: 'قاعة 204', type: 'حصة أساسية' },
      { id: 3, time: '11:00 ص - 11:45 ص', subject: 'جبر وتفاضل', className: 'الصف الثامن (ب)', room: 'قاعة 105', type: 'حصة أساسية' },
    ],
    'الثلاثاء': [
      { id: 1, time: '08:30 ص - 09:15 ص', subject: 'هندسة فراغية', className: 'الصف التاسع (أ)', room: 'قاعة 201', type: 'حصة أساسية' },
      { id: 2, time: '10:00 ص - 10:45 ص', subject: 'رياضيات', className: 'الصف الثامن (أ)', room: 'قاعة 102', type: 'حصة أساسية' },
    ],
    'الأربعاء': [
      { id: 1, time: '08:30 ص - 09:15 ص', subject: 'رياضيات', className: 'الصف الثامن (ب)', room: 'قاعة 105', type: 'حصة أساسية' },
      { id: 2, time: '09:30 ص - 10:15 ص', subject: 'مراجعة عامة', className: 'الصف التاسع (ب)', room: 'قاعة 204', type: 'حصة إضافية' },
    ],
    'الخميس': [
      { id: 1, time: '09:00 ص - 09:45 ص', subject: 'اختبار قصير', className: 'الصف الثامن (أ)', room: 'قاعة 102', type: 'اختبار' },
      { id: 2, time: '10:00 ص - 10:45 ص', subject: 'أنشطة وتطبيقات', className: 'الصف التاسع (أ)', room: 'مختبر الحاسوب', type: 'نشاط' },
    ]
  };

  const currentDayClasses = weeklySchedule[selectedDay] || [];

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans" dir="rtl">
      {/* السايدبار الذكي */}
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        {/* النافبار الذكي */}
        <Navbar />

        <main className="p-6 lg:p-8 space-y-8 max-w-7xl mx-auto w-full">
         
          {/* بانر العنوان العلوي */}
          <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-blue-950 p-8 rounded-3xl text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
            <div className="absolute -left-12 -bottom-12 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
           
            <div className="relative z-10 space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-200 text-xs font-bold border border-blue-400/20">
                <Calendar className="w-3.5 h-3.5" /> الجدول الدراسي الأسبوعي
              </div>
              <h1 className="text-3xl font-black">جدول الحصص والمواعيد</h1>
              <p className="text-blue-100/80 text-sm">استعرض جدول حصصك الأسبوعي، القاعات الدراسية، والأوقات المخصصة لكل صف.</p>
            </div>

            <div className="flex items-center gap-3 relative z-10">
              <button
                onClick={() => alert('تم تنزيل الجدول كملف PDF بنجاح!')}
                className="bg-white/10 hover:bg-white/25 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/20 text-xs font-bold flex items-center gap-2 text-white transition-all cursor-pointer shadow-lg"
              >
                <Download className="w-4 h-4" /> تحميل الجدول (PDF)
              </button>
            </div>
          </div>

          {/* اختيار أيام الأسبوع (أزرار التبديل) */}
          <div className="bg-white p-3 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-start sm:justify-center gap-2 overflow-x-auto">
            {days.map((day) => (
              <button
                key={day}
                onClick={() => setSelectedDay(day)}
                className={`px-6 py-3 rounded-2xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                  selectedDay === day
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/25'
                    : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                }`}
              >
                {day}
              </button>
            ))}
          </div>

          {/* محتوى الحصص لليوم المحدد */}
          <div className="space-y-4">
            <div className="flex items-center justify-between px-2">
              <h3 className="text-lg font-black text-gray-900 flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-600" /> الحصص المقرر إعطاؤها يوم {selectedDay}
              </h3>
              <span className="text-xs bg-blue-50 text-blue-700 px-3 py-1 rounded-xl font-bold">
                {currentDayClasses.length} حصص مسجلة
              </span>
            </div>

            {currentDayClasses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {currentDayClasses.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 space-y-4 hover:border-blue-300 hover:shadow-md transition-all group relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-2 h-full bg-blue-600"></div>
                   
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold bg-blue-50 text-blue-700 px-3 py-1 rounded-xl">
                        {item.type}
                      </span>
                      <span className="text-xs font-semibold text-gray-400 flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {item.time}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h4 className="text-base font-black text-gray-900 group-hover:text-blue-600 transition-colors">
                        {item.subject}
                      </h4>
                      <p className="text-xs font-bold text-gray-600 flex items-center gap-1.5 pt-1">
                        <BookOpen className="w-3.5 h-3.5 text-indigo-600" /> {item.className}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500 font-semibold">
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-rose-500" /> {item.room}
                      </span>
                      <span className="text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-lg font-bold flex items-center gap-1">
                        <CheckCircle className="w-3.5 h-3.5" /> مؤكدة
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white p-12 rounded-3xl text-center space-y-3 border border-gray-100 shadow-sm">
                <div className="w-12 h-12 bg-gray-50 text-gray-400 rounded-2xl flex items-center justify-center mx-auto">
                  <AlertCircle className="w-6 h-6" />
                </div>
                <h4 className="text-base font-bold text-gray-900">لا توجد حصص دراسية في هذا اليوم</h4>
                <p className="text-xs text-gray-500">يوم عطلة أو لا يوجد مقررات مسندة في جدول اليوم.</p>
              </div>
            )}
          </div>

        </main>
      </div>
    </div>
  );
}