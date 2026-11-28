// قاعدة بيانات وهمية للوضع التجريبي (npm run demo)
// تُحفظ في localStorage وتُملأ ببيانات تجريبية أول مرة.
import { buildSeed } from './seed';

const KEY = 'golden_demo_db_v2';

// التواريخ تُحفظ كـ { __ts: ms } وتُرجع كـ Timestamp شبيه بـ Firestore
export const makeTs = (ms) => ({
  seconds: Math.floor(ms / 1000),
  nanoseconds: 0,
  toDate: () => new Date(ms),
  toMillis: () => ms,
});

const revive = (v) => {
  if (v && typeof v === 'object') {
    if ('__ts' in v) return makeTs(v.__ts);
    if (Array.isArray(v)) return v.map(revive);
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, revive(x)]));
  }
  return v;
};
const freeze = (v) => {
  if (v && typeof v === 'object') {
    if (typeof v.toMillis === 'function') return { __ts: v.toMillis() };
    if (Array.isArray(v)) return v.map(freeze);
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, freeze(x)]));
  }
  return v;
};

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* بيانات تالفة: نعيد التهيئة */ }
  const seed = buildSeed();
  localStorage.setItem(KEY, JSON.stringify(seed));
  return seed;
}

const db = load(); // { docs: { 'path/to/doc': data }, accounts: { email: { uid, password } } }
const listeners = new Set();

const persist = () => localStorage.setItem(KEY, JSON.stringify(db));

export const store = {
  get: (path) => (db.docs[path] ? revive(db.docs[path]) : null),
  set: (path, data) => { db.docs[path] = freeze(data); persist(); store.notify(); },
  remove: (path) => { delete db.docs[path]; persist(); store.notify(); },
  list: (colPath) => {
    const prefix = colPath + '/';
    return Object.keys(db.docs)
      .filter((p) => p.startsWith(prefix) && !p.slice(prefix.length).includes('/'))
      .map((p) => ({ path: p, id: p.slice(prefix.length), data: revive(db.docs[p]) }));
  },
  accounts: db.accounts,
  saveAccounts: persist,
  subscribe: (fn) => { listeners.add(fn); return () => listeners.delete(fn); },
  notify: () => setTimeout(() => listeners.forEach((fn) => fn()), 0),
};

// زر "إعادة تعيين البيانات التجريبية" من الكونسول: resetDemo()
window.resetDemo = () => { localStorage.removeItem(KEY); location.reload(); };
