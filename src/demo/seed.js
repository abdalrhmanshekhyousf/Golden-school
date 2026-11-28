// البيانات التجريبية الأولية للوضع التجريبي (أسماء وأرقام وهمية بالكامل)
export const DEMO_PASSWORD = 'demo123';

const DAY = 86400000;
const iso = (offsetDays) => {
  const d = new Date(Date.now() + offsetDays * DAY);
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
};
const ts = (minsAgo) => ({ __ts: Date.now() - minsAgo * 60000 });

// آخر 5 أيام دوام (الأحد - الخميس) قبل اليوم
function lastSchoolDays(n) {
  const out = [];
  for (let i = 1; out.length < n && i < 30; i++) {
    const d = new Date(Date.now() - i * DAY);
    if (d.getDay() <= 4) out.unshift(iso(-i));
  }
  return out;
}

export function buildSeed() {
  const S = 'school_golden';
  const S2 = 'school_noor';
  const docs = {};
  const accounts = {};
  const put = (path, data) => { docs[path] = { createdAt: ts(60 * 24 * 7), ...data }; };

  // ---------- الحسابات ----------
  const people = [
    { uid: 'u_super', email: 'super@demo.com', name: 'مدير التطبيق', role: 'superadmin', schoolId: null },
    { uid: 'u_admin', email: 'admin@demo.com', name: 'أ. خالد المحمد', role: 'admin', schoolId: S },
    { uid: 'u_admin2', email: 'admin2@demo.com', name: 'أ. ريم السعيد', role: 'admin', schoolId: S2 },
    { uid: 'u_t1', email: 'teacher@demo.com', name: 'أ. سامر الأحمد', role: 'teacher', schoolId: S, subject: 'رياضيات' },
    { uid: 'u_t2', email: 'teacher2@demo.com', name: 'أ. ليلى حسن', role: 'teacher', schoolId: S, subject: 'لغة عربية' },
    { uid: 'u_t3', email: 'teacher3@demo.com', name: 'أ. مازن يوسف', role: 'teacher', schoolId: S, subject: 'علوم' },
  ];
  const studentNames = [
    ['أحمد العلي', 'الصف السابع (أ)'], ['سارة محمود', 'الصف السابع (أ)'], ['يوسف خليل', 'الصف السابع (أ)'],
    ['لين عمر', 'الصف السابع (أ)'], ['كريم ناصر', 'الصف السابع (أ)'],
    ['نور الهدى', 'الصف الثامن (ب)'], ['عمر فارس', 'الصف الثامن (ب)'], ['جود سليمان', 'الصف الثامن (ب)'],
  ];
  studentNames.forEach(([name, cls], i) => people.push({
    uid: `u_s${i + 1}`, email: i === 0 ? 'student@demo.com' : `student${i + 1}@demo.com`,
    name, role: 'student', schoolId: S, class: cls,
  }));
  // طالب موقوف لعرض حالة "موقوف"
  people.push({ uid: 'u_s9', email: 'student9@demo.com', name: 'رامي داود', role: 'student', schoolId: S, class: 'الصف الثامن (ب)', status: 'disabled' });
  people.push({ uid: 'u_t4', email: 'teacher4@demo.com', name: 'أ. هدى كمال', role: 'teacher', schoolId: S2, subject: 'إنجليزي' });

  people.forEach(({ uid, email, status = 'active', ...p }) => {
    accounts[email] = { uid, password: DEMO_PASSWORD };
    put(`users/${uid}`, { ...p, email, status });
  });
  const students = people.filter((p) => p.role === 'student' && p.status !== 'disabled');

  // ---------- المدارس ----------
  put(`schools/${S}`, { name: 'مدرسة Golden School', city: 'دمشق', phone: '011-0000000', status: 'active', adminEmail: 'admin@demo.com', adminName: 'أ. خالد المحمد', adminUid: 'u_admin', createdAt: ts(60 * 24 * 30) });
  put(`schools/${S2}`, { name: 'مدرسة النور النموذجية', city: 'حلب', phone: '021-0000000', status: 'active', adminEmail: 'admin2@demo.com', adminName: 'أ. ريم السعيد', adminUid: 'u_admin2', createdAt: ts(60 * 24 * 10) });

  const add = (col, id, data) => put(`schools/${S}/${col}/${id}`, data);

  // ---------- المقررات ----------
  [
    ['الرياضيات العامة', 'MATH-101', 'أ. سامر الأحمد', 28, 5],
    ['اللغة العربية وآدابها', 'ARB-101', 'أ. ليلى حسن', 30, 6],
    ['العلوم العامة', 'SCI-101', 'أ. مازن يوسف', 25, 4],
    ['الفيزياء التطبيقية', 'PHY-201', 'أ. مازن يوسف', 22, 3],
  ].forEach(([name, code, teacher, studentsCount, hours], i) =>
    add('courses', `c${i + 1}`, { name, code, grade: i < 3 ? 'الصف السابع' : 'الصف الثامن', teacher, studentsCount, hours: String(hours), status: i === 3 ? 'قريباً' : 'متاح' }));

  // ---------- الجدول الأسبوعي ----------
  const periods = [['الحصة الأولى', '08:00 - 08:45'], ['الحصة الثانية', '08:50 - 09:35'], ['الحصة الثالثة', '09:50 - 10:35'], ['الحصة الرابعة', '10:40 - 11:25']];
  const T = { 'رياضيات': ['u_t1', 'أ. سامر الأحمد'], 'لغة عربية': ['u_t2', 'أ. ليلى حسن'], 'علوم': ['u_t3', 'أ. مازن يوسف'] };
  const rotation = ['رياضيات', 'لغة عربية', 'علوم', 'رياضيات', 'لغة عربية', 'علوم', 'رياضيات'];
  let n = 0;
  ['الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس'].forEach((day, di) => {
    ['الصف السابع (أ)', 'الصف الثامن (ب)'].forEach((className, ci) => {
      periods.forEach(([period, time], pi) => {
        const subject = rotation[(di + pi + ci * 2) % rotation.length];
        const [teacherId, teacher] = T[subject];
        add('schedules', `sch${++n}`, { className, day, period, time, subject, teacherId, teacher, room: `قاعة ${101 + ci * 10 + pi}` });
      });
    });
  });

  // ---------- الواجبات ----------
  const assignments = [
    { id: 'a1', title: 'حل تمارين المعادلات الخطية', subject: 'رياضيات', className: 'الصف السابع (أ)', dueDate: iso(3), totalMarks: 20, teacherId: 'u_t1', teacherName: 'أ. سامر الأحمد', createdAt: ts(60 * 5) },
    { id: 'a2', title: 'تعبير كتابي: رحلة لا تُنسى', subject: 'لغة عربية', className: 'الصف السابع (أ)', dueDate: iso(5), totalMarks: 10, teacherId: 'u_t2', teacherName: 'أ. ليلى حسن', createdAt: ts(60 * 26) },
    { id: 'a3', title: 'تقرير عن دورة الماء في الطبيعة', subject: 'علوم', className: 'الصف السابع (أ)', dueDate: iso(-2), totalMarks: 15, teacherId: 'u_t3', teacherName: 'أ. مازن يوسف', createdAt: ts(60 * 24 * 4) },
    { id: 'a4', title: 'مسائل الكسور العشرية', subject: 'رياضيات', className: 'الصف السابع (أ)', dueDate: iso(-4), totalMarks: 20, teacherId: 'u_t1', teacherName: 'أ. سامر الأحمد', createdAt: ts(60 * 24 * 6) },
    { id: 'a5', title: 'ورقة عمل الهندسة: المثلثات', subject: 'رياضيات', className: 'الصف الثامن (ب)', dueDate: iso(2), totalMarks: 20, teacherId: 'u_t1', teacherName: 'أ. سامر الأحمد', createdAt: ts(60 * 30) },
  ];
  assignments.forEach(({ id, ...a }) => add('assignments', id, a));

  // ---------- التسليمات والعلامات ----------
  const feedbacks = ['عمل ممتاز، استمر!', 'جيد جداً، انتبه لترتيب الحل', 'يحتاج مراجعة بعض الخطوات', 'إجابة متكاملة'];
  students.forEach((s, si) => {
    assignments.filter((a) => a.className === s.class).forEach((a) => {
      const past = a.dueDate < iso(0);
      const submitted = past || (si + a.id.length) % 2 === 0;
      if (!submitted) return;
      const graded = past;
      const grade = graded ? Math.max(Math.round(a.totalMarks * (0.6 + ((si * 7 + a.totalMarks) % 40) / 100)), 1) : null;
      const feedback = graded ? feedbacks[(si + a.totalMarks) % feedbacks.length] : '';
      add('submissions', `${a.id}_${s.uid}`, {
        assignmentId: a.id, studentId: s.uid, studentName: s.name, status: 'تم التسليم',
        submittedDate: past ? iso(-5) : iso(0), answer: 'هذا نص الحل التجريبي المرسل من الطالب.', grade, feedback,
      });
      if (graded) {
        add('grades', `asg_${a.id}_${s.uid}`, {
          studentId: s.uid, studentName: s.name, subject: a.subject, examName: a.title,
          score: grade, maxScore: a.totalMarks, date: iso(-1), teacherId: a.teacherId, feedback,
        });
      }
    });
    // اختبار شهري لكل مادة
    ['رياضيات', 'لغة عربية', 'علوم'].forEach((subject, k) => {
      const score = 60 + ((si * 13 + k * 17) % 40);
      add('grades', `exam_${k}_${s.uid}`, {
        studentId: s.uid, studentName: s.name, subject, examName: 'الاختبار الشهري الأول',
        score, maxScore: 100, date: iso(-10 - k), teacherId: T[subject][0], feedback: '',
      });
    });
  });

  // ---------- الحضور لآخر 5 أيام دوام ----------
  lastSchoolDays(5).forEach((date, di) => {
    students.forEach((s, si) => {
      const r = (si * 3 + di * 5) % 11;
      const status = r === 0 ? 'absent' : r === 1 ? 'late' : 'present';
      add('attendance', `${date}_${s.uid}`, {
        date, studentId: s.uid, studentName: s.name, className: s.class, status,
        teacherId: 'u_t1', teacherName: 'أ. سامر الأحمد',
      });
    });
  });

  // ---------- الإشعارات ----------
  [
    { title: 'إعلان إداري هام', message: 'تبدأ الامتحانات الشهرية الأسبوع القادم، يرجى الاستعداد.', sender: 'أ. خالد المحمد', className: null, createdAt: ts(120) },
    { title: 'واجب جديد في مادة رياضيات', message: '"حل تمارين المعادلات الخطية" - آخر موعد للتسليم ' + iso(3), sender: 'أ. سامر الأحمد', className: 'الصف السابع (أ)', createdAt: ts(300) },
    { title: 'رحلة مدرسية', message: 'رحلة علمية إلى المتحف الوطني يوم الخميس القادم.', sender: 'أ. خالد المحمد', className: null, createdAt: ts(60 * 24 * 2) },
  ].forEach((nf, i) => add('notifications', `n${i + 1}`, nf));

  // ---------- سجل النشاطات ----------
  [
    ['نشر أ. سامر الأحمد واجب "حل تمارين المعادلات الخطية" لـ الصف السابع (أ)', 'add', 300],
    ['رصد أ. سامر الأحمد حضور الصف السابع (أ)', 'update', 60 * 20],
    ['صحّح أ. مازن يوسف واجب "تقرير عن دورة الماء في الطبيعة"', 'edit', 60 * 24],
    ['تمت إضافة مستخدم جديد: جود سليمان (طالب)', 'add', 60 * 24 * 3],
  ].forEach(([text, type, mins], i) => add('activities', `act${i + 1}`, { text, type, createdAt: ts(mins) }));

  return { docs, accounts };
}
