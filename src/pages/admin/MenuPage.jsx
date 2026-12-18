import { useState } from 'react';
import { UtensilsCrossed, Edit3, X } from 'lucide-react';
import { useLumi } from '../../context/useLumi';

export function MenuPage() {
  const { t, lang, store, updateMenuDay, notify } = useLumi();
  const [editing, setEditing] = useState(null);

  const handleSave = (e) => {
    e.preventDefault();
    if (!editing) return;
    updateMenuDay(editing.id, {
      breakfast: editing.breakfast,
      snack: editing.snack,
      lunch: editing.lunch,
      afternoon: editing.afternoon,
      dinner: editing.dinner,
      calories: Number(editing.calories) || 1600,
    });
    notify(t.common.save);
    setEditing(null);
  };

  return (
    <div className="animate-fade-up">
      <div className="admin-page-head">
        <h1 style={{ fontSize: '1.8rem' }}>{t.admin.foodMenu.title}</h1>
        <span className="badge badge-mint">
          <UtensilsCrossed size={14} />
          5x / kun
        </span>
      </div>

      <div className="grid-2">
        {store.menu.map((day) => (
          <div key={day.id} className="lumi-card" style={{ padding: 22 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <div>
                <h2 style={{ fontSize: '1.25rem' }}>{day.day?.[lang] || day.day?.uz}</h2>
                <span className="badge badge-sun" style={{ marginTop: 6 }}>{day.calories} kcal</span>
              </div>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setEditing({ ...day })}>
                <Edit3 size={15} />
                {t.common.edit}
              </button>
            </div>

            <div style={{ display: 'grid', gap: 10, fontSize: '0.9rem' }}>
              {[
                [t.admin.foodMenu.breakfast, day.breakfast],
                [t.admin.foodMenu.snack, day.snack],
                [t.admin.foodMenu.lunch, day.lunch],
                [t.admin.foodMenu.afternoon, day.afternoon],
                [t.admin.foodMenu.dinner, day.dinner],
              ].map(([label, val]) => (
                <div key={label} style={{ padding: '8px 12px', borderRadius: 12, background: 'var(--bg-surface-soft)' }}>
                  <span style={{ fontWeight: 800, color: 'var(--sky-600)' }}>{label}: </span>
                  <span style={{ color: 'var(--text-secondary)' }}>{val}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="modal-backdrop" onClick={() => setEditing(null)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3>{editing.day?.[lang] || editing.day?.uz}</h3>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setEditing(null)}><X size={16} /></button>
            </div>
            <form onSubmit={handleSave} style={{ display: 'grid', gap: 12 }}>
              <div>
                <label className="form-label">{t.admin.foodMenu.breakfast}</label>
                <input className="input" value={editing.breakfast} onChange={(e) => setEditing((p) => ({ ...p, breakfast: e.target.value }))} />
              </div>
              <div>
                <label className="form-label">{t.admin.foodMenu.snack}</label>
                <input className="input" value={editing.snack} onChange={(e) => setEditing((p) => ({ ...p, snack: e.target.value }))} />
              </div>
              <div>
                <label className="form-label">{t.admin.foodMenu.lunch}</label>
                <input className="input" value={editing.lunch} onChange={(e) => setEditing((p) => ({ ...p, lunch: e.target.value }))} />
              </div>
              <div>
                <label className="form-label">{t.admin.foodMenu.afternoon}</label>
                <input className="input" value={editing.afternoon} onChange={(e) => setEditing((p) => ({ ...p, afternoon: e.target.value }))} />
              </div>
              <div>
                <label className="form-label">{t.admin.foodMenu.dinner}</label>
                <input className="input" value={editing.dinner} onChange={(e) => setEditing((p) => ({ ...p, dinner: e.target.value }))} />
              </div>
              <div>
                <label className="form-label">{t.admin.foodMenu.calories}</label>
                <input type="number" className="input" value={editing.calories} onChange={(e) => setEditing((p) => ({ ...p, calories: e.target.value }))} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 6 }}>
                <button type="button" className="btn btn-ghost" onClick={() => setEditing(null)}>{t.common.cancel}</button>
                <button type="submit" className="btn btn-primary">{t.common.save}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

