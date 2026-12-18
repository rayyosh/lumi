import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Users, Trash2, Edit3, Eye, X } from 'lucide-react';
import { useLumi } from '../../context/useLumi';
import { ChildAvatar } from '../../components/Controls';

export function GroupsPage() {
  const { t, store, addGroup, updateGroup, deleteGroup, notify } = useLumi();
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [viewGroup, setViewGroup] = useState(null);
  const [form, setForm] = useState({
    name: '',
    ageRange: '3–4 yosh',
    room: '103-xona',
    teacherId: store.staff[0]?.id || '',
    capacity: 14,
    color: 'sky',
  });

  const teacherName = (id) => store.staff.find((s) => s.id === id)?.fullName || '—';
  const groupChildren = (grpId) => store.children.filter((c) => c.groupId === grpId);

  const openAdd = () => {
    setEditingId(null);
    setForm({ name: '', ageRange: '3–4 yosh', room: '103-xona', teacherId: store.staff[0]?.id || '', capacity: 14, color: 'sky' });
    setShowForm(true);
  };

  const openEdit = (grp) => {
    setEditingId(grp.id);
    setForm({
      name: grp.name,
      ageRange: grp.ageRange,
      room: grp.room,
      teacherId: grp.teacherId,
      capacity: grp.capacity,
      color: grp.color || 'sky',
    });
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim()) return;
    if (editingId) {
      updateGroup(editingId, { ...form, capacity: Number(form.capacity) || 14 });
      notify(`${form.name} — ${t.common.save}`);
    } else {
      addGroup(form);
      notify(`${form.name} — ${t.common.add}`);
    }
    setShowForm(false);
  };

  return (
    <div className="animate-fade-up">
      <div className="admin-page-head">
        <h1 style={{ fontSize: '1.8rem' }}>{t.admin.groups.title}</h1>
        <button type="button" className="btn btn-primary" onClick={openAdd}>
          <Plus size={18} />
          {t.admin.groups.addGroup}
        </button>
      </div>

      <div className="grid-2">
        {store.groups.map((grp) => {
          const kids = groupChildren(grp.id);
          const pct = Math.min(100, Math.round((kids.length / Math.max(1, grp.capacity)) * 100));
          return (
            <div key={grp.id} className="lumi-card lumi-card-hover" style={{ padding: 24 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
                <div>
                  <span className="badge badge-sky">{grp.ageRange}</span>
                  <h2 style={{ fontSize: '1.4rem', marginTop: 10 }}>{grp.name}</h2>
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => setViewGroup(grp)} title={t.common.view}>
                    <Eye size={15} />
                  </button>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => openEdit(grp)} title={t.common.edit}>
                    <Edit3 size={15} />
                  </button>
                  <button
                    type="button"
                    className="btn btn-danger btn-sm"
                    onClick={() => {
                      deleteGroup(grp.id);
                      notify(t.common.delete);
                    }}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>

              <div style={{ display: 'grid', gap: 8, fontSize: '0.92rem', color: 'var(--text-secondary)', marginBottom: 14 }}>
                <div><strong>{t.admin.groups.room}:</strong> {grp.room}</div>
                <div><strong>{t.admin.groups.teacher}:</strong> {teacherName(grp.teacherId)}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Users size={16} color="var(--sky-500)" />
                  <span>{t.admin.groups.enrolled}: <strong>{kids.length} / {grp.capacity}</strong></span>
                </div>
              </div>

              {/* Stacked mini child avatars */}
              {kids.length > 0 && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 14, flexWrap: 'wrap' }}>
                  {kids.slice(0, 6).map((kid) => (
                    <ChildAvatar key={kid.id} src={kid.photo} name={kid.fullName} size={34} />
                  ))}
                  {kids.length > 6 && (
                    <span className="badge badge-sky">+{kids.length - 6}</span>
                  )}
                </div>
              )}

              <div style={{ height: 10, borderRadius: 999, background: 'var(--bg-surface-soft)', overflow: 'hidden' }}>
                <div
                  style={{
                    width: `${pct}%`,
                    height: '100%',
                    background: 'var(--sky-400)',
                    borderRadius: 999,
                    transition: 'width 0.4s ease',
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Add / Edit Group Modal */}
      {showForm && (
        <div className="modal-backdrop" onClick={() => setShowForm(false)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3>{editingId ? t.common.edit : t.admin.groups.addGroup}</h3>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShowForm(false)}><X size={16} /></button>
            </div>
            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12 }}>
              <div>
                <label className="form-label">{t.admin.groups.name} *</label>
                <input required className="input" value={form.name} onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))} />
              </div>
              <div className="grid-2" style={{ gap: 10 }}>
                <div>
                  <label className="form-label">{t.admin.groups.ageRange}</label>
                  <input className="input" value={form.ageRange} onChange={(e) => setForm((p) => ({ ...p, ageRange: e.target.value }))} />
                </div>
                <div>
                  <label className="form-label">{t.admin.groups.room}</label>
                  <input className="input" value={form.room} onChange={(e) => setForm((p) => ({ ...p, room: e.target.value }))} />
                </div>
              </div>
              <div className="grid-2" style={{ gap: 10 }}>
                <div>
                  <label className="form-label">{t.admin.groups.teacher}</label>
                  <select className="select" value={form.teacherId} onChange={(e) => setForm((p) => ({ ...p, teacherId: e.target.value }))}>
                    {store.staff.map((s) => (
                      <option key={s.id} value={s.id}>{s.fullName}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="form-label">{t.admin.groups.capacity}</label>
                  <input type="number" className="input" value={form.capacity} onChange={(e) => setForm((p) => ({ ...p, capacity: e.target.value }))} />
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 6 }}>
                <button type="button" className="btn btn-ghost" onClick={() => setShowForm(false)}>{t.common.cancel}</button>
                <button type="submit" className="btn btn-primary">{t.common.save}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Group Children Modal */}
      {viewGroup && (
        <div className="modal-backdrop" onClick={() => setViewGroup(null)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div>
                <h3>{viewGroup.name} ({viewGroup.ageRange})</h3>
                <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                  {viewGroup.room} • {teacherName(viewGroup.teacherId)}
                </div>
              </div>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setViewGroup(null)}><X size={16} /></button>
            </div>
            <div style={{ display: 'grid', gap: 10 }}>
              {groupChildren(viewGroup.id).length === 0 && (
                <p style={{ color: 'var(--text-muted)', margin: 0 }}>{t.common.noData}</p>
              )}
              {groupChildren(viewGroup.id).map((kid) => (
                <Link
                  key={kid.id}
                  to={`/admin/children/${kid.id}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 14px',
                    borderRadius: 14,
                    background: 'var(--bg-surface-soft)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <ChildAvatar src={kid.photo} name={kid.fullName} size={42} />
                    <div>
                      <div style={{ fontWeight: 700 }}>{kid.fullName}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{kid.parentName} • {kid.parentPhone}</div>
                    </div>
                  </div>
                  <span className="badge badge-sky">{kid.age} yosh</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
