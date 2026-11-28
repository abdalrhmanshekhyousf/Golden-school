import React from 'react';
import { X } from 'lucide-react';
import { ALL_CLASSES, SUBJECTS } from '../services/classes';
import { t } from '../i18n';

// قائمة اختيار الصف (للطالب) أو المادة (للمعلم) من القوائم الموحدة
function DeptSelect({ role, value, onChange }) {
  const options = role === 'معلم' ? SUBJECTS : ALL_CLASSES;
  // قيمة قديمة غير موجودة بالقائمة تبقى ظاهرة حتى لا تضيع
  const list = value && !options.includes(value) ? [value, ...options] : options;
  return (
    <select
      required
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none"
    >
      <option value="" disabled>{role === 'معلم' ? t('اختر المادة') : t('اختر الصف')}</option>
      {list.map((o) => <option key={o} value={o}>{t(o)}</option>)}
    </select>
  );
}

// نوافذ إضافة وتعديل مستخدم (مشتركة بين لوحة الإدارة وإدارة المستخدمين)
export default function UserFormModals({
  isAddModalOpen, setIsAddModalOpen, isEditModalOpen, setIsEditModalOpen,
  currentUser, setCurrentUser, newUser, setNewUser,
  saving, formError, createdInfo, setCreatedInfo, handleAddUser, handleUpdateUser,
}) {
  return (
    <>
      {/* نافذة إضافة مستخدم */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b pb-4">
              <h2 className="text-xl font-black text-gray-900">{t('إضافة مستخدم جديد')}</h2>
              <button onClick={() => setIsAddModalOpen(false)} className="p-2 text-gray-400 hover:text-gray-600 rounded-xl">
                <X className="w-5 h-5" />
              </button>
            </div>

            {createdInfo ? (
              <div className="space-y-4">
                <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 text-emerald-800 text-sm font-bold">
                  {t('تم إنشاء الحساب بنجاح. أعطِ المستخدم بيانات الدخول:')}
                </div>
                <div className="bg-gray-50 rounded-2xl p-4 space-y-1 text-sm" dir="ltr">
                  <div><span className="text-gray-400">Email: </span><b>{t(createdInfo.email)}</b></div>
                  <div><span className="text-gray-400">Password: </span><b>{t(createdInfo.password)}</b></div>
                </div>
                <div className="flex gap-3">
                  <button type="button" onClick={() => setCreatedInfo(null)} className="flex-1 px-5 py-2.5 rounded-xl bg-amber-500 text-gray-950 font-bold text-sm">{t('إضافة مستخدم آخر')}</button>
                  <button type="button" onClick={() => setIsAddModalOpen(false)} className="flex-1 px-5 py-2.5 rounded-xl bg-gray-100 text-gray-700 font-bold text-sm">{t('إغلاق')}</button>
                </div>
              </div>
            ) : (
            <form onSubmit={handleAddUser} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">{t('اسم المستخدم')}</label>
                <input
                  type="text"
                  placeholder={t('الاسم الكامل')}
                  value={newUser.name}
                  onChange={(e) => setNewUser({...newUser, name: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none focus:border-amber-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">{t('البريد الإلكتروني')}</label>
                <input
                  type="email"
                  placeholder="name@school.com"
                  value={newUser.email}
                  onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none focus:border-amber-500"
                  dir="ltr"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">{t('كلمة المرور')}</label>
                <input
                  type="text"
                  placeholder={t('6 أحرف على الأقل')}
                  minLength={6}
                  value={newUser.password}
                  onChange={(e) => setNewUser({...newUser, password: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none focus:border-amber-500"
                  dir="ltr"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">{t('الدور')}</label>
                  <select
                    value={newUser.role}
                    onChange={(e) => setNewUser({ ...newUser, role: e.target.value, department: '' })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none"
                  >
                    <option value="طالب">{t('طالب')}</option>
                    <option value="معلم">{t('معلم')}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">{newUser.role === 'معلم' ? t('المادة') : t('الصف')}</label>
                  <DeptSelect
                    role={newUser.role}
                    value={newUser.department}
                    onChange={(v) => setNewUser({ ...newUser, department: v })}
                  />
                </div>
              </div>

              {formError && <div className="bg-red-50 text-red-700 text-sm font-bold p-3 rounded-xl">{t(formError)}</div>}

              <div className="flex items-center justify-end gap-3 pt-4 border-t">
                <button type="button" onClick={() => setIsAddModalOpen(false)} className="px-5 py-2.5 rounded-xl bg-gray-100 text-gray-700 font-bold text-sm">{t('إلغاء')}</button>
                <button type="submit" disabled={saving} className="px-5 py-2.5 rounded-xl bg-amber-500 disabled:opacity-60 text-gray-950 font-bold text-sm shadow-md">{saving ? t('جاري الإنشاء...') : t('إنشاء الحساب')}</button>
              </div>
            </form>
            )}
          </div>
        </div>
      )}

      {/* نافذة تعديل مستخدم */}
      {isEditModalOpen && currentUser && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b pb-4">
              <h2 className="text-xl font-black text-gray-900">{t('تعديل بيانات المستخدم')}</h2>
              <button onClick={() => setIsEditModalOpen(false)} className="p-2 text-gray-400 hover:text-gray-600 rounded-xl">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUpdateUser} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">{t('اسم المستخدم')}</label>
                <input
                  type="text"
                  value={currentUser.name}
                  onChange={(e) => setCurrentUser({...currentUser, name: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none focus:border-amber-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">{t('البريد الإلكتروني')}</label>
                <input
                  type="email"
                  value={currentUser.email}
                  readOnly
                  dir="ltr"
                  className="w-full bg-gray-100 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold text-gray-500 outline-none cursor-not-allowed"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">{t('حالة الحساب')}</label>
                <select
                  value={currentUser.status}
                  onChange={(e) => setCurrentUser({...currentUser, status: e.target.value})}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none"
                >
                  <option value="نشط">{t('نشط')}</option>
                  <option value="موقوف">{t('موقوف (لا يستطيع الدخول)')}</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">{t('الدور')}</label>
                  <select
                    value={currentUser.role}
                    onChange={(e) => setCurrentUser({ ...currentUser, role: e.target.value, department: '' })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-bold outline-none"
                  >
                    <option value="طالب">{t('طالب')}</option>
                    <option value="معلم">{t('معلم')}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">{currentUser.role === 'معلم' ? t('المادة') : t('الصف')}</label>
                  <DeptSelect
                    role={currentUser.role}
                    value={currentUser.department === '-' ? '' : currentUser.department}
                    onChange={(v) => setCurrentUser({ ...currentUser, department: v })}
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t">
                <button type="button" onClick={() => setIsEditModalOpen(false)} className="px-5 py-2.5 rounded-xl bg-gray-100 text-gray-700 font-bold text-sm">{t('إلغاء')}</button>
                <button type="submit" className="px-5 py-2.5 rounded-xl bg-amber-500 text-gray-950 font-bold text-sm shadow-md">{t('حفظ التغييرات')}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
