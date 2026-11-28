// تحويل مستند علامة من Firestore إلى شكل العرض
export function gradeLabel(pct) {
  if (pct >= 90) return 'ممتاز';
  if (pct >= 80) return 'جيد جداً';
  if (pct >= 70) return 'جيد';
  if (pct >= 50) return 'مقبول';
  return 'ضعيف';
}

export const toGradeRow = (g) => {
  const percentage = g.maxScore ? Math.round((g.score / g.maxScore) * 100) : 0;
  return { ...g, percentage, status: gradeLabel(percentage) };
};
