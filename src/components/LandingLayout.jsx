import { useState } from 'react';
import { NavLink, Outlet, Link } from 'react-router-dom';
import { Menu, X, ShieldCheck, MapPin, Phone, Clock } from 'lucide-react';
import { useLumi } from '../context/useLumi';
import { LumiLogo, ThemeToggle, LangSwitcher } from './Controls';
import './LandingLayout.css';

const CURRENT_YEAR = new Date().getFullYear();

export function LandingLayout() {
  const { t } = useLumi();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { to: '/', label: t.nav.home, end: true },
    { to: '/about', label: t.nav.about },
    { to: '/gallery', label: t.nav.gallery },
    { to: '/team', label: t.nav.team },
    { to: '/contact', label: t.nav.contact },
  ];

  return (
    <div className="landing-shell">
      <header className="landing-header">
        <div className="container landing-nav-inner">
          <Link to="/" onClick={() => setMobileOpen(false)}>
            <LumiLogo />
          </Link>

          <nav className="landing-links" aria-label="Main navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `landing-link ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="landing-actions">
            <LangSwitcher />
            <ThemeToggle />
            <Link to="/admin" className="btn btn-primary btn-sm desktop-admin-btn">
              <ShieldCheck size={16} />
              {t.nav.admin}
            </Link>
            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) => `landing-link ${isActive ? 'active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/admin"
            onClick={() => setMobileOpen(false)}
            className="btn btn-primary"
            style={{ marginTop: 6 }}
          >
            <ShieldCheck size={16} />
            {t.nav.admin}
          </Link>
        </div>
      </header>

      <main className="landing-main">
        <Outlet />
      </main>

      <footer className="landing-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <LumiLogo />
              <p style={{ color: 'var(--text-secondary)', marginTop: 14, maxWidth: 360 }}>
                {t.brand.sub} — {t.brand.tagline}.
              </p>
            </div>
            <div>
              <h4 style={{ marginBottom: 12 }}>{t.nav.home}</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, color: 'var(--text-secondary)' }}>
                {navItems.map((item) => (
                  <Link key={item.to} to={item.to}>
                    {item.label}
                  </Link>
                ))}
                <Link to="/admin">{t.nav.admin}</Link>
              </div>
            </div>
            <div>
              <h4 style={{ marginBottom: 12 }}>{t.nav.contact}</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
                <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                  <MapPin size={17} style={{ flexShrink: 0, marginTop: 3, color: 'var(--sky-500)' }} />
                  <span>{t.contact.addressValue}</span>
                </div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <Phone size={17} color="var(--mint-500)" />
                  <span>+998 71 200 44 55</span>
                </div>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <Clock size={17} color="var(--sun-500)" />
                  <span>{t.contact.hoursValue}</span>
                </div>
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: 34,
              paddingTop: 20,
              borderTop: '1px solid var(--border-color)',
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 10,
              fontSize: '0.84rem',
              color: 'var(--text-muted)',
            }}
          >
            <span>© {CURRENT_YEAR} Lumi Kindergarten</span>
            <span>Sky Blue • Yellow • Cream • Pastel Green</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
