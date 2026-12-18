import { useState } from 'react';
import { Plus, ArrowDownLeft, ArrowUpRight, Wallet, Download, X } from 'lucide-react';
import { useLumi } from '../../context/useLumi';
import { todayISO } from '../../data/seedData';
import { exportRowsToCsv } from '../../utils/exportCsv';

export function KassaPage() {
  const { t, store, kassaSummary, addKassaEntry, notify } = useLumi();
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({
    type: 'in',
    title: '',
    amount: 500000,
    method: 'Naqd',
    date: todayISO(),
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || Number(form.amount) <= 0) return;
    addKassaEntry(form);
    notify(t.common.save);
    setShowAdd(false);
    setForm({ type: 'in', title: '', amount: 500000, method: 'Naqd', date: todayISO() });
  };

  return (
    <div className="animate-fade-up">
      <div className="admin-page-head">
        <h1 style={{ fontSize: '1.8rem' }}>{t.admin.kassa.title}</h1>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              exportRowsToCsv(
                'lumi-kassa.csv',
                ['Turi', 'Izoh', 'Usul', 'Sana', 'Summa'],
                store.kassaEntries.map((k) => [k.type, k.title, k.method, k.date, k.amount]),
              );
              notify(t.common.exportCsv);
            }}
          >
            <Download size={16} />
            {t.common.exportCsv}
          </button>
          <button type="button" className="btn btn-primary" onClick={() => setShowAdd(true)}>
            <Plus size={18} />
            {t.admin.kassa.addEntry}
          </button>
        </div>
      </div>

      <div className="grid-3" style={{ marginBottom: 22 }}>
        <div className="lumi-card" style={{ padding: 22, background: 'var(--mint-50)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--mint-600)', fontWeight: 700 }}>
            <ArrowDownLeft size={18} />
            {t.admin.kassa.totalIn}
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.7rem', fontWeight: 900, marginTop: 8 }}>
            +{kassaSummary.totalIn.toLocaleString()} {t.common.sum}
          </div>
        </div>

        <div className="lumi-card" style={{ padding: 22, background: 'var(--coral-100)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--coral-500)', fontWeight: 700 }}>
            <ArrowUpRight size={18} />
            {t.admin.kassa.totalOut}
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.7rem', fontWeight: 900, marginTop: 8, color: 'var(--coral-500)' }}>
            -{kassaSummary.totalOut.toLocaleString()} {t.common.sum}
          </div>
        </div>

        <div className="lumi-card" style={{ padding: 22, background: 'var(--sky-50)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--sky-600)', fontWeight: 700 }}>
            <Wallet size={18} />
            {t.admin.kassa.balance}
          </div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.7rem', fontWeight: 900, marginTop: 8 }}>
            {kassaSummary.balance.toLocaleString()} {t.common.sum}
          </div>
        </div>
      </div>

      <div className="lumi-card" style={{ padding: 8 }}>
        <div className="table-wrap">
          <table className="lumi-table">
            <thead>
              <tr>
                <th>{t.admin.kassa.type}</th>
                <th>{t.common.note}</th>
                <th>{t.admin.payments.method}</th>
                <th>{t.common.date}</th>
                <th>{t.common.amount}</th>
              </tr>
            </thead>
            <tbody>
              {store.kassaEntries.map((k) => (
                <tr key={k.id}>
                  <td>
                    <span className={`badge ${k.type === 'in' ? 'badge-mint' : 'badge-coral'}`}>
                      {k.type === 'in' ? t.admin.kassa.in : t.admin.kassa.out}
                    </span>
                  </td>
                  <td style={{ fontWeight: 700 }}>{k.title}</td>
                  <td>{k.method}</td>
                  <td>{k.date}</td>
                  <td style={{ fontWeight: 800, color: k.type === 'in' ? 'var(--mint-600)' : 'var(--coral-500)' }}>
                    {k.type === 'in' ? '+' : '-'}{Number(k.amount).toLocaleString()} {t.common.sum}
                  </td>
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
              <h3>{t.admin.kassa.addEntry}</h3>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShowAdd(false)}><X size={16} /></button>
            </div>
            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12 }}>
              <div className="grid-2" style={{ gap: 10 }}>
                <div>
                  <label className="form-label">{t.admin.kassa.type}</label>
                  <select className="select" value={form.type} onChange={(e) => setForm((p) => ({ ...p, type: e.target.value }))}>
                    <option value="in">{t.admin.kassa.in}</option>
                    <option value="out">{t.admin.kassa.out}</option>
                  </select>
                </div>
                <div>
                  <label className="form-label">{t.common.amount}</label>
                  <input type="number" required className="input" value={form.amount} onChange={(e) => setForm((p) => ({ ...p, amount: e.target.value }))} />
                </div>
              </div>
              <div>
                <label className="form-label">{t.common.note} *</label>
                <input required className="input" value={form.title} onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))} />
              </div>
              <div className="grid-2" style={{ gap: 10 }}>
                <div>
                  <label className="form-label">{t.admin.payments.method}</label>
                  <input className="input" value={form.method} onChange={(e) => setForm((p) => ({ ...p, method: e.target.value }))} />
                </div>
                <div>
                  <label className="form-label">{t.common.date}</label>
                  <input type="date" className="input" value={form.date} onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))} />
                </div>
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

