import { useState } from 'react';
import { useNavigate, Link, Navigate } from 'react-router-dom';
import { Lock, User, ArrowLeft, Sparkles } from 'lucide-react';
import { useLumi } from '../../context/useLumi';
import { LumiLogo, LangSwitcher, ThemeToggle } from '../../components/Controls';

export function LoginPage() {
  const { t, isAuthenticated, loginAdmin } = useLumi();
  const navigate = useNavigate();
  const [login, setLogin] = useState('');
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  if (isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (loginAdmin(login, code)) {
      navigate('/admin');
    } else {
      setError(t.admin.loginError);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        padding: 20,
        background: 'var(--bg-cream)',
      }}
    >
      <div style={{ position: 'fixed', top: 18, right: 20, display: 'flex', gap: 10 }}>
        <LangSwitcher />
        <ThemeToggle />
      </div>

      <div className="lumi-card animate-fade-up" style={{ width: 'min(430px, 100%)', padding: 32 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 22 }}>
          <LumiLogo />
          <span className="badge badge-sun">
            <Sparkles size={13} />
            Admin
          </span>
        </div>

        <h1 style={{ fontSize: '1.6rem', marginBottom: 8 }}>{t.admin.loginTitle}</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: 22 }}>{t.admin.loginSub}</p>

        {error && (
          <div
            style={{
              padding: '10px 14px',
              borderRadius: 12,
              background: 'var(--coral-100)',
              color: 'var(--coral-500)',
              fontSize: '0.86rem',
              fontWeight: 700,
              marginBottom: 16,
            }}
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 14 }}>
          <div>
            <label className="form-label">{t.admin.loginLabel}</label>
            <div style={{ position: 'relative' }}>
              <User size={16} style={{ position: 'absolute', left: 13, top: 14, color: 'var(--text-muted)' }} />
              <input
                required
                className="input"
                style={{ paddingLeft: 38 }}
                value={login}
                onChange={(e) => {
                  setLogin(e.target.value);
                  setError('');
                }}
                placeholder="lumi"
              />
            </div>
          </div>

          <div>
            <label className="form-label">{t.admin.codeLabel}</label>
            <div style={{ position: 'relative' }}>
              <Lock size={16} style={{ position: 'absolute', left: 13, top: 14, color: 'var(--text-muted)' }} />
              <input
                required
                type="password"
                className="input"
                style={{ paddingLeft: 38 }}
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  setError('');
                }}
                placeholder="••••"
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ marginTop: 6 }}>
            {t.admin.loginBtn}
          </button>
        </form>

        <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.88rem', fontWeight: 700, color: 'var(--sky-600)' }}>
            <ArrowLeft size={15} />
            {t.admin.backToSite}
          </Link>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>lumi / 1111</span>
        </div>
      </div>
    </div>
  );
}
