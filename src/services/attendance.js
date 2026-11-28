// أدوات سجلات الحضور: كل مستند = طالب واحد في يوم واحد
// schools/{schoolId}/attendance/{date}_{studentId}
// { date: '2026-11-27', studentId, studentName, className, status: present|absent|late, notes, teacherId }

const DAY_NAMES = ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];

export const todayISO = () => {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};

export const attendanceDocId = (date, studentId) => `${date}_${studentId}`;

export const isPresent = (status) => status === 'present' || status === 'late';

/** نسبة الحضور لآخر 5 أيام فيها تسجيل حضور */
export function attendanceByDay(records, days = 5) {
  const byDate = {};
  records.forEach((r) => {
    if (!r.date) return;
    byDate[r.date] ||= { total: 0, present: 0 };
    byDate[r.date].total += 1;
    if (isPresent(r.status)) byDate[r.date].present += 1;
  });
  return Object.keys(byDate).sort().slice(-days).map((date) => ({
    day: DAY_NAMES[new Date(date + 'T12:00:00').getDay()],
    date,
    attendance: Math.round((byDate[date].present / byDate[date].total) * 100),
  }));
}

export function attendanceRate(records) {
  if (!records.length) return null;
  return Math.round((records.filter((r) => isPresent(r.status)).length / records.length) * 100);
}
