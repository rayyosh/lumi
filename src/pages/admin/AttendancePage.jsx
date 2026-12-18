import { useState } from 'react';
import { Send, Check, X, Thermometer, CheckCheck, Download } from 'lucide-react';
import { useLumi } from '../../context/useLumi';
import { ChildAvatar } from '../../components/Controls';
import { todayISO } from '../../data/seedData';
import { exportRowsToCsv } from '../../utils/exportCsv';

export function AttendancePage() {
  const { t, store, setChildAttendance, markAllAttendance, dispatchTelegram, notify } = useLumi();
  const [date, setDate] = useState(todayISO());
  const [groupFilter, setGroupFilter] = useState('all');
  const [sending, setSending] = useState(false);

  const dayMap = store.attendance[date] || {};
  const groupName = (id) => store.groups.find((g) => g.id === id)?.name || '-';

  const filtered = store.children.filter((c) => groupFilter === 'all' || c.groupId === groupFilter);

  const counts = {
    present: filtered.filter((c) => dayMap[c.id] === 'present').length,
    absent: filtered.filter((c) => dayMap[c.id] === 'absent').length,
    sick: filtered.filter((c) => dayMap[c.id] === 'sick').length,
  };

  const handleSendReport = async () => {
    setSending(true);
    const msg = [
      `📋 <b>Lumi — Davomat hisoboti (${date})</b>`,
      `✅ Keldi: <b>${counts.present}</b>`,
      `❌ Kelmadi: <b>${counts.absent}</b>`,
      `🤒 Betob: <b>${counts.sick}</b>`,
      `👶 Jami ko‘rilganlar: ${filtered.length}`,
    ].join('\n');
    const res = await dispatchTelegram(msg);
    setSending(false);
    if (res.ok) notify('Telegram: Davomat hisoboti yuborildi');
    else notify(res.error || 'Telegram error', 'error');
  };

  const handleMarkAllPresent = () => {
    markAllAttendance(
      date,
      filtered.map((c) => c.id),
      'present',
    );
    notify(`${filtered.length} — ${t.admin.attendance.present}`);
  };

  const handleExport = () => {
    exportRowsToCsv(
      `lumi-attendance-${date}.csv`,
      ['Sana', 'F.I.Sh', 'Guruh', 'Holat'],
      filtered.map((c) => [date, c.fullName, groupName(c.groupId), dayMap[c.id] || '-']),
    );
    notify(t.common.exportCsv);
  };

  return (
    <div className="animate-fade-up">
      <div className="admin-page-head">
        <h1 style={{ fontSize: '1.8rem' }}>{t.admin.attendance.title}</h1>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-ghost" onClick={handleExport}>
            <Download size={16} />
            {t.common.exportCsv}
          </button>
          <button type="button" className="btn btn-ghost" onClick={handleMarkAllPresent}>
            <CheckCheck size={16} />
            {t.admin.attendance.present} ({t.common.all})
          </button>
          <button type="button" className="btn btn-primary" disabled={sending} onClick={handleSendReport}>
            <Send size={16} />
            {sending ? t.common.loading : t.admin.attendance.sendReport}
          </button>
        </div>
      </div>

      <div className="lumi-card" style={{ padding: 16, marginBottom: 20, display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <input type="date" className="input" style={{ width: 'auto' }} value={date} onChange={(e) => setDate(e.target.value)} />
          <select className="select" style={{ width: 'auto', minWidth: 160 }} value={groupFilter} onChange={(e) => setGroupFilter(e.target.value)}>
            <option value="all">{t.common.all}</option>
            {store.groups.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
          </select>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <span className="badge badge-mint">{t.admin.attendance.present}: {counts.present}</span>
          <span className="badge badge-coral">{t.admin.attendance.absent}: {counts.absent}</span>
          <span className="badge badge-sun">{t.admin.attendance.sick}: {counts.sick}</span>
        </div>
      </div>

      <div className="lumi-card" style={{ padding: 8 }}>
        <div className="table-wrap">
          <table className="lumi-table">
            <thead>
              <tr>
                <th>{t.admin.children.fullName}</th>
                <th>{t.common.group}</th>
                <th>{t.common.status}</th>
                <th>{t.common.actions}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((child) => {
                const status = dayMap[child.id] || 'none';
                return (
                  <tr key={child.id}>
                    <td style={{ fontWeight: 700 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <ChildAvatar src={child.photo} name={child.fullName} size={38} />
                        <span>{child.fullName}</span>
                      </div>
                    </td>
                    <td><span className="badge badge-sky">{groupName(child.groupId)}</span></td>
                    <td>
                      {status === 'present' && <span className="badge badge-mint">{t.admin.attendance.present}</span>}
                      {status === 'absent' && <span className="badge badge-coral">{t.admin.attendance.absent}</span>}
                      {status === 'sick' && <span className="badge badge-sun">{t.admin.attendance.sick}</span>}
                      {status === 'none' && <span style={{ color: 'var(--text-muted)' }}>—</span>}
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                        <button
                          type="button"
                          className={`btn btn-sm ${status === 'present' ? 'btn-mint' : 'btn-ghost'}`}
                          onClick={() => setChildAttendance(date, child.id, 'present')}
                        >
                          <Check size={14} /> {t.admin.attendance.present}
                        </button>
                        <button
                          type="button"
                          className={`btn btn-sm ${status === 'absent' ? 'btn-danger' : 'btn-ghost'}`}
                          onClick={() => setChildAttendance(date, child.id, 'absent')}
                        >
                          <X size={14} /> {t.admin.attendance.absent}
                        </button>
                        <button
                          type="button"
                          className={`btn btn-sm ${status === 'sick' ? 'btn-sun' : 'btn-ghost'}`}
                          onClick={() => setChildAttendance(date, child.id, 'sick')}
                        >
                          <Thermometer size={14} /> {t.admin.attendance.sick}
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
    </div>
  );
}
