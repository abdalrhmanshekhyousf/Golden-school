import { useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useSchoolCollection } from './useSchoolCollection';
import { setSchoolDoc, byNewest, submissionId } from '../services/schoolData';
import { t } from '../i18n';

/** واجبات صف الطالب + حالة تسليمه + تسليم الحل */
export function useStudentAssignments() {
  const { user, schoolId } = useAuth();
  const { data: allAssignments, loading } = useSchoolCollection('assignments', { field: 'className', value: user?.class });
  const { data: allSubmissions } = useSchoolCollection('submissions', { field: 'studentId', value: user?.id });

  const assignments = useMemo(() => {
    const mine = Object.fromEntries(
      allSubmissions.filter((s) => s.studentId === user.id).map((s) => [s.assignmentId, s]),
    );
    return allAssignments
      .filter((a) => a.className === user.class)
      .sort(byNewest)
      .map((a) => {
        const sub = mine[a.id];
        const graded = sub?.grade !== undefined && sub?.grade !== null;
        const submitted = sub?.status === 'تم التسليم';
        return {
          ...a,
          grade: graded ? sub.grade : '',
          feedback: sub?.feedback || '',
          status: graded ? 'تم التصحيح' : submitted ? 'تم التسليم (بانتظار التصحيح)' : 'مطلوب التسليم',
        };
      });
  }, [allAssignments, allSubmissions, user]);

  const pendingCount = assignments.filter((a) => a.status === 'مطلوب التسليم').length;
  const completedCount = assignments.length - pendingCount;

  const [activeTab, setActiveTab] = useState('pending');
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [studentAnswerText, setStudentAnswerText] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleOpenSubmitModal = (assignment) => {
    setSelectedAssignment(assignment);
    setStudentAnswerText('');
    setSubmitSuccess(false);
  };

  const handleSubmitAssignment = async (e) => {
    e.preventDefault();
    if (!selectedAssignment) return;
    try {
      await setSchoolDoc(schoolId, 'submissions', submissionId(selectedAssignment.id, user.id), {
        assignmentId: selectedAssignment.id,
        studentId: user.id,
        studentName: user.name,
        status: 'تم التسليم',
        submittedDate: new Date().toISOString().slice(0, 10),
        answer: studentAnswerText,
      });
      setSubmitSuccess(true);
      setTimeout(() => {
        setSubmitSuccess(false);
        setSelectedAssignment(null);
        setActiveTab('completed');
      }, 2000);
    } catch (err) {
      alert(t('تعذر تسليم الواجب: ') + err.message);
    }
  };

  const filteredAssignments = assignments.filter((a) =>
    activeTab === 'pending' ? a.status === 'مطلوب التسليم' : a.status !== 'مطلوب التسليم',
  );

  return {
    loading, assignments, filteredAssignments, pendingCount, completedCount,
    activeTab, setActiveTab, selectedAssignment, setSelectedAssignment,
    studentAnswerText, setStudentAnswerText, submitSuccess,
    handleOpenSubmitModal, handleSubmitAssignment,
  };
}
