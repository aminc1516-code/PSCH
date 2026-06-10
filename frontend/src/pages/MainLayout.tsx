import { useEffect } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore, useUIStore, useAssessmentStore } from '../store';
import { getLang } from '../i18n/translations';
import { Lang } from '../types';

const NAV_ITEMS = [
  { id:'dashboard',   path:'/dashboard',   icon:'📊' },
  { id:'patients',    path:'/patients',    icon:'👥' },
  { id:'assessment',  path:'/assessment',  icon:'📋' },
  { id:'diagnostics', path:'/diagnostics', icon:'🔬' },
  { id:'history',     path:'/history',     icon:'📁' },
  { id:'progress',    path:'/progress',    icon:'📈' },
  { id:'reports',     path:'/reports',     icon:'📄' },
  { id:'library',     path:'/library',     icon:'📚' },
  { id:'settings',    path:'/settings',    icon:'⚙️' },
];

export default function MainLayout() {
  const navigate    = useNavigate();
  const location    = useLocation();
  const { user, clearAuth } = useAuthStore();
  const { lang, setLang, sidebarOpen, setSidebarOpen } = useUIStore();
  const { currentPatient, diagnosticResults, isDirty, engineRan } = useAssessmentStore();
  const t       = getLang(lang);
  const isRTL   = lang === 'ar';

  useEffect(() => {
    document.documentElement.dir  = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang, isRTL]);

  const presentCount = engineRan ? diagnosticResults.length : 0;
  const topDiag      = diagnosticResults[0];

  const navLabel = (id: string) => ({
    dashboard: t.nav.dashboard || 'Dashboard',
    patients: t.nav.patients, assessment: t.nav.assessment, diagnostics: t.nav.diagnostics,
    history: t.nav.history,   progress: t.nav.progress,     reports: t.nav.reports,
    library: t.nav.library || t.nav.icd11 || 'Library',       settings: t.nav.settings,
  }[id] || id);

  const LANG_FLAGS:  Record<Lang, string> = { en:'🇬🇧', fr:'🇫🇷', ar:'🇩🇿' };
  const LANG_LABELS: Record<Lang, string> = { en:'EN',  fr:'FR',  ar:'ع'  };

  function handleLogout() { clearAuth(); navigate('/login', { replace: true }); }

  return (
    <div dir={isRTL ? 'rtl' : 'ltr'}
      className="h-screen flex flex-col bg-[#fcfaf8] text-slate-900 overflow-hidden">

      {/* ── Header ── */}
      <header className="h-16 glass shadow-sm flex items-center justify-between px-6 flex-shrink-0 z-20">
        <div className="flex items-center gap-3">
          <button onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-slate-400 hover:text-sky-600 p-1 rounded-lg text-lg transition-colors mr-2">☰</button>
          <span className="text-xl font-bold text-sky-600 tracking-tight">{t.appName}</span>
          <span className="text-sm text-slate-400 hidden lg:block ml-2">— {t.appTagline}</span>
        </div>

        <div className="flex items-center gap-2">
          {/* Active patient chip */}
          {currentPatient && (
            <div className="hidden md:flex items-center gap-2 bg-sky-50 border border-sky-100 rounded-xl px-3 py-1.5 shadow-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-500 animate-pulse shadow-[0_0_8px_rgba(14,165,233,0.6)]" />
              <span className="text-sm text-sky-700 max-w-[150px] truncate font-medium">
                {currentPatient.firstName} {currentPatient.lastName}
              </span>
              {presentCount > 0 && (
                <span className="text-xs font-mono font-medium text-sky-600 bg-white px-1.5 rounded">{presentCount}sx</span>
              )}
              {isDirty && <span className="text-amber-500 text-xs ml-1 animate-bounce">●</span>}
            </div>
          )}

          {/* Top diagnosis chip */}
          {topDiag && (
            <div className="hidden md:flex items-center gap-1.5 bg-slate-100 border border-slate-200 rounded-lg px-2.5 py-1">
              <span className="text-xs text-blue-600 font-mono font-semibold">{topDiag.code}</span>
              {topDiag.dsm5Code && (
                <>
                  <span className="text-slate-300">/</span>
                  <span className="text-xs text-purple-600 font-mono">{topDiag.dsm5Code}</span>
                </>
              )}
              <span className="text-xs text-slate-500">{topDiag.score}%</span>
            </div>
          )}

          {/* Language switcher */}
          <div className="flex gap-1">
            {(['en', 'fr', 'ar'] as Lang[]).map(l => (
              <button key={l} onClick={() => setLang(l)}
                title={l === 'ar' ? 'العربية' : l === 'fr' ? 'Français' : 'English'}
                className={`px-3 py-1.5 rounded-xl text-xs border transition-all duration-200 flex items-center gap-1.5 ${
                  lang === l
                    ? 'bg-sky-500 border-sky-500 text-white font-medium shadow-[0_2px_8px_rgba(14,165,233,0.3)]'
                    : 'bg-white border-[#e2dcd2] text-slate-600 hover:border-[#cbd5e1] hover:text-slate-800'
                }`}>
                <span className="text-sm">{LANG_FLAGS[l]}</span>
                <span>{LANG_LABELS[l]}</span>
              </button>
            ))}
          </div>

          <span className="hidden md:block text-xs text-slate-400">Dr. {user?.lastName}</span>
          <button onClick={handleLogout}
            className="text-xs text-slate-500 hover:text-red-600 border border-slate-200 rounded-lg px-3 py-1.5 hover:border-red-200 hover:bg-red-50 transition-colors bg-white">
            {t.logout}
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* ── Sidebar ── */}
        <nav className={`${sidebarOpen ? 'w-64 px-3' : 'w-16 px-1.5'} py-4 transition-all duration-300 bg-[#fdfbf7] border-${isRTL ? 'l' : 'r'} border-[#e2dcd2] flex flex-col flex-shrink-0 overflow-y-auto z-10`}>

          {/* Patient card in sidebar */}
          {sidebarOpen && currentPatient && (
            <div className="mb-4 p-4 bg-white border border-[#e2dcd2] rounded-2xl shadow-sm animate-fade-in">
              <div className="text-xs text-sky-500 mb-1 font-semibold uppercase tracking-wider">{t.patient.title}</div>
              <div className="text-base font-bold text-slate-800 truncate">
                {currentPatient.firstName} {currentPatient.lastName}
              </div>
              <div className="text-xs text-slate-400 font-mono mt-1">{currentPatient.patientId}</div>
            </div>
          )}

          <div className="py-2 flex-1">
            {NAV_ITEMS.map(item => {
              const active = location.pathname === item.path;
              return (
                <button key={item.id} onClick={() => navigate(item.path)}
                  title={!sidebarOpen ? navLabel(item.id) : undefined}
                  className={`nav-item ${active ? 'nav-item-active' : 'nav-item-inactive'}`}>
                  <span className="text-xl flex-shrink-0 group-hover:scale-110 transition-transform">{item.icon}</span>
                  {sidebarOpen && <span className="text-[15px] font-medium truncate">{navLabel(item.id)}</span>}
                  {sidebarOpen && item.id === 'diagnostics' && diagnosticResults.length > 0 && (
                    <span className="ml-auto text-xs bg-sky-100 text-sky-700 rounded-full px-2 py-0.5 font-bold">
                      {diagnosticResults.length}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Sidebar footer stats */}
          {sidebarOpen && (
            <div className="mt-auto pt-4 border-t border-[#e2dcd2]">
              <div className="text-xs text-slate-500 bg-white p-3 rounded-xl border border-[#e2dcd2]">
                <div className="mb-2">
                  <span className="text-sky-600 font-mono font-bold text-sm bg-sky-50 px-1.5 py-0.5 rounded">{presentCount}</span>
                  {' '}<span className="font-medium">{isRTL ? 'أعراض' : lang === 'fr' ? 'symptômes' : 'symptoms'}</span>
                </div>
                {diagnosticResults[0] && (
                  <div className="text-xs text-slate-500 space-y-0.5 border-t border-slate-100 pt-2">
                    <div>
                      ICD-11:{' '}
                      <span className="text-sky-600 font-mono font-semibold">{diagnosticResults[0].code}</span>{' '}
                      <span style={{ color: diagnosticResults[0].score >= 75 ? '#10b981' : diagnosticResults[0].score >= 55 ? '#f59e0b' : '#94a3b8' }}>
                        {diagnosticResults[0].score}%
                      </span>
                    </div>
                    {diagnosticResults[0].dsm5Code && (
                      <div>DSM-5: <span className="text-purple-500 font-mono font-semibold">{diagnosticResults[0].dsm5Code}</span></div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </nav>

        <main className="flex-1 overflow-y-auto p-6">
          <div className="animate-fade-in max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
