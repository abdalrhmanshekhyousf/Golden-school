import { createUserWithEmailAndPassword, signOut } from 'firebase/auth';
import {
  collection, doc, getDoc, setDoc, updateDoc, deleteDoc,
  onSnapshot, query, where, serverTimestamp,
} from 'firebase/firestore';
import { db, secondaryAuth } from '../lib/firebase';

export const ROLES = {
  SUPER_ADMIN: 'superadmin',
  ADMIN: 'admin',
  TEACHER: 'teacher',
  STUDENT: 'student',
};

export const ROLE_LABELS = {
  superadmin: 'مدير عام',
  admin: 'مدير مدرسة',
  teacher: 'مدرس',
  student: 'طالب',
};

export const ROLE_HOME = {
  superadmin: '/super-admin',
  admin: '/admin',
  teacher: '/teacher',
  student: '/student',
};

export async function getUserProfile(uid) {
  const snap = await getDoc(doc(db, 'users', uid));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

/**
 * ينشئ حساب دخول (Auth) + ملف المستخدم في Firestore.
 * يُستخدم من المدير العام (لمدير المدرسة) ومن مدير المدرسة (للمدرسين والطلاب).
 */
export async function createAccount({ email, password, name, role, schoolId = null, ...extra }) {
  const cred = await createUserWithEmailAndPassword(secondaryAuth, email.trim(), password);
  const uid = cred.user.uid;
  try {
    await setDoc(doc(db, 'users', uid), {
      name,
      email: email.trim().toLowerCase(),
      role,
      schoolId,
      status: 'active',
      createdAt: serverTimestamp(),
      ...extra,
    });
  } finally {
    await signOut(secondaryAuth);
  }
  return uid;
}

export function subscribeUsers(callback, { schoolId } = {}) {
  const ref = collection(db, 'users');
  const q = schoolId ? query(ref, where('schoolId', '==', schoolId)) : ref;
  return onSnapshot(q, (snap) => callback(snap.docs.map((d) => ({ id: d.id, ...d.data() }))));
}

export const updateUser = (uid, data) => updateDoc(doc(db, 'users', uid), data);

export const setUserStatus = (uid, status) => updateUser(uid, { status });

// يحذف ملف المستخدم، فيصير غير قادر على الدخول.
// (حذف حساب Auth نفسه يحتاج Cloud Functions / Admin SDK)
export const deleteUserProfile = (uid) => deleteDoc(doc(db, 'users', uid));
