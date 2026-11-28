// يولّد src/theme-dark.css من ألوان Tailwind المستخدمة فعلياً في الكود.
// الفكرة: بدل كتابة dark: على مئات العناصر، نعيد تلوين الخلفيات والنصوص والحدود
// المحايدة والفاتحة مرة واحدة عند وجود class="dark" على <html>.
// التشغيل بعد إضافة ألوان جديدة:  node scripts/gen-dark-css.cjs
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const SRC = path.join(ROOT, 'src');

// أسطح الوضع الداكن
const SURFACE = { page: '#0b1120', card: '#131c2e', raised: '#1e293b', line: '#273449', strong: '#334155', edge: '#475569' };

// درجات Tailwind (تقريب hex) للألوان المستخدمة
const P = {
  blue: { 200: '#bfdbfe', 300: '#93c5fd', 400: '#60a5fa', 500: '#3b82f6' },
  indigo: { 200: '#c7d2fe', 300: '#a5b4fc', 400: '#818cf8', 500: '#6366f1' },
  emerald: { 200: '#a7f3d0', 300: '#6ee7b7', 400: '#34d399', 500: '#10b981' },
  green: { 200: '#bbf7d0', 300: '#86efac', 400: '#4ade80', 500: '#22c55e' },
  amber: { 200: '#fde68a', 300: '#fcd34d', 400: '#fbbf24', 500: '#f59e0b' },
  yellow: { 200: '#fef08a', 300: '#fde047', 400: '#facc15', 500: '#eab308' },
  orange: { 200: '#fed7aa', 300: '#fdba74', 400: '#fb923c', 500: '#f97316' },
  red: { 200: '#fecaca', 300: '#fca5a5', 400: '#f87171', 500: '#ef4444' },
  rose: { 200: '#fecdd3', 300: '#fda4af', 400: '#fb7185', 500: '#f43f5e' },
  purple: { 200: '#e9d5ff', 300: '#d8b4fe', 400: '#c084fc', 500: '#a855f7' },
  violet: { 200: '#ddd6fe', 300: '#c4b5fd', 400: '#a78bfa', 500: '#8b5cf6' },
  pink: { 200: '#fbcfe8', 300: '#f9a8d4', 400: '#f472b6', 500: '#ec4899' },
  sky: { 200: '#bae6fd', 300: '#7dd3fc', 400: '#38bdf8', 500: '#0ea5e9' },
  teal: { 200: '#99f6e4', 300: '#5eead4', 400: '#2dd4bf', 500: '#14b8a6' },
};

const tint = (hex, pct, base = SURFACE.card) => `color-mix(in oklab, ${hex} ${pct}%, ${base})`;

// القاعدة لكل class أساسي (بدون variant أو شفافية) -> [خاصية CSS, اللون]
function rule(base) {
  let m;
  if (base === 'bg-white') return ['background-color', SURFACE.card];
  if ((m = base.match(/^bg-gray-(50|100|200|300)$/))) return ['background-color', { 50: SURFACE.page, 100: SURFACE.raised, 200: SURFACE.strong, 300: SURFACE.edge }[m[1]]];
  if ((m = base.match(/^text-gray-(400|500|600|700|800|900)$/))) return ['color', { 400: '#7c8aa0', 500: '#94a3b8', 600: '#a3b1c4', 700: '#cbd5e1', 800: '#e2e8f0', 900: '#f1f5f9' }[m[1]]];
  if ((m = base.match(/^border-gray-(50|100|200|300)$/))) return ['border-color', { 50: SURFACE.raised, 100: SURFACE.line, 200: SURFACE.strong, 300: SURFACE.edge }[m[1]]];
  if ((m = base.match(/^divide-gray-(100|200)$/))) return ['divide', m[1] === '100' ? SURFACE.line : SURFACE.strong];
  if ((m = base.match(/^bg-([a-z]+)-(50|100|200)$/)) && P[m[1]]) return ['background-color', tint(P[m[1]][500], { 50: 14, 100: 22, 200: 32 }[m[2]])];
  if ((m = base.match(/^border-([a-z]+)-(100|200)$/)) && P[m[1]]) return ['border-color', tint(P[m[1]][500], m[2] === '100' ? 28 : 38)];
  if ((m = base.match(/^text-([a-z]+)-(600|700|800|900)$/)) && P[m[1]]) return ['color', P[m[1]][{ 600: 400, 700: 300, 800: 200, 900: 200 }[m[2]]]];
  return null;
}

const VARIANTS = { hover: ':hover', focus: ':focus', 'focus-within': ':focus-within', active: ':active', disabled: ':disabled' };
const esc = (cls) => cls.replace(/([:/.[\]%])/g, '\\$1');

// جمع كل الـ classes من ملفات jsx
const tokens = new Set();
(function scan(dir) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, f.name);
    if (f.isDirectory()) scan(p);
    else if (/\.(jsx|js)$/.test(f.name)) {
      for (const t of fs.readFileSync(p, 'utf8').match(/[a-z0-9:/-]+/g) || []) tokens.add(t);
    }
  }
})(SRC);

const lines = [];
for (const tok of [...tokens].sort()) {
  const parts = tok.split(':');
  const cls = parts.pop();
  const [base, alpha] = cls.split('/');
  const r = rule(base);
  if (!r) continue;
  let pseudo = '';
  let group = '';
  let ok = true;
  for (const v of parts) {
    if (VARIANTS[v]) pseudo += VARIANTS[v];
    else if (v === 'group-hover') group = '.group:hover ';
    else ok = false; // md:/lg: ... لا نحتاجها للألوان
  }
  if (!ok) continue;
  const color = alpha ? `color-mix(in oklab, ${r[1]} ${alpha}%, transparent)` : r[1];
  const sel = `.dark ${group}.${esc(tok)}${pseudo}`;
  if (r[0] === 'divide') lines.push(`${sel} > :not(:last-child) { border-color: ${color}; }`);
  else lines.push(`${sel} { ${r[0]}: ${color}; }`);
}

const css = `/* ملف مولّد تلقائياً: node scripts/gen-dark-css.cjs — لا تعدّله يدوياً */
/* الوضع الداكن: يتفعّل بوجود class="dark" على <html> (زر القمر في الشريط العلوي) */
/* متغيرات index.css (خارج أي layer حتى تتغلب عليها) */
html.dark {
  --color-background: ${SURFACE.page};
  --color-surface: ${SURFACE.card};
  --color-text: #e2e8f0;
  --color-muted: #94a3b8;
  --color-border: ${SURFACE.line};
}
html.dark ::placeholder { color: #64748b; }
html.dark main .rounded-3xl.shadow-sm:hover { box-shadow: 0 12px 30px -12px rgb(0 0 0 / 0.6); }

@layer utilities {
.dark .shadow-sm, .dark .shadow-xs, .dark .shadow-md, .dark .shadow-lg, .dark .shadow-xl, .dark .shadow-2xl { --tw-shadow-color: rgb(0 0 0 / 0.45); }
/* الرسوم البيانية */
.dark .recharts-cartesian-grid line { stroke: ${SURFACE.line}; }
.dark .recharts-cartesian-axis-tick-value, .dark .recharts-cartesian-axis-tick text { fill: #94a3b8; }
.dark .recharts-label-list text, .dark .recharts-label { fill: #e2e8f0; }
${lines.join('\n')}
}
`;
fs.writeFileSync(path.join(SRC, 'theme-dark.css'), css);
console.log(`theme-dark.css: ${lines.length} rules`);
