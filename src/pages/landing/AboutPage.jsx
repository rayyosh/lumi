import { Clock, Shield, Sparkles, MessageCircleHeart } from 'lucide-react';
import { useLumi } from '../../context/useLumi';

export function AboutPage() {
  const { t } = useLumi();
  const icons = [Shield, MessageCircleHeart, Sparkles];

  return (
    <div className="container" style={{ paddingBlock: 48 }}>
      <div className="grid-2 animate-fade-up" style={{ alignItems: 'center', marginBottom: 42 }}>
        <div>
          <span className="badge badge-sky">{t.about.badge}</span>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.85rem)', marginTop: 14, marginBottom: 16 }}>
            {t.about.title}
          </h1>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)' }}>{t.about.lead}</p>
        </div>
        <div className="photo-frame" style={{ height: 300 }}>
          <img src="/images/montessori-room.jpg" alt="Lumi Montessori Room" />
        </div>
      </div>

      <div className="lumi-card animate-fade-up delay-1" style={{ padding: 30, background: 'var(--bg-cream)', marginBottom: 32 }}>
        <h2 style={{ fontSize: '1.4rem', marginBottom: 10 }}>{t.about.missionTitle}</h2>
        <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '1.02rem' }}>{t.about.missionText}</p>
      </div>

      <div className="grid-3 animate-fade-up delay-2" style={{ marginBottom: 46 }}>
        {t.about.values.map((val, idx) => {
          const Icon = icons[idx] || Sparkles;
          return (
            <div key={idx} className="lumi-card lumi-card-hover" style={{ padding: 24 }}>
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 14,
                  background: 'var(--sky-100)',
                  color: 'var(--sky-600)',
                  display: 'grid',
                  placeItems: 'center',
                  marginBottom: 14,
                }}
              >
                <Icon size={22} />
              </div>
              <h3 style={{ fontSize: '1.15rem', marginBottom: 8 }}>{val.title}</h3>
              <p style={{ color: 'var(--text-secondary)', margin: 0, fontSize: '0.94rem' }}>{val.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="grid-2 animate-fade-up delay-3" style={{ alignItems: 'start' }}>
        <div className="lumi-card" style={{ padding: 28 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
            <Clock size={22} color="var(--sky-500)" />
            <h2 style={{ fontSize: '1.45rem' }}>{t.about.scheduleTitle}</h2>
          </div>

          <div style={{ display: 'grid', gap: 10 }}>
            {t.about.schedule.map((item, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  gap: 14,
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--bg-surface-soft)',
                  border: '1px solid var(--border-color)',
                }}
              >
                <span className="badge badge-sky" style={{ minWidth: 120, justifyContent: 'center' }}>
                  {item.time}
                </span>
                <span style={{ fontWeight: 600, fontSize: '0.94rem' }}>{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gap: 18 }}>
          <div className="photo-frame" style={{ height: 240 }}>
            <img src="/images/dining-lumi.jpg" alt="Lumi Dining Hall" />
          </div>
          <div className="photo-frame" style={{ height: 240 }}>
            <img src="/images/garden-lumi.jpg" alt="Lumi Eco Courtyard" />
          </div>
        </div>
      </div>
    </div>
  );
}
