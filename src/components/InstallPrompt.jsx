import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, X, Share } from 'lucide-react';
import { t, dir } from '../i18n';

const DISMISS_KEY = 'gs_install_dismissed';

const isStandalone = () =>
  window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;

const isIOS = () => /iphone|ipad|ipod/i.test(window.navigator.userAgent);

// زر "تنزيل التطبيق" يظهر عندما يسمح المتصفح بتثبيت التطبيق
export default function InstallPrompt() {
  const [deferred, setDeferred] = useState(null);
  const [showIOS, setShowIOS] = useState(false);
  const [dismissed, setDismissed] = useState(() => localStorage.getItem(DISMISS_KEY) === '1');

  useEffect(() => {
    if (isStandalone()) return;
    const onPrompt = (e) => {
      e.preventDefault();
      setDeferred(e);
    };
    const onInstalled = () => setDeferred(null);
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    // آيفون لا يدعم زر التثبيت التلقائي، نعرض تعليمات بدلاً منه
    const timer = isIOS() ? setTimeout(() => setShowIOS(true), 1500) : null;
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
      if (timer) clearTimeout(timer);
    };
  }, []);

  const dismiss = () => {
    localStorage.setItem(DISMISS_KEY, '1');
    setDismissed(true);
  };

  const install = async () => {
    if (!deferred) return;
    deferred.prompt();
    await deferred.userChoice;
    setDeferred(null);
  };

  const visible = !dismissed && (deferred || showIOS);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 220, damping: 22 }}
          className="fixed bottom-4 end-4 start-4 sm:end-auto sm:start-6 sm:w-96 z-[60] bg-gray-950 text-white rounded-3xl shadow-2xl p-4 flex items-center gap-4 border border-white/10"
          dir={dir()}
        >
          <img src="/pwa-192x192.png" alt="" className="w-12 h-12 rounded-2xl shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="font-black text-sm">{t('نزّل تطبيق Golden School')}</p>
            {deferred ? (
              <p className="text-xs text-gray-400">{t('افتحه مباشرة من شاشتك الرئيسية مثل أي تطبيق')}</p>
            ) : (
              <p className="text-xs text-gray-400 flex items-center gap-1 flex-wrap">
                {t('اضغط')} <Share className="w-3.5 h-3.5 inline" /> {t('ثم «إضافة إلى الشاشة الرئيسية»')}
              </p>
            )}
          </div>
          {deferred && (
            <motion.button
              onClick={install}
              whileHover={{ scale: 1.05 }}
              animate={{ boxShadow: ['0 0 0 0 rgba(245,158,11,0.6)', '0 0 0 10px rgba(245,158,11,0)'] }}
              transition={{ boxShadow: { duration: 1.6, repeat: Infinity } }}
              className="bg-amber-500 hover:bg-amber-400 text-gray-950 font-black text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5 shrink-0"
            >
              <Download className="w-4 h-4" /> {t('تنزيل')}
            </motion.button>
          )}
          <button onClick={dismiss} className="p-1.5 text-gray-500 hover:text-white rounded-lg shrink-0" aria-label={t('إغلاق')}>
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
