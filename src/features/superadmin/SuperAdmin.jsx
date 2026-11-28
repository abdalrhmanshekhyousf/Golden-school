import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Building2, Users, ShieldCheck, GraduationCap, UserCheck, Plus, Trash2, X, Search,
  LogOut, Power, KeyRound, RefreshCw, Eye, EyeOff, Crown,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { subscribeSchools, createSchool, deleteSchool, updateSchool } from '../../services/schools';
import { subscribeUsers, setUserStatus, deleteUserProfile, ROLE_LABELS } from '../../services/users';
import { t, dir } from '../../i18n';
import PrefsToggles from '../../components/PrefsToggles';

const emptySchool = { name: '', city: '', phone: '', adminName: '', adminEmail: '', adminPassword: '' };

const AUTH_ERRORS = {
  'auth/email-already-in-use': 'هذا البريد الإلكتروني مستخدم مسبقاً',
  'auth/invalid-email': 'البريد الإلكتروني غير صالح',
  'auth/weak-password': 'كلمة المرور ضعيفة (6 أحرف على الأقل)',
  'permission-denied': 'ليس لديك صلاحية لهذه العملية (تحقق من قواعد Firestore)',
};

function generatePassword() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789@#$';
  const arr = new Uint32Array(10);
  crypto.getRandomValues(arr);
  return Array.from(arr, (n) => chars[n % chars.length]).join('');
}

const StatusBadge = ({ status }) => (
  <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
    status === 'disabled' ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'
  }`}>
    {status === 'disabled' ? t('موقوف') : t('نشط')}
  </span>
);

export default function SuperAdmin() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [schools, setSchools] = useState([]);
  const [users, setUsers] = useState([]);
  const [tab, setTab] = useState('schools');

  const [search, setSearch] = useState('');
  const [schoolFilter, setSchoolFilter] = useState('all');
  const [roleFilter, setRoleFilter] = useState('all');

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [newSchool, setNewSchool] = useState(emptySchool);
  const [showPassword, setShowPassword] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');
  const [createdInfo, setCreatedInfo] = useState(null);

  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => subscribeSchools(setSchools), []);
  useEffect(() => subscribeUsers(setUsers), []);

  const schoolName = useMemo(
    () => Object.fromEntries(schools.map((s) => [s.id, s.name])),
    [schools],
  );

  const usersCountBySchool = useMemo(() => {
    const counts = {};
    users.forEach((u) => { if (u.schoolId) counts[u.schoolId] = (counts[u.schoolId] || 0) + 1; });
    return counts;
  }, [users]);

  const stats = [
    { label: 'المدارس', value: schools.length, icon: Building2, color: 'bg-amber-50 text-amber-600' },
    { label: 'مدراء المدارس', value: users.filter((u) => u.role === 'admin').length, icon: ShieldCheck, color: 'bg-indigo-50 text-indigo-600' },
    { label: 'المدرسين', value: users.filter((u) => u.role === 'teacher').length, icon: UserCheck, color: 'bg-blue-50 text-blue-600' },
    { label: 'الطلاب', value: users.filter((u) => u.role === 'student').length, icon: GraduationCap, color: 'bg-emerald-50 text-emerald-600' },
  ];

  const filteredSchools = schools.filter((s) =>
    [s.name, s.city, s.adminEmail].some((v) => (v || '').toLowerCase().includes(search.toLowerCase())),
  );

  const filteredUsers = users.filter((u) => {
    if (u.role === 'superadmin') return false;
    const matchesSearch = [u.name, u.email].some((v) => (v || '').toLowerCase().includes(search.toLowerCase()));
    const matchesSchool = schoolFilter === 'all' || u.schoolId === schoolFilter;
    const matchesRole = roleFilter === 'all' || u.role === roleFilter;
    return matchesSearch && matchesSchool && matchesRole;
  });

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  const openAdd = () => {
    setNewSchool({ ...emptySchool, adminPassword: generatePassword() });
    setFormError('');
    setCreatedInfo(null);
    setIsAddOpen(true);
  };

  const handleCreateSchool = async (e) => {
    e.preventDefault();
    if (newSchool.adminPassword.length < 6) {
      setFormError('كلمة المرور يجب أن تكون 6 أحرف على الأقل');
      return;
    }
    setSaving(true);
    setFormError('');
    try {
      await createSchool(newSchool);
      setCreatedInfo({
        school: newSchool.name,
        email: newSchool.adminEmail.trim(),
        password: newSchool.adminPassword,
      });
    } catch (err) {
      setFormError(AUTH_ERRORS[err.code] || err.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteSchool = async () => {
    setDeleting(true);
    try {
      await deleteSchool(deleteTarget.id);
      setDeleteTarget(null);
      setDeleteConfirmText('');
    } catch (err) {
      alert(AUTH_ERRORS[err.code] || err.message);
    } finally {
      setDeleting(false);
    }
  };

  const toggleSchool = (s) =>
    updateSchool(s.id, { status: s.status === 'disabled' ? 'active' : 'disabled' });

  const toggleUser = (u) => setUserStatus(u.id, u.status === 'disabled' ? 'active' : 'disabled');

  const removeUser = (u) => {
    if (window.confirm(t(`حذف المستخدم "${u.name}"؟ لن يتمكن من الدخول بعد الآن.`))) deleteUserProfile(u.id);
  };

  const inputClass = 'w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50/40 text-sm focus:bg-white focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 outline-none';

  return (
    <div className="min-h-screen bg-gray-50 font-sans" dir={dir()}>
      {/* الشريط العلوي */}
      <header className="bg-gray-950 text-white">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-amber-400 to-orange-500 flex items-center justify-center">
              <Crown className="w-5 h-5 text-gray-950" />
            </div>
            <div>
              <span className="font-black block">{t('لوحة المدير العام')}</span>
              <span className="text-[11px] text-gray-400">{user?.name || user?.email}</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <PrefsToggles />
            <button onClick={handleLogout} className="flex items-center gap-2 text-xs font-bold text-red-400 hover:bg-red-500/10 px-4 py-2.5 rounded-xl cursor-pointer">
              <LogOut className="w-4 h-4" /> {t('تسجيل الخروج')}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 lg:p-8 space-y-8">
        <div className="bg-gray-900 p-8 rounded-3xl text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-black mb-2 flex items-center gap-3">
              <Building2 className="w-8 h-8 text-amber-400" /> {t('إدارة المدارس والمنصة')}
            </h1>
            <p className="text-gray-300 text-sm">{t('أضف مدارس جديدة، أنشئ حسابات مدرائها، وراقب جميع المستخدمين.')}</p>
          </div>
          <button onClick={openAdd} className="bg-amber-500 hover:bg-amber-600 text-gray-950 font-bold px-6 py-3 rounded-2xl flex items-center gap-2 shadow-lg cursor-pointer">
            <Plus className="w-5 h-5" /> {t('إضافة مدرسة جديدة')}
          </button>
        </div>

        {/* الإحصائيات */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center gap-4">
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${color}`}><Icon className="w-7 h-7" /></div>
              <div>
                <p className="text-xs text-gray-400 font-bold">{t(label)}</p>
                <h3 className="text-2xl font-black text-gray-900">{t(value)}</h3>
              </div>
            </div>
          ))}
        </div>

        {/* التبويبات والبحث */}
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="flex gap-2 bg-gray-100 p-1 rounded-2xl">
            {[['schools', 'المدارس', Building2], ['users', 'المستخدمين', Users]].map(([id, label, Icon]) => (
              <button key={id} onClick={() => setTab(id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold cursor-pointer ${tab === id ? 'bg-white shadow text-gray-900' : 'text-gray-500'}`}>
                <Icon className="w-4 h-4" /> {t(label)}
              </button>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
            <div className="relative flex-1 sm:w-72">
              <Search className="w-4 h-4 absolute start-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={t('بحث...')} className={`${inputClass} ps-10`} />
            </div>
            {tab === 'users' && (
              <>
                <select value={schoolFilter} onChange={(e) => setSchoolFilter(e.target.value)} className={inputClass}>
                  <option value="all">{t('كل المدارس')}</option>
                  {schools.map((s) => <option key={s.id} value={s.id}>{t(s.name)}</option>)}
                </select>
                <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)} className={inputClass}>
                  <option value="all">{t('كل الأدوار')}</option>
                  <option value="admin">{t('مدير مدرسة')}</option>
                  <option value="teacher">{t('مدرس')}</option>
                  <option value="student">{t('طالب')}</option>
                </select>
              </>
            )}
          </div>
        </div>

        {/* جدول المدارس */}
        {tab === 'schools' && (
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-500 text-xs">
                <tr>
                  <th className="text-start p-4">{t('المدرسة')}</th>
                  <th className="text-start p-4">{t('المدينة')}</th>
                  <th className="text-start p-4">{t('مدير المدرسة')}</th>
                  <th className="text-start p-4">{t('المستخدمين')}</th>
                  <th className="text-start p-4">{t('الحالة')}</th>
                  <th className="text-start p-4">{t('إجراءات')}</th>
                </tr>
              </thead>
              <tbody>
                {filteredSchools.map((s) => (
                  <tr key={s.id} className="border-t border-gray-50 hover:bg-gray-50/50">
                    <td className="p-4 font-bold text-gray-900">{t(s.name)}</td>
                    <td className="p-4 text-gray-600">{s.city || '-'}</td>
                    <td className="p-4">
                      <div className="font-semibold text-gray-800">{t(s.adminName)}</div>
                      <div className="text-xs text-gray-400" dir="ltr">{t(s.adminEmail)}</div>
                    </td>
                    <td className="p-4">
                      <button onClick={() => { setSchoolFilter(s.id); setRoleFilter('all'); setSearch(''); setTab('users'); }}
                        className="text-blue-600 font-bold hover:underline cursor-pointer">
                        {usersCountBySchool[s.id] || 0} {t('مستخدم')}
                      </button>
                    </td>
                    <td className="p-4"><StatusBadge status={s.status} /></td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <button onClick={() => toggleSchool(s)} title={s.status === 'disabled' ? t('تفعيل') : t('إيقاف')}
                          className="p-2 rounded-xl bg-gray-100 hover:bg-amber-100 text-gray-600 hover:text-amber-700 cursor-pointer">
                          <Power className="w-4 h-4" />
                        </button>
                        <button onClick={() => { setDeleteTarget(s); setDeleteConfirmText(''); }} title={t('حذف المدرسة بالكامل')}
                          className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 cursor-pointer">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filteredSchools.length === 0 && (
                  <tr><td colSpan={6} className="p-10 text-center text-gray-400">{t('لا توجد مدارس بعد')}</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* جدول المستخدمين */}
        {tab === 'users' && (
          <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-500 text-xs">
                <tr>
                  <th className="text-start p-4">{t('الاسم')}</th>
                  <th className="text-start p-4">{t('البريد الإلكتروني')}</th>
                  <th className="text-start p-4">{t('الدور')}</th>
                  <th className="text-start p-4">{t('المدرسة')}</th>
                  <th className="text-start p-4">{t('الصف / المادة')}</th>
                  <th className="text-start p-4">{t('الحالة')}</th>
                  <th className="text-start p-4">{t('إجراءات')}</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((u) => (
                  <tr key={u.id} className="border-t border-gray-50 hover:bg-gray-50/50">
                    <td className="p-4 font-bold text-gray-900">{t(u.name)}</td>
                    <td className="p-4 text-gray-600" dir="ltr">{t(u.email)}</td>
                    <td className="p-4">{t(ROLE_LABELS[u.role] || u.role)}</td>
                    <td className="p-4 text-gray-600">{schoolName[u.schoolId] || '—'}</td>
                    <td className="p-4 text-gray-600">{u.class || u.subject || '-'}</td>
                    <td className="p-4"><StatusBadge status={u.status} /></td>
                    <td className="p-4">
                      <div className="flex gap-2">
                        <button onClick={() => toggleUser(u)} title={u.status === 'disabled' ? t('تفعيل') : t('إيقاف')}
                          className="p-2 rounded-xl bg-gray-100 hover:bg-amber-100 text-gray-600 hover:text-amber-700 cursor-pointer">
                          <Power className="w-4 h-4" />
                        </button>
                        <button onClick={() => removeUser(u)} title={t('حذف')}
                          className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 cursor-pointer">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filteredUsers.length === 0 && (
                  <tr><td colSpan={7} className="p-10 text-center text-gray-400">{t('لا يوجد مستخدمين')}</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {/* نافذة إضافة مدرسة */}
      {isAddOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl w-full max-w-lg p-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-black text-gray-900">{t('إضافة مدرسة جديدة')}</h2>
              <button onClick={() => setIsAddOpen(false)} className="p-2 rounded-xl hover:bg-gray-100 cursor-pointer"><X className="w-5 h-5" /></button>
            </div>

            {createdInfo ? (
              <div className="space-y-5">
                <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-5 text-emerald-800 text-sm">
                  {t('تم إنشاء مدرسة')} <b>{t(createdInfo.school)}</b> {t('وحساب مديرها بنجاح. أرسل بيانات الدخول لمدير المدرسة:')}
                </div>
                <div className="bg-gray-50 rounded-2xl p-5 space-y-2 text-sm" dir="ltr">
                  <div><span className="text-gray-400">Email: </span><b>{t(createdInfo.email)}</b></div>
                  <div><span className="text-gray-400">Password: </span><b>{t(createdInfo.password)}</b></div>
                </div>
                <button
                  onClick={() => navigator.clipboard?.writeText(`البريد: ${createdInfo.email}\nكلمة المرور: ${createdInfo.password}`)}
                  className="w-full bg-gray-900 text-white font-bold py-3 rounded-xl cursor-pointer">
                  {t('نسخ بيانات الدخول')}
                </button>
                <button onClick={() => setIsAddOpen(false)} className="w-full bg-gray-100 font-bold py-3 rounded-xl cursor-pointer">{t('إغلاق')}</button>
              </div>
            ) : (
              <form onSubmit={handleCreateSchool} className="space-y-4">
                <p className="text-xs font-bold text-gray-400">{t('بيانات المدرسة')}</p>
                <input required placeholder={t('اسم المدرسة')} value={newSchool.name}
                  onChange={(e) => setNewSchool({ ...newSchool, name: e.target.value })} className={inputClass} />
                <div className="grid grid-cols-2 gap-3">
                  <input placeholder={t('المدينة')} value={newSchool.city}
                    onChange={(e) => setNewSchool({ ...newSchool, city: e.target.value })} className={inputClass} />
                  <input placeholder={t('رقم الهاتف')} value={newSchool.phone}
                    onChange={(e) => setNewSchool({ ...newSchool, phone: e.target.value })} className={inputClass} />
                </div>

                <p className="text-xs font-bold text-gray-400 pt-2">{t('حساب مدير المدرسة')}</p>
                <input required placeholder={t('اسم المدير')} value={newSchool.adminName}
                  onChange={(e) => setNewSchool({ ...newSchool, adminName: e.target.value })} className={inputClass} />
                <input required type="email" dir="ltr" placeholder="admin@school.com" value={newSchool.adminEmail}
                  onChange={(e) => setNewSchool({ ...newSchool, adminEmail: e.target.value })} className={inputClass} />
                <div className="relative">
                  <KeyRound className="w-4 h-4 absolute start-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input required minLength={6} type={showPassword ? 'text' : 'password'} dir="ltr" placeholder={t('كلمة المرور')}
                    value={newSchool.adminPassword}
                    onChange={(e) => setNewSchool({ ...newSchool, adminPassword: e.target.value })}
                    className={`${inputClass} ps-10 pe-20`} />
                  <div className="absolute end-2 top-1/2 -translate-y-1/2 flex gap-1">
                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="p-1.5 text-gray-400 hover:text-gray-700 cursor-pointer">
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                    <button type="button" title={t('توليد كلمة مرور')} onClick={() => setNewSchool({ ...newSchool, adminPassword: generatePassword() })}
                      className="p-1.5 text-gray-400 hover:text-gray-700 cursor-pointer">
                      <RefreshCw className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {formError && <div className="bg-red-50 text-red-700 text-sm font-semibold p-3 rounded-xl">{t(formError)}</div>}

                <button type="submit" disabled={saving}
                  className="w-full bg-amber-500 hover:bg-amber-600 disabled:opacity-60 text-gray-950 font-bold py-3 rounded-xl cursor-pointer">
                  {saving ? t('جاري الإنشاء...') : t('إنشاء المدرسة وحساب المدير')}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* نافذة تأكيد حذف المدرسة */}
      {deleteTarget && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl w-full max-w-md p-8 space-y-5">
            <h2 className="text-xl font-black text-red-600">{t('حذف مدرسة "')}{t(deleteTarget.name)}{t('" بالكامل')}</h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              {t('سيتم حذف كل بيانات المدرسة (المقررات، الجداول، الدرجات، الحضور، الواجبات) وكل حسابات مستخدميها (')}{usersCountBySchool[deleteTarget.id] || 0} {t('مستخدم).')} <b>{t('لا يمكن التراجع عن هذه العملية.')}</b>
            </p>
            <p className="text-sm text-gray-700">{t('اكتب اسم المدرسة للتأكيد:')}</p>
            <input value={deleteConfirmText} onChange={(e) => setDeleteConfirmText(e.target.value)} className={inputClass} />
            <div className="flex gap-3">
              <button onClick={handleDeleteSchool} disabled={deleteConfirmText !== deleteTarget.name || deleting}
                className="flex-1 bg-red-600 hover:bg-red-700 disabled:opacity-40 text-white font-bold py-3 rounded-xl cursor-pointer">
                {deleting ? t('جاري الحذف...') : t('حذف نهائي')}
              </button>
              <button onClick={() => setDeleteTarget(null)} className="flex-1 bg-gray-100 font-bold py-3 rounded-xl cursor-pointer">{t('إلغاء')}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
