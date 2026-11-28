import React, { useSyncExternalStore } from 'react'
import ReactDOM from 'react-dom/client'

import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { subscribe, getLang } from './i18n'

import './index.css'

// عند تغيير اللغة نعيد رسم الواجهة كاملة بالنصوص الجديدة
function Root() {
  const lang = useSyncExternalStore(subscribe, getLang);
  return <App key={lang} />;
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <Root />
    </AuthProvider>
  </React.StrictMode>
)
