import { useState } from 'react';
import { Moon, Sun, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import { useLumi } from '../context/useLumi';

export function LumiLogo({ size = 38 }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      <div
        style={{
          width: size,
          height: size,
          borderRadius: Math.round(size * 0.34),
          background: '#38bdf8',
          display: 'grid',
          placeItems: 'center',
          boxShadow: '0 8px 18px rgba(56, 189, 248, 0.28)',
          position: 'relative',
          flexShrink: 0,
        }}
      >
        <Sparkles size={Math.round(size * 0.52)} color="#ffffff" strokeWidth={2.3} />
      </div>
      <div>
        <div
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 900,
            fontSize: '1.3rem',
            lineHeight: 1,
            letterSpacing: '-0.02em',
          }}
        >
          Lumi
        </div>
        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', fontWeight: 700 }}>
          kindergarten
        </div>
      </div>
    </div>
  );
}

export function ThemeToggle() {
  const { theme, toggleTheme, t } = useLumi();
  return (
    <button
      type="button"
      onClick={toggleTheme}
      title={theme === 'light' ? t.common.darkMode : t.common.lightMode}
      aria-label="Toggle theme"
      style={{
        width: 40,
        height: 40,
        borderRadius: 999,
        border: '1px solid var(--border-strong)',
        background: 'var(--bg-surface)',
        color: 'var(--text-primary)',
        display: 'grid',
        placeItems: 'center',
        cursor: 'pointer',
        transition: 'transform 0.2s ease, background-color 0.2s ease',
      }}
    >
      {theme === 'light' ? <Moon size={18} /> : <Sun size={18} color="#fde047" />}
    </button>
  );
}

export function LangSwitcher() {
  const { lang, setLang } = useLumi();
  const langs = [
    { code: 'uz', label: 'UZ' },
    { code: 'ru', label: 'RU' },
    { code: 'en', label: 'EN' },
  ];

  return (
    <div
      style={{
        display: 'inline-flex',
        padding: 3,
        borderRadius: 999,
        background: 'var(--bg-surface-soft)',
        border: '1px solid var(--border-color)',
        gap: 2,
      }}
    >
      {langs.map((item) => {
        const active = lang === item.code;
        return (
          <button
            key={item.code}
            type="button"
            onClick={() => setLang(item.code)}
            style={{
              padding: '5px 10px',
              borderRadius: 999,
              border: 'none',
              fontSize: '0.76rem',
              fontWeight: 800,
              cursor: 'pointer',
              background: active ? 'var(--sky-400)' : 'transparent',
              color: active ? '#ffffff' : 'var(--text-secondary)',
              transition: 'all 0.2s ease',
            }}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

/**
 * StaffMonogram — intentionally renders NO photos (initials + flat pastel sky-blue badge)
 */
export function StaffMonogram({ name = '', accent = 'sky', size = 58 }) {
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('');

  const palettes = {
    sky: '#bae6fd',
    sun: '#dff2fe',
    mint: '#7dd3fc',
  };

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.34),
        background: palettes[accent] || palettes.sky,
        color: '#172536',
        display: 'grid',
        placeItems: 'center',
        fontFamily: 'var(--font-display)',
        fontWeight: 900,
        fontSize: Math.round(size * 0.35),
        boxShadow: 'inset 0 2px 6px rgba(255,255,255,0.6), 0 8px 18px rgba(23,37,54,0.08)',
        flexShrink: 0,
        letterSpacing: '0.03em',
      }}
    >
      {initials || 'LM'}
    </div>
  );
}

export function ChildAvatar({ src, name = '', size = 46 }) {
  const [failed, setFailed] = useState(false);
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('');

  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.34),
        overflow: 'hidden',
        border: '2px solid rgba(56, 189, 248, 0.35)',
        background: 'var(--sky-100)',
        color: 'var(--sky-600)',
        display: 'grid',
        placeItems: 'center',
        fontFamily: 'var(--font-display)',
        fontWeight: 900,
        fontSize: Math.round(size * 0.34),
        boxShadow: '0 6px 14px rgba(56, 189, 248, 0.14)',
        flexShrink: 0,
      }}
    >
      {src && !failed ? (
        <img
          src={src}
          alt={name}
          onError={() => setFailed(true)}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      ) : (
        initials || 'L'
      )}
    </div>
  );
}

export function ToastContainer() {
  const { toasts } = useLumi();
  if (!toasts.length) return null;

  return (
    <div className="toast-stack">
      {toasts.map((toast) => (
        <div key={toast.id} className="toast-item">
          {toast.type === 'error' ? (
            <AlertCircle size={18} color="var(--coral-500)" />
          ) : (
            <CheckCircle2 size={18} color="var(--mint-500)" />
          )}
          <span>{toast.message}</span>
        </div>
      ))}
    </div>
  );
}

