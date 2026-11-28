import React from 'react';
import { UserPlus, Search, Edit2, Trash2, Shield, GraduationCap, Briefcase } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import Sidebar from '../../components/Sidbar';
import Navbar from '../../components/Navbar';
import UserFormModals from '../../components/UserFormModals';
import { useSchoolUsers } from '../../hooks/useSchoolUsers';

export default function UsersManagement() {
  const m = useSchoolUsers();
  const {
    users, loading, filteredUsers, searchTerm, setSearchTerm, roleFilter, setRoleFilter,
    openAddModal, openEditModal, handleDeleteUser,
  } = m;

  const totalStudents = users.filter(u => u.role === 'طالب').length;
  const totalTeachers = users.filter(u => u.role === 'معلم').length;
  const totalAdmins = users.filter(u => u.role === 'مدير').length;

  // تجهيز بيانات التمثيل البياني الدائري (المدراء + تجميع الأساتذة حسب المادة)
  const teachersList = users.filter(u => u.role === 'معلم');
  const adminsList = users.filter(u => u.role === 'مدير');

  // تجميع أعداد المعلمين حسب المادة (department)
  const subjectCounts = teachersList.reduce((acc, teacher) => {
    const sub = teacher.department || 'أخرى';
    acc[sub] = (acc[sub] || 0) + 1;
    return acc;
  }, {});

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ec4899', '#8b5cf6', '#6366f1'];

  const pieChartData = [
    // إضافة المدراء كبند مستقل
    { name: 'الإدارة', value: adminsList.length, color: '#111827' },
    // إضافة مواد الأساتذة
    ...Object.keys(subjectCounts).map((subject, index) => ({
      name: `معلمو ${subject}`,
      value: subjectCounts[subject],
      color: COLORS[index % COLORS.length]
    }))
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans" dir="rtl">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />

        <main className="p-6 lg:p-8 space-y-8 max-w-7xl mx-auto w-full">
         
          {/* رأس الصفحة */}
          <div className="bg-gray-900 p-8 rounded-3xl text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl font-black mb-2">إدارة المستخدمين والتحليلات</h1>
              <p className="text-gray-300 text-sm">توزيع الإدارة ومعلمي المواد الدراسية (بدون احتساب الطلاب).</p>
            </div>
            <button
              onClick={openAddModal}
              className="bg-amber-500 hover:bg-amber-600 text-gray-950 font-bold px-6 py-3 rounded-2xl transition-all flex items-center gap-2 shadow-lg shrink-0"
            >
              <UserPlus className="w-5 h-5" />
              إضافة مستخدم جديد
            </button>
          </div>

          {/* قسم التمثيل البياني الدائري والبطاقات */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 lg:col-span-2 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-black text-gray-900">توزيع الأساتذة حسب المادة والمدراء</h3>
                <span className="text-xs bg-blue-50 text-blue-600 px-3 py-1 rounded-xl font-bold">تمثيل دائري</span>
              </div>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieChartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={70}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                      label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                    >
                      {pieChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ backgroundColor: '#111827', borderRadius: '1rem', color: '#fff', border: 'none' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* بطاقات الإحصائيات السريعة */}
            <div className="flex flex-col gap-4">
              <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold shrink-0">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-bold">إجمالي الطلاب (غير مشمولين بالرسم)</p>
                  <h3 className="text-xl font-black text-gray-900">{totalStudents}</h3>
                </div>
              </div>

              <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold shrink-0">
                  <Briefcase className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-bold">إجمالي المعلمين</p>
                  <h3 className="text-xl font-black text-gray-900">{totalTeachers}</h3>
                </div>
              </div>

              <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold shrink-0">
                  <Shield className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-bold">الإدارة</p>
                  <h3 className="text-xl font-black text-gray-900">{totalAdmins}</h3>
                </div>
              </div>
            </div>
          </div>

          {/* شريط البحث والفلترة */}
          <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="relative w-full md:w-96">
              <Search className="w-5 h-5 text-gray-400 absolute right-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="ابحث بالاسم أو البريد الإلكتروني..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-2xl pr-12 pl-4 py-3 text-sm font-bold outline-none focus:border-amber-500"
              />
            </div>

            <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
              {['الكل', 'طالب', 'معلم', 'مدير'].map((role) => (
                <button
                  key={role}
                  onClick={() => setRoleFilter(role)}
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all shrink-0 ${
                    roleFilter === role ? 'bg-amber-500 text-gray-950 shadow-md' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>

          {/* جدول عرض المستخدمين */}
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-right border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100 text-gray-400 text-xs font-black uppercase">
                    <th className="p-5">المستخدم</th>
                    <th className="p-5">البريد الإلكتروني</th>
                    <th className="p-5">الدور</th>
                    <th className="p-5">المادة / القسم</th>
                    <th className="p-5">الحالة</th>
                    <th className="p-5 text-center">الإجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm font-bold text-gray-700">
                  {filteredUsers.length > 0 ? (
                    filteredUsers.slice(0, 50).map((user) => (
                      <tr key={user.id} className="hover:bg-gray-50/50 transition-colors">
                        <td className="p-5 flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-gray-100 text-gray-700 flex items-center justify-center font-black">
                            {user.name.charAt(0)}
                          </div>
                          <span className="text-gray-900">{user.name}</span>
                        </td>
                        <td className="p-5 text-gray-500 font-normal">{user.email}</td>
                        <td className="p-5">
                          <span className={`px-3 py-1 rounded-xl text-xs ${
                            user.role === 'مدير' ? 'bg-purple-50 text-purple-700' :
                            user.role === 'معلم' ? 'bg-blue-50 text-blue-700' : 'bg-amber-50 text-amber-700'
                          }`}>
                            {user.role}
                          </span>
                        </td>
                        <td className="p-5 text-gray-500 font-normal">{user.department}</td>
                        <td className="p-5">
                          <span className={`px-3 py-1 rounded-xl text-xs ${user.status === 'موقوف' ? 'text-red-600 bg-red-50' : 'text-emerald-600 bg-emerald-50'}`}>
                            {user.status}
                          </span>
                        </td>
                        <td className="p-5 text-center">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => openEditModal(user)}
                              className="p-2 bg-gray-100 hover:bg-amber-50 hover:text-amber-600 text-gray-600 rounded-xl transition-colors"
                              title="تعديل"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteUser(user.id)}
                              className="p-2 bg-gray-100 hover:bg-red-50 hover:text-red-600 text-gray-600 rounded-xl transition-colors"
                              title="حذف"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="py-12 text-center text-gray-400 font-bold">
                        {loading ? 'جاري تحميل المستخدمين...' : 'لا يوجد مستخدمين بعد.'}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <div className="p-4 bg-gray-50 border-t border-gray-100 text-center text-xs text-gray-400">
              عرض أول 50 نتيجة من إجمالي {filteredUsers.length} مستخدم.
            </div>
          </div>

        </main>
      </div>

      <UserFormModals {...m} />
    </div>
  );
}