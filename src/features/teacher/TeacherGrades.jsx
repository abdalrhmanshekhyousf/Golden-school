import React, { useMemo, useState } from 'react';
import {
  FileText,
  PlusCircle,
  CheckCircle2,
  Clock,
  BookOpen,
  Save,
  X,
  CheckCircle
} from 'lucide-react';
import Sidebar from '../../components/Sidbar';
import Navbar from '../../components/Navbar';
import { useAuth } from '../../context/AuthContext';
import { useSchoolCollection } from '../../hooks/useSchoolCollection';
import { useSchoolUsers } from '../../hooks/useSchoolUsers';
import { addSchoolDoc, setSchoolDoc, logActivity, byNewest, submissionId } from '../../services/schoolData';
import { sendNotification } from '../../services/notifications';
import { sortClasses } from '../../services/classes';
import { t, dir } from '../../i18n';

const NO_ASSIGNMENT = { id: null, title: 'لا يوجد واجب محدد', subject: '-', className: '-', totalMarks: 0 };

export default function TeacherGrades() {
  const { user, schoolId } = useAuth();
  const { users } = useSchoolUsers();
  const { data: allAssignments } = useSchoolCollection('assignments');
  const { data: allSubmissions } = useSchoolCollection('submissions');

  // واجبات هذا المعلم فقط
  const assignments = useMemo(
    () => allAssignments.filter((a) => a.teacherId === user.id).sort(byNewest),
    [allAssignments, user.id],
  );
  const classes = useMemo(
    () => sortClasses([...new Set(users.filter((u) => u.raw.role === 'student' && u.raw.class).map((u) => u.raw.class))]),
    [users],
  );

  // الواجب المحدد حالياً للعرض أو التصحيح
  const [selectedId, setSelectedId] = useState(null);
  const selectedAssignment = assignments.find((a) => a.id === selectedId) || assignments[0] || NO_ASSIGNMENT;
  const setSelectedAssignment = (a) => { setSelectedId(a.id); setDraft({}); };

  // حالة نافذة إضافة واجب جديد
  const [isModalOpen, setIsModalOpen] = useState(false);
  const emptyAssignment = { title: '', subject: user?.subject || '', className: '', dueDate: '', totalMarks: 20 };
  const [newAssignment, setNewAssignment] = useState(emptyAssignment);

  const [draft, setDraft] = useState({}); // { studentId: { grade, feedback } }
  const [successMsg, setSuccessMsg] = useState(false);
  const [saving, setSaving] = useState(false);

  // إضافة واجب جديد
  const handleAddAssignment = async (e) => {
    e.preventDefault();
    const className = newAssignment.className || classes[0];
    if (!newAssignment.title || !newAssignment.dueDate || !className) return;
    try {
      const ref = await addSchoolDoc(schoolId, 'assignments', {
        ...newAssignment,
        className,
        totalMarks: Number(newAssignment.totalMarks) || 0,
        teacherId: user.id,
        teacherName: user.name,
      });
      sendNotification(schoolId, {
        title: `واجب جديد في مادة ${newAssignment.subject}`,
        message: `"${newAssignment.title}" - آخر موعد للتسليم ${newAssignment.dueDate}`,
        sender: user.name,
        className,
      });
      logActivity(schoolId, `نشر ${user.name} واجب "${newAssignment.title}" لـ ${className}`, 'add');
      setSelectedId(ref.id);
      setIsModalOpen(false);
      setNewAssignment(emptyAssignment);
    } catch (err) {
      alert(t('تعذر إضافة الواجب: ') + err.message);
    }
  };

  // كل طلاب صف الواجب + تسليماتهم المحفوظة + التعديلات غير المحفوظة
  const currentSubmissions = useMemo(() => {
    if (!selectedAssignment.id) return [];
    const subs = Object.fromEntries(
      allSubmissions.filter((s) => s.assignmentId === selectedAssignment.id).map((s) => [s.studentId, s]),
    );
    return users
      .filter((u) => u.raw.role === 'student' && u.raw.class === selectedAssignment.className)
      .map((u) => {
        const s = subs[u.id] || {};
        return {
          studentId: u.id,
          studentName: u.name,
          status: s.status || 'لم يتم التسليم',
          submittedDate: s.submittedDate || '-',
          answer: s.answer || '',
          grade: draft[u.id]?.grade ?? s.grade ?? '',
          feedback: draft[u.id]?.feedback ?? s.feedback ?? '',
        };
      });
  }, [users, allSubmissions, selectedAssignment, draft]);

  // تعديل درجة طالب أو ملاحظاته في الواجب الحالي
  const handleGradeChange = (studentId, field, value) => {
    setDraft((d) => ({ ...d, [studentId]: { ...d[studentId], [field]: value } }));
    setSuccessMsg(false);
  };

  // حفظ العلامات: في التسليم + في سجل علامات الطالب
  const handleSaveAll = async () => {
    const a = selectedAssignment;
    const changed = currentSubmissions.filter((s) => draft[s.studentId]);
    if (!changed.length) return;
    setSaving(true);
    try {
      await Promise.all(changed.flatMap((s) => {
        const grade = s.grade === '' ? null : Number(s.grade);
        const writes = [
          setSchoolDoc(schoolId, 'submissions', submissionId(a.id, s.studentId), {
            assignmentId: a.id, studentId: s.studentId, studentName: s.studentName,
            status: s.status, grade, feedback: s.feedback,
          }),
        ];
        if (grade !== null) {
          writes.push(setSchoolDoc(schoolId, 'grades', `asg_${a.id}_${s.studentId}`, {
            studentId: s.studentId, studentName: s.studentName, subject: a.subject,
            examName: a.title, score: grade, maxScore: a.totalMarks,
            date: new Date().toISOString().slice(0, 10), teacherId: user.id, feedback: s.feedback,
          }));
        }
        return writes;
      }));
      logActivity(schoolId, `صحّح ${user.name} واجب "${a.title}"`, 'edit');
      setDraft({});
      setSuccessMsg(true);
      setTimeout(() => setSuccessMsg(false), 4000);
    } catch (err) {
      alert(t('تعذر حفظ العلامات: ') + err.message);
    } finally {
      setSaving(false);
    }
  };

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
                <FileText className="w-3.5 h-3.5" /> {t('الأنشطة والمهام المدرسية')}
              </div>
              <h1 className="text-3xl font-black">{t('إدارة الواجبات وتصحيحها')}</h1>
              <p className="text-blue-100/80 text-sm">{t('أنشئ واجبات جديدة لطلابك، استعرض تسليماتهم، وضع علامات التصحيح والملاحظات بكل سهولة.')}</p>
            </div>

            <div className="relative z-10">
              <button
                onClick={() => setIsModalOpen(true)}
                className="bg-white text-blue-950 hover:bg-blue-50 font-black px-6 py-3.5 rounded-2xl text-xs flex items-center gap-2 shadow-lg transition-all cursor-pointer"
              >
                <PlusCircle className="w-4 h-4 text-blue-600" /> {t('إضافة واجب جديد')}
              </button>
            </div>
          </div>

          {/* قائمة الواجبات الحالية (اختيار الواجب لعرض تسليماته) */}
          <div className="space-y-4">
            <h3 className="text-base font-black text-gray-900 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-blue-600" /> {t('اختر واجب لاستعراض وتصحيح حلول الطلاب:')}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {assignments.map((assignment) => {
                const isSelected = selectedAssignment.id === assignment.id;
                return (
                  <div
                    key={assignment.id}
                    onClick={() => setSelectedAssignment(assignment)}
                    className={`p-5 rounded-3xl border transition-all cursor-pointer space-y-3 ${
                      isSelected
                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20 border-blue-600'
                        : 'bg-white text-gray-900 hover:border-blue-300 border-gray-100 shadow-sm'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] px-3 py-1 rounded-xl font-bold ${
                        isSelected ? 'bg-white/20 text-white' : 'bg-blue-50 text-blue-700'
                      }`}>
                        {t(assignment.subject)} - {t(assignment.className)}
                      </span>
                      <span className={`text-xs font-semibold ${isSelected ? 'text-blue-100' : 'text-gray-400'}`}>
                        {t('من')} {t(assignment.totalMarks)} {t('درجة')}
                      </span>
                    </div>

                    <h4 className="font-black text-base">{t(assignment.title)}</h4>

                    <div className={`pt-3 border-t flex items-center justify-between text-xs font-semibold ${
                      isSelected ? 'border-white/20 text-blue-100' : 'border-gray-100 text-gray-500'
                    }`}>
                      <span>{t('آخر موعد:')} {t(assignment.dueDate)}</span>
                      <span className="font-bold">{t('انقر للتصحيح ←')}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* جدول تسليمات وتصحيح الواجب المحدد */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-black text-gray-900">
                  {t('تصحيح حلول الواجب:')} <span className="text-blue-600">{t(selectedAssignment.title)}</span>
                </h3>
                <p className="text-xs text-gray-500 font-medium mt-0.5">
                  {t('المادة:')} {t(selectedAssignment.subject)} {t('• الصف:')} {t(selectedAssignment.className)} {t('• العلامة العظمى:')} {t(selectedAssignment.totalMarks)}
                </p>
              </div>

              <span className="text-xs font-bold bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-xl w-fit">
                {t('إجمالي الطلاب:')} {t(currentSubmissions.length)}
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-start">
                <thead>
                  <tr className="border-b border-gray-100 text-gray-400 text-xs font-black">
                    <th className="pb-4 ps-4">#</th>
                    <th className="pb-4">{t('اسم الطالب')}</th>
                    <th className="pb-4">{t('حالة التسليم')}</th>
                    <th className="pb-4 text-center">{t('العلامة الممنوحة (من')} {t(selectedAssignment.totalMarks)})</th>
                    <th className="pb-4">{t('ملاحظات المعلم / التغذية الراجعة')}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm font-bold text-gray-700">
                  {currentSubmissions.map((sub, index) => (
                    <tr key={sub.studentId} className="hover:bg-gray-50/60 transition-colors">
                      <td className="py-4 ps-4 text-xs text-gray-400 font-semibold">{index + 1}</td>
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-black text-xs">
                            {sub.studentName.charAt(0)}
                          </div>
                          <div>
                            <span className="text-gray-900 text-xs sm:text-sm block">{t(sub.studentName)}</span>
                            <span className="text-[10px] text-gray-400 font-normal">{t('تاريخ التسليم:')} {t(sub.submittedDate)}</span>
                            {sub.answer && <span className="text-[11px] text-blue-700 font-normal block mt-1 max-w-xs">{t('الحل:')} {t(sub.answer)}</span>}
                          </div>
                        </div>
                      </td>
                      <td className="py-4">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs font-bold ${
                          sub.status === 'تم التسليم' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                        }`}>
                          {sub.status === 'تم التسليم' ? <CheckCircle className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
                          {t(sub.status)}
                        </span>
                      </td>
                      <td className="py-4 text-center">
                        <input
                          type="number"
                          min="0"
                          max={selectedAssignment.totalMarks}
                          value={sub.grade}
                          placeholder={t('وضع العلامة')}
                          onChange={(e) => handleGradeChange(sub.studentId, 'grade', e.target.value)}
                          className="w-24 bg-gray-50 border border-gray-200 text-center rounded-xl py-2 text-xs font-black text-gray-800 focus:outline-none focus:border-blue-600 transition-all"
                        />
                      </td>
                      <td className="py-4">
                        <input
                          type="text"
                          value={sub.feedback}
                          placeholder={t('أضف ملاحظة أو تصحيح للطالب...')}
                          onChange={(e) => handleGradeChange(sub.studentId, 'feedback', e.target.value)}
                          className="w-full bg-gray-50 border border-gray-200 px-4 py-2 rounded-xl text-xs font-bold text-gray-800 focus:outline-none focus:border-blue-600 transition-all"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* شريط الحفظ */}
            <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4">
              {successMsg ? (
                <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 px-4 py-2 rounded-2xl text-xs font-bold border border-emerald-200 animate-bounce">
                  <CheckCircle2 className="w-4 h-4" /> {t('تم حفظ التصحيح والدرجات بنجاح وإرسالها للطلاب!')}
                </div>
              ) : (
                <span className="text-xs text-gray-400 font-medium">{t('يمكنك تعديل العلامات وإضافة الملاحظات في أي وقت.')}</span>
              )}

              <button
                onClick={handleSaveAll}
                disabled={saving}
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-bold px-8 py-3 rounded-2xl text-xs flex items-center justify-center gap-2 shadow-lg shadow-blue-600/25 transition-all cursor-pointer"
              >
                <Save className="w-4 h-4" /> {saving ? t('جاري الحفظ...') : t('حفظ واعتماد التصحيح')}
              </button>
            </div>

          </div>

        </main>
      </div>

      {/* نافذة منبثقة لإضافة واجب جديد (Modal) */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-gray-100 animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <h3 className="text-lg font-black text-gray-900 flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-blue-600" /> {t('إضافة واجب دراسي جديد')}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="w-8 h-8 rounded-xl bg-gray-50 text-gray-400 hover:text-gray-700 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleAddAssignment} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-700">{t('عنوان الواجب / الوظيفية')}</label>
                <input
                  type="text"
                  required
                  placeholder={t('مثال: وظيفية الفصل الثاني - الجبر')}
                  value={newAssignment.title}
                  onChange={(e) => setNewAssignment({...newAssignment, title: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-xs font-bold text-gray-800 focus:outline-none focus:border-blue-600"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700">{t('الصف الدراسي')}</label>
                  <select
                    value={newAssignment.className || classes[0] || ''}
                    onChange={(e) => setNewAssignment({...newAssignment, className: e.target.value})}
                    className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-xs font-bold text-gray-800 focus:outline-none focus:border-blue-600"
                  >
                    {classes.length === 0 && <option value="">{t('لا يوجد طلاب بعد')}</option>}
                    {classes.map((c) => <option key={c} value={c}>{t(c)}</option>)}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700">{t('المادة التعليمية')}</label>
                  <input
                    type="text"
                    required
                    placeholder={t('مثال: رياضيات')}
                    value={newAssignment.subject}
                    onChange={(e) => setNewAssignment({...newAssignment, subject: e.target.value})}
                    className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-3 text-xs font-bold text-gray-800 focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700">{t('آخر موعد للتسليم')}</label>
                  <input
                    type="date"
                    required
                    value={newAssignment.dueDate}
                    onChange={(e) => setNewAssignment({...newAssignment, dueDate: e.target.value})}
                    className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-gray-800 focus:outline-none focus:border-blue-600"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-gray-700">{t('العلامة العظمى')}</label>
                  <input
                    type="number"
                    min="5"
                    max="100"
                    required
                    value={newAssignment.totalMarks}
                    onChange={(e) => setNewAssignment({...newAssignment, totalMarks: Number(e.target.value)})}
                    className="w-full bg-gray-50 border border-gray-200 rounded-2xl px-4 py-2.5 text-xs font-bold text-gray-800 focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div className="pt-4 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 py-3 rounded-2xl text-xs font-bold bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
                >
                  {t('إلغاء')}
                </button>
                <button
                  type="submit"
                  className="px-8 py-3 rounded-2xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-600/20 transition-all cursor-pointer"
                >
                  {t('نشر الواجب للطلاب')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}