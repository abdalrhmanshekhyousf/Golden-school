import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { subscribeUsers, createAccount, updateUser, deleteUserProfile } from '../services/users';
import { logActivity } from '../services/schoolData';
import { t } from '../i18n';

// تحويل الأدوار بين قاعدة البيانات والواجهة
export const ROLE_TO_AR = { admin: 'مدير', teacher: 'معلم', student: 'طالب' };
export const AR_TO_ROLE = { 'مدير': 'admin', 'معلم': 'teacher', 'طالب': 'student' };

const AUTH_ERRORS = {
  'auth/email-already-in-use': 'هذا البريد الإلكتروني مستخدم مسبقاً',
  'auth/invalid-email': 'البريد الإلكتروني غير صالح',
  'auth/weak-password': 'كلمة المرور ضعيفة (6 أحرف على الأقل)',
  'permission-denied': 'ليس لديك صلاحية لهذه العملية',
};
export const errorText = (err) => AUTH_ERRORS[err?.code] || err?.message || 'حدث خطأ';

const toUiUser = (u) => ({
  id: u.id,
  name: u.name || '',
  email: u.email || '',
  role: ROLE_TO_AR[u.role] || u.role,
  status: u.status === 'disabled' ? 'موقوف' : 'نشط',
  department: (u.role === 'teacher' ? u.subject : u.class) || '-',
  raw: u,
});

const emptyUser = { name: '', email: '', password: '', role: 'طالب', department: '' };

/** كل منطق إدارة مستخدمي المدرسة (قراءة، إنشاء حساب، تعديل، حذف) */
export function useSchoolUsers() {
  const { schoolId } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!schoolId) return;
    return subscribeUsers((list) => { setUsers(list.map(toUiUser)); setLoading(false); }, { schoolId });
  }, [schoolId]);

  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('الكل');

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');
  const [createdInfo, setCreatedInfo] = useState(null);
  const [newUser, setNewUser] = useState(emptyUser);

  const deptField = (arRole, value) =>
    AR_TO_ROLE[arRole] === 'teacher' ? { subject: value } : { class: value };

  const handleAddUser = async (e) => {
    e.preventDefault();
    setSaving(true);
    setFormError('');
    try {
      await createAccount({
        email: newUser.email,
        password: newUser.password,
        name: newUser.name,
        role: AR_TO_ROLE[newUser.role],
        schoolId,
        ...deptField(newUser.role, newUser.department),
      });
      logActivity(schoolId, `تمت إضافة مستخدم جديد: ${newUser.name} (${newUser.role})`, 'add');
      setCreatedInfo({ email: newUser.email.trim(), password: newUser.password });
      setNewUser(emptyUser);
    } catch (err) {
      setFormError(errorText(err));
    } finally {
      setSaving(false);
    }
  };

  const openAddModal = () => {
    setNewUser(emptyUser);
    setFormError('');
    setCreatedInfo(null);
    setIsAddModalOpen(true);
  };

  const openEditModal = (user) => {
    if (user.role === 'مدير') return alert(t('لا يمكن تعديل حساب مدير المدرسة من هنا'));
    setCurrentUser(user);
    setIsEditModalOpen(true);
  };

  const handleUpdateUser = async (e) => {
    e.preventDefault();
    const role = AR_TO_ROLE[currentUser.role];
    try {
      await updateUser(currentUser.id, {
        name: currentUser.name,
        role,
        status: currentUser.status === 'موقوف' ? 'disabled' : 'active',
        subject: role === 'teacher' ? currentUser.department : null,
        class: role === 'student' ? currentUser.department : null,
      });
      logActivity(schoolId, `تم تعديل بيانات المستخدم: ${currentUser.name}`, 'edit');
      setIsEditModalOpen(false);
      setCurrentUser(null);
    } catch (err) {
      alert(errorText(err));
    }
  };

  const handleDeleteUser = async (id) => {
    const target = users.find((u) => u.id === id);
    if (target?.role === 'مدير') return alert(t('لا يمكن حذف حساب مدير المدرسة'));
    if (window.confirm(t('هل أنت متأكد من حذف هذا المستخدم؟ لن يتمكن من الدخول بعد الآن.'))) {
      try {
        await deleteUserProfile(id);
        logActivity(schoolId, `تم حذف المستخدم: ${target?.name || ''}`, 'delete');
      } catch (err) {
        alert(errorText(err));
      }
    }
  };

  const filteredUsers = users.filter((user) => {
    const q = searchTerm.toLowerCase();
    const matchesSearch = user.name.toLowerCase().includes(q) || user.email.toLowerCase().includes(q);
    const matchesRole = roleFilter === 'الكل' || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  return {
    schoolId, users, loading, filteredUsers,
    searchTerm, setSearchTerm, roleFilter, setRoleFilter,
    isAddModalOpen, setIsAddModalOpen, isEditModalOpen, setIsEditModalOpen,
    currentUser, setCurrentUser, newUser, setNewUser,
    saving, formError, createdInfo, setCreatedInfo,
    openAddModal, openEditModal, handleAddUser, handleUpdateUser, handleDeleteUser,
  };
}
