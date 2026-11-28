// المصدر الوحيد لأسماء الصفوف والمواد في كل التطبيق
// الصف = المرحلة (الأول ... التاسع)، والشعبة = (أ) أو (ب)

const ORDINALS = ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع'];
export const SECTIONS = ['أ', 'ب'];

// المراحل: "الصف الأول" ... "الصف التاسع" (تُستخدم في المقررات)
export const GRADE_LEVELS = ORDINALS.map((o) => `الصف ${o}`);

// الشعب: "الصف الأول (أ)" ... "الصف التاسع (ب)" (تُستخدم للطلاب والجداول والحضور والواجبات)
export const ALL_CLASSES = GRADE_LEVELS.flatMap((g) => SECTIONS.map((s) => `${g} (${s})`));

// "الصف السابع (أ)" -> "الصف السابع"
export const classLevel = (className = '') => className.replace(/\s*\([^)]*\)\s*$/, '');

// ترتيب الصفوف حسب المرحلة ثم الشعبة (وليس أبجدياً)
export const sortClasses = (list) => [...list].sort((a, b) => {
  const ia = ALL_CLASSES.indexOf(a);
  const ib = ALL_CLASSES.indexOf(b);
  return (ia === -1 ? 999 : ia) - (ib === -1 ? 999 : ib) || a.localeCompare(b);
});

export const SUBJECTS = [
  'لغة عربية',
  'رياضيات',
  'علوم',
  'لغة إنجليزية',
  'لغة تركية',
  'ديانة',
  'تربية رياضية',
  'موسيقى',
  'رسم',
];
