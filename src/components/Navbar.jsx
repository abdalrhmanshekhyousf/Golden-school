import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import { useSchoolCollection } from '../hooks/useSchoolCollection';
import { timeAgo, byNewest } from '../services/schoolData';
import { isForUser, loadNotifState, saveNotifState } from '../services/notifications';
import { ROLE_LABELS } from '../services/users';
import { Bell, Search, Megaphone, Globe } from 'lucide-react';

export default function Navbar() {
  const { user } = useAuth();
  const { data: notifDocs } = useSchoolCollection('notifications');
  const [notifState, setNotifState] = useState(() => loadNotifState(user?.id));

  useEffect(() => {
    if (user?.id) saveNotifState(user.id, notifState);
  }, [user?.id, notifState]);

  // إشعارات المدرسة الموجّهة لهذا المستخدم من Firestore
  const notifications = useMemo(() => [...notifDocs]
    .filter((n) => isForUser(n, user))
    .filter((n) => (n.createdAt?.seconds || Infinity) * 1000 > notifState.clearedAt)
    .sort(byNewest)
    .map((n) => ({ ...n, time: timeAgo(n.createdAt), read: notifState.read.includes(n.id) })),
  [notifDocs, user, notifState]);

  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  // حالة اللغة الحالية (افتراضياً العربية)
  const [currentLang, setCurrentLang] = useState(() => {
    return localStorage.getItem('school_lang') || 'ar';
  });

  // تحديث اتجاه الصفحة واللغة عند تغيرها
  useEffect(() => {
    localStorage.setItem('school_lang', currentLang);
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = currentLang;
  }, [currentLang]);

  // دالة تبديل اللغة
  const toggleLanguage = () => {
    setCurrentLang(prev => (prev === 'ar' ? 'en' : 'ar'));
  };


  // إغلاق القائمة عند النقر خارجها
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleMarkAllAsRead = () => {
    setNotifState((st) => ({ ...st, read: [...new Set([...st.read, ...notifications.map((n) => n.id)])] }));
  };

  const handleClearNotifications = () => {
    setNotifState({ read: [], clearedAt: Date.now() });
  };

  return (
    <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between sticky top-0 z-40 shadow-xs">
      {/* بحث سريع */}
      <div className="flex items-center gap-3 bg-gray-50 border border-gray-200/80 px-4 py-2 rounded-2xl w-72 max-w-sm">
        <Search className="w-4 h-4 text-gray-400" />
        <input 
          type="text" 
          placeholder={currentLang === 'ar' ? "ابحث عن مادة، واجب، أو إعلان..." : "Search for subject, assignment..."} 
          className="bg-transparent border-none text-xs font-bold text-gray-800 focus:outline-none w-full"
        />
      </div>

      {/* أزرار الإشعارات، تبديل اللغة، وحساب المستخدم */}
      <div className="flex items-center gap-4 relative" ref={dropdownRef}>
        
        {/* زر تبديل اللغة */}
        <button 
          onClick={toggleLanguage}
          className="h-11 px-3.5 rounded-2xl bg-gray-50 hover:bg-gray-100 border border-gray-200/60 flex items-center gap-2 text-gray-700 transition-all cursor-pointer font-bold text-xs"
          title="تبديل اللغة / Change Language"
        >
          <Globe className="w-4 h-4 text-blue-600" />
          <span>{currentLang === 'ar' ? 'English' : 'العربية'}</span>
        </button>

        {/* زر الإشعارات */}
        <div className="relative">
          <button 
            onClick={() => setShowDropdown(!showDropdown)}
            className="w-11 h-11 rounded-2xl bg-gray-50 hover:bg-gray-100 border border-gray-200/60 flex items-center justify-center text-gray-700 relative transition-all cursor-pointer"
          >
            <Bell className="w-5 h-5 text-gray-600" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white text-[10px] font-black rounded-full flex items-center justify-center shadow-md animate-pulse">
                {unreadCount}
              </span>
            )}
          </button>

          {/* القائمة المنسدلة للإشعارات */}
          {showDropdown && (
            <div className={`absolute ${currentLang === 'ar' ? 'left-0' : 'right-0'} mt-3 w-80 sm:w-96 bg-white rounded-3xl shadow-2xl border border-gray-100 p-4 z-50 space-y-4 animate-in fade-in slide-in-from-top-2 duration-200 text-right`}>
              <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                <div className="flex items-center gap-2">
                  <Megaphone className="w-4 h-4 text-blue-600" />
                  <h4 className="text-sm font-black text-gray-900">{currentLang === 'ar' ? 'الإشعارات والتنبيهات' : 'Notifications'}</h4>
                </div>
                <div className="flex items-center gap-2">
                  {unreadCount > 0 && (
                    <button 
                      onClick={handleMarkAllAsRead}
                      className="text-[10px] font-bold text-blue-600 hover:underline cursor-pointer"
                    >
                      {currentLang === 'ar' ? 'تحديد الكل مقروء' : 'Mark all as read'}
                    </button>
                  )}
                  <button 
                    onClick={handleClearNotifications}
                    className="text-[10px] font-bold text-rose-500 hover:underline cursor-pointer"
                  >
                    {currentLang === 'ar' ? 'حذف الكل' : 'Clear all'}
                  </button>
                </div>
              </div>

              <div className="max-h-80 overflow-y-auto space-y-2.5 pr-1">
                {notifications.length === 0 ? (
                  <div className="py-8 text-center text-xs text-gray-400 font-bold">
                    {currentLang === 'ar' ? 'لا توجد إشعارات جديدة حالياً.' : 'No new notifications.'}
                  </div>
                ) : (
                  notifications.map((notif) => (
                    <div 
                      key={notif.id} 
                      className={`p-3.5 rounded-2xl border transition-all space-y-1 ${
                        notif.read ? 'bg-gray-50/60 border-gray-100' : 'bg-blue-50/50 border-blue-100'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-gray-900">{notif.title}</span>
                        <span className="text-[10px] text-gray-400 font-semibold">{notif.time}</span>
                      </div>
                      <p className="text-xs text-gray-600 font-medium">{notif.message}</p>
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-[10px] bg-white px-2 py-0.5 rounded-lg text-blue-700 font-bold border border-gray-100">
                          {notif.sender}
                        </span>
                        {!notif.read && (
                          <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* معلومات المستخدم المصغرة */}
        <div className="flex items-center gap-3 bg-gray-50 border border-gray-200/60 px-4 py-2 rounded-2xl">
          <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center font-black text-xs shadow-sm">
            {(user?.name || '?').replace(/^(أ|د)\.\s*/, '').charAt(0)}
          </div>
          <div className="hidden sm:block text-right">
            <span className="block text-xs font-black text-gray-900">{user?.name}</span>
            <span className="text-[10px] text-gray-500 font-bold">{ROLE_LABELS[user?.role]}{user?.class ? ` - ${user.class}` : user?.subject ? ` - ${user.subject}` : ''}</span>
          </div>
        </div>

      </div>
    </header>
  );
}
