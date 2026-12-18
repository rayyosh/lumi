import { useState } from 'react';
import { Plus, Trash2, Download, X } from 'lucide-react';
import { useLumi } from '../../context/useLumi';
import { todayISO } from '../../data/seedData';
import { exportRowsToCsv } from '../../utils/exportCsv';

export function ExpensesPage() {
  const { t, store, addExpense, deleteExpense, notify } = useLumi();
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({
    title: '',
    category: 'Oziq-ovqat',
    amount: 500000,
    date: todayISO(),
    note: '',
  });

  const totalExpenses = store.expenses.reduce((acc, e) => acc + Number(e.amount || 0), 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || Number(form.amount) <= 0) return;
    await addExpense(form);
    notify(t.common.save);
    setShowAdd(false);
    setForm({ title: '', category: 'Oziq-ovqat', amount: 500000, date: todayISO(), note: '' });
  };

  return (
    <div className="animate-fade-up">
      <div className="admin-page-head">
        <div>
          <h1 style={{ fontSize: '1.8rem' }}>{t.admin.expenses.title}</h1>
          <p style={{ color: 'var(--text-secondary)', margin: '4px 0 0' }}>
            {t.common.total}: <strong style={{ color: 'var(--coral-500)' }}>{totalExpenses.toLocaleString()} {t.common.sum}</strong>
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => {
              exportRowsToCsv(
                'lumi-expenses.csv',
                ['Nomi', 'Yonalish', 'Summa', 'Sana', 'Izoh'],
                store.expenses.map((e) => [e.title, e.category, e.amount, e.date, e.note]),
              );
              notify(t.common.exportCsv);
            }}
          >
            <Download size={16} />
            {t.common.exportCsv}
          </button>
          <button type="button" className="btn btn-primary" onClick={() => setShowAdd(true)}>
            <Plus size={18} />
            {t.admin.expenses.addExpense}
          </button>
        </div>
      </div>

      <div className="lumi-card" style={{ padding: 8 }}>
        <div className="table-wrap">
          <table className="lumi-table">
            <thead>
              <tr>
                <th>{t.admin.expenses.titleLabel}</th>
                <th>{t.admin.expenses.category}</th>
                <th>{t.common.amount}</th>
                <th>{t.common.date}</th>
                <th>{t.common.note}</th>
                <th>{t.common.actions}</th>
              </tr>
            </thead>
            <tbody>
              {store.expenses.map((exp) => (
                <tr key={exp.id}>
                  <td style={{ fontWeight: 700 }}>{exp.title}</td>
                  <td><span className="badge badge-sun">{exp.category}</span></td>
                  <td><span className="badge badge-coral">-{Number(exp.amount).toLocaleString()} {t.common.sum}</span></td>
                  <td>{exp.date}</td>
                  <td style={{ color: 'var(--text-secondary)' }}>{exp.note || '—'}</td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-danger btn-sm"
                      onClick={() => {
                        deleteExpense(exp.id);
                        notify(t.common.delete);
                      }}
                    >
                      <Trash2 size={15} />
                    </button>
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
              <h3>{t.admin.expenses.addExpense}</h3>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShowAdd(false)}><X size={16} /></button>
            </div>
            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12 }}>
              <div>
                <label className="form-label">{t.admin.expenses.titleLabel} *</label>
                <input required className="input" value={form.title} onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))} />
              </div>
              <div className="grid-2" style={{ gap: 10 }}>
                <div>
                  <label className="form-label">{t.admin.expenses.category}</label>
                  <select className="select" value={form.category} onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}>
                    <option value="Oziq-ovqat">Oziq-ovqat</option>
                    <option value="Kommunal">Kommunal</option>
                    <option value="Maosh">Maosh</option>
                    <option value="O‘quv qurollari">O‘quv qurollari</option>
                    <option value="Ta’mirlash">Ta’mirlash</option>
                    <option value="Boshqa">Boshqa</option>
                  </select>
                </div>
                <div>
                  <label className="form-label">{t.common.amount}</label>
                  <input type="number" required className="input" value={form.amount} onChange={(e) => setForm((p) => ({ ...p, amount: e.target.value }))} />
                </div>
              </div>
              <div className="grid-2" style={{ gap: 10 }}>
                <div>
                  <label className="form-label">{t.common.date}</label>
                  <input type="date" className="input" value={form.date} onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))} />
                </div>
                <div>
                  <label className="form-label">{t.common.note}</label>
                  <input className="input" value={form.note} onChange={(e) => setForm((p) => ({ ...p, note: e.target.value }))} />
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

