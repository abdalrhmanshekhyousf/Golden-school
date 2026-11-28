// بديل وهمي لـ firebase/app
export const initializeApp = (config, name = '[DEFAULT]') => ({ name, options: config });
