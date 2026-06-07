import { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useAuth } from '../context/AuthContext';
import { Menu, X, Sparkles, AlertCircle, LogOut, Home, Compass, Search, Brain } from 'lucide-react';

export default function Layout() {
  const { language, toggleLanguage, t } = useLanguage();
  const { user, signInWithGoogle, signOutUser } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [safeBrowseDismissed, setSafeBrowseDismissed] = useState(() => {
    return localStorage.getItem('safebrowse_dismissed') === 'true';
  });
  const location = useLocation();

  const isRtl = language === 'ar';

  const menuItems = [
    { name: t.navLibrary, path: '/prompts' },
    { name: t.navIqTest, path: '/iq-test' },
    { name: t.navBlog, path: '/blog' },
    { name: t.navAbout, path: '/about' },
    { name: t.navContact, path: '/contact' },
    ...(user ? [{ name: t.myProfile, path: '/profile' }] : [])
  ];

  const bottomTabs = [
    { name: isRtl ? "الرئيسية" : "Home", path: '/', icon: Home },
    { name: isRtl ? "المكتبة" : "Library", path: '/prompts', icon: Compass },
    { name: isRtl ? "البحث" : "Search", path: '/prompts?focus=true', icon: Search },
    { name: isRtl ? "الذكاء" : "IQ Test", path: '/iq-test', icon: Brain },
  ];

  const dismissSafeBrowse = () => {
    localStorage.setItem('safebrowse_dismissed', 'true');
    setSafeBrowseDismissed(true);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <div className="min-h-screen bg-paper text-ink flex flex-col antialiased pb-16 lg:pb-0">
      {/* Top Banner reminding users of entertainment nature of the IQ test */}
      <div className="bg-ink text-paper text-xs py-2 px-4 text-center border-b-2 border-ink font-mono flex items-center justify-center gap-2">
        <Sparkles size={14} className="text-accent animate-pulse animate-duration-1000" />
        <span>
          {isRtl 
            ? "تحديثات 2026: تم إضافة 8 أوامر فنية وبرمجية ممتازة واختبار ذكاء منطقي أصلي!" 
            : "2026 Updates: Appended 8 premium prompts & an original logical IQ test!"}
        </span>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-50 bg-paper border-b-2 border-ink px-4 md:px-8 py-3 flex items-center justify-between">
        {/* Brand Logo - Big and Bold */}
        <Link 
          to="/" 
          className="text-xl md:text-2xl font-black tracking-tighter hover:scale-101 active:scale-99 transition-transform flex items-center gap-2"
          id="nav-logo"
        >
          <span className="bg-accent text-ink brutal-border brutal-shadow-sm px-3 py-1 font-black leading-none uppercase text-sm md:text-base">
            {isRtl ? "مخزن" : "Vault"}
          </span>
          <span className="hidden sm:inline font-sans font-black text-sm md:text-base tracking-tight text-ink">
            {isRtl ? "الأوامر" : "Prompts"}
          </span>
        </Link>

        {/* Desktop Navigation Menu */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Main Navigation">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`font-black text-xs uppercase tracking-wider px-3 py-1.5 border-2 border-transparent hover:border-ink hover:bg-accent transition-all ${
                  isActive ? 'bg-accent/40 border-ink' : ''
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Header Right Interactions */}
        <div className="flex items-center gap-3">
          {/* Main Language Switcher Toggle */}
          <button
            onClick={toggleLanguage}
            className="brutal-btn bg-accent text-xs font-bold px-3 py-1.5 uppercase brutal-shadow-sm"
            style={{ padding: '0.4rem 0.8rem' }}
            aria-label="Change Language / تغيير اللغة"
          >
            {t.langToggleLabel}
          </button>

          {/* Authenticated Controls */}
          {user ? (
            <div className="flex items-center gap-2">
              <Link
                to="/profile"
                className="brutal-btn bg-brutal-cyan text-xs font-black px-3 py-1.5 uppercase brutal-shadow-sm flex items-center gap-1.5"
                style={{ padding: '0.4rem 0.8rem' }}
              >
                {user.photoURL ? (
                  <img src={user.photoURL} alt="" className="w-5 h-5 rounded-full border border-ink referrerPolicy='no-referrer'" />
                ) : (
                  <span className="w-5 h-5 rounded-full bg-accent text-ink text-[10px] font-black flex items-center justify-center">U</span>
                )}
                <span className="hidden md:inline">{t.myProfile}</span>
              </Link>
              <button
                onClick={signOutUser}
                className="brutal-btn bg-brutal-pink text-xs font-black px-3 py-1.5 uppercase brutal-shadow-sm"
                style={{ padding: '0.4rem 0.8rem' }}
                title={t.signOut}
                aria-label={t.signOut}
              >
                <LogOut size={14} className="inline" />
                <span className="hidden lg:inline ml-1">{t.signOut}</span>
              </button>
            </div>
          ) : (
            <button
              onClick={signInWithGoogle}
              className="brutal-btn bg-brutal-lime text-xs font-black px-3 py-1.5 uppercase brutal-shadow-sm"
              style={{ padding: '0.4rem 0.8rem' }}
            >
              🔑 <span className="hidden sm:inline">{t.signInWithGoogle.replace(' حساب', '').replace('🚀', '')}</span>
            </button>
          )}

          {/* Mobile Drawer Trigger Menu */}
          <button
            onClick={toggleMobileMenu}
            className="lg:hidden p-2 brutal-border bg-paper hover:bg-accent hover:scale-105 active:scale-95 transition-all text-ink"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-ink/70 lg:hidden" onClick={toggleMobileMenu} />
      )}

      {/* Mobile Menu Panel */}
      <div
        className={`fixed top-0 bottom-0 z-50 w-3/4 max-w-[320px] bg-paper brutal-border border-y-0 flex flex-col p-6 transition-transform duration-200 ease-in-out lg:hidden ${
          isRtl ? 'right-0 border-l-2 border-ink' : 'left-0 border-r-2 border-ink'
        } ${
          mobileMenuOpen 
            ? 'translate-x-0' 
            : isRtl ? 'translate-x-full' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between mb-8">
          <span className="text-xl font-black bg-accent px-3 py-1 brutal-border">
            {isRtl ? "القائمة" : "MENU"}
          </span>
          <button
            onClick={toggleMobileMenu}
            className="p-1.5 brutal-border hover:bg-accent"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex flex-col gap-4 mb-auto" aria-label="Mobile Navigation">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`font-black text-base uppercase py-2 px-3 border-2 border-ink brutal-shadow-sm text-start transition-all ${
                  isActive ? 'bg-accent translate-x-0.5 translate-y-0.5 brutal-shadow-sm' : 'bg-paper hover:bg-accent'
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Legal links index indicator inside mobile sidebar */}
        <div className="border-t-2 border-ink pt-6 mt-6">
          <p className="font-mono text-[10px] text-ink opacity-60 mb-2">
            AI PROMPT VAULT v2.0
          </p>
          <div className="flex flex-col gap-1">
            <Link to="/privacy" onClick={() => setMobileMenuOpen(false)} className="text-xs font-bold underline hover:text-accent">
              {t.footerPrivacy}
            </Link>
            <Link to="/terms" onClick={() => setMobileMenuOpen(false)} className="text-xs font-bold underline hover:text-accent">
              {t.footerTerms}
            </Link>
          </div>
        </div>
      </div>

      {/* Safe Browsing Dismissible Warning Notice Bar */}
      {!safeBrowseDismissed && (
        <div className="mx-4 md:mx-8 my-4 brutal-card bg-paper p-4 border-2 border-ink brutal-shadow-sm relative flex flex-col md:flex-row items-center justify-between gap-4 z-45">
          <div className={`absolute top-0 bottom-0 ${isRtl ? 'right-0' : 'left-0'} w-2 bg-accent`} />
          <div className={`flex-grow text-start ${isRtl ? 'pr-4 md:pr-6' : 'pl-4 md:pl-6'}`}>
            <p className="font-bold text-xs md:text-sm text-ink leading-relaxed font-sans">
              {isRtl 
                ? "تصفّح بأمان: ننصح بإضافة إضافة HaramBlur للمتصفح لتمويه الصور غير اللائقة تلقائيًا أثناء تصفح الويب." 
                : "Browse safely: we recommend the HaramBlur extension to automatically hide inappropriate images."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a 
              href="https://chromewebstore.google.com/detail/haramblur-blur-haram-nsfw/pbcoegikffnadpahojjhgdladmmddeji" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="brutal-btn text-xs font-black bg-accent text-ink px-3 py-1"
            >
              Chrome
            </a>
            <a 
              href="https://addons.mozilla.org/en-US/firefox/addon/haramblur/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="brutal-btn text-xs font-black bg-accent text-ink px-3 py-1"
            >
              Firefox
            </a>
            <button 
              onClick={dismissSafeBrowse} 
              className="p-1 brutal-border bg-paper hover:bg-brutal-pink text-ink cursor-pointer transition-all shrink-0"
              aria-label="Dismiss Dismissible"
            >
              <X size={14} />
            </button>
          </div>
        </div>
      )}

      {/* Main Page Area Container */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-6 pb-20 lg:pb-8">
        <Outlet />
      </main>

      {/* Mobile-only Bottom Tab Bar */}
      <div 
        className="lg:hidden fixed bottom-0 left-0 right-0 bg-paper border-t-2 border-ink z-50 flex items-center justify-around h-14"
        style={{ boxShadow: '0 -3px 0 #000000' }}
      >
        {bottomTabs.map((tab) => {
          const isActive = location.pathname === tab.path || (tab.path === '/prompts' && location.pathname === '/prompts');
          const Icon = tab.icon;
          return (
            <Link
              key={tab.path}
              to={tab.path}
              className={`flex flex-col items-center justify-center flex-1 h-full font-mono text-[9px] font-black uppercase transition-colors ${
                isActive ? 'bg-accent text-ink' : 'text-ink/75 hover:bg-accent/15'
              } border-r border-ink/10 last:border-r-0`}
            >
              <Icon size={18} className="mb-0.5" />
              <span>{tab.name}</span>
            </Link>
          );
        })}
      </div>

      {/* Solid Neo-Brutalist Footer */}
      <footer className="bg-ink text-paper border-t-2 border-ink py-10 px-4 md:px-8 mt-auto">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Logo & Pitch */}
          <div className="md:col-span-5 flex flex-col justify-between">
            <div>
              <div className="inline-block bg-accent text-ink brutal-border border-paper brutal-shadow-sm px-4 py-1.5 font-black text-xl mb-4">
                {isRtl ? "مخزن الأوامر" : "COMMAND STORE"}
              </div>
              <p className="text-xs text-balance leading-relaxed text-gray-300 font-sans tracking-wide">
                {t.footerText}
              </p>
            </div>
            
            <p className="text-[10px] text-gray-500 font-mono mt-8">
              {t.footerRights}
            </p>
          </div>

          {/* Quick Sitemap Links */}
          <div className="md:col-span-3 flex flex-col">
            <h4 className="text-base font-black text-accent mb-4 border-b border-gray-700 pb-2 uppercase tracking-tight">
              {isRtl ? "الوصول السريع" : "Explore Sitemap"}
            </h4>
            <ul className="space-y-2 font-semibold text-xs">
              {menuItems.map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="hover:text-accent border-b border-transparent hover:border-accent transition-all">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Legal Policies (Strict AdSense requirement) */}
          <div className="md:col-span-4 flex flex-col">
            <h4 className="text-base font-black text-accent mb-4 border-b border-gray-700 pb-2 uppercase tracking-tight">
              {isRtl ? "الخصوصية والسياسة" : "Policies & Legal"}
            </h4>
            <p className="text-[11px] text-gray-400 mb-4 font-sans max-w-xs">
              {isRtl 
                ? "يستخدم هذا الموقع ملفات تعريف الارتباط لإبراز وتسيير خدمات الإعلانات بالتزامن مع شركاء معتمدين مثل Google AdSense."
                : "This portal reserves rights to aggregate cookie analytics paired with advertising tools such as Google AdSense."}
            </p>
            <div className="flex flex-col gap-2 font-mono text-[11px]">
              <Link to="/privacy" className="underline hover:text-accent font-bold">
                ➔ {t.footerPrivacy}
              </Link>
              <Link to="/terms" className="underline hover:text-accent font-bold">
                ➔ {t.footerTerms}
              </Link>
            </div>

            {/* Local Clock metadata showing active 2026 timestamp */}
            <div className="mt-6 pt-4 border-t border-gray-800 text-[10px] text-gray-500 font-mono flex items-center gap-1.5">
              <AlertCircle size={10} />
              <span>UTC STATUS: 2026 PROD</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
