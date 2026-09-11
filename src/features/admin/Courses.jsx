import React, { useState } from 'react';
import { BookOpen, Plus, Search, Edit2, Trash2, X, Users, Clock, CheckCircle2, Layers } from 'lucide-react';
import Sidebar from '../../components/Sidbar';
import Navbar from '../../components/Navbar';

export default function CoursesDashboard() {
  // بيانات افتراضية للمقررات التعليمية
  const [courses, setCourses] = useState([
    { id: 1, name: 'الرياضيات المتقدمة', code: 'MATH101', grade: 'الصف الأول الثانوي', teacher: 'أ. أحمد محمد', studentsCount: 45, status: 'متاح', hours: '60 ساعة' },
    { id: 2, name: 'فيزياء الكم والتحريك', code: 'PHY201', grade: 'الصف  التاسع', teacher: 'د. إبراهيم الحافظ', studentsCount: 38, status: 'متاح', hours: '45 ساعة' },
    { id: 3, name: 'قواعد اللغة العربية والأدب', code: 'ARB102', grade:"الصف السابع", teacher: 'أ. فاطمة الزهراء', studentsCount: 50, status: 'متاح', hours: '50 ساعة' },
    { id: 4, name: 'أساسيات البرمجة بلغة جافاسكريبت', code: 'CS105', grade: 'الصف الثاني', teacher: 'أ. محمود عبد الله', studentsCount: 40, status: 'قريباً', hours: '40 ساعة' },
    { id: 5, name: 'الكيمياء العضوية', code: 'CHEM301', grade:"الصف الثامن", teacher: 'د. سناء العلي', studentsCount: 35, status: 'متاح', hours: '55 ساعة' }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGrade, setSelectedGrade] = useState('الكل');

  // حالات النوافذ المنبثقة (إضافة وتعديل)
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [currentCourse, setCurrentCourse] = useState(null);

  const [newCourse, setNewCourse] = useState({
    name: '',
    code: '',
    grade: 'الصف الأول الثانوي',
    teacher: '',
    studentsCount: '',
    hours: '',
    status: 'متاح'
  });

  // إضافة مقرر جديد
  const handleAddCourse = (e) => {
    e.preventDefault();
    const courseToAdd = {
      id: Date.now(),
      ...newCourse,
      studentsCount: Number(newCourse.studentsCount) || 0
    };
    setCourses([courseToAdd, ...courses]);
    setIsAddModalOpen(false);
    setNewCourse({ name: '', code: '', grade: 'الصف الأول الثانوي', teacher: '', studentsCount: '', hours: '', status: 'متاح' });
  };

  // فتح نافذة التعديل
  const openEditModal = (course) => {
    setCurrentCourse(course);
    setIsEditModalOpen(true);
  };

  // حفظ تعديلات المقرر
  const handleUpdateCourse = (e) => {
    e.preventDefault();
    setCourses(courses.map(c => c.id === currentCourse.id ? currentCourse : c));
    setIsEditModalOpen(false);
    setCurrentCourse(null);
  };

  // حذف مقرر
  const handleDeleteCourse = (id, name) => {
    if (window.confirm(`هل أنت متأكد من حذف مقرر "${name}"؟`)) {
      setCourses(courses.filter(c => c.id !== id));
    }
  };

  // تصفية وبحث المقررات
  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          course.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          course.teacher.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGrade = selectedGrade === 'الكل' || course.grade === selectedGrade;
    return matchesSearch && matchesGrade;
  });

  const totalCourses = courses.length;
  const activeCourses = courses.filter(c => c.status === 'متاح').length;

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans" dir="rtl">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />

        <main className="p-6 lg:p-8 space-y-8 max-w-7xl mx-auto w-full">
         
          {/* رأس الصفحة */}
          <div className="bg-gray-900 p-8 rounded-3xl text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl font-black mb-2 flex items-center gap-3">
                <BookOpen className="w-8 h-8 text-amber-400" /> إدارة المقررات التعليمية
              </h1>
              <p className="text-gray-300 text-sm">استعراض المناهج الدراسية، ربطها بالمعلمين، وتتبع الساعات والأقسام بسهولة.</p>
            </div>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="bg-amber-500 hover:bg-amber-600 text-gray-950 font-bold px-6 py-3 rounded-2xl transition-all flex items-center gap-2 shadow-lg shrink-0 cursor-pointer"
            >
              <Plus className="w-5 h-5" />
              إضافة مقرر جديد
            </button>
          </div>

          {/* إحصائيات سريعة للمقررات */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                <BookOpen className="w-7 h-7" />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-bold">إجمالي المقررات</p>
                <h3 className="text-2xl font-black text-gray-900">{totalCourses}</h3>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-bold">المقررات المتاحة حالياً</p>
                <h3 className="text-2xl font-black text-gray-900">{activeCourses}</h3>
              </div>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                <Layers className="w-7 h-7" />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-bold">المستويات الدراسية</p>
                <h3 className="text-2xl font-black text-gray-900">3 مراحل</h3>
              </div>
            </div>
          </div>

          {/* شريط البحث والفلترة حسب الصف */}
          <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="relative w-full md:w-96">
              <Search className="w-5 h-5 text-gray-400 absolute right-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="ابحث باسم المقرر، الرمز، أو المعلم..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl pr-12 pl-4 py-3 text-sm font-bold outline-none focus:border-amber-500"
              />
            </div>

            <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
              {['الكل', 'الصف الأول الثانوي', 'الصف الثاني الثانوي', 'الصف الثالث الثانوي'].map((grade) => (
                <button
                  key={grade}
                  onClick={() => setSelectedGrade(grade)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                    selectedGrade === grade ? 'bg-amber-500 text-gray-950 shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {grade}
                </button>
              ))}
            </div>
          </div>

          {/* جدول المقررات التعليمية */}
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-right border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-gray-400 text-xs font-black uppercase">
                    <th className="p-5">المقرر الدراسي</th>
                    <th className="p-5">رمز المادة</th>
                    <th className="p-5">المستوى الدراسي</th>
                    <th className="p-5">الأستاذ المسؤول</th>
                    <th className="p-5">عدد الطلاب</th>
                    <th className="p-5">الساعات</th>
                    <th className="p-5">الحالة</th>
                    <th className="p-5 text-center">الإجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm font-bold text-gray-700">
                  {filteredCourses.length > 0 ? (
                    filteredCourses.map((course) => (
                      <tr key={course.id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="p-5 flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center font-black">
                            📚
                          </div>
                          <span className="text-gray-900">{course.name}</span>
                        </td>
                        <td className="p-5">
                          <span className="bg-gray-100 text-gray-700 px-2.5 py-1 rounded-lg text-xs font-mono">
                            {course.code}
                          </span>
                        </td>
                        <td className="p-5 text-gray-600 font-normal">{course.grade}</td>
                        <td className="p-5 text-gray-800">{course.teacher}</td>
                        <td className="p-5">
                          <span className="flex items-center gap-1.5 text-gray-600 font-normal">
                            <Users className="w-4 h-4 text-gray-400" /> {course.studentsCount} طالب
                          </span>
                        </td>
                        <td className="p-5">
                          <span className="flex items-center gap-1.5 text-gray-600 font-normal">
                            <Clock className="w-4 h-4 text-gray-400" /> {course.hours}
                          </span>
                        </td>
                        <td className="p-5">
                          <span className={`px-3 py-1 rounded-xl text-xs font-bold ${
                            course.status === 'متاح' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                          }`}>
                            {course.status}
                          </span>
                        </td>
                        <td className="p-5 text-center">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => openEditModal(course)}
                              className="p-2 bg-gray-100 hover:bg-amber-50 hover:text-amber-600 text-gray-600 rounded-xl transition-colors cursor-pointer"
                              title="تعديل المقرر"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteCourse(course.id, course.name)}
                              className="p-2 bg-gray-100 hover:bg-red-50 hover:text-red-600 text-gray-600 rounded-xl transition-colors cursor-pointer"
                              title="حذف المقرر"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="8" className="py-12 text-center text-gray-400 font-bold">
                        لا توجد مقررات مطابقة لعملية البحث.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </main>
      </div>

      {/* نافذة إضافة مقرر جديد */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b pb-4">
              <h2 className="text-xl font-black text-gray-900">إضافة مقرر تعليمي جديد</h2>
              <button onClick={() => setIsAddModalOpen(false)} className="p-2 text-gray-400 hover:text-gray-600 rounded-xl cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddCourse} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">اسم المقرر</label>
                <input
                  type="text"
                  placeholder="مثال: البرمجة المتقدمة"
                  value={newCourse.name}
                  onChange={(e) => setNewCourse({...newCourse, name: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none focus:border-amber-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">رمز المادة</label>
                  <input
                    type="text"
                    placeholder="مثال: CS101"
                    value={newCourse.code}
                    onChange={(e) => setNewCourse({...newCourse, code: e.target.value})}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none focus:border-amber-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">المستوى الدراسي</label>
                  <select
                    value={newCourse.grade}
                    onChange={(e) => setNewCourse({...newCourse, grade: e.target.value})}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none cursor-pointer"
                  >
                    <option value="الصف الأول الثانوي">الصف الأول الثانوي</option>
                    <option value="الصف الثاني الثانوي">الصف الثاني الثانوي</option>
                    <option value="الصف الثالث الثانوي">الصف الثالث الثانوي</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">الأستاذ المسؤول</label>
                  <input
                    type="text"
                    placeholder="اسم المعلم"
                    value={newCourse.teacher}
                    onChange={(e) => setNewCourse({...newCourse, teacher: e.target.value})}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none focus:border-amber-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">عدد الساعات</label>
                  <input
                    type="text"
                    placeholder="مثال: 45 ساعة"
                    value={newCourse.hours}
                    onChange={(e) => setNewCourse({...newCourse, hours: e.target.value})}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none focus:border-amber-500"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">عدد الطلاب المسجلين</label>
                  <input
                    type="number"
                    placeholder="40"
                    value={newCourse.studentsCount}
                    onChange={(e) => setNewCourse({...newCourse, studentsCount: e.target.value})}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none focus:border-amber-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">حالة المادة</label>
                  <select
                    value={newCourse.status}
                    onChange={(e) => setNewCourse({...newCourse, status: e.target.value})}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none cursor-pointer"
                  >
                    <option value="متاح">متاح</option>
                    <option value="قريباً">قريباً</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t">
                <button type="button" onClick={() => setIsAddModalOpen(false)} className="px-5 py-2.5 rounded-xl bg-gray-100 text-gray-700 font-bold text-sm cursor-pointer">إلغاء</button>
                <button type="submit" className="px-5 py-2.5 rounded-xl bg-amber-500 text-gray-950 font-bold text-sm shadow-md cursor-pointer">حفظ المقرر</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* نافذة تعديل المقرر */}
      {isEditModalOpen && currentCourse && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b pb-4">
              <h2 className="text-xl font-black text-gray-900">تعديل بيانات المقرر</h2>
              <button onClick={() => setIsEditModalOpen(false)} className="p-2 text-gray-400 hover:text-gray-600 rounded-xl cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUpdateCourse} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">اسم المقرر</label>
                <input
                  type="text"
                  value={currentCourse.name}
                  onChange={(e) => setCurrentCourse({...currentCourse, name: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none focus:border-amber-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">رمز المادة</label>
                  <input
                    type="text"
                    value={currentCourse.code}
                    onChange={(e) => setCurrentCourse({...currentCourse, code: e.target.value})}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none focus:border-amber-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">المستوى الدراسي</label>
                  <select
                    value={currentCourse.grade}
                    onChange={(e) => setCurrentCourse({...currentCourse, grade: e.target.value})}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none cursor-pointer"
                  >
                    <option value="الصف الأول الثانوي">الصف الأول الثانوي</option>
                    <option value="الصف الثاني الثانوي">الصف الثاني الثانوي</option>
                    <option value="الصف الثالث الثانوي">الصف الثالث الثانوي</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">الأستاذ المسؤول</label>
                  <input
                    type="text"
                    value={currentCourse.teacher}
                    onChange={(e) => setCurrentCourse({...currentCourse, teacher: e.target.value})}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none focus:border-amber-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">عدد الساعات</label>
                  <input
                    type="text"
                    value={currentCourse.hours}
                    onChange={(e) => setCurrentCourse({...currentCourse, hours: e.target.value})}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none focus:border-amber-500"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">عدد الطلاب المسجلين</label>
                  <input
                    type="number"
                    value={currentCourse.studentsCount}
                    onChange={(e) => setCurrentCourse({...currentCourse, studentsCount: Number(e.target.value)})}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none focus:border-amber-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">حالة المادة</label>
                  <select
                    value={currentCourse.status}
                    onChange={(e) => setCurrentCourse({...currentCourse, status: e.target.value})}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none cursor-pointer"
                  >
                    <option value="متاح">متاح</option>
                    <option value="قريباً">قريباً</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t">
                <button type="button" onClick={() => setIsEditModalOpen(false)} className="px-5 py-2.5 rounded-xl bg-gray-100 text-gray-700 font-bold text-sm cursor-pointer">إلغاء</button>
                <button type="submit" className="px-5 py-2.5 rounded-xl bg-amber-500 text-gray-950 font-bold text-sm shadow-md cursor-pointer">حفظ التغييرات</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}