import { useState } from 'react';
import { Plus, Download, X } from 'lucide-react';
import { useLumi } from '../../context/useLumi';
import { todayISO } from '../../data/seedData';
import { exportRowsToCsv } from '../../utils/exportCsv';

export function PaymentsPage() {
  const { t, store, addPayment, notify } = useLumi();
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({
    childId: store.children[0]?.id || '',
    amount: 1000000,
    method: 'Click / Payme',
    month: 'Dekabr 2026',
    date: todayISO(),
    note: '',
  });

  const childName = (id) => store.children.find((c) => c.id === id)?.fullName || id;
  const totalPayments = store.payments.reduce((acc, p) => acc + Number(p.amount || 0), 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.childId || Number(form.amount) <= 0) return;
    await addPayment(form);
    notify(`${Number(form.amount).toLocaleString()} ${t.common.sum} — ${t.common.save}`);
    setShowAdd(false);
  };

  const handleExport = () => {
    exportRowsToCsv(
      'lumi-payments.csv',
      ['Bola', 'Summa', 'Usul', 'Oy', 'Sana', 'Izoh'],
      store.payments.map((p) => [childName(p.childId), p.amount, p.method, p.month, p.date, p.note]),
    );
    notify(t.common.exportCsv);
  };

  return (
    <div className="animate-fade-up">
      <div className="admin-page-head">
        <div>
          <h1 style={{ fontSize: '1.8rem' }}>{t.admin.payments.title}</h1>
          <p style={{ color: 'var(--text-secondary)', margin: '4px 0 0' }}>
            {t.common.total}: <strong>{totalPayments.toLocaleString()} {t.common.sum}</strong>
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-ghost" onClick={handleExport}>
            <Download size={16} />
            {t.common.exportCsv}
          </button>
          <button type="button" className="btn btn-primary" onClick={() => setShowAdd(true)}>
            <Plus size={18} />
            {t.admin.payments.addPayment}
          </button>
        </div>
      </div>

      <div className="lumi-card" style={{ padding: 8 }}>
        <div className="table-wrap">
          <table className="lumi-table">
            <thead>
              <tr>
                <th>{t.admin.payments.child}</th>
                <th>{t.common.amount}</th>
                <th>{t.admin.payments.method}</th>
                <th>{t.admin.payments.month}</th>
                <th>{t.common.date}</th>
                <th>{t.common.note}</th>
              </tr>
            </thead>
            <tbody>
              {store.payments.map((p) => (
                <tr key={p.id}>
                  <td style={{ fontWeight: 700 }}>{childName(p.childId)}</td>
                  <td>
                    <span className="badge badge-mint">+{Number(p.amount).toLocaleString()} {t.common.sum}</span>
                  </td>
                  <td><span className="badge badge-sky">{p.method}</span></td>
                  <td>{p.month}</td>
                  <td>{p.date}</td>
                  <td style={{ color: 'var(--text-secondary)' }}>{p.note || '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showAdd && (
        <div className="modal-backdrop" onClick={() => setShowAdd(false)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3>{t.admin.payments.addPayment}</h3>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShowAdd(false)}><X size={16} /></button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12 }}>
              <div>
                <label className="form-label">{t.admin.payments.child}</label>
                <select className="select" value={form.childId} onChange={(e) => setForm((p) => ({ ...p, childId: e.target.value }))}>
                  {store.children.map((c) => (
                    <option key={c.id} value={c.id}>{c.fullName}</option>
                  ))}
                </select>
              </div>
              <div className="grid-2" style={{ gap: 10 }}>
                <div>
                  <label className="form-label">{t.common.amount}</label>
                  <input type="number" required className="input" value={form.amount} onChange={(e) => setForm((p) => ({ ...p, amount: e.target.value }))} />
                </div>
                <div>
                  <label className="form-label">{t.admin.payments.method}</label>
                  <select className="select" value={form.method} onChange={(e) => setForm((p) => ({ ...p, method: e.target.value }))}>
                    <option value="Naqd">{t.admin.payments.cash}</option>
                    <option value="Karta">{t.admin.payments.card}</option>
                    <option value="Click / Payme">{t.admin.payments.click}</option>
                  </select>
                </div>
              </div>
              <div className="grid-2" style={{ gap: 10 }}>
                <div>
                  <label className="form-label">{t.admin.payments.month}</label>
                  <input className="input" value={form.month} onChange={(e) => setForm((p) => ({ ...p, month: e.target.value }))} />
                </div>
                <div>
                  <label className="form-label">{t.common.date}</label>
                  <input type="date" className="input" value={form.date} onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))} />
                </div>
              </div>
              <div>
                <label className="form-label">{t.common.note}</label>
                <input className="input" value={form.note} onChange={(e) => setForm((p) => ({ ...p, note: e.target.value }))} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 6 }}>
                <button type="button" className="btn btn-ghost" onClick={() => setShowAdd(false)}>{t.common.cancel}</button>
                <button type="submit" className="btn btn-primary">{t.common.save}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

