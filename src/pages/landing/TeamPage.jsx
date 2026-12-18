import { Award, GraduationCap, Sparkles } from 'lucide-react';
import { useLumi } from '../../context/useLumi';
import { StaffMonogram } from '../../components/Controls';

export function TeamPage() {
  const { t, lang, store } = useLumi();

  const groupNameById = (id) => store.groups.find((g) => g.id === id)?.name || null;

  return (
    <div className="container" style={{ paddingBlock: 48 }}>
      <div className="animate-fade-up" style={{ maxWidth: 740, marginBottom: 34 }}>
        <span className="badge badge-sun">
          <GraduationCap size={14} />
          {t.team.badge}
        </span>
        <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.85rem)', marginTop: 12, marginBottom: 12 }}>
          {t.team.title}
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.02rem' }}>{t.team.sub}</p>
      </div>

      {/* Staff cards intentionally display NO photos — monogram badges & aesthetic typography only */}
      <div className="grid-3">
        {store.staff.map((member, idx) => {
          const groupName = groupNameById(member.groupId);
          return (
            <div
              key={member.id}
              className={`lumi-card lumi-card-hover animate-fade-up delay-${(idx % 4) + 1}`}
              style={{
                padding: 24,
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: -26,
                  right: -26,
                  width: 94,
                  height: 94,
                  borderRadius: '50%',
                  background: 'var(--sky-50)',
                  zIndex: 0,
                }}
              />

              <div style={{ display: 'flex', alignItems: 'center', gap: 14, position: 'relative', zIndex: 1 }}>
                <StaffMonogram name={member.fullName} accent={member.accent} size={62} />
                <div>
                  <h3 style={{ fontSize: '1.16rem', marginBottom: 4 }}>{member.fullName}</h3>
                  <div style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--sky-600)' }}>
                    {member.role?.[lang] || member.role?.uz}
                  </div>
                </div>
              </div>

              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', margin: 0, flex: 1 }}>
                {member.bio?.[lang] || member.bio?.uz}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                <span className="badge badge-mint">
                  <Award size={13} />
                  {t.team.experience}: {member.experience} {t.team.years}
                </span>
                {groupName && (
                  <span className="badge badge-sky">
                    <Sparkles size={13} />
                    {t.team.groupLabel}: {groupName}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

