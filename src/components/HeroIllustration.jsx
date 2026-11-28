import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Calculator, FlaskConical, Globe2, PenTool, Award, Sparkles, Palette } from 'lucide-react';
import AnimatedLogo from './AnimatedLogo';
import { t } from '../i18n';

// أيقونات المواد تدور حول الشعار
const ORBIT = [
  { Icon: BookOpen, color: 'from-sky-400 to-blue-600' },
  { Icon: Calculator, color: 'from-amber-300 to-orange-500' },
  { Icon: FlaskConical, color: 'from-emerald-300 to-teal-600' },
  { Icon: Globe2, color: 'from-cyan-300 to-sky-600' },
  { Icon: PenTool, color: 'from-fuchsia-400 to-purple-600' },
  { Icon: Palette, color: 'from-rose-300 to-pink-600' },
];

// نجوم صغيرة تلمع في الخلفية (مواقع ثابتة)
const STARS = [
  [8, 12, 0], [85, 8, 0.6], [92, 55, 1.2], [5, 70, 0.3], [70, 88, 0.9],
  [30, 4, 1.5], [50, 95, 0.4], [15, 40, 1.1], [78, 30, 0.2],
];

export default function HeroIllustration() {
  const radius = 150;
  return (
    <div className="relative w-[380px] h-[380px] mx-auto select-none" aria-hidden="true">
      {STARS.map(([x, y, d], i) => (
        <motion.span
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-amber-200"
          style={{ left: `${x}%`, top: `${y}%` }}
          animate={{ opacity: [0.1, 1, 0.1], scale: [0.6, 1.4, 0.6] }}
          transition={{ duration: 2.5, repeat: Infinity, delay: d }}
        />
      ))}

      {/* حلقات المدار */}
      <motion.div
        className="absolute inset-[40px] rounded-full border border-dashed border-blue-300/20"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
      />
      <div className="absolute inset-[100px] rounded-full bg-blue-500/10 blur-2xl" />

      {/* الأيقونات تدور */}
      <motion.div
        className="absolute inset-0"
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
      >
        {ORBIT.map(({ Icon, color }, i) => {
          const angle = (i / ORBIT.length) * Math.PI * 2;
          const x = 190 + radius * Math.cos(angle) - 24;
          const y = 190 + radius * Math.sin(angle) - 24;
          return (
            <motion.div
              key={i}
              className={`absolute w-12 h-12 rounded-2xl bg-gradient-to-br ${color} shadow-lg shadow-black/30 flex items-center justify-center`}
              style={{ left: x, top: y }}
              // دوران عكسي حتى تبقى الأيقونة مستقيمة
              animate={{ rotate: -360 }}
              transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            >
              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
              >
                <Icon className="w-6 h-6 text-white" />
              </motion.div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* الشعار في المنتصف */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_20px_40px_rgba(0,0,0,0.45)]"
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 120, damping: 12, delay: 0.2 }}
      >
        <AnimatedLogo size={150} />
      </motion.div>

      {/* شارات عائمة */}
      <motion.div
        className="absolute -start-2 top-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-3 py-2 flex items-center gap-2 text-xs font-bold text-white"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Award className="w-4 h-4 text-amber-300" /> {t('علامة كاملة!')}
      </motion.div>
      <motion.div
        className="absolute -end-4 bottom-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-3 py-2 flex items-center gap-2 text-xs font-bold text-white"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      >
        <Sparkles className="w-4 h-4 text-sky-300" /> {t('حضور 100%')}
      </motion.div>
    </div>
  );
}
