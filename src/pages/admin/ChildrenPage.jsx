import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Eye, ExternalLink, Trash2, Edit3, Download, Upload, FolderPlus, X } from 'lucide-react';
import { useLumi } from '../../context/useLumi';
import { ChildAvatar } from '../../components/Controls';
import { exportRowsToCsv } from '../../utils/exportCsv';
import { readAndCompressImage } from '../../utils/imageUpload';

const PRESET_CHILD_PHOTOS = [
  '/images/children/boy-1.jpg',
  '/images/children/girl-1.jpg',
  '/images/children/boy-2.jpg',
  '/images/children/girl-2.jpg',
];

const EMPTY_FORM = (defaultGroup) => ({
  fullName: '',
  photo: PRESET_CHILD_PHOTOS[0],
  age: 4,
  birthDate: '2022-05-10',
  groupId: defaultGroup || 'grp-1',
  parentName: '',
  parentPhone: '',
  address: '',
  allergies: 'Yo‘q',
  monthlyFee: 3200000,
  paidAmount: 0,
  notes: '',
});

export function ChildrenPage() {
  const { t, store, addChild, updateChild, deleteChild, addGroup, notify } = useLumi();
  const [query, setQuery] = useState('');
  const [groupFilter, setGroupFilter] = useState('all');
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [showGroupModal, setShowGroupModal] = useState(false);
  const [quickChild, setQuickChild] = useState(null);
  const fileInputRef = useRef(null);

  const [form, setForm] = useState(() => EMPTY_FORM(store.groups[0]?.id));
  const [groupForm, setGroupForm] = useState({
    name: '',
    ageRange: '3–4 yosh',
    room: '103-xona',
    teacherId: store.staff[0]?.id || '',
    capacity: 14,
    color: 'sky',
  });

  const groupName = (id) => store.groups.find((g) => g.id === id)?.name || '-';

  const filtered = store.children.filter((c) => {
    const matchesQuery =
      c.fullName.toLowerCase().includes(query.toLowerCase()) ||
      c.parentName.toLowerCase().includes(query.toLowerCase());
    const matchesGroup = groupFilter === 'all' || c.groupId === groupFilter;
    return matchesQuery && matchesGroup;
  });

  const openAdd = () => {
    setEditingId(null);
    setForm(EMPTY_FORM(store.groups[0]?.id));
    setShowForm(true);
  };

  const openEdit = (child) => {
    setEditingId(child.id);
    setForm({ ...child, photo: child.photo || '' });
    setShowForm(true);
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readAndCompressImage(file, 360);
      setForm((p) => ({ ...p, photo: dataUrl }));
      notify(t.admin.children.uploadPhoto);
    } catch {
      notify('Rasmni yuklab bo‘lmadi', 'error');
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.fullName.trim()) return;
    if (editingId) {
      updateChild(editingId, {
        ...form,
        age: Number(form.age) || 3,
        monthlyFee: Number(form.monthlyFee) || 3200000,
      });
      notify(`${form.fullName} — ${t.common.save}`);
    } else {
      addChild(form);
      notify(`${form.fullName} — ${t.common.add}`);
    }
    setShowForm(false);
  };

  const handleCreateGroup = (e) => {
    e.preventDefault();
    if (!groupForm.name.trim()) return;
    const created = addGroup(groupForm);
    setForm((p) => ({ ...p, groupId: created.id }));
    notify(`${groupForm.name} — ${t.common.add}`);
    setShowGroupModal(false);
    setGroupForm({
      name: '',
      ageRange: '3–4 yosh',
      room: '103-xona',
      teacherId: store.staff[0]?.id || '',
      capacity: 14,
      color: 'sky',
    });
  };

  const handleExport = () => {
    exportRowsToCsv(
      'lumi-children.csv',
      ['F.I.Sh', 'Yosh', 'Guruh', 'Ota-ona', 'Telefon', 'Oylik tolov', 'Tolangan', 'Qarz'],
      filtered.map((c) => [
        c.fullName,
        c.age,
        groupName(c.groupId),
        c.parentName,
        c.parentPhone,
        c.monthlyFee,
        c.paidAmount,
        Math.max(0, Number(c.monthlyFee) - Number(c.paidAmount)),
      ]),
    );
    notify(t.common.exportCsv);
  };

  return (
    <div className="animate-fade-up">
      <div className="admin-page-head">
        <div>
          <h1 style={{ fontSize: '1.8rem' }}>{t.admin.children.title}</h1>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-ghost" onClick={handleExport}>
            <Download size={16} />
            {t.common.exportCsv}
          </button>
          <button type="button" className="btn btn-ghost" onClick={() => setShowGroupModal(true)}>
            <FolderPlus size={16} />
            {t.admin.groups.addGroup}
          </button>
          <button type="button" className="btn btn-primary" onClick={openAdd}>
            <Plus size={18} />
            {t.admin.children.addChild}
          </button>
        </div>
      </div>

      <div className="lumi-card" style={{ padding: 16, marginBottom: 20, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ position: 'relative', flex: '1 1 240px' }}>
          <Search size={16} style={{ position: 'absolute', left: 13, top: 14, color: 'var(--text-muted)' }} />
          <input
            className="input"
            style={{ paddingLeft: 38 }}
            placeholder={t.common.search}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <select
          className="select"
          style={{ width: 'auto', minWidth: 180 }}
          value={groupFilter}
          onChange={(e) => setGroupFilter(e.target.value)}
        >
          <option value="all">{t.common.all}</option>
          {store.groups.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>
      </div>

      <div className="lumi-card" style={{ padding: 8 }}>
        <div className="table-wrap">
          <table className="lumi-table">
            <thead>
              <tr>
                <th>{t.admin.children.fullName}</th>
                <th>{t.common.group}</th>
                <th>{t.admin.children.parent}</th>
                <th>{t.admin.children.monthlyFee}</th>
                <th>{t.admin.children.debt}</th>
                <th>{t.common.actions}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((child) => {
                const debt = Math.max(0, Number(child.monthlyFee) - Number(child.paidAmount));
                return (
                  <tr key={child.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <ChildAvatar src={child.photo} name={child.fullName} size={44} />
                        <div>
                          <div style={{ fontWeight: 700 }}>{child.fullName}</div>
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                            {child.age} yosh • {child.birthDate}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="badge badge-sky">{groupName(child.groupId)}</span>
                    </td>
                    <td>
                      <div>{child.parentName}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{child.parentPhone}</div>
                    </td>
                    <td>{Number(child.monthlyFee).toLocaleString()}</td>
                    <td>
                      {debt > 0 ? (
                        <span className="badge badge-coral">{debt.toLocaleString()}</span>
                      ) : (
                        <span className="badge badge-mint">0</span>
                      )}
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          title={t.admin.children.quickModal}
                          onClick={() => setQuickChild(child)}
                        >
                          <Eye size={15} />
                        </button>
                        <button
                          type="button"
                          className="btn btn-ghost btn-sm"
                          title={t.common.edit}
                          onClick={() => openEdit(child)}
                        >
                          <Edit3 size={15} />
                        </button>
                        <Link
                          to={`/admin/children/${child.id}`}
                          className="btn btn-primary btn-sm"
                          title={t.admin.children.detailsPage}
                        >
                          <ExternalLink size={15} />
                        </Link>
                        <button
                          type="button"
                          className="btn btn-danger btn-sm"
                          onClick={() => {
                            deleteChild(child.id);
                            notify(t.common.delete);
                          }}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: 30 }}>
                    {t.common.noData}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick View Modal with Aesthetic Photo */}
      {quickChild && (
        <div className="modal-backdrop" onClick={() => setQuickChild(null)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <ChildAvatar src={quickChild.photo} name={quickChild.fullName} size={68} />
                <div>
                  <h2 style={{ fontSize: '1.35rem' }}>{quickChild.fullName}</h2>
                  <span className="badge badge-sky" style={{ marginTop: 4 }}>{groupName(quickChild.groupId)}</span>
                </div>
              </div>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setQuickChild(null)}>
                <X size={16} />
              </button>
            </div>
            <div className="grid-2" style={{ gap: 14, marginBottom: 18 }}>
              <div style={{ padding: 14, borderRadius: 14, background: 'var(--bg-surface-soft)' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{t.admin.children.birthDate}</div>
                <div style={{ fontWeight: 700 }}>{quickChild.birthDate} ({quickChild.age} yosh)</div>
              </div>
              <div style={{ padding: 14, borderRadius: 14, background: 'var(--bg-surface-soft)' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{t.admin.children.allergies}</div>
                <div style={{ fontWeight: 700 }}>{quickChild.allergies || '—'}</div>
              </div>
              <div style={{ padding: 14, borderRadius: 14, background: 'var(--bg-surface-soft)' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{t.admin.children.parent}</div>
                <div style={{ fontWeight: 700 }}>{quickChild.parentName}</div>
                <div style={{ fontSize: '0.84rem' }}>{quickChild.parentPhone}</div>
              </div>
              <div style={{ padding: 14, borderRadius: 14, background: 'var(--bg-surface-soft)' }}>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{t.admin.children.monthlyFee}</div>
                <div style={{ fontWeight: 700 }}>{Number(quickChild.monthlyFee).toLocaleString()} {t.common.sum}</div>
              </div>
            </div>
            <div style={{ padding: 14, borderRadius: 14, background: 'var(--bg-cream)', marginBottom: 18 }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{t.common.address} / {t.common.note}</div>
              <div style={{ fontWeight: 600 }}>{quickChild.address}</div>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: 4 }}>{quickChild.notes}</div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <Link to={`/admin/children/${quickChild.id}`} className="btn btn-primary">
                <ExternalLink size={16} />
                {t.admin.children.detailsPage}
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Child Modal with Photo Upload + Presets + Quick New Group */}
      {showForm && (
        <div className="modal-backdrop" onClick={() => setShowForm(false)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
              <h2 style={{ fontSize: '1.3rem' }}>{editingId ? t.common.edit : t.admin.children.addChild}</h2>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShowForm(false)}>
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleSave} style={{ display: 'grid', gap: 12 }}>
              {/* Child Photo Picker */}
              <div
                style={{
                  padding: 14,
                  borderRadius: 16,
                  background: 'var(--bg-surface-soft)',
                  border: '1px solid var(--border-color)',
                  display: 'grid',
                  gap: 12,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                  <ChildAvatar src={form.photo} name={form.fullName || 'Lumi'} size={66} />
                  <div style={{ flex: 1, minWidth: 180 }}>
                    <div className="form-label" style={{ marginBottom: 6 }}>{t.admin.children.photoLabel}</div>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        style={{ display: 'none' }}
                        onChange={handlePhotoUpload}
                      />
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <Upload size={14} />
                        {t.admin.children.uploadPhoto}
                      </button>
                      <input
                        className="input"
                        style={{ flex: 1, minWidth: 160, padding: '7px 11px', fontSize: '0.84rem' }}
                        placeholder={t.admin.children.photoUrlPlaceholder}
                        value={form.photo.startsWith('data:') ? '' : form.photo}
                        onChange={(e) => setForm((p) => ({ ...p, photo: e.target.value }))}
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: 6 }}>
                    {t.admin.children.presetAvatars}:
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {PRESET_CHILD_PHOTOS.map((preset) => {
                      const active = form.photo === preset;
                      return (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setForm((p) => ({ ...p, photo: preset }))}
                          style={{
                            padding: 2,
                            borderRadius: 16,
                            border: active ? '2px solid var(--sky-500)' : '2px solid transparent',
                            background: 'transparent',
                            cursor: 'pointer',
                          }}
                        >
                          <ChildAvatar src={preset} name="Lumi" size={44} />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div>
                <label className="form-label">{t.admin.children.fullName} *</label>
                <input required className="input" value={form.fullName} onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))} />
              </div>

              <div className="grid-3" style={{ gap: 10 }}>
                <div>
                  <label className="form-label">{t.admin.children.age}</label>
                  <input type="number" min="1" max="7" className="input" value={form.age} onChange={(e) => setForm((p) => ({ ...p, age: e.target.value }))} />
                </div>
                <div>
                  <label className="form-label">{t.admin.children.birthDate}</label>
                  <input type="date" className="input" value={form.birthDate} onChange={(e) => setForm((p) => ({ ...p, birthDate: e.target.value }))} />
                </div>
                <div>
                  <label className="form-label">{t.common.group}</label>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <select className="select" value={form.groupId} onChange={(e) => setForm((p) => ({ ...p, groupId: e.target.value }))}>
                      {store.groups.map((g) => (
                        <option key={g.id} value={g.id}>{g.name}</option>
                      ))}
                    </select>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      title={t.admin.groups.addGroup}
                      onClick={() => setShowGroupModal(true)}
                      style={{ paddingInline: 10, borderRadius: 12 }}
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid-2" style={{ gap: 10 }}>
                <div>
                  <label className="form-label">{t.admin.children.parent}</label>
                  <input className="input" value={form.parentName} onChange={(e) => setForm((p) => ({ ...p, parentName: e.target.value }))} />
                </div>
                <div>
                  <label className="form-label">{t.admin.children.parentPhone}</label>
                  <input className="input" value={form.parentPhone} onChange={(e) => setForm((p) => ({ ...p, parentPhone: e.target.value }))} />
                </div>
              </div>

              <div className="grid-2" style={{ gap: 10 }}>
                <div>
                  <label className="form-label">{t.admin.children.monthlyFee}</label>
                  <input type="number" className="input" value={form.monthlyFee} onChange={(e) => setForm((p) => ({ ...p, monthlyFee: e.target.value }))} />
                </div>
                <div>
                  <label className="form-label">{t.admin.children.allergies}</label>
                  <input className="input" value={form.allergies} onChange={(e) => setForm((p) => ({ ...p, allergies: e.target.value }))} />
                </div>
              </div>

              <div>
                <label className="form-label">{t.common.address}</label>
                <input className="input" value={form.address} onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))} />
              </div>

              <div>
                <label className="form-label">{t.common.note}</label>
                <textarea rows={2} className="textarea" value={form.notes} onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))} />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 6 }}>
                <button type="button" className="btn btn-ghost" onClick={() => setShowForm(false)}>{t.common.cancel}</button>
                <button type="submit" className="btn btn-primary">{t.common.save}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Quick Create Group Modal (can be opened directly from ChildrenPage or inside Child modal) */}
      {showGroupModal && (
        <div className="modal-backdrop" style={{ zIndex: 1100 }} onClick={() => setShowGroupModal(false)}>
          <div className="modal-panel" style={{ width: 'min(480px, 100%)' }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h3>{t.admin.groups.addGroup}</h3>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShowGroupModal(false)}>
                <X size={16} />
              </button>
            </div>
            <form onSubmit={handleCreateGroup} style={{ display: 'grid', gap: 12 }}>
              <div>
                <label className="form-label">{t.admin.groups.name} *</label>
                <input required className="input" placeholder="Masalan: Lobar / Yulduzcha" value={groupForm.name} onChange={(e) => setGroupForm((p) => ({ ...p, name: e.target.value }))} />
              </div>
              <div className="grid-2" style={{ gap: 10 }}>
                <div>
                  <label className="form-label">{t.admin.groups.ageRange}</label>
                  <input className="input" value={groupForm.ageRange} onChange={(e) => setGroupForm((p) => ({ ...p, ageRange: e.target.value }))} />
                </div>
                <div>
                  <label className="form-label">{t.admin.groups.room}</label>
                  <input className="input" value={groupForm.room} onChange={(e) => setGroupForm((p) => ({ ...p, room: e.target.value }))} />
                </div>
              </div>
              <div className="grid-2" style={{ gap: 10 }}>
                <div>
                  <label className="form-label">{t.admin.groups.teacher}</label>
                  <select className="select" value={groupForm.teacherId} onChange={(e) => setGroupForm((p) => ({ ...p, teacherId: e.target.value }))}>
                    {store.staff.map((s) => (
                      <option key={s.id} value={s.id}>{s.fullName}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="form-label">{t.admin.groups.capacity}</label>
                  <input type="number" className="input" value={groupForm.capacity} onChange={(e) => setGroupForm((p) => ({ ...p, capacity: e.target.value }))} />
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 6 }}>
                <button type="button" className="btn btn-ghost" onClick={() => setShowGroupModal(false)}>{t.common.cancel}</button>
                <button type="submit" className="btn btn-primary">{t.common.save}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
