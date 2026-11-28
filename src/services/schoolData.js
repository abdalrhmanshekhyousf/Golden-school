import {
  collection, doc, addDoc, setDoc, updateDoc, deleteDoc, onSnapshot, serverTimestamp, query, where,
} from 'firebase/firestore';
import { db } from '../lib/firebase';

// دوال عامة لأي مجموعة داخل مدرسة: courses, schedules, grades, attendance ...
const col = (schoolId, name) => collection(db, 'schools', schoolId, name);

// filter اختياري: { field, value } لجلب المستندات المطابقة فقط (مثلاً علامات طالب واحد)
export function subscribeSchoolCollection(schoolId, name, callback, onError, filter) {
  const ref = col(schoolId, name);
  return onSnapshot(
    filter ? query(ref, where(filter.field, '==', filter.value)) : ref,
    (snap) => callback(snap.docs.map((d) => ({ id: d.id, ...d.data() }))),
    onError,
  );
}

export const addSchoolDoc = (schoolId, name, data) =>
  addDoc(col(schoolId, name), { ...data, createdAt: serverTimestamp() });

export const updateSchoolDoc = (schoolId, name, id, data) =>
  updateDoc(doc(db, 'schools', schoolId, name, id), data);

export const deleteSchoolDoc = (schoolId, name, id) =>
  deleteDoc(doc(db, 'schools', schoolId, name, id));

// تسجيل نشاط في سجل نشاطات المدرسة (لا يوقف العملية إذا فشل)
export const logActivity = (schoolId, text, type = 'info') =>
  addSchoolDoc(schoolId, 'activities', { text, type }).catch(() => {});

// "منذ 5 دقائق" من Firestore Timestamp
export function timeAgo(ts) {
  const d = ts?.toDate ? ts.toDate() : ts ? new Date(ts) : null;
  if (!d) return 'الآن';
  const mins = Math.floor((Date.now() - d.getTime()) / 60000);
  if (mins < 1) return 'الآن';
  if (mins < 60) return `منذ ${mins} دقيقة`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `منذ ${hours} ساعة`;
  return `منذ ${Math.floor(hours / 24)} يوم`;
}

// ترتيب حسب تاريخ الإنشاء (الأحدث أولاً)
export const byNewest = (a, b) =>
  (b.createdAt?.seconds || Number.MAX_SAFE_INTEGER) - (a.createdAt?.seconds || Number.MAX_SAFE_INTEGER);

// كتابة مستند بمعرّف محدد (إنشاء أو تحديث)
export const setSchoolDoc = (schoolId, name, id, data) =>
  setDoc(doc(db, 'schools', schoolId, name, id), { ...data, updatedAt: serverTimestamp() }, { merge: true });

// معرّف تسليم طالب لواجب
export const submissionId = (assignmentId, studentId) => `${assignmentId}_${studentId}`;
