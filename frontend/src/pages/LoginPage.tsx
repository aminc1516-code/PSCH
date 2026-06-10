import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore, useUIStore } from '../store';
import { authApi } from '../utils/api';
import { getLang } from '../i18n/translations';
import { Lang } from '../types';

export default function LoginPage() {
  const navigate = useNavigate();
  const setAuth = useAuthStore((s) => s.setAuth);
  const { lang, setLang } = useUIStore();
  const t = getLang(lang);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const isRTL = lang === 'ar';

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await authApi.login(username, password);
      setAuth(data.user, data.accessToken, data.refreshToken);
      navigate('/', { replace: true });
    } catch {
      setError('Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div
      dir={isRTL ? 'rtl' : 'ltr'}
      className="min-h-screen flex items-center justify-center p-4 bg-[#fcfaf8]"
      style={{ background: 'linear-gradient(135deg, #fdfbf7 0%, #e0f2fe 100%)' }}
    >
      <div className="w-full max-w-md animate-fade-in">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4 drop-shadow-md animate-bounce" style={{ animationDuration: '3s' }}>🧠</div>
          <h1 className="text-3xl font-bold text-sky-600 mb-2 tracking-tight">{t.appName}</h1>
          <p className="text-base text-slate-500 font-medium">{t.appTagline}</p>
        </div>

        {/* Card */}
        <div className="glass rounded-3xl p-8 sm:p-10">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="form-label">{t.username}</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="form-input"
                autoComplete="username"
                required
              />
            </div>
            <div>
              <label className="form-label">{t.password}</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-input"
                autoComplete="current-password"
                required
              />
            </div>
            {error && (
              <div className="bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2 text-sm text-red-600">
                {error}
              </div>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary py-2.5 text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? t.common.loading : t.login}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-[#e2dcd2]">
            <p className="text-xs text-slate-400 text-center mb-3 uppercase tracking-wider font-semibold">Demo credentials</p>
            <div className="bg-white/50 rounded-xl p-4 text-sm font-mono text-slate-600 space-y-1.5 border border-[#e2dcd2]">
              <div className="flex justify-between"><span>username:</span> <span className="font-bold text-sky-700">drsmith</span></div>
              <div className="flex justify-between"><span>password:</span> <span className="font-bold text-sky-700">Admin@12345</span></div>
            </div>
          </div>
        </div>

        {/* Language switcher */}
        <div className="flex justify-center gap-2 mt-6">
          {(['en', 'fr', 'ar'] as Lang[]).map((l) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={`px-4 py-1.5 rounded-lg text-sm border transition-all duration-200 font-medium ${
                lang === l
                  ? 'bg-sky-500 border-sky-500 text-white shadow-md'
                  : 'bg-white border-[#e2dcd2] text-slate-500 hover:text-slate-800 hover:bg-[#f4f1ec]'
              }`}
            >
              {l === 'en' ? 'English' : l === 'fr' ? 'Français' : 'العربية'}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
