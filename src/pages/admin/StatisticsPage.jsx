import { BarChart3, TrendingUp, Users } from 'lucide-react';
import { useLumi } from '../../context/useLumi';

export function StatisticsPage() {
  const { t, store, kassaSummary } = useLumi();

  const totalPayments = store.payments.reduce((a, b) => a + Number(b.amount || 0), 0);
  const totalExpenses = store.expenses.reduce((a, b) => a + Number(b.amount || 0), 0);

  const monthlySeries = [
    { label: 'Sen', income: 18500000, expense: 11200000 },
    { label: 'Okt', income: 20400000, expense: 12800000 },
    { label: 'Noy', income: 22100000, expense: 14100000 },
    { label: 'Dek', income: Math.max(21700000, totalPayments), expense: Math.max(15500000, totalExpenses) },
  ];

  const maxVal = Math.max(...monthlySeries.flatMap((m) => [m.income, m.expense]), 1);

  return (
    <div className="animate-fade-up">
      <div className="admin-page-head">
        <div>
          <h1 style={{ fontSize: '1.8rem' }}>{t.admin.statistics.title}</h1>
          <p style={{ color: 'var(--text-secondary)', margin: '4px 0 0' }}>{t.admin.statistics.sub}</p>
        </div>
      </div>

      <div className="grid-3" style={{ marginBottom: 22 }}>
        <div className="lumi-card" style={{ padding: 20, background: 'var(--mint-50)' }}>
          <div style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--mint-600)' }}>{t.admin.statistics.income}</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', fontWeight: 900, marginTop: 8 }}>
            {kassaSummary.totalIn.toLocaleString()} {t.common.sum}
          </div>
        </div>
        <div className="lumi-card" style={{ padding: 20, background: 'var(--coral-100)' }}>
          <div style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--coral-500)' }}>{t.admin.statistics.expense}</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', fontWeight: 900, marginTop: 8, color: 'var(--coral-500)' }}>
            {kassaSummary.totalOut.toLocaleString()} {t.common.sum}
          </div>
        </div>
        <div className="lumi-card" style={{ padding: 20, background: 'var(--sky-50)' }}>
          <div style={{ fontSize: '0.86rem', fontWeight: 700, color: 'var(--sky-600)' }}>{t.admin.statistics.netProfit}</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', fontWeight: 900, marginTop: 8 }}>
            {kassaSummary.balance.toLocaleString()} {t.common.sum}
          </div>
        </div>
      </div>

      <div className="grid-2">
        <div className="lumi-card" style={{ padding: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
            <TrendingUp size={20} color="var(--sky-500)" />
            <h3 style={{ fontSize: '1.15rem' }}>{t.admin.statistics.incomeVsExpense}</h3>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, alignItems: 'end', height: 220, paddingTop: 20 }}>
            {monthlySeries.map((m) => {
              const incH = Math.round((m.income / maxVal) * 165);
              const expH = Math.round((m.expense / maxVal) * 165);
              return (
                <div key={m.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                  <div style={{ display: 'flex', alignItems: 'flex-end', gap: 6, height: 170 }}>
                    <div
                      title={`${t.admin.statistics.income}: ${m.income.toLocaleString()}`}
                      style={{
                        width: 20,
                        height: incH,
                        borderRadius: '8px 8px 4px 4px',
                        background: 'var(--sky-400)',
                        transition: 'height 0.4s ease',
                      }}
                    />
                    <div
                      title={`${t.admin.statistics.expense}: ${m.expense.toLocaleString()}`}
                      style={{
                        width: 20,
                        height: expH,
                        borderRadius: '8px 8px 4px 4px',
                        background: 'var(--coral-500)',
                        transition: 'height 0.4s ease',
                      }}
                    />
                  </div>
                  <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-secondary)' }}>{m.label}</span>
                </div>
              );
            })}
          </div>
          <div style={{ display: 'flex', gap: 16, marginTop: 14, fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 10, height: 10, borderRadius: 99, background: '#10b981' }} /> {t.admin.statistics.income}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 10, height: 10, borderRadius: 99, background: '#fb7185' }} /> {t.admin.statistics.expense}
            </span>
          </div>
        </div>

        <div className="lumi-card" style={{ padding: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
            <Users size={20} color="var(--mint-500)" />
            <h3 style={{ fontSize: '1.15rem' }}>{t.admin.statistics.groupOccupancy}</h3>
          </div>

          <div style={{ display: 'grid', gap: 16 }}>
            {store.groups.map((grp) => {
              const count = store.children.filter((c) => c.groupId === grp.id).length;
              const pct = Math.min(100, Math.round((count / Math.max(1, grp.capacity)) * 100));
              return (
                <div key={grp.id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', marginBottom: 6 }}>
                    <span style={{ fontWeight: 700 }}>{grp.name} ({grp.ageRange})</span>
                    <span style={{ color: 'var(--text-secondary)', fontWeight: 700 }}>{count} / {grp.capacity} ({pct}%)</span>
                  </div>
                  <div style={{ height: 10, borderRadius: 999, background: 'var(--bg-surface-soft)', overflow: 'hidden' }}>
                    <div
                      style={{
                        width: `${pct}%`,
                        height: '100%',
                        borderRadius: 999,
                        background: 'var(--sky-400)',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div style={{ marginTop: 22, padding: 14, borderRadius: 14, background: 'var(--bg-cream)', display: 'flex', alignItems: 'center', gap: 10 }}>
            <BarChart3 size={18} color="var(--sky-600)" />
            <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>
              {t.admin.menu.staff}: {store.staff.length} • {t.admin.menu.activities}: {store.activities.length}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

