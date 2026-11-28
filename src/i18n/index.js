// نظام اللغة: النص العربي نفسه هو المفتاح، والترجمة الإنجليزية في en.js
// t('لوحة التحكم') -> 'Dashboard' عند اختيار الإنجليزية، ويرجع النص كما هو بالعربي.
// أي قيمة غير نصية أو غير موجودة بالقاموس ترجع كما هي (أسماء الأشخاص، الأرقام...).
import { EN, translateDynamic } from './en';

const LANG_KEY = 'school_lang';
const THEME_KEY = 'school_theme';

let lang = localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'ar';
let theme = localStorage.getItem(THEME_KEY)
  || (window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
const listeners = new Set();

function apply() {
  const root = document.documentElement;
  root.lang = lang;
  root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  root.classList.toggle('dark', theme === 'dark');
  root.style.colorScheme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#0b1120' : '#1e1b4b');
}
apply();

const emit = () => { apply(); listeners.forEach((fn) => fn()); };

export const getLang = () => lang;
export const getTheme = () => theme;
export const isEn = () => lang === 'en';
export const dir = () => (lang === 'ar' ? 'rtl' : 'ltr');

export function setLang(next) {
  lang = next === 'en' ? 'en' : 'ar';
  localStorage.setItem(LANG_KEY, lang);
  emit();
}
export const toggleLang = () => setLang(lang === 'ar' ? 'en' : 'ar');

export function setTheme(next) {
  theme = next === 'dark' ? 'dark' : 'light';
  localStorage.setItem(THEME_KEY, theme);
  emit();
}
export const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

export const subscribe = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };
// لقطة تتغير مع أي تغيير باللغة أو الثيم (لـ useSyncExternalStore)
export const snapshot = () => `${lang}|${theme}`;

export function t(value) {
  if (lang === 'ar' || typeof value !== 'string') return value;
  const key = value.trim();
  if (!key) return value;
  const hit = EN[key] ?? translateDynamic(key);
  if (hit == null) return value;
  // نحافظ على المسافات المحيطة بالنص الأصلي
  const lead = value.match(/^\s*/)[0];
  const trail = value.match(/\s*$/)[0];
  return lead + hit + trail;
}
