import { useState } from 'react';
import { useAuthStore, useUIStore } from '../store';
import { getLang } from '../i18n/translations';
import { authApi } from '../utils/api';
import { Lang } from '../types';

export default function SettingsPage() {
  const { user, updateUser } = useAuthStore();
  const { lang, setLang } = useUIStore();
  const t = getLang(lang);
  const isRTL = lang === 'ar';

  const [firstName, setFirstName] = useState(user?.firstName || '');
  const [lastName,  setLastName]  = useState(user?.lastName  || '');
  const [email,     setEmail]     = useState(user?.email     || '');
  const [saving,    setSaving]    = useState(false);
  const [msg,       setMsg]       = useState('');

  async function handleSaveProfile() {
    setSaving(true); setMsg('');
    try {
      await authApi.updateProfile({ firstName, lastName, email });
      updateUser({ firstName, lastName, email });
      setMsg(t.settings.profileSaved);
    } catch { setMsg(t.settings.profileFailed); }
    finally { setSaving(false); }
  }

  async function handleChangeLang(l: Lang) {
    setLang(l);
    try { await authApi.updateProfile({ language: l }); } catch { /* non-critical */ }
  }

  return (
    <div className="p-5 max-w-xl mx-auto" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="section-header mb-5">
        <h1 className="page-title">{t.settings.title}</h1>
      </div>

      {/* Profile */}
      <div className="card p-5 mb-5">
        <h2 className="text-sm font-semibold text-slate-600 mb-4">👤 {t.settings.profile}</h2>
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="form-label">{t.settings.firstName}</label>
              <input className="form-input" value={firstName} onChange={e => setFirstName(e.target.value)} />
            </div>
            <div>
              <label className="form-label">{t.settings.lastName}</label>
              <input className="form-input" value={lastName} onChange={e => setLastName(e.target.value)} />
            </div>
          </div>
          <div>
            <label className="form-label">{t.settings.email}</label>
            <input type="email" className="form-input w-full" value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div>
            <label className="form-label">{t.settings.username2}</label>
            <input className="form-input w-full opacity-60" value={user?.username || ''} disabled />
          </div>
          <div>
            <label className="form-label">{t.settings.role}</label>
            <input className="form-input w-full opacity-60 capitalize" value={user?.role || ''} disabled />
          </div>
        </div>
        {msg && (
          <div className={`mt-3 text-xs p-2.5 rounded-lg ${msg.includes('success') || msg.includes('succès') || msg.includes('نجاح') ? 'text-emerald-700 bg-emerald-50 border border-emerald-200' : 'text-red-700 bg-red-50 border border-red-200'}`}>
            {msg}
          </div>
        )}
        <button onClick={handleSaveProfile} disabled={saving} className="btn-primary mt-4 disabled:opacity-50">
          {saving ? t.common.loading : t.settings.save}
        </button>
      </div>

      {/* Language */}
      <div className="card p-5 mb-5">
        <h2 className="text-sm font-semibold text-slate-600 mb-4">🌐 {t.settings.language}</h2>
        <div className="grid grid-cols-3 gap-3">
          {([
            { code:'en', label:'English',  native:'English',  flag:'🇬🇧' },
            { code:'fr', label:'French',   native:'Français', flag:'🇫🇷' },
            { code:'ar', label:'Arabic',   native:'العربية',  flag:'🇩🇿' },
          ] as { code:Lang; label:string; native:string; flag:string }[]).map(l => (
            <button key={l.code} onClick={() => handleChangeLang(l.code)}
              className={`p-4 rounded-xl border text-center transition-all ${
                lang === l.code
                  ? 'bg-blue-600 border-blue-600 text-white shadow-md'
                  : 'bg-white border-slate-200 text-slate-600 hover:border-blue-300 hover:bg-blue-50'
              }`}>
              <div className="text-2xl mb-1">{l.flag}</div>
              <div className="text-sm font-medium">{l.native}</div>
              <div className="text-xs opacity-70">{l.label}</div>
            </button>
          ))}
        </div>
      </div>

      {/* System info */}
      <div className="card p-5">
        <h2 className="text-sm font-semibold text-slate-600 mb-4">ℹ️ {t.settings.sysInfo}</h2>
        <div className="space-y-2 text-xs font-mono">
          {[
            ['Application',       'PsychCDS v2.0'],
            ['Diagnostic Engine', 'ICD-11 + DSM-5 Rules-Based'],
            ['ICD-11 Codes',      '17 diagnostic categories'],
            ['DSM-5 Disorders',   '34 disorders across 12 chapters'],
            ['Frontend',          'React 18 + TypeScript'],
            ['Backend',           'Node.js + Express + MongoDB'],
            ['Languages',         'English · Français · العربية'],
          ].map(([k, v]) => (
            <div key={k} className="flex justify-between border-b border-slate-100 pb-1.5">
              <span className="text-slate-400">{k}</span>
              <span className="text-slate-600 font-medium">{v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
