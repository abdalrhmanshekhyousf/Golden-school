import React from 'react';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, LabelList,
} from 'recharts';
import { CheckCircle, AlertTriangle, AlertCircle } from 'lucide-react';
import { t, dir } from '../i18n';

// رسوم بيانية موحدة وواضحة: لون واحد لكل سلسلة، أرقام ظاهرة على الأعمدة،
// محاور هادئة، تلميح عربي عند التمرير، ومحاذاة من اليمين لليسار.
const SERIES = '#257de0';
const TEXT = '#374151';
const MUTED = '#9ca3af';
const GRID = '#f1f5f9';

const tickStyle = { fill: MUTED, fontSize: 12, fontWeight: 700 };

function ChartTooltip({ active, payload, render }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-gray-900 text-white text-xs font-bold rounded-xl px-3 py-2 shadow-xl text-start" dir={dir()}>
      {render(payload[0].payload)}
    </div>
  );
}

function EmptyChart({ text }) {
  return (
    <div className="h-full w-full flex items-center justify-center text-sm font-bold text-gray-400 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
      {t(text)}
    </div>
  );
}

/** شارة حالة معدل الحضور (أيقونة + نص، وليس لوناً فقط) */
export function AttendanceBadge({ rate }) {
  if (rate == null) return null;
  const s = rate >= 90
    ? { label: 'معدل مرتفع', cls: 'bg-emerald-50 text-emerald-700', Icon: CheckCircle }
    : rate >= 75
      ? { label: 'معدل متوسط', cls: 'bg-amber-50 text-amber-700', Icon: AlertTriangle }
      : { label: 'معدل منخفض', cls: 'bg-red-50 text-red-700', Icon: AlertCircle };
  return (
    <span className={`text-xs px-3 py-1 rounded-xl font-bold flex items-center gap-1 ${s.cls}`}>
      <s.Icon className="w-3.5 h-3.5" /> {t(s.label)}: {t(rate)}%
    </span>
  );
}

/** نسبة الحضور اليومية لآخر أيام الدوام: [{ day, date, attendance }] */
export function AttendanceChart({ data }) {
  if (!data.length) return <EmptyChart text={t('لا توجد سجلات حضور بعد. ستظهر هنا بعد أول رصد للحضور.')} />;
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 24, right: 4, left: 4, bottom: 0 }} barCategoryGap="28%">
        <CartesianGrid vertical={false} stroke={GRID} />
        {/* بالعربي: الأحد على اليمين، وبالإنجليزي على اليسار */}
        <XAxis dataKey="day" reversed={dir() === 'rtl'} tickFormatter={(d) => t(d)} tick={tickStyle} axisLine={{ stroke: GRID }} tickLine={false} />
        <YAxis
          orientation={dir() === 'rtl' ? 'right' : 'left'}
          domain={[0, 100]}
          ticks={[0, 25, 50, 75, 100]}
          tickFormatter={(v) => `${v}%`}
          tick={tickStyle}
          axisLine={false}
          tickLine={false}
          width={44}
        />
        <Tooltip
          cursor={{ fill: 'rgba(37,125,224,0.06)' }}
          content={<ChartTooltip render={(p) => (
            <>
              <div>{t(p.day)} <span className="text-gray-400 font-normal" dir="ltr">{t(p.date)}</span></div>
              <div className="mt-0.5">{t('نسبة الحضور:')} {t(p.attendance)}%</div>
            </>
          )} />}
        />
        <Bar dataKey="attendance" fill={SERIES} radius={[4, 4, 0, 0]} maxBarSize={48}>
          <LabelList dataKey="attendance" position="top" formatter={(v) => `${v}%`} fill={TEXT} fontSize={12} fontWeight={800} />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

/** عدد المعلمين حسب المادة: أعمدة أفقية مرتبة من الأكثر للأقل */
export function TeachersBySubjectChart({ teachers }) {
  const counts = teachers.reduce((acc, teacher) => {
    const sub = teacher.department && teacher.department !== '-' ? teacher.department : 'بدون مادة';
    acc[sub] = (acc[sub] || 0) + 1;
    return acc;
  }, {});
  const data = Object.entries(counts)
    .map(([subject, count]) => ({ subject, count }))
    .sort((a, b) => b.count - a.count || a.subject.localeCompare(b.subject));

  if (!data.length) return <EmptyChart text={t('لا يوجد معلمون مسجلون بعد.')} />;
  const max = Math.max(...data.map((d) => d.count));

  // أعمدة HTML: تبدأ من اليمين طبيعياً، والرقم ظاهر بجانب كل عمود
  return (
    <div className="h-full w-full overflow-y-auto pe-1 space-y-2.5" role="list">
      {data.map((d) => (
        <div
          key={d.subject}
          role="listitem"
          title={`${t(d.subject)}: ${d.count} ${t(d.count === 1 ? 'معلم' : 'معلمين')}`}
          className="group grid grid-cols-[6.5rem_1fr] items-center gap-3 rounded-lg px-1 py-0.5 hover:bg-blue-50/60 transition-colors"
        >
          <span className="text-xs font-bold text-gray-700 truncate">{t(d.subject)}</span>
          <div className="flex items-center gap-2 min-w-0">
            <div
              className="h-6 rounded bg-[#257de0] group-hover:bg-[#1b64be] transition-all"
              style={{ width: `calc((100% - 2rem) * ${d.count / max})`, minWidth: '0.5rem' }}
            />
            <span className="text-xs font-black text-gray-800 tabular-nums">{t(d.count)}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
