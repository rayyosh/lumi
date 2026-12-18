import { Link } from 'react-router-dom';
import {
  Baby,
  ClipboardCheck,
  Wallet,
  AlertTriangle,
  ArrowRight,
  Package,
  CreditCard,
  Bot,
  Inbox,
  RotateCcw,
} from 'lucide-react';
import { useLumi } from '../../context/useLumi';
import { todayISO } from '../../data/seedData';

export function AdminDashboard() {
  const { t, store, kassaSummary, debtors, updateInquiryStatus, resetDemoData, notify } = useLumi();
  const today = todayISO();
  const todayAtt = store.attendance[today] || {};
  const presentCount = Object.values(todayAtt).filter((s) => s === 'present').length;
  const totalDebt = debtors.reduce((acc, d) => acc + d.debt, 0);
  const lowStockItems = store.warehouse.filter((w) => w.quantity <= w.minStock);
  const inquiries = store.inquiries || [];

  const childName = (id) => store.children.find((c) => c.id === id)?.fullName || id;

  return (
    <div className="animate-fade-up">
      <div className="admin-page-head">
        <div>
          <h1 style={{ fontSize: '1.85rem' }}>{t.admin.dashboard.title}</h1>
          <p style={{ color: 'var(--text-secondary)', margin: '6px 0 0' }}>{t.admin.dashboard.subtitle}</p>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Link to="/admin/attendance" className="btn btn-ghost btn-sm">
            <ClipboardCheck size={16} />
            {t.admin.menu.attendance}
          </Link>
          <Link to="/admin/payments" className="btn btn-primary btn-sm">
            <CreditCard size={16} />
            {t.admin.payments.addPayment}
          </Link>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => {
              resetDemoData();
              notify(t.common.resetDemo);
            }}
          >
            <RotateCcw size={15} />
            {t.common.resetDemo}
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="kpi-grid">
        <div className="lumi-card lumi-card-hover" style={{ padding: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
              {t.admin.dashboard.totalKids}
            </span>
            <Baby size={20} color="var(--sky-500)" />
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 900, marginTop: 10, color: 'var(--sky-600)' }}>
            {store.children.length}
          </div>
        </div>

        <div className="lumi-card lumi-card-hover" style={{ padding: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
              {t.admin.dashboard.presentToday}
            </span>
            <ClipboardCheck size={20} color="var(--sky-500)" />
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 900, marginTop: 10 }}>
            {presentCount} / {store.children.length}
          </div>
        </div>

        <div className="lumi-card lumi-card-hover" style={{ padding: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
              {t.admin.dashboard.kassaBalance}
            </span>
            <Wallet size={20} color="var(--sky-500)" />
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 900, marginTop: 12 }}>
            {kassaSummary.balance.toLocaleString()} {t.common.sum}
          </div>
        </div>

        <div className="lumi-card lumi-card-hover" style={{ padding: 20 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--coral-500)' }}>
              {t.admin.dashboard.totalDebt}
            </span>
            <AlertTriangle size={20} color="var(--coral-500)" />
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 900, marginTop: 12, color: 'var(--coral-500)' }}>
            {totalDebt.toLocaleString()} {t.common.sum}
          </div>
        </div>
      </div>

      {/* Content Grid */}
      <div className="grid-2" style={{ marginBottom: 22 }}>
        <div className="lumi-card" style={{ padding: 22 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h3 style={{ fontSize: '1.15rem' }}>{t.admin.dashboard.recentPayments}</h3>
            <Link to="/admin/payments" style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--sky-600)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              {t.common.all} <ArrowRight size={14} />
            </Link>
          </div>
          <div style={{ display: 'grid', gap: 10 }}>
            {store.payments.slice(0, 5).map((pay) => (
              <div
                key={pay.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '10px 14px',
                  borderRadius: 14,
                  background: 'var(--bg-surface-soft)',
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{childName(pay.childId)}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                    {pay.date} • {pay.method}
                  </div>
                </div>
                <span className="badge badge-sky">+{Number(pay.amount).toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lumi-card" style={{ padding: 22 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h3 style={{ fontSize: '1.15rem' }}>{t.admin.dashboard.lowStock}</h3>
            <Link to="/admin/warehouse" style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--sky-600)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              {t.admin.menu.warehouse} <ArrowRight size={14} />
            </Link>
          </div>
          <div style={{ display: 'grid', gap: 10 }}>
            {lowStockItems.length === 0 && (
              <p style={{ color: 'var(--text-muted)', margin: 0 }}>{t.common.noData}</p>
            )}
            {lowStockItems.map((item) => (
              <div
                key={item.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '10px 14px',
                  borderRadius: 14,
                  background: 'var(--bg-surface-soft)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Package size={17} color="var(--sky-500)" />
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{item.name}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{item.category}</div>
                  </div>
                </div>
                <span className={`badge ${item.quantity === 0 ? 'badge-coral' : 'badge-sun'}`}>
                  {item.quantity} {item.unit}
                </span>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid var(--border-color)', display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Link to="/admin/telegram" className="btn btn-ghost btn-sm">
              <Bot size={15} />
              {t.admin.menu.telegram}
            </Link>
            <Link to="/admin/debtors" className="btn btn-ghost btn-sm">
              <AlertTriangle size={15} />
              {t.admin.menu.debtors} ({debtors.length})
            </Link>
          </div>
        </div>
      </div>

      {/* Website Inquiries Inbox */}
      <div className="lumi-card" style={{ padding: 22 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Inbox size={19} color="var(--sky-500)" />
            <h3 style={{ fontSize: '1.15rem' }}>{t.admin.telegram.autoContact} ({inquiries.length})</h3>
          </div>
        </div>
        {inquiries.length === 0 ? (
          <p style={{ color: 'var(--text-muted)', margin: 0 }}>{t.common.noData}</p>
        ) : (
          <div style={{ display: 'grid', gap: 10 }}>
            {inquiries.slice(0, 6).map((inq) => (
              <div
                key={inq.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 12,
                  padding: '12px 16px',
                  borderRadius: 14,
                  background: 'var(--bg-surface-soft)',
                }}
              >
                <div>
                  <div style={{ fontWeight: 700 }}>
                    {inq.parentName} • <span style={{ color: 'var(--sky-600)' }}>{inq.phone}</span>
                  </div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    {inq.childName || '—'} ({inq.childAge || '-'}) • {inq.message || '—'}
                  </div>
                </div>
                <select
                  className="select"
                  style={{ width: 'auto', minWidth: 140, padding: '6px 10px' }}
                  value={inq.status}
                  onChange={(e) => {
                    updateInquiryStatus(inq.id, e.target.value);
                    notify(t.common.save);
                  }}
                >
                  <option value="new">Yangi</option>
                  <option value="contacted">Bog‘lanildi</option>
                  <option value="enrolled">Qabul qilindi</option>
                </select>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
