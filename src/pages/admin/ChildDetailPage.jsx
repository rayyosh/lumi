import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Phone, MapPin, HeartPulse, CreditCard, Calendar } from 'lucide-react';
import { useLumi } from '../../context/useLumi';
import { ChildAvatar } from '../../components/Controls';

export function ChildDetailPage() {
  const { id } = useParams();
  const { t, store } = useLumi();
  const child = store.children.find((c) => c.id === id);

  if (!child) {
    return (
      <div className="lumi-card" style={{ padding: 32, textAlign: 'center' }}>
        <h2>{t.common.noData}</h2>
        <Link to="/admin/children" className="btn btn-primary" style={{ marginTop: 14 }}>
          <ArrowLeft size={16} />
          {t.common.back}
        </Link>
      </div>
    );
  }

  const group = store.groups.find((g) => g.id === child.groupId);
  const childPayments = store.payments.filter((p) => p.childId === child.id);
  const debt = Math.max(0, Number(child.monthlyFee) - Number(child.paidAmount));

  const attEntries = Object.entries(store.attendance)
    .filter(([, dayMap]) => dayMap[child.id])
    .map(([date, dayMap]) => ({ date, status: dayMap[child.id] }));

  return (
    <div className="animate-fade-up">
      <div style={{ marginBottom: 18 }}>
        <Link to="/admin/children" className="btn btn-ghost btn-sm">
          <ArrowLeft size={16} />
          {t.common.back}
        </Link>
      </div>

      <div className="lumi-card" style={{ padding: 28, marginBottom: 22 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 18, alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}>
            <ChildAvatar src={child.photo} name={child.fullName} size={86} />
            <div>
              <span className="badge badge-sky">{group?.name || '-'}</span>
              <h1 style={{ fontSize: '2rem', marginTop: 10 }}>{child.fullName}</h1>
              <p style={{ color: 'var(--text-secondary)', margin: '6px 0 0' }}>
                {t.admin.children.profileTitle} • {child.age} yosh ({child.birthDate})
              </p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <div style={{ padding: '12px 18px', borderRadius: 16, background: 'var(--mint-50)' }}>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{t.admin.children.paid}</div>
              <div style={{ fontWeight: 900, fontSize: '1.2rem', color: 'var(--mint-600)' }}>
                {Number(child.paidAmount).toLocaleString()} {t.common.sum}
              </div>
            </div>
            <div style={{ padding: '12px 18px', borderRadius: 16, background: debt > 0 ? 'var(--coral-100)' : 'var(--sky-50)' }}>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{t.admin.children.debt}</div>
              <div style={{ fontWeight: 900, fontSize: '1.2rem', color: debt > 0 ? 'var(--coral-500)' : 'var(--sky-600)' }}>
                {debt.toLocaleString()} {t.common.sum}
              </div>
            </div>
          </div>
        </div>

        <div className="grid-3" style={{ marginTop: 22, gap: 14 }}>
          <div style={{ padding: 14, borderRadius: 14, background: 'var(--bg-surface-soft)', display: 'flex', gap: 10 }}>
            <Phone size={18} color="var(--sky-500)" />
            <div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{t.admin.children.parent}</div>
              <div style={{ fontWeight: 700 }}>{child.parentName}</div>
              <div style={{ fontSize: '0.86rem' }}>{child.parentPhone}</div>
            </div>
          </div>
          <div style={{ padding: 14, borderRadius: 14, background: 'var(--bg-surface-soft)', display: 'flex', gap: 10 }}>
            <MapPin size={18} color="var(--mint-500)" />
            <div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{t.common.address}</div>
              <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{child.address || '—'}</div>
            </div>
          </div>
          <div style={{ padding: 14, borderRadius: 14, background: 'var(--bg-surface-soft)', display: 'flex', gap: 10 }}>
            <HeartPulse size={18} color="var(--coral-500)" />
            <div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{t.admin.children.allergies}</div>
              <div style={{ fontWeight: 700 }}>{child.allergies || '—'}</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{child.notes}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid-2">
        <div className="lumi-card" style={{ padding: 22 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            <CreditCard size={18} color="var(--sky-500)" />
            <h3 style={{ fontSize: '1.15rem' }}>{t.admin.children.paymentHistory}</h3>
          </div>
          {childPayments.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>{t.common.noData}</p>
          ) : (
            <div style={{ display: 'grid', gap: 10 }}>
              {childPayments.map((p) => (
                <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 14px', borderRadius: 12, background: 'var(--bg-surface-soft)' }}>
                  <div>
                    <div style={{ fontWeight: 700 }}>{p.month}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{p.date} • {p.method}</div>
                  </div>
                  <span className="badge badge-mint">+{Number(p.amount).toLocaleString()}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="lumi-card" style={{ padding: 22 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
            <Calendar size={18} color="var(--mint-500)" />
            <h3 style={{ fontSize: '1.15rem' }}>{t.admin.children.attendanceSummary}</h3>
          </div>
          {attEntries.length === 0 ? (
            <p style={{ color: 'var(--text-muted)' }}>{t.common.noData}</p>
          ) : (
            <div style={{ display: 'grid', gap: 10 }}>
              {attEntries.map((a) => (
                <div key={a.date} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 14px', borderRadius: 12, background: 'var(--bg-surface-soft)' }}>
                  <span style={{ fontWeight: 600 }}>{a.date}</span>
                  <span className={`badge ${a.status === 'present' ? 'badge-mint' : a.status === 'sick' ? 'badge-sun' : 'badge-coral'}`}>
                    {t.admin.attendance[a.status] || a.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

