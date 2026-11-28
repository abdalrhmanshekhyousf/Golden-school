import React, { useState } from 'react';
import { Clock, BookOpen, User, Plus, X, Trash2 } from 'lucide-react';
import Sidebar from '../../components/Sidbar';
import Navbar from '../../components/Navbar';
import { useSchoolCollection } from '../../hooks/useSchoolCollection';
import { useSchoolUsers } from '../../hooks/useSchoolUsers';
import { addSchoolDoc, deleteSchoolDoc, logActivity } from '../../services/schoolData';

export default function Schedules() {
  // توليد قائمة الصفوف والشعب من الأول إلى التاسع (شعبتين أ و ب)
  const gradesList = [];
  for (let i = 1; i <= 9; i++) {
    gradesList.push(`الصف التاسع ${i === 1 ? 'الأول' : i === 2 ? 'الثاني' : i === 3 ? 'الثالث' : i === 4 ? 'الرابع' : i === 5 ? 'الخامس' : i === 6 ? 'السادس' : i === 7 ? 'السابع' : i === 8 ? 'الثامن' : 'التاسع'} (أ)`);
    gradesList.push(`الصف التاسع ${i === 1 ? 'الأول' : i === 2 ? 'الثاني' : i === 3 ? 'الثالث' : i === 4 ? 'الرابع' : i === 5 ? 'الخامس' : i === 6 ? 'السادس' : i === 7 ? 'السابع' : i === 8 ? 'الثامن' : 'التاسع'} (ب)`);
  }

  // تصحيح تسميات الصفوف لتكون دقيقة (من الأول إلى التاسع بشعبتين أ و ب)
  const arabicGrades = ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع'];
  const allClasses = [];
  arabicGrades.forEach(grade => {
    allClasses.push(`الصف ${grade} (أ)`);
    allClasses.push(`الصف ${grade} (ب)`);
  });

  const [selectedClass, setSelectedClass] = useState(allClasses[0]);
  const [activeDay, setActiveDay] = useState('الأحد');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // قائمة المواد المطلوبة
  const subjectsList = [
    'لغة عربية',
    'رياضيات',
    'علوم',
    'لغة إنجليزية',
    'لغة تركية',
    'ديانة',
    'تربية رياضة',
    'موسيقى',
    'رسم'
  ];

  // الحصص من Firestore: schools/{schoolId}/schedules
  const { data: schedulesData, loading, schoolId } = useSchoolCollection('schedules');
  const { users } = useSchoolUsers();
  const teachers = users.filter((u) => u.raw.role === 'teacher');

  // حقول الحصة الجديدة
  const emptySchedule = {
    period: 'الحصة الأولى',
    time: '08:00 - 08:45',
    subject: 'لغة عربية',
    teacherId: '',
    teacher: '',
    room: 'قاعة 101'
  };
  const [newSchedule, setNewSchedule] = useState(emptySchedule);

  // إضافة الحصة إلى قاعدة البيانات
  const handleAddSchedule = async (e) => {
    e.preventDefault();
    if (!newSchedule.teacherId) {
      alert('الرجاء اختيار المعلم');
      return;
    }
    try {
      await addSchoolDoc(schoolId, 'schedules', { className: selectedClass, day: activeDay, ...newSchedule });
      logActivity(schoolId, `تمت إضافة حصة ${newSchedule.subject} لـ ${selectedClass} يوم ${activeDay}`, 'update');
      setIsModalOpen(false);
      setNewSchedule(emptySchedule);
    } catch (err) {
      alert('تعذر حفظ الحصة: ' + err.message);
    }
  };

  const handleDeleteSchedule = async (item) => {
    if (!window.confirm(`حذف حصة ${item.subject}؟`)) return;
    try {
      await deleteSchoolDoc(schoolId, 'schedules', item.id);
    } catch (err) {
      alert('تعذر حذف الحصة: ' + err.message);
    }
  };

  const days = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'];

  // فلترة الجداول حسب الصف المختار واليوم الحالي
  const filteredSchedules = schedulesData.filter(
    item => item.className === selectedClass && item.day === activeDay
  );

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans" dir="rtl">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />

        <main className="p-6 lg:p-8 space-y-8 max-w-7xl mx-auto w-full">
         
          {/* رأس الصفحة */}
          <div className="bg-gray-900 p-8 rounded-3xl text-white shadow-xl flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-black mb-2">جداول الحصص الدراسية</h1>
              <p className="text-gray-300 text-sm">إدارة وتوزيع الحصص الأسبوعية للمراحل الدراسية من الأول حتى التاسع.</p>
            </div>
            <button
              onClick={() => setIsModalOpen(true)}
              className="bg-amber-500 hover:bg-amber-600 text-gray-950 font-bold px-6 py-3 rounded-2xl transition-all flex items-center gap-2 shadow-lg"
            >
              <Plus className="w-5 h-5" />
              إضافة حصة جديدة
            </button>
          </div>

          {/* شريط اختيار الصف والشعبة والأيام */}
          <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 w-full md:w-auto">
              <BookOpen className="w-5 h-5 text-amber-500 shrink-0" />
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="font-bold text-gray-900 bg-gray-50 px-4 py-2.5 rounded-xl border border-gray-200 outline-none cursor-pointer w-full md:w-64"
              >
                {allClasses.map((cls, idx) => (
                  <option key={idx} value={cls}>{cls}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
              {days.map((day) => (
                <button
                  key={day}
                  onClick={() => setActiveDay(day)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all shrink-0 ${
                    activeDay === day ? 'bg-amber-500 text-gray-950 shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          {/* شبكة عرض الحصص */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredSchedules.length > 0 ? (
              filteredSchedules.map((item) => (
                <div key={item.id} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 space-y-4 hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-xl bg-amber-50 text-amber-700 text-xs font-bold">
                      {item.period}
                    </span>
                    <span className="text-xs text-gray-400 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-amber-500" />
                      {item.time}
                      <button onClick={() => handleDeleteSchedule(item)} title="حذف" className="mr-2 p-1.5 rounded-lg text-gray-300 hover:text-red-600 hover:bg-red-50 cursor-pointer">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-black text-gray-900">{item.subject}</h3>
                    <p className="text-xs text-gray-500 flex items-center gap-1.5 mt-1">
                      <User className="w-3.5 h-3.5 text-gray-400" />
                      {item.teacher}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500">
                    <span>القاعة:</span>
                    <span className="font-bold text-gray-800 bg-gray-50 px-3 py-1 rounded-lg">
                      {item.room}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full py-16 text-center bg-white rounded-3xl border border-gray-100 text-gray-400 font-bold shadow-sm">
                {loading ? 'جاري التحميل...' : `لا توجد حصص مسجلة لـ (${selectedClass}) في يوم ${activeDay}. اضغط على "إضافة حصة جديدة" لإضافتها.`}
              </div>
            )}
          </div>

        </main>
      </div>

      {/* نافذة (Modal) إضافة حصة */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-6 shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between border-b pb-4">
              <h2 className="text-xl font-black text-gray-900">إضافة حصة جديدة لـ {selectedClass} ({activeDay})</h2>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-xl hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSchedule} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">المادة الدراسية</label>
                <select
                  value={newSchedule.subject}
                  onChange={(e) => setNewSchedule({...newSchedule, subject: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none focus:border-amber-500"
                >
                  {subjectsList.map((sub, idx) => (
                    <option key={idx} value={sub}>{sub}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">اسم المعلم</label>
                <select
                  value={newSchedule.teacherId}
                  onChange={(e) => {
                    const t = teachers.find((x) => x.id === e.target.value);
                    setNewSchedule({...newSchedule, teacherId: e.target.value, teacher: t ? t.name : ''});
                  }}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none focus:border-amber-500"
                  required
                >
                  <option value="">{teachers.length ? 'اختر المعلم' : 'أضف معلمين أولاً من إدارة المستخدمين'}</option>
                  {teachers.map((t) => <option key={t.id} value={t.id}>{t.name}{t.department !== '-' ? ` (${t.department})` : ''}</option>)}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">الحصة</label>
                  <select
                    value={newSchedule.period}
                    onChange={(e) => setNewSchedule({...newSchedule, period: e.target.value})}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none"
                  >
                    <option value="الحصة الأولى">الحصة الأولى</option>
                    <option value="الحصة الثانية">الحصة الثانية</option>
                    <option value="الحصة الثالثة">الحصة الثالثة</option>
                    <option value="الحصة الرابعة">الحصة الرابعة</option>
                    <option value="الحصة الخامسة">الحصة الخامسة</option>
                    <option value="الحصة السادسة">الحصة السادسة</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">التوقيت</label>
                  <input
                    type="text"
                    value={newSchedule.time}
                    onChange={(e) => setNewSchedule({...newSchedule, time: e.target.value})}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">القاعة / الغرفة الصفية</label>
                <input
                  type="text"
                  value={newSchedule.room}
                  onChange={(e) => setNewSchedule({...newSchedule, room: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-gray-100 text-gray-700 font-bold text-sm hover:bg-gray-200 transition-colors"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-amber-500 text-gray-950 font-bold text-sm hover:bg-amber-600 transition-colors shadow-md"
                >
                  حفظ الحصة
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}