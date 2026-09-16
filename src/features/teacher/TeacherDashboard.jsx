import React, { useState } from 'react';
import { BookOpen, Calendar, Award, CheckCircle2, FileText, Send } from 'lucide-react';
import Sidebar from '../../components/Sidbar';
import Navbar from '../../components/Navbar';

export default function TeacherDashboard() {
  // 1. تعريف حالات إدخال الواجب الجديد لتجنب أخطاء المتغيرات غير المعرفة
  const [assignmentTitle, setAssignmentTitle] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [totalMarks, setTotalMarks] = useState('');

  // 2. بيانات وهمية لطلاب الفصل لإدارة الحضور والغياب
  const [students, setStudents] = useState([
    { id: 1, name: 'سارة خالد', status: 'present' },
    { id: 2, name: 'عمر ياسر', status: 'present' },
    { id: 3, name: 'يوسف محمد', status: 'absent' },
    { id: 4, name: 'لين عبدالله', status: 'late' },
    { id: 5, name: 'كريم رامي', status: 'present' },
  ]);

  const [attendanceSaved, setAttendanceSaved] = useState(false);

  // دالة تغيير حالة حضور الطالب
  const handleStatusChange = (id, newStatus) => {
    setStudents(students.map(s => s.id === id ? { ...s, status: newStatus } : s));
  };

  // دالة حفظ الحضور
  const handleSaveAttendance = () => {
    localStorage.setItem('school_attendance', JSON.stringify(students));
    setAttendanceSaved(true);
    setTimeout(() => setAttendanceSaved(false), 3000);
  };

  // دالة إنشاء وإرسال الواجب الجديد
  const handleCreateAssignment = (e) => {
    e.preventDefault();

    if (!assignmentTitle || !selectedSubject || !dueDate || !totalMarks) {
      alert('يرجى ملء جميع حقول الواجب بنجاح!');
      return;
    }

    const newAssignment = {
      id: Date.now(),
      title: assignmentTitle,
      subject: selectedSubject,
      dueDate: dueDate,
      totalMarks: totalMarks,
      status: 'مطلوب التسليم'
    };

    // أ. تحديث قائمة الواجبات في localStorage
    const existingAssignments = JSON.parse(localStorage.getItem('school_assignments') || '[]');
    localStorage.setItem('school_assignments', JSON.stringify([newAssignment, ...existingAssignments]));

    // ب. إرسال إشعار تلقائي للطلاب في النظام المشترك
    const existingNotifs = JSON.parse(localStorage.getItem('school_global_notifications') || '[]');
    const newNotification = {
      id: Date.now(),
      title: `واجب جديد في مادة ${selectedSubject}`,
      message: `قام أستاذ المادة بإدراج واجب جديد: "${assignmentTitle}". يرجى الاطلاع والتسليم قبل ${dueDate}.`,
      sender: 'معلم المادة',
      time: 'الآن',
      read: false
    };
    localStorage.setItem('school_global_notifications', JSON.stringify([newNotification, ...existingNotifs]));

    // تفريغ الحقول بعد النجاح
    setAssignmentTitle('');
    setSelectedSubject('');
    setDueDate('');
    setTotalMarks('');

    alert('تم نشر الواجب وإرسال الإشعار للطلاب بنجاح!');
  };

  return (
    <div className="flex min-h-screen bg-gray-50" dir="rtl">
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
              <h1 className="text-2xl font-bold text-gray-800">لوحة تحكم المعلم</h1>
              <p className="text-gray-500 text-sm mt-1">إدارة الواجبات، الحضور، وتفاعل الطلاب بسهولة.</p>
            </div>
            <div className="bg-blue-50 text-blue-600 px-4 py-2 rounded-xl font-medium text-sm flex items-center gap-2">
              <BookOpen size={18} />
              <span>الكادر التعليمي</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
           
            {/* قسم إنشاء واجب جديد */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                  <FileText size={22} />
                </div>
                <h2 className="text-lg font-bold text-gray-800">إضافة واجب دراسي جديد</h2>
              </div>

              <form onSubmit={handleCreateAssignment} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">عنوان الواجب</label>
                  <input
                    type="text"
                    value={assignmentTitle}
                    onChange={(e) => setAssignmentTitle(e.target.value)}
                    placeholder="مثال: حل تمارين الوحدة الأولى"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">المادة الدراسية</label>
                  <select
                    value={selectedSubject}
                    onChange={(e) => setSelectedSubject(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                    required
                  >
                    <option value="">اختر المادة...</option>
                    <option value="الرياضيات">الرياضيات</option>
                    <option value="العلوم">العلوم</option>
                    <option value="اللغة العربية">اللغة العربية</option>
                    <option value="اللغة الإنجليزية">اللغة الإنجليزية</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">تاريخ التسليم</label>
                    <input
                      type="date"
                      value={dueDate}
                      onChange={(e) => setDueDate(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">الدرجة الكلية</label>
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
                  <span>نشر الواجب وإرسال إشعار للطلاب</span>
                </button>
              </form>
            </div>

            {/* قسم إدارة الحضور والغياب */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
                      <Calendar size5={22} />
                    </div>
                    <h2 className="text-lg font-bold text-gray-800">سجل الحضور والغياب السريع</h2>
                  </div>
                  {attendanceSaved && (
                    <span className="text-xs bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full font-medium flex items-center gap-1">
                      <CheckCircle2 size={14} /> تم الحفظ
                    </span>
                  )}
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-right text-sm">
                    <thead className="bg-gray-50 text-gray-500">
                      <tr>
                        <th className="p-3 rounded-r-xl">اسم الطالب</th>
                        <th className="p-3 rounded-l-xl text-center">الحالة</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {students.map((student) => (
                        <tr key={student.id} className="hover:bg-gray-50/50">
                          <td className="p-3 font-medium text-gray-800">{student.name}</td>
                          <td className="p-3 text-center">
                            <select
                              value={student.status}
                              onChange={(e) => handleStatusChange(student.id, e.target.value)}
                              className="px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-medium bg-white"
                            >
                              <option value="present">حاضر</option>
                              <option value="absent">غائب</option>
                              <option value="late">متأخر</option>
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
                <span>حفظ سجل الحضور</span>
              </button>
            </div>

          </div>
        </main>
      </div>

      {/* القائمة الجانبية أصبحت في اليمين عبر وضعها بعد المحتوى في Flex (أو استخدم flex-row-reverse إذا تطلب الأمر) */}
     
    </div>
  );
}