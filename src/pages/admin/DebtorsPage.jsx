import { useState } from 'react';
import { Send, CreditCard, CheckCircle2, Download } from 'lucide-react';
import { useLumi } from '../../context/useLumi';
import { ChildAvatar } from '../../components/Controls';
import { todayISO } from '../../data/seedData';
import { exportRowsToCsv } from '../../utils/exportCsv';

export function DebtorsPage() {
  const { t, store, debtors, addPayment, dispatchTelegram, notify } = useLumi();
  const [sendingId, setSendingId] = useState(null);

  const groupName = (id) => store.groups.find((g) => g.id === id)?.name || '-';

  const handleRemind = async (child) => {
    setSendingId(child.id);
    const msg = `⚠️ <b>Lumi — Qarzdorlik eslatmasi</b>\n👶 Bola: ${child.fullName} (${groupName(child.groupId)})\n👤 Ota-ona: ${child.parentName} (${child.parentPhone})\n💸 Qarz: <b>${child.debt.toLocaleString()} so‘m</b>`;
    const res = await dispatchTelegram(msg);
    setSendingId(null);
    if (res.ok) notify(`Telegram: ${child.fullName}`);
    else notify(res.error || 'Telegram error', 'error');
  };

  const handleQuickPay = async (child) => {
    await addPayment({
      childId: child.id,
      amount: child.debt,
      method: 'Naqd',
      month: 'Dekabr 2026',
      date: todayISO(),
      note: 'Qarz yopildi',
    });
    notify(`${child.fullName}: ${child.debt.toLocaleString()} ${t.common.sum}`);
  };

  return (
    <div className="animate-fade-up">
      <div className="admin-page-head">
        <div>
          <h1 style={{ fontSize: '1.8rem' }}>{t.admin.debtors.title}</h1>
          <p style={{ color: 'var(--text-secondary)', margin: '4px 0 0' }}>{t.admin.debtors.sub}</p>
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => {
              exportRowsToCsv(
                'lumi-debtors.csv',
                ['Bola', 'Guruh', 'Ota-ona', 'Telefon', 'Oylik tolov', 'Tolangan', 'Qarz'],
                debtors.map((d) => [d.fullName, groupName(d.groupId), d.parentName, d.parentPhone, d.monthlyFee, d.paidAmount, d.debt]),
              );
              notify(t.common.exportCsv);
            }}
          >
            <Download size={15} />
            {t.common.exportCsv}
          </button>
          <span className="badge badge-coral">
            {debtors.length} • {debtors.reduce((a, b) => a + b.debt, 0).toLocaleString()} {t.common.sum}
          </span>
        </div>
      </div>

      {debtors.length === 0 ? (
        <div className="lumi-card" style={{ padding: 36, textAlign: 'center' }}>
          <CheckCircle2 size={34} color="var(--mint-500)" style={{ marginBottom: 10 }} />
          <h3>{t.admin.debtors.noDebtors}</h3>
        </div>
      ) : (
        <div className="lumi-card" style={{ padding: 8 }}>
          <div className="table-wrap">
            <table className="lumi-table">
              <thead>
                <tr>
                  <th>{t.admin.children.fullName}</th>
                  <th>{t.common.group}</th>
                  <th>{t.admin.children.parent}</th>
                  <th>{t.admin.children.monthlyFee}</th>
                  <th>{t.admin.children.paid}</th>
                  <th>{t.admin.children.debt}</th>
                  <th>{t.common.actions}</th>
                </tr>
              </thead>
              <tbody>
                {debtors.map((d) => (
                  <tr key={d.id}>
                    <td style={{ fontWeight: 700 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <ChildAvatar src={d.photo} name={d.fullName} size={38} />
                        <span>{d.fullName}</span>
                      </div>
                    </td>
                    <td><span className="badge badge-sky">{groupName(d.groupId)}</span></td>
                    <td>
                      <div>{d.parentName}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{d.parentPhone}</div>
                    </td>
                    <td>{Number(d.monthlyFee).toLocaleString()}</td>
                    <td>{Number(d.paidAmount).toLocaleString()}</td>
                    <td>
                      <span className="badge badge-coral">{d.debt.toLocaleString()} {t.common.sum}</span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                        <button
                          type="button"
                          className="btn btn-sun btn-sm"
                          disabled={sendingId === d.id}
                          onClick={() => handleRemind(d)}
                        >
                          <Send size={14} />
                          {t.admin.debtors.remindTelegram}
                        </button>
                        <button
                          type="button"
                          className="btn btn-mint btn-sm"
                          onClick={() => handleQuickPay(d)}
                        >
                          <CreditCard size={14} />
                          {t.admin.debtors.payNow}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

