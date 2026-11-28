import React, { createContext, useContext, useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut, sendPasswordResetEmail } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { getUserProfile, ROLES } from '../services/users';

const AuthContext = createContext(null);

const ERRORS = {
  'auth/invalid-credential': 'البريد الإلكتروني أو كلمة المرور غير صحيحة',
  'auth/user-not-found': 'البريد الإلكتروني أو كلمة المرور غير صحيحة',
  'auth/wrong-password': 'البريد الإلكتروني أو كلمة المرور غير صحيحة',
  'auth/too-many-requests': 'محاولات كثيرة، حاول لاحقاً',
  'auth/network-request-failed': 'تعذر الاتصال بالإنترنت',
  'auth/invalid-email': 'البريد الإلكتروني غير صالح',
  'auth/missing-email': 'اكتب بريدك الإلكتروني أولاً',
};

// يتحقق إن الحساب له ملف وفعّال، وإن مدرسته موجودة وفعّالة
async function loadAccount(uid) {
  const profile = await getUserProfile(uid);
  if (!profile) throw new Error('هذا الحساب غير مرتبط بأي مدرسة');
  if (profile.status === 'disabled') throw new Error('تم إيقاف هذا الحساب، تواصل مع الإدارة');

  let school = null;
  if (profile.role !== ROLES.SUPER_ADMIN) {
    const snap = await getDoc(doc(db, 'schools', profile.schoolId));
    if (!snap.exists()) throw new Error('المدرسة المرتبطة بهذا الحساب غير موجودة');
    school = { id: snap.id, ...snap.data() };
    if (school.status === 'disabled') throw new Error('تم إيقاف حساب المدرسة، تواصل مع إدارة المنصة');
  }
  return { profile, school };
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [school, setSchool] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    return onAuthStateChanged(auth, async (fbUser) => {
      if (!fbUser) {
        setUser(null);
        setSchool(null);
        setLoading(false);
        return;
      }
      try {
        const { profile, school } = await loadAccount(fbUser.uid);
        setUser(profile);
        setSchool(school);
      } catch {
        await signOut(auth);
      } finally {
        setLoading(false);
      }
    });
  }, []);

  const login = async (email, password) => {
    try {
      const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
      const { profile, school } = await loadAccount(cred.user.uid);
      setUser(profile);
      setSchool(school);
      return { success: true, role: profile.role };
    } catch (err) {
      if (auth.currentUser) await signOut(auth);
      return { success: false, message: ERRORS[err.code] || err.message };
    }
  };

  const logout = () => signOut(auth);

  // يرسل رابط إعادة تعيين كلمة السر على الإيميل
  const resetPassword = async (email) => {
    try {
      await sendPasswordResetEmail(auth, email.trim());
      return { success: true };
    } catch (err) {
      return { success: false, message: ERRORS[err.code] || err.message };
    }
  };

  return (
    <AuthContext.Provider value={{ user, school, schoolId: user?.schoolId ?? null, loading, login, logout, resetPassword }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
