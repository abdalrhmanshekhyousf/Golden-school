import React, { useMemo, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useSchoolCollection } from '../../hooks/useSchoolCollection';
import { currentSchoolDay, groupScheduleByDay, periodStatus } from '../../services/schedule';
import {
  Calendar as CalendarIcon,
  Clock,
  User,
  MapPin
} from 'lucide-react';
import Sidebar from '../../components/Sidbar';
import Navbar from '../../components/Navbar';
import { t, dir } from '../../i18n';

// أيام الأسبوع المتاحة
const daysOfWeek = [
  { id: 'sun', name: 'الأحد' },
  { id: 'mon', name: 'الإثنين' },
  { id: 'tue', name: 'الثلاثاء' },
  { id: 'wed', name: 'الأربعاء' },
  { id: 'thu', name: 'الخميس' },
];

export default function StudentTimetable() {
  const { user } = useAuth();
  const [activeDay, setActiveDay] = useState(
    () => daysOfWeek.find((d) => d.name === currentSchoolDay())?.id || 'sun',
  );

  // جدول صف الطالب من Firestore (يضعه مدير المدرسة)
  const { data: schedules } = useSchoolCollection('schedules', { field: 'className', value: user?.class });
  const timetableData = useMemo(() => {
    const byDay = groupScheduleByDay(schedules.filter((s) => s.className === user.class));
    return Object.fromEntries(daysOfWeek.map((d) => [
      d.id,
      byDay[d.name].map((p) => ({ ...p, status: periodStatus(d.name, p.time) })),
    ]));
  }, [schedules, user.class]);

  const currentDaySchedule = timetableData[activeDay] || [];

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans" dir={dir()}>
      {/* السايدبار الخاص بالطالب */}
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        {/* النافبار */}
        <Navbar />

        <main className="p-6 lg:p-8 space-y-8 max-w-7xl mx-auto w-full">
         
          {/* بانر العنوان */}
          <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-blue-950 p-8 rounded-3xl text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
            <div className="absolute -end-12 -bottom-12 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
           
            <div className="relative z-10 space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-200 text-xs font-bold border border-blue-400/20">
                <CalendarIcon className="w-3.5 h-3.5 text-blue-300" /> {t('تنظيم الوقت الأكاديمي')}
              </div>
              <h1 className="text-3xl font-black">{t('الجدول الدراسي الأسبوعي')}</h1>
              <p className="text-blue-100/80 text-sm">{t('تابع حصصك الدراسية اليومية، أوقاتها، والقاعات المقررة لكل مادة.')}</p>
            </div>

            <div className="bg-white/10 backdrop-blur-md px-5 py-3 rounded-2xl border border-white/10 text-center relative z-10">
              <span className="block text-2xl font-black text-amber-300">{t(user?.class || '-')}</span>
              <span className="text-[10px] text-blue-200 font-bold">{t('الشعبة الدراسية')}</span>
            </div>
          </div>

          {/* شريط اختيار أيام الأسبوع */}
          <div className="bg-white p-4 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between gap-2 overflow-x-auto">
            {daysOfWeek.map((day) => {
              const isActive = activeDay === day.id;
              return (
                <button
                  key={day.id}
                  onClick={() => setActiveDay(day.id)}
                  className={`flex-1 min-w-[110px] py-3.5 px-4 rounded-2xl text-xs font-black transition-all cursor-pointer flex flex-col items-center gap-1 ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25 scale-105'
                      : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <span className="text-sm">{t(day.name)}</span>
                  <span className={`text-[10px] font-normal ${isActive ? 'text-blue-100' : 'text-gray-400'}`}>
                    {t(timetableData[day.id].length)} {t('حصص')}
                  </span>
                </button>
              );
            })}
          </div>

          {/* عرض تفاصيل جدول اليوم المحدد */}
          <div className="bg-white p-6 lg:p-8 rounded-3xl shadow-sm border border-gray-100 space-y-6">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <h3 className="text-lg font-black text-gray-900 flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-600" /> {t('حصص يوم')} <span className="text-blue-600">{t(daysOfWeek.find(d => d.id === activeDay)?.name)}</span>
              </h3>
              <span className="text-xs font-bold bg-blue-50 text-blue-700 px-3 py-1.5 rounded-xl">
                {t('إجمالي حصص اليوم:')} {t(currentDaySchedule.length)}
              </span>
            </div>

            {/* قائمة الحصص على شكل كاردات أنيقة أو جدول */}
            <div className="grid grid-cols-1 gap-4">
              {currentDaySchedule.map((item, index) => (
                <div
                  key={index}
                  className={`p-5 rounded-3xl border transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4 ${
                    item.status === 'جارية حالياً'
                      ? 'bg-blue-50/60 border-blue-200 shadow-sm'
                      : 'bg-gray-50/70 border-gray-100 hover:border-gray-200'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-xs ${
                      item.status === 'جارية حالياً' ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20 animate-pulse' : 'bg-white text-blue-900 shadow-sm'
                    }`}>
                      {index + 1}
                    </div>

                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-blue-600 bg-blue-100/60 px-2.5 py-0.5 rounded-lg">
                          {t(item.period)}
                        </span>
                        <span className="text-xs text-gray-400 font-semibold flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {t(item.time)}
                        </span>
                      </div>
                      <h4 className="text-base font-black text-gray-900">{t(item.subject)}</h4>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 w-full md:w-auto justify-between md:justify-end pt-3 md:pt-0 border-t md:border-t-0 border-gray-200/60">
                    <div className="flex items-center gap-2 text-xs font-bold text-gray-700 bg-white px-3.5 py-2 rounded-xl shadow-sm border border-gray-100">
                      <User className="w-3.5 h-3.5 text-indigo-600" /> {t(item.teacher)}
                    </div>

                    <div className="flex items-center gap-2 text-xs font-bold text-gray-700 bg-white px-3.5 py-2 rounded-xl shadow-sm border border-gray-100">
                      <MapPin className="w-3.5 h-3.5 text-rose-500" /> {t(item.room)}
                    </div>

                    <span className={`px-3 py-1.5 rounded-xl text-xs font-bold ${
                      item.status === 'جارية حالياً' ? 'bg-blue-600 text-white shadow-sm' :
                      item.status === 'منتهية' ? 'bg-gray-200/70 text-gray-600' : 'bg-emerald-50 text-emerald-700'
                    }`}>
                      {t(item.status)}
                    </span>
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