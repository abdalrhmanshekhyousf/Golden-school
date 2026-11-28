import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { subscribeSchoolCollection } from '../services/schoolData';

// يقرأ مجموعة من بيانات مدرسة المستخدم الحالي ويحدّثها مباشرة عند أي تغيير.
// filter اختياري: { field, value } لجلب المستندات المطابقة فقط
// (ضروري للطالب: قواعد Firestore تسمح له بقراءة علاماته وتسليماته هو فقط)
export function useSchoolCollection(name, filter) {
  const { schoolId } = useAuth();
  const field = filter?.field;
  const value = filter?.value;
  const key = `${schoolId}|${name}|${field}|${value}`;
  const [state, setState] = useState({ key: null, data: [], error: null });

  useEffect(() => {
    if (!schoolId || (field && value == null)) return;
    return subscribeSchoolCollection(
      schoolId,
      name,
      (items) => setState({ key, data: items, error: null }),
      (err) => setState({ key, data: [], error: err }),
      field ? { field, value } : undefined,
    );
  }, [key, schoolId, name, field, value]);

  // البيانات تخص الاستعلام الحالي فقط (لا نعرض بيانات استعلام سابق)
  const current = state.key === key;
  return {
    data: current ? state.data : [],
    loading: !current,
    error: current ? state.error : null,
    schoolId,
  };
}
