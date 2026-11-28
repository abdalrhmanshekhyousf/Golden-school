export const SCHOOL_DAYS = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'];

// اليوم الدراسي الحالي (أو الأحد إذا كان عطلة)
export function currentSchoolDay() {
  const names = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  const today = names[new Date().getDay()];
  return SCHOOL_DAYS.includes(today) ? today : SCHOOL_DAYS[0];
}

// تجميع الحصص حسب اليوم مع ترتيبها حسب الوقت
export function groupScheduleByDay(items) {
  const out = Object.fromEntries(SCHOOL_DAYS.map((d) => [d, []]));
  items.forEach((it) => {
    if (!out[it.day]) out[it.day] = [];
    out[it.day].push({ ...it, type: it.type || it.period || 'حصة أساسية' });
  });
  Object.values(out).forEach((list) => list.sort((a, b) => (a.time || '').localeCompare(b.time || '')));
  return out;
}

// حالة الحصة: منتهية / جارية حالياً / قادمة (حسب الوقت "08:00 - 08:45")
export function periodStatus(day, time) {
  if (day !== currentSchoolDay() || !time) return 'قادمة';
  const toMin = (t) => { const [h, m] = t.trim().split(':').map(Number); return h * 60 + (m || 0); };
  const [start, end] = time.split('-');
  if (!start || !end) return 'قادمة';
  const now = new Date().getHours() * 60 + new Date().getMinutes();
  if (now >= toMin(end)) return 'منتهية';
  if (now >= toMin(start)) return 'جارية حالياً';
  return 'قادمة';
}
