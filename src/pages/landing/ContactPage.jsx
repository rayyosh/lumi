import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MapPin, Phone, Clock, Send, CheckCircle2 } from 'lucide-react';
import { useLumi } from '../../context/useLumi';
import { escapeTgHtml } from '../../services/telegram';

export function ContactPage() {
  const { t, dispatchTelegram, addInquiry, notify } = useLumi();
  const [searchParams] = useSearchParams();
  const initialPlan = searchParams.get('plan') || '';

  const [form, setForm] = useState({
    parentName: '',
    childName: '',
    childAge: '',
    phone: '',
    plan: initialPlan,
    message: initialPlan ? `Tarif: ${initialPlan}` : '',
  });
  const [sending, setSending] = useState(false);
  const [sentBanner, setSentBanner] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.parentName.trim() || !form.phone.trim()) return;

    setSending(true);
    setSentBanner(false);

    addInquiry(form);

    const text = [
      '🌟 <b>Lumi Bog‘chasi — Yangi Ariza!</b>',
      `👤 Ota-ona: ${escapeTgHtml(form.parentName)}`,
      `👶 Bola: ${escapeTgHtml(form.childName || 'Ko‘rsatilmagan')} (${escapeTgHtml(form.childAge || '-')} yosh)`,
      `📞 Telefon: ${escapeTgHtml(form.phone)}`,
      form.plan ? `📋 Tarif: ${escapeTgHtml(form.plan)}` : null,
      `💬 Izoh: ${escapeTgHtml(form.message || 'Yo‘q')}`,
    ]
      .filter(Boolean)
      .join('\n');

    const res = await dispatchTelegram(text);
    setSending(false);

    if (res.ok) {
      setSentBanner(true);
      notify(t.contact.sentSuccess);
      setForm({ parentName: '', childName: '', childAge: '', phone: '', plan: '', message: '' });
    } else {
      notify(`${t.contact.sentError} (${res.error})`, 'error');
    }
  };

  return (
    <div className="container" style={{ paddingBlock: 48 }}>
      <div className="animate-fade-up" style={{ maxWidth: 700, marginBottom: 34 }}>
        <span className="badge badge-sky">{t.contact.badge}</span>
        <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.85rem)', marginTop: 12, marginBottom: 12 }}>
          {t.contact.title}
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>{t.contact.sub}</p>
      </div>

      <div className="grid-2" style={{ alignItems: 'start' }}>
        <div style={{ display: 'grid', gap: 18 }} className="animate-fade-up delay-1">
          <div className="lumi-card" style={{ padding: 24, display: 'grid', gap: 18 }}>
            <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
              <div style={{ width: 42, height: 42, borderRadius: 14, background: 'var(--sky-100)', color: 'var(--sky-600)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                <MapPin size={20} />
              </div>
              <div>
                <div style={{ fontWeight: 800, marginBottom: 2 }}>{t.contact.addressTitle}</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>{t.contact.addressValue}</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
              <div style={{ width: 42, height: 42, borderRadius: 14, background: 'var(--sky-100)', color: 'var(--sky-600)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                <Phone size={20} />
              </div>
              <div>
                <div style={{ fontWeight: 800, marginBottom: 2 }}>{t.contact.phoneTitle}</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>+998 71 200 44 55 • +998 90 555 11 22</div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
              <div style={{ width: 42, height: 42, borderRadius: 14, background: 'var(--sky-100)', color: 'var(--sky-600)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
                <Clock size={20} />
              </div>
              <div>
                <div style={{ fontWeight: 800, marginBottom: 2 }}>{t.contact.hoursTitle}</div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.94rem' }}>{t.contact.hoursValue}</div>
              </div>
            </div>
          </div>

          <div className="photo-frame" style={{ height: 220 }}>
            <img src="/images/garden-lumi.jpg" alt="Lumi Kindergarten Courtyard" />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="lumi-card animate-fade-up delay-2" style={{ padding: 28, display: 'grid', gap: 16 }}>
          <h2 style={{ fontSize: '1.35rem' }}>{t.contact.formTitle}</h2>

          {sentBanner && (
            <div
              style={{
                padding: '12px 14px',
                borderRadius: 14,
                background: 'var(--mint-100)',
                color: '#065f46',
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                fontWeight: 700,
                fontSize: '0.9rem',
              }}
            >
              <CheckCircle2 size={18} />
              {t.contact.sentSuccess}
            </div>
          )}

          <div>
            <label className="form-label">{t.contact.parentName} *</label>
            <input
              required
              className="input"
              value={form.parentName}
              onChange={(e) => setForm((p) => ({ ...p, parentName: e.target.value }))}
              placeholder="Dilnoza Karimova"
            />
          </div>

          <div className="grid-2" style={{ gap: 12 }}>
            <div>
              <label className="form-label">{t.contact.childName}</label>
              <input
                className="input"
                value={form.childName}
                onChange={(e) => setForm((p) => ({ ...p, childName: e.target.value }))}
                placeholder="Ali"
              />
            </div>
            <div>
              <label className="form-label">{t.contact.childAge}</label>
              <input
                type="number"
                min="1"
                max="7"
                className="input"
                value={form.childAge}
                onChange={(e) => setForm((p) => ({ ...p, childAge: e.target.value }))}
                placeholder="4"
              />
            </div>
          </div>

          <div>
            <label className="form-label">{t.contact.phoneLabel} *</label>
            <input
              required
              className="input"
              value={form.phone}
              onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
              placeholder="+998 90 123 45 67"
            />
          </div>

          <div>
            <label className="form-label">{t.contact.messageLabel}</label>
            <textarea
              rows={3}
              className="textarea"
              value={form.message}
              onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
            />
          </div>

          <button type="submit" disabled={sending} className="btn btn-primary sky-pulse" style={{ marginTop: 4 }}>
            <Send size={17} />
            {sending ? t.common.loading : t.contact.submitBtn}
          </button>
        </form>
      </div>
    </div>
  );
}
