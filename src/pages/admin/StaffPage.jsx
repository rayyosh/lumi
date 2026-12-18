import { useState } from 'react';
import { Plus, Trash2, Phone, Award, X } from 'lucide-react';
import { useLumi } from '../../context/useLumi';
import { StaffMonogram } from '../../components/Controls';

export function StaffPage() {
  const { t, lang, store, addStaffMember, deleteStaffMember, notify } = useLumi();
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({
    fullName: '',
    role: 'Tarbiyachi-pedagog',
    experience: 3,
    groupId: '',
    phone: '+998 90 ',
    salary: 4500000,
    bio: '',
  });

  const groupName = (id) => store.groups.find((g) => g.id === id)?.name || '—';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.fullName.trim()) return;
    addStaffMember(form);
    notify(t.common.save);
    setShowAdd(false);
    setForm({ fullName: '', role: 'Tarbiyachi-pedagog', experience: 3, groupId: '', phone: '+998 90 ', salary: 4500000, bio: '' });
  };

  return (
    <div className="animate-fade-up">
      <div className="admin-page-head">
        <div>
          <h1 style={{ fontSize: '1.8rem' }}>{t.admin.staff.title}</h1>
          <p style={{ color: 'var(--text-secondary)', margin: '4px 0 0' }}>{t.admin.staff.sub}</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => setShowAdd(true)}>
          <Plus size={18} />
          {t.admin.staff.addStaff}
        </button>
      </div>

      {/* Staff list renders NO photos — only pastel monogram initials */}
      <div className="grid-3">
        {store.staff.map((member) => (
          <div key={member.id} className="lumi-card lumi-card-hover" style={{ padding: 22, display: 'grid', gap: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <StaffMonogram name={member.fullName} accent={member.accent} size={52} />
                <div>
                  <h3 style={{ fontSize: '1.08rem' }}>{member.fullName}</h3>
                  <div style={{ fontSize: '0.84rem', color: 'var(--sky-600)', fontWeight: 700 }}>
                    {member.role?.[lang] || member.role?.uz}
                  </div>
                </div>
              </div>
              <button
                type="button"
                className="btn btn-danger btn-sm"
                onClick={() => {
                  deleteStaffMember(member.id);
                  notify(t.common.delete);
                }}
              >
                <Trash2 size={14} />
              </button>
            </div>

            <div style={{ display: 'grid', gap: 6, fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Phone size={14} color="var(--mint-500)" />
                <span>{member.phone}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <Award size={14} color="var(--sun-500)" />
                <span>{t.admin.staff.experience}: {member.experience}</span>
              </div>
              <div><strong>{t.common.group}:</strong> {groupName(member.groupId)}</div>
              <div><strong>{t.admin.staff.salary}:</strong> {Number(member.salary).toLocaleString()} {t.common.sum}</div>
            </div>
          </div>
        ))}
      </div>

      {showAdd && (
        <div className="modal-backdrop" onClick={() => setShowAdd(false)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3>{t.admin.staff.addStaff}</h3>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShowAdd(false)}><X size={16} /></button>
            </div>
            <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12 }}>
              <div>
                <label className="form-label">{t.admin.children.fullName} *</label>
                <input required className="input" value={form.fullName} onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))} />
              </div>
              <div className="grid-2" style={{ gap: 10 }}>
                <div>
                  <label className="form-label">{t.admin.staff.role}</label>
                  <input className="input" value={form.role} onChange={(e) => setForm((p) => ({ ...p, role: e.target.value }))} />
                </div>
                <div>
                  <label className="form-label">{t.admin.staff.experience}</label>
                  <input type="number" className="input" value={form.experience} onChange={(e) => setForm((p) => ({ ...p, experience: e.target.value }))} />
                </div>
              </div>
              <div className="grid-2" style={{ gap: 10 }}>
                <div>
                  <label className="form-label">{t.common.phone}</label>
                  <input className="input" value={form.phone} onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))} />
                </div>
                <div>
                  <label className="form-label">{t.admin.staff.salary}</label>
                  <input type="number" className="input" value={form.salary} onChange={(e) => setForm((p) => ({ ...p, salary: e.target.value }))} />
                </div>
              </div>
              <div>
                <label className="form-label">{t.common.group}</label>
                <select className="select" value={form.groupId} onChange={(e) => setForm((p) => ({ ...p, groupId: e.target.value }))}>
                  <option value="">—</option>
                  {store.groups.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
                </select>
              </div>
              <div>
                <label className="form-label">{t.common.note}</label>
                <textarea rows={2} className="textarea" value={form.bio} onChange={(e) => setForm((p) => ({ ...p, bio: e.target.value }))} />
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

