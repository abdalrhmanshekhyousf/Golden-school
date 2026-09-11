import React, { useState } from 'react';
import { Users, UserPlus, Search, Edit2, Trash2, Shield, GraduationCap, Briefcase, X, PieChart as PieIcon } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import Sidebar from '../../components/Sidbar';
import Navbar from '../../components/Navbar';

export default function UsersManagement() {
  // توليد البيانات الافتراضية مع تحديد مواد الأساتذة
  const generateInitialUsers = () => {
    let list = [
      { id: 1, name: 'د. إبراهيم الحافظ', email: 'admin@school.com', role: 'مدير', status: 'نشط', department: 'الإدارة العليا' }
    ];

    const subjects = ['الرياضيات', 'اللغة العربية', 'العلوم', 'اللغة الإنجليزية', 'الدراسات الاجتماعية'];

    for (let i = 1; i <= 40; i++) {
      const subject = subjects[(i - 1) % subjects.length];
      list.push({
        id: i + 1,
        name: `الأستاذ/ة المعلم ${i}`,
        email: `teacher${i}@school.com`,
        role: 'معلم',
        status: 'نشط',
        department: subject // استخدام القسم لتخزين المادة الدراسية
      });
    }

    for (let i = 1; i <= 500; i++) {
      list.push({
        id: i + 41,
        name: `الطالب محمد/سارة ${i}`,
        email: `student${i}@school.com`,
        role: 'طالب',
        status: 'نشط',
        department: `الصف الأول (${i % 2 === 0 ? 'أ' : 'ب'})`
      });
    }

    return list;
  };

  const [users, setUsers] = useState(generateInitialUsers);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('الكل');

  // حالات النوافذ المنبثقة
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    role: 'طالب',
    department: 'الرياضيات'
  });

  const handleAddUser = (e) => {
    e.preventDefault();
    const item = {
      id: Date.now(),
      ...newUser,
      status: 'نشط'
    };
    setUsers([item, ...users]);
    setIsAddModalOpen(false);
    setNewUser({ name: '', email: '', role: 'طالب', department: 'الرياضيات' });
  };

  const openEditModal = (user) => {
    setCurrentUser(user);
    setIsEditModalOpen(true);
  };

  const handleUpdateUser = (e) => {
    e.preventDefault();
    setUsers(users.map(u => u.id === currentUser.id ? currentUser : u));
    setIsEditModalOpen(false);
    setCurrentUser(null);
  };

  const handleDeleteUser = (id) => {
    if (window.confirm('هل أنت متأكد من حذف هذا المستخدم؟')) {
      setUsers(users.filter(u => u.id !== id));
    }
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) || user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'الكل' || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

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
              onClick={() => setIsAddModalOpen(true)}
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
                          <span className="text-emerald-600 bg-emerald-50 px-3 py-1 rounded-xl text-xs">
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
                        لا توجد نتائج مطابقة لعملية البحث.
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

      {/* نافذة إضافة مستخدم */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b pb-4">
              <h2 className="text-xl font-black text-gray-900">إضافة مستخدم جديد</h2>
              <button onClick={() => setIsAddModalOpen(false)} className="p-2 text-gray-400 hover:text-gray-600 rounded-xl">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddUser} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">اسم المستخدم</label>
                <input
                  type="text"
                  placeholder="الاسم الكامل"
                  value={newUser.name}
                  onChange={(e) => setNewUser({...newUser, name: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none focus:border-amber-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">البريد الإلكتروني</label>
                <input
                  type="email"
                  placeholder="name@school.com"
                  value={newUser.email}
                  onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none focus:border-amber-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">الدور</label>
                  <select
                    value={newUser.role}
                    onChange={(e) => setNewUser({...newUser, role: e.target.value})}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none"
                  >
                    <option value="طالب">طالب</option>
                    <option value="معلم">معلم</option>
                    <option value="مدير">مدير</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">المادة / القسم</label>
                  <input
                    type="text"
                    value={newUser.department}
                    onChange={(e) => setNewUser({...newUser, department: e.target.value})}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none"
                    placeholder="مثال: الرياضيات"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t">
                <button type="button" onClick={() => setIsAddModalOpen(false)} className="px-5 py-2.5 rounded-xl bg-gray-100 text-gray-700 font-bold text-sm">إلغاء</button>
                <button type="submit" className="px-5 py-2.5 rounded-xl bg-amber-500 text-gray-950 font-bold text-sm shadow-md">إضافة المستخدم</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* نافذة تعديل مستخدم */}
      {isEditModalOpen && currentUser && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b pb-4">
              <h2 className="text-xl font-black text-gray-900">تعديل بيانات المستخدم</h2>
              <button onClick={() => setIsEditModalOpen(false)} className="p-2 text-gray-400 hover:text-gray-600 rounded-xl">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUpdateUser} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">اسم المستخدم</label>
                <input
                  type="text"
                  value={currentUser.name}
                  onChange={(e) => setCurrentUser({...currentUser, name: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none focus:border-amber-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">البريد الإلكتروني</label>
                <input
                  type="email"
                  value={currentUser.email}
                  onChange={(e) => setCurrentUser({...currentUser, email: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none focus:border-amber-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">الدور</label>
                  <select
                    value={currentUser.role}
                    onChange={(e) => setCurrentUser({...currentUser, role: e.target.value})}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none"
                  >
                    <option value="طالب">طالب</option>
                    <option value="معلم">معلم</option>
                    <option value="مدير">مدير</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">المادة / القسم</label>
                  <input
                    type="text"
                    value={currentUser.department}
                    onChange={(e) => setCurrentUser({...currentUser, department: e.target.value})}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t">
                <button type="button" onClick={() => setIsEditModalOpen(false)} className="px-5 py-2.5 rounded-xl bg-gray-100 text-gray-700 font-bold text-sm">إلغاء</button>
                <button type="submit" className="px-5 py-2.5 rounded-xl bg-amber-500 text-gray-950 font-bold text-sm shadow-md">حفظ التغييرات</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}