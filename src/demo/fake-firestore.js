// بديل وهمي لـ firebase/firestore بنفس الدوال التي يستخدمها التطبيق
import { store, makeTs } from './store';

const SERVER_TS = { __serverTimestamp: true };
export const serverTimestamp = () => SERVER_TS;

const resolveTs = (data) => Object.fromEntries(
  Object.entries(data).map(([k, v]) => [k, v === SERVER_TS ? makeTs(Date.now()) : v]),
);

const newId = () => Math.random().toString(36).slice(2, 12) + Date.now().toString(36).slice(-4);

export const getFirestore = () => ({ type: 'fake-db' });

export const collection = (_db, ...segs) => ({ kind: 'col', path: segs.join('/') });
export const doc = (_db, ...segs) => {
  const path = segs.join('/');
  return { kind: 'doc', path, id: path.split('/').pop() };
};

export const where = (field, op, value) => ({ type: 'where', field, op, value });
export const orderBy = (field, dir = 'asc') => ({ type: 'orderBy', field, dir });
export const query = (ref, ...constraints) => ({ ...ref, constraints: [...(ref.constraints || []), ...constraints] });

const val = (v) => (v && typeof v.toMillis === 'function' ? v.toMillis() : v);

function run(ref) {
  let rows = store.list(ref.path);
  for (const c of ref.constraints || []) {
    if (c.type === 'where' && c.op === '==') rows = rows.filter((r) => r.data[c.field] === c.value);
    if (c.type === 'orderBy') {
      rows = [...rows].sort((a, b) => {
        const x = val(a.data[c.field]); const y = val(b.data[c.field]);
        const r = x > y ? 1 : x < y ? -1 : 0;
        return c.dir === 'desc' ? -r : r;
      });
    }
  }
  return {
    docs: rows.map((r) => ({ id: r.id, ref: { kind: 'doc', path: r.path, id: r.id }, data: () => r.data })),
  };
}

const docSnap = (ref) => {
  const data = store.get(ref.path);
  return { id: ref.id, exists: () => !!data, data: () => data };
};

const later = (fn) => new Promise((res, rej) => setTimeout(() => { try { res(fn()); } catch (e) { rej(e); } }, 60));

export const getDoc = (ref) => later(() => docSnap(ref));
export const getDocs = (ref) => later(() => run(ref));

export const addDoc = (colRef, data) => later(() => {
  const id = newId();
  store.set(`${colRef.path}/${id}`, resolveTs(data));
  return { id, path: `${colRef.path}/${id}` };
});

export const setDoc = (ref, data, opts) => later(() => {
  const prev = opts?.merge ? store.get(ref.path) || {} : {};
  store.set(ref.path, { ...prev, ...resolveTs(data) });
});

export const updateDoc = (ref, data) => later(() => {
  const prev = store.get(ref.path);
  if (!prev) throw Object.assign(new Error('المستند غير موجود'), { code: 'not-found' });
  store.set(ref.path, { ...prev, ...resolveTs(data) });
});

export const deleteDoc = (ref) => later(() => store.remove(ref.path));

export const writeBatch = () => {
  const ops = [];
  return {
    delete: (ref) => ops.push(ref),
    commit: () => later(() => ops.forEach((r) => store.remove(r.path))),
  };
};

export function onSnapshot(ref, onNext) {
  const emit = () => onNext(ref.kind === 'doc' ? docSnap(ref) : run(ref));
  setTimeout(emit, 120);
  return store.subscribe(emit);
}
