import React, { useState } from 'react';
import { BookOpen, Calendar, CheckCircle2, FileText, Send } from 'lucide-react';
import Sidebar from '../../components/Sidbar';
import Navbar from '../../components/Navbar';
import { useAuth } from '../../context/AuthContext';
import { useClassAttendance } from '../../hooks/useClassAttendance';
import { addSchoolDoc, logActivity } from '../../services/schoolData';
import { sendNotification } from '../../services/notifications';
import { t, dir } from '../../i18n';

export default function TeacherDashboard() {
  const { user, schoolId } = useAuth();

  // 1. حقول الواجب الجديد
  const [assignmentTitle, setAssignmentTitle] = useState('');
  const [selectedSubject, setSelectedSubject] = useState(user?.subject || '');
  const [dueDate, setDueDate] = useState('');
  const [totalMarks, setTotalMarks] = useState('');
  const [publishing, setPublishing] = useState(false);

  // 2. الحضور السريع لليوم (من Firestore)
  const {
    classes, selectedClass, setSelectedClass, students, handleStatusChange,
    save: handleSaveAttendance, saved: attendanceSaved, saving,
  } = useClassAttendance();

  // إنشاء الواجب في Firestore وإرسال إشعار لطلاب الصف
  const handleCreateAssignment = async (e) => {
    e.preventDefault();
    if (!assignmentTitle || !selectedSubject || !dueDate || !totalMarks || !selectedClass) {
      alert(t('يرجى ملء جميع حقول الواجب!'));
      return;
    }
    setPublishing(true);
    try {
      await addSchoolDoc(schoolId, 'assignments', {
        title: assignmentTitle,
        subject: selectedSubject,
        className: selectedClass,
        dueDate,
        totalMarks: Number(totalMarks),
        teacherId: user.id,
        teacherName: user.name,
      });
      await sendNotification(schoolId, {
        title: `واجب جديد في مادة ${selectedSubject}`,
        message: `قام ${user.name} بإدراج واجب جديد: "${assignmentTitle}". يرجى التسليم قبل ${dueDate}.`,
        sender: user.name,
        className: selectedClass,
      });
      logActivity(schoolId, `نشر ${user.name} واجب "${assignmentTitle}" لـ ${selectedClass}`, 'add');
      setAssignmentTitle('');
      setDueDate('');
      setTotalMarks('');
      alert(t('تم نشر الواجب وإرسال الإشعار للطلاب بنجاح!'));
    } catch (err) {
      alert(t('تعذر نشر الواجب: ') + err.message);
    } finally {
      setPublishing(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50" dir={dir()}>
      <Sidebar/>
      {/* المحتوى الرئيسي أولاً في الـ DOM ليكون على اليسار، أو نعكس ترتيب الـ Flex حسب رغبتك */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* شريط التنقل العلوي */}
        <Navbar />

        {/* محتوى الصفحة */}
        <main className="p-6 max-w-7xl mx-auto w-full space-y-8">
          {/* رأس الصفحة */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-800">{t('لوحة تحكم المعلم')}</h1>
              <p className="text-gray-500 text-sm mt-1">{t('إدارة الواجبات، الحضور، وتفاعل الطلاب بسهولة.')}</p>
            </div>
            <div className="bg-blue-50 text-blue-600 px-4 py-2 rounded-xl font-medium text-sm flex items-center gap-2">
              <BookOpen size={18} />
              <span>{t('الكادر التعليمي')}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
           
            {/* قسم إنشاء واجب جديد */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                  <FileText size={22} />
                </div>
                <h2 className="text-lg font-bold text-gray-800">{t('إضافة واجب دراسي جديد')}</h2>
              </div>

              <form onSubmit={handleCreateAssignment} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{t('عنوان الواجب')}</label>
                  <input
                    type="text"
                    value={assignmentTitle}
                    onChange={(e) => setAssignmentTitle(e.target.value)}
                    placeholder={t('مثال: حل تمارين الوحدة الأولى')}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t('المادة الدراسية')}</label>
                    <input
                      type="text"
                      value={selectedSubject}
                      onChange={(e) => setSelectedSubject(e.target.value)}
                      placeholder={t('مثال: الرياضيات')}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t('الصف')}</label>
                    <select
                      value={selectedClass}
                      onChange={(e) => setSelectedClass(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                      required
                    >
                      {classes.length === 0 && <option value="">{t('لا يوجد طلاب بعد')}</option>}
                      {classes.map((c) => <option key={c} value={c}>{t(c)}</option>)}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t('تاريخ التسليم')}</label>
                    <input
                      type="date"
                      value={dueDate}
                      onChange={(e) => setDueDate(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">{t('الدرجة الكلية')}</label>
                    <input
                      type="number"
                      value={totalMarks}
                      onChange={(e) => setTotalMarks(e.target.value)}
                      placeholder="100"
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full mt-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-100"
                >
                  <Send size={18} />
                  <span>{publishing ? t('جاري النشر...') : t('نشر الواجب وإرسال إشعار للطلاب')}</span>
                </button>
              </form>
            </div>

            {/* قسم إدارة الحضور والغياب */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                      <Calendar size={22} />
                    </div>
                    <h2 className="text-lg font-bold text-gray-800">{t('سجل الحضور والغياب السريع')}</h2>
                  </div>
                  {attendanceSaved && (
                    <span className="text-xs bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-medium flex items-center gap-1">
                      <CheckCircle2 size={14} /> {t('تم الحفظ')}
                    </span>
                  )}
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-start text-sm">
                    <thead className="bg-gray-50 text-gray-500">
                      <tr>
                        <th className="p-3 rounded-s-xl">{t('اسم الطالب')}</th>
                        <th className="p-3 rounded-e-xl text-center">{t('الحالة')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {students.length === 0 && (<tr><td colSpan="2" className="p-6 text-center text-gray-400 text-xs">{t('لا يوجد طلاب في هذا الصف')}</td></tr>)}
                      {students.map((student) => (
                        <tr key={student.id} className="hover:bg-gray-50/50">
                          <td className="p-3 font-medium text-gray-800">{t(student.name)}</td>
                          <td className="p-3 text-center">
                            <select
                              value={student.status}
                              onChange={(e) => handleStatusChange(student.id, e.target.value)}
                              className="px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-medium bg-white"
                            >
                              <option value="present">{t('حاضر')}</option>
                              <option value="absent">{t('غائب')}</option>
                              <option value="late">{t('متأخر')}</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <button
                onClick={handleSaveAttendance}
                className="w-full mt-6 bg-emerald-600 hover:bg-emerald-700 text-white font-medium py-2.5 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-100"
              >
                <CheckCircle2 size={18} />
                <span>{saving ? t('جاري الحفظ...') : t(`حفظ حضور ${selectedClass || ''} لليوم`)}</span>
              </button>
            </div>

          </div>
        </main>
      </div>

      {/* القائمة الجانبية أصبحت في اليمين عبر وضعها بعد المحتوى في Flex (أو استخدم flex-row-reverse إذا تطلب الأمر) */}
     
    </div>
  );
}