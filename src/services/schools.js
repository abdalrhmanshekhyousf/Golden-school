import {
  collection, doc, addDoc, updateDoc, deleteDoc, getDocs,
  onSnapshot, query, where, writeBatch, serverTimestamp, orderBy,
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { createAccount, ROLES } from './users';

// كل البيانات الخاصة بمدرسة تُحفظ تحت schools/{schoolId}/<اسم المجموعة>
export const SCHOOL_COLLECTIONS = [
  'courses',
  'schedules',
  'assignments',
  'submissions',
  'grades',
  'attendance',
  'activities',
  'notifications',
];

export function subscribeSchools(callback) {
  const q = query(collection(db, 'schools'), orderBy('createdAt', 'desc'));
  return onSnapshot(q, (snap) => callback(snap.docs.map((d) => ({ id: d.id, ...d.data() }))));
}

/** ينشئ مدرسة جديدة + حساب مديرها بكلمة سر يحددها المدير العام */
export async function createSchool({ name, city, phone, adminName, adminEmail, adminPassword }) {
  const schoolRef = await addDoc(collection(db, 'schools'), {
    name,
    city: city || '',
    phone: phone || '',
    status: 'active',
    adminEmail: adminEmail.trim().toLowerCase(),
    adminName,
    createdAt: serverTimestamp(),
  });

  try {
    const adminUid = await createAccount({
      email: adminEmail,
      password: adminPassword,
      name: adminName,
      role: ROLES.ADMIN,
      schoolId: schoolRef.id,
    });
    await updateDoc(schoolRef, { adminUid });
    return schoolRef.id;
  } catch (err) {
    // إذا فشل إنشاء حساب المدير (إيميل مستخدم مثلاً) نتراجع عن إنشاء المدرسة
    await deleteDoc(schoolRef);
    throw err;
  }
}

export const updateSchool = (schoolId, data) => updateDoc(doc(db, 'schools', schoolId), data);

async function deleteInChunks(docRefs) {
  for (let i = 0; i < docRefs.length; i += 450) {
    const batch = writeBatch(db);
    docRefs.slice(i, i + 450).forEach((ref) => batch.delete(ref));
    await batch.commit();
  }
}

/** يحذف المدرسة بالكامل: كل بياناتها + ملفات كل مستخدميها */
export async function deleteSchool(schoolId) {
  for (const name of SCHOOL_COLLECTIONS) {
    const snap = await getDocs(collection(db, 'schools', schoolId, name));
    await deleteInChunks(snap.docs.map((d) => d.ref));
  }
  const usersSnap = await getDocs(query(collection(db, 'users'), where('schoolId', '==', schoolId)));
  await deleteInChunks(usersSnap.docs.map((d) => d.ref));
  await deleteDoc(doc(db, 'schools', schoolId));
}
