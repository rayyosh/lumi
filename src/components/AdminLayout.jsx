import { useState } from 'react';
import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Baby,
  UsersRound,
  CreditCard,
  Package,
  BarChart3,
  AlertTriangle,
  UtensilsCrossed,
  CalendarClock,
  Briefcase,
  TrendingDown,
  ClipboardCheck,
  Bot,
  Wallet,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from 'lucide-react';
import { useLumi } from '../context/useLumi';
import { LumiLogo, LangSwitcher, ThemeToggle } from './Controls';
import './AdminLayout.css';

export function AdminLayout() {
  const { t, logoutAdmin } = useLumi();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { to: '/admin', label: t.admin.menu.dashboard, icon: LayoutDashboard, end: true },
    { to: '/admin/children', label: t.admin.menu.children, icon: Baby },
    { to: '/admin/groups', label: t.admin.menu.groups, icon: UsersRound },
    { to: '/admin/attendance', label: t.admin.menu.attendance, icon: ClipboardCheck },
    { to: '/admin/payments', label: t.admin.menu.payments, icon: CreditCard },
    { to: '/admin/debtors', label: t.admin.menu.debtors, icon: AlertTriangle },
    { to: '/admin/kassa', label: t.admin.menu.kassa, icon: Wallet },
    { to: '/admin/expenses', label: t.admin.menu.expenses, icon: TrendingDown },
    { to: '/admin/warehouse', label: t.admin.menu.warehouse, icon: Package },
    { to: '/admin/statistics', label: t.admin.menu.statistics, icon: BarChart3 },
    { to: '/admin/food-menu', label: t.admin.menu.foodMenu, icon: UtensilsCrossed },
    { to: '/admin/activities', label: t.admin.menu.activities, icon: CalendarClock },
    { to: '/admin/staff', label: t.admin.menu.staff, icon: Briefcase },
    { to: '/admin/telegram', label: t.admin.menu.telegram, icon: Bot },
  ];

  const handleLogout = () => {
    logoutAdmin();
    navigate('/admin/login');
  };

  return (
    <div className="admin-shell">
      <div className={`admin-overlay ${sidebarOpen ? 'open' : ''}`} onClick={() => setSidebarOpen(false)} />

      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingInline: 6 }}>
          <Link to="/admin" onClick={() => setSidebarOpen(false)}>
            <LumiLogo size={34} />
          </Link>
          <button
            type="button"
            className="admin-mobile-toggle"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="admin-nav-list">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) => `admin-nav-item ${isActive ? 'active' : ''}`}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div style={{ display: 'grid', gap: 8, paddingTop: 10, borderTop: '1px solid var(--border-color)' }}>
          <Link to="/" className="btn btn-ghost btn-sm" style={{ justifyContent: 'flex-start' }}>
            <ExternalLink size={15} />
            {t.admin.backToSite}
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="btn btn-danger btn-sm"
            style={{ justifyContent: 'flex-start' }}
          >
            <LogOut size={15} />
            {t.admin.logout}
          </button>
        </div>
      </aside>

      <div className="admin-main-col">
        <header className="admin-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <button
              type="button"
              className="admin-mobile-toggle"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
            >
              <Menu size={18} />
            </button>
            <span className="badge badge-sky">Admin • lumi</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <LangSwitcher />
            <ThemeToggle />
          </div>
        </header>

        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

