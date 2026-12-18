import { useState } from 'react';
import { Plus, Trash2, Clock, X } from 'lucide-react';
import { useLumi } from '../../context/useLumi';

export function ActivitiesPage() {
  const { t, store, addActivity, deleteActivity, notify } = useLumi();
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({
    subject: '',
    day: 'Dushanba / Chorshanba',
    time: '10:00 – 10:45',
    groupId: store.groups[0]?.id || 'grp-1',
    teacherId: store.staff[0]?.id || 'stf-1',
    room: '101-xona',
  });

  const groupName = (id) => store.groups.find((g) => g.id === id)?.name || '-';
  const teacherName = (id) => store.staff.find((s) => s.id === id)?.fullName || '-';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.subject.trim()) return;
    addActivity(form);
    notify(t.common.save);
    setShowAdd(false);
    setForm({ subject: '', day: 'Dushanba / Chorshanba', time: '10:00 – 10:45', groupId: store.groups[0]?.id || '', teacherId: store.staff[0]?.id || '', room: '' });
  };

  return (
    <div className="animate-fade-up">
      <div className="admin-page-head">
        <h1 style={{ fontSize: '1.8rem' }}>{t.admin.activities.title}</h1>
        <button type="button" className="btn btn-primary" onClick={() => setShowAdd(true)}>
          <Plus size={18} />
          {t.admin.activities.addActivity}
        </button>
      </div>

      <div className="grid-3">
        {store.activities.map((act) => (
          <div key={act.id} className="lumi-card lumi-card-hover" style={{ padding: 22 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <span className="badge badge-sky">{groupName(act.groupId)}</span>
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={() => {
                  deleteActivity(act.id);
                  notify(t.common.delete);
                }}
              >
                <Trash2 size={14} />
              </button>
            </div>
            <h3 style={{ fontSize: '1.15rem', marginBottom: 10 }}>{act.subject}</h3>
            <div style={{ display: 'grid', gap: 6, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Clock size={14} color="var(--sky-500)" />
                <span>{act.day} • <strong>{act.time}</strong></span>
              </div>
              <div><strong>{t.admin.groups.teacher}:</strong> {teacherName(act.teacherId)}</div>
              <div><strong>{t.admin.activities.room}:</strong> {act.room}</div>
            </div>
          </div>
        ))}
      </div>

      {showAdd && (
        <div className="modal-backdrop" onClick={() => setShowAdd(false)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3>{t.admin.activities.addActivity}</h3>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShowAdd(false)}><X size={16} /></button>
            </div>
            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12 }}>
              <div>
                <label className="form-label">{t.admin.activities.subject} *</label>
                <input required className="input" value={form.subject} onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))} />
              </div>
              <div className="grid-2" style={{ gap: 10 }}>
                <div>
                  <label className="form-label">{t.admin.activities.day}</label>
                  <input className="input" value={form.day} onChange={(e) => setForm((p) => ({ ...p, day: e.target.value }))} />
                </div>
                <div>
                  <label className="form-label">{t.admin.activities.time}</label>
                  <input className="input" value={form.time} onChange={(e) => setForm((p) => ({ ...p, time: e.target.value }))} />
                </div>
              </div>
              <div className="grid-3" style={{ gap: 10 }}>
                <div>
                  <label className="form-label">{t.common.group}</label>
                  <select className="select" value={form.groupId} onChange={(e) => setForm((p) => ({ ...p, groupId: e.target.value }))}>
                    {store.groups.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="form-label">{t.admin.groups.teacher}</label>
                  <select className="select" value={form.teacherId} onChange={(e) => setForm((p) => ({ ...p, teacherId: e.target.value }))}>
                    {store.staff.map((s) => <option key={s.id} value={s.id}>{s.fullName}</option>)}
                  </select>
                </div>
                <div>
                  <label className="form-label">{t.admin.activities.room}</label>
                  <input className="input" value={form.room} onChange={(e) => setForm((p) => ({ ...p, room: e.target.value }))} />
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

