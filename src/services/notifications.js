import { addSchoolDoc } from './schoolData';

// الإشعارات: schools/{schoolId}/notifications
// { title, message, sender, className? (فارغ = لكل المدرسة), createdAt }
export const sendNotification = (schoolId, { title, message, sender, className = null }) =>
  addSchoolDoc(schoolId, 'notifications', { title, message, sender, className });

// هل الإشعار موجّه لهذا المستخدم؟
export const isForUser = (notif, user) =>
  !notif.className || user?.role !== 'student' || notif.className === user?.class;

// حالة "مقروء / ممسوح" تُحفظ محلياً لكل مستخدم
const key = (uid) => `school_notif_state_${uid}`;
export const loadNotifState = (uid) => {
  try { return JSON.parse(localStorage.getItem(key(uid))) || { read: [], clearedAt: 0 }; }
  catch { return { read: [], clearedAt: 0 }; }
};
export const saveNotifState = (uid, state) => localStorage.setItem(key(uid), JSON.stringify(state));
