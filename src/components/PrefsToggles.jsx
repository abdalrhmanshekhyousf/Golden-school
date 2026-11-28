import React, { useSyncExternalStore } from 'react';
import { Globe, Sun, Moon } from 'lucide-react';
import { t, subscribe, snapshot, toggleLang, toggleTheme } from '../i18n';

// زرّا تبديل اللغة والوضع الداكن (في الـ Navbar وصفحة الدخول ولوحة المدير العام)
export default function PrefsToggles() {
  const prefs = useSyncExternalStore(subscribe, snapshot);
  const isAr = prefs.startsWith('ar|');
  const isDark = prefs.endsWith('|dark');
  const btn = 'h-11 rounded-2xl bg-gray-50 hover:bg-gray-100 border border-gray-200/60 flex items-center justify-center gap-2 text-gray-700 transition-all cursor-pointer font-bold text-xs';

  return (
    <div className="flex items-center gap-2">
      <button onClick={toggleLang} className={`${btn} px-3.5`} title={t('تبديل اللغة / Change Language')}>
        <Globe className="w-4 h-4 text-blue-600" />
        <span>{isAr ? 'English' : 'العربية'}</span>
      </button>
      <button
        onClick={toggleTheme}
        className={`${btn} w-11`}
        aria-label={isDark ? t('الوضع الفاتح') : t('الوضع الداكن')}
        title={isDark ? t('الوضع الفاتح') : t('الوضع الداكن')}
      >
        {isDark ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-indigo-600" />}
      </button>
    </div>
  );
}
