import { useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useSchoolUsers } from './useSchoolUsers';
import { useSchoolCollection } from './useSchoolCollection';
import { setSchoolDoc, logActivity } from '../services/schoolData';
import { todayISO, attendanceDocId } from '../services/attendance';
import { sortClasses } from '../services/classes';
import { t } from '../i18n';

/** رصد حضور صف معيّن في يوم معيّن (يستخدمه المعلم) */
export function useClassAttendance() {
  const { user } = useAuth();
  const { users, loading } = useSchoolUsers();
  const { data: records, schoolId } = useSchoolCollection('attendance');

  // الصفوف المتاحة = صفوف الطلاب المسجلين بالمدرسة
  const classes = useMemo(() => {
    const set = new Set(users.filter((u) => u.raw.role === 'student' && u.raw.class).map((u) => u.raw.class));
    return sortClasses([...set]);
  }, [users]);

  const [pickedClass, setPickedClass] = useState('');
  const selectedClass = pickedClass || classes[0] || '';
  const [selectedDate, setDate] = useState(todayISO());
  const [draft, setDraft] = useState({}); // تغييرات غير محفوظة: { studentId: status }
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const students = useMemo(() => {
    const savedMap = Object.fromEntries(
      records.filter((r) => r.date === selectedDate).map((r) => [r.studentId, r]),
    );
    return users
      .filter((u) => u.raw.role === 'student' && u.raw.class === selectedClass)
      .map((u) => ({
        id: u.id,
        name: u.name,
        className: selectedClass,
        status: draft[u.id] || savedMap[u.id]?.status || 'present',
        notes: savedMap[u.id]?.notes || '-',
      }));
  }, [users, records, selectedClass, selectedDate, draft]);

  const setSelectedClass = (c) => { setPickedClass(c); setDraft({}); };
  const setSelectedDate = (d) => { setDate(d); setDraft({}); };

  const handleStatusChange = (id, status) => {
    setDraft((d) => ({ ...d, [id]: status }));
    setSaved(false);
  };

  const save = async () => {
    setSaving(true);
    try {
      await Promise.all(students.map((s) =>
        setSchoolDoc(schoolId, 'attendance', attendanceDocId(selectedDate, s.id), {
          date: selectedDate,
          studentId: s.id,
          studentName: s.name,
          className: selectedClass,
          status: s.status,
          teacherId: user.id,
          teacherName: user.name,
        }),
      ));
      logActivity(schoolId, `رصد ${user.name} حضور ${selectedClass} ليوم ${selectedDate}`, 'update');
      setDraft({});
      setSaved(true);
      setTimeout(() => setSaved(false), 4000);
    } catch (err) {
      alert(t('تعذر حفظ الحضور: ') + err.message);
    } finally {
      setSaving(false);
    }
  };

  return {
    loading, classes, selectedClass, setSelectedClass, selectedDate, setSelectedDate,
    students, handleStatusChange, save, saving, saved,
  };
}
