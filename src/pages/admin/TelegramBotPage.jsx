import { useState } from 'react';
import { Bot, Send, Wifi, CheckCircle2, AlertCircle } from 'lucide-react';
import { useLumi } from '../../context/useLumi';
import { testTelegramBot } from '../../services/telegram';

export function TelegramBotPage() {
  const { t, store, updateTelegramConfig, dispatchTelegram, notify } = useLumi();
  const [message, setMessage] = useState('');
  const [testing, setTesting] = useState(false);
  const [sending, setSending] = useState(false);
  const [botInfo, setBotInfo] = useState(null);

  const cfg = store.telegramConfig;

  const handleTest = async () => {
    setTesting(true);
    const res = await testTelegramBot(cfg.token);
    setTesting(false);
    if (res.ok) {
      setBotInfo(res.bot);
      notify(`Bot ulandi: @${res.bot.username}`);
    } else {
      notify(res.error || 'Connection error', 'error');
    }
  };

  const handleSendCustom = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    setSending(true);
    const res = await dispatchTelegram(message);
    setSending(false);
    if (res.ok) {
      notify('Telegram xabari yuborildi!');
      setMessage('');
    } else {
      notify(res.error || 'Send failed', 'error');
    }
  };

  return (
    <div className="animate-fade-up">
      <div className="admin-page-head">
        <div>
          <h1 style={{ fontSize: '1.8rem' }}>{t.admin.telegram.title}</h1>
          <p style={{ color: 'var(--text-secondary)', margin: '4px 0 0' }}>{t.admin.telegram.sub}</p>
        </div>
        <button type="button" className="btn btn-sun" disabled={testing} onClick={handleTest}>
          <Wifi size={16} />
          {testing ? t.common.loading : t.admin.telegram.testBtn}
        </button>
      </div>

      {botInfo && (
        <div
          className="lumi-card"
          style={{
            padding: 16,
            marginBottom: 18,
            background: 'var(--mint-50)',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <CheckCircle2 size={20} color="var(--mint-600)" />
          <div>
            <strong>@{botInfo.username}</strong> ({botInfo.first_name}) — Bot API faol!
          </div>
        </div>
      )}

      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div style={{ display: 'grid', gap: 18 }}>
          <div className="lumi-card" style={{ padding: 22, display: 'grid', gap: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Bot size={20} color="var(--sky-500)" />
              <h3 style={{ fontSize: '1.15rem' }}>API &amp; Chat ID</h3>
            </div>

            <div>
              <label className="form-label">{t.admin.telegram.tokenLabel}</label>
              <input
                className="input"
                value={cfg.token}
                onChange={(e) => updateTelegramConfig({ token: e.target.value })}
              />
            </div>

            <div>
              <label className="form-label">{t.admin.telegram.chatIdLabel}</label>
              <input
                className="input"
                value={cfg.chatId}
                onChange={(e) => updateTelegramConfig({ chatId: e.target.value })}
              />
            </div>

            <div style={{ paddingTop: 10, borderTop: '1px solid var(--border-color)', display: 'grid', gap: 10 }}>
              <div style={{ fontWeight: 800, fontSize: '0.92rem' }}>{t.admin.telegram.autoSettings}</div>
              {[
                ['autoContact', t.admin.telegram.autoContact],
                ['autoPayment', t.admin.telegram.autoPayment],
                ['autoExpense', t.admin.telegram.autoExpense],
              ].map(([key, label]) => (
                <label key={key} style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', fontSize: '0.9rem' }}>
                  <input
                    type="checkbox"
                    checked={Boolean(cfg[key])}
                    onChange={(e) => updateTelegramConfig({ [key]: e.target.checked })}
                  />
                  <span>{label}</span>
                </label>
              ))}
            </div>
          </div>

          <form onSubmit={handleSendCustom} className="lumi-card" style={{ padding: 22, display: 'grid', gap: 12 }}>
            <h3 style={{ fontSize: '1.15rem' }}>{t.admin.telegram.sendCustom}</h3>
            <textarea
              rows={4}
              className="textarea"
              placeholder={t.admin.telegram.messagePlaceholder}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <button type="submit" disabled={sending} className="btn btn-primary">
              <Send size={16} />
              {sending ? t.common.loading : t.common.send}
            </button>
          </form>
        </div>

        <div className="lumi-card" style={{ padding: 22 }}>
          <h3 style={{ fontSize: '1.15rem', marginBottom: 14 }}>{t.admin.telegram.historyTitle}</h3>
          <div style={{ display: 'grid', gap: 10, maxHeight: 520, overflowY: 'auto' }}>
            {store.telegramLogs.map((log) => (
              <div
                key={log.id}
                style={{
                  padding: 12,
                  borderRadius: 14,
                  background: 'var(--bg-surface-soft)',
                  border: '1px solid var(--border-color)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                  <span style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>{log.time}</span>
                  <span className={`badge ${log.status === 'failed' ? 'badge-coral' : 'badge-mint'}`}>
                    {log.status === 'failed' ? <AlertCircle size={12} /> : <CheckCircle2 size={12} />}
                    {log.status}
                  </span>
                </div>
                <div style={{ fontSize: '0.88rem', whiteSpace: 'pre-line' }}>
                  {log.text.replace(/<\/?b>/g, '')}
                </div>
                {log.error && (
                  <div style={{ fontSize: '0.78rem', color: 'var(--coral-500)', marginTop: 6 }}>{log.error}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
