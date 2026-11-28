// بديل وهمي لـ firebase/auth: حسابات بإيميل وكلمة سر محفوظة محلياً
import { store } from './store';

const SESSION_KEY = 'golden_demo_session';
const authErr = (code) => Object.assign(new Error(code), { code });

export function getAuth(app) {
  const main = app?.name !== 'secondary';
  const auth = { main, currentUser: null, listeners: new Set() };
  if (main) {
    const uid = localStorage.getItem(SESSION_KEY);
    if (uid) auth.currentUser = { uid };
  }
  return auth;
}

const setUser = (auth, user) => {
  auth.currentUser = user;
  if (auth.main) {
    if (user) localStorage.setItem(SESSION_KEY, user.uid);
    else localStorage.removeItem(SESSION_KEY);
  }
  auth.listeners.forEach((fn) => fn(user));
};

export function onAuthStateChanged(auth, fn) {
  auth.listeners.add(fn);
  setTimeout(() => fn(auth.currentUser), 300);
  return () => auth.listeners.delete(fn);
}

const wait = (ms = 400) => new Promise((r) => setTimeout(r, ms));

export async function signInWithEmailAndPassword(auth, email, password) {
  await wait();
  const acc = store.accounts[email.trim().toLowerCase()];
  if (!acc || acc.password !== password) throw authErr('auth/invalid-credential');
  const user = { uid: acc.uid, email };
  setUser(auth, user);
  return { user };
}

export async function createUserWithEmailAndPassword(auth, email, password) {
  await wait(200);
  const key = email.trim().toLowerCase();
  if (!/^\S+@\S+\.\S+$/.test(key)) throw authErr('auth/invalid-email');
  if (password.length < 6) throw authErr('auth/weak-password');
  if (store.accounts[key]) throw authErr('auth/email-already-in-use');
  const uid = 'u_' + Math.random().toString(36).slice(2, 12);
  store.accounts[key] = { uid, password };
  store.saveAccounts();
  const user = { uid, email: key };
  setUser(auth, user);
  return { user };
}

export async function signOut(auth) {
  setUser(auth, null);
}

export async function sendPasswordResetEmail(_auth, email) {
  await wait();
  if (!email) throw authErr('auth/missing-email');
  console.info(`[وضع تجريبي] رابط إعادة تعيين كلمة السر كان سيُرسل إلى ${email}`);
}
