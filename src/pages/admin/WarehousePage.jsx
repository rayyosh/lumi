import { useState } from 'react';
import { Plus, Minus, Trash2, X } from 'lucide-react';
import { useLumi } from '../../context/useLumi';

export function WarehousePage() {
  const { t, store, addWarehouseItem, adjustWarehouseQty, deleteWarehouseItem, notify } = useLumi();
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({
    name: '',
    category: 'Oziq-ovqat',
    quantity: 10,
    unit: 'kg',
    minStock: 5,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    addWarehouseItem(form);
    notify(t.common.save);
    setShowAdd(false);
    setForm({ name: '', category: 'Oziq-ovqat', quantity: 10, unit: 'kg', minStock: 5 });
  };

  return (
    <div className="animate-fade-up">
      <div className="admin-page-head">
        <h1 style={{ fontSize: '1.8rem' }}>{t.admin.warehouse.title}</h1>
        <button type="button" className="btn btn-primary" onClick={() => setShowAdd(true)}>
          <Plus size={18} />
          {t.admin.warehouse.addItem}
        </button>
      </div>

      <div className="lumi-card" style={{ padding: 8 }}>
        <div className="table-wrap">
          <table className="lumi-table">
            <thead>
              <tr>
                <th>{t.admin.warehouse.itemName}</th>
                <th>{t.admin.warehouse.category}</th>
                <th>{t.admin.warehouse.quantity}</th>
                <th>{t.admin.warehouse.minStock}</th>
                <th>{t.common.status}</th>
                <th>{t.common.actions}</th>
              </tr>
            </thead>
            <tbody>
              {store.warehouse.map((w) => {
                const statusBadge =
                  w.quantity === 0
                    ? { cls: 'badge-coral', label: t.admin.warehouse.empty }
                    : w.quantity <= w.minStock
                      ? { cls: 'badge-sun', label: t.admin.warehouse.low }
                      : { cls: 'badge-mint', label: t.admin.warehouse.sufficient };
                return (
                  <tr key={w.id}>
                    <td style={{ fontWeight: 700 }}>{w.name}</td>
                    <td><span className="badge badge-sky">{w.category}</span></td>
                    <td style={{ fontWeight: 800 }}>
                      {w.quantity} {w.unit}
                    </td>
                    <td>{w.minStock} {w.unit}</td>
                    <td><span className={`badge ${statusBadge.cls}`}>{statusBadge.label}</span></td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button type="button" className="btn btn-ghost btn-sm" onClick={() => adjustWarehouseQty(w.id, -1)}>
                          <Minus size={14} />
                        </button>
                        <button type="button" className="btn btn-mint btn-sm" onClick={() => adjustWarehouseQty(w.id, 1)}>
                          <Plus size={14} />
                        </button>
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => {
                            deleteWarehouseItem(w.id);
                            notify(t.common.delete);
                          }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {showAdd && (
        <div className="modal-backdrop" onClick={() => setShowAdd(false)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3>{t.admin.warehouse.addItem}</h3>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShowAdd(false)}><X size={16} /></button>
            </div>
            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12 }}>
              <div>
                <label className="form-label">{t.admin.warehouse.itemName} *</label>
                <input required className="input" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} />
              </div>
              <div className="grid-2" style={{ gap: 10 }}>
                <div>
                  <label className="form-label">{t.admin.warehouse.category}</label>
                  <select className="select" value={form.category} onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}>
                    <option value="Oziq-ovqat">Oziq-ovqat</option>
                    <option value="Gigiyena">Gigiyena</option>
                    <option value="Kantselyariya">Kantselyariya</option>
                    <option value="O‘yinchoqlar">O‘yinchoqlar</option>
                  </select>
                </div>
                <div>
                  <label className="form-label">{t.admin.warehouse.unit}</label>
                  <input className="input" value={form.unit} onChange={(e) => setForm((p) => ({ ...p, unit: e.target.value }))} />
                </div>
              </div>
              <div className="grid-2" style={{ gap: 10 }}>
                <div>
                  <label className="form-label">{t.admin.warehouse.quantity}</label>
                  <input type="number" className="input" value={form.quantity} onChange={(e) => setForm((p) => ({ ...p, quantity: e.target.value }))} />
                </div>
                <div>
                  <label className="form-label">{t.admin.warehouse.minStock}</label>
                  <input type="number" className="input" value={form.minStock} onChange={(e) => setForm((p) => ({ ...p, minStock: e.target.value }))} />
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

