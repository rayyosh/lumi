import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Cloud,
  HeartHandshake,
  Languages,
  Utensils,
  Users,
  ArrowRight,
  ShieldCheck,
  Palette,
  Check,
  ChevronDown,
  Camera,
} from 'lucide-react';
import { useLumi } from '../../context/useLumi';

export function HomePage() {
  const { t, lang, store } = useLumi();
  const [openFaq, setOpenFaq] = useState(0);
  const featureIcons = [Palette, Languages, Utensils, Users];

  return (
    <div>
      {/* Hero with unified Sky-Blue animated auras & real aesthetic photo */}
      <section className="hero-section">
        <div
          className="hero-blob animate-float"
          style={{ width: 340, height: 340, background: '#7dd3fc', top: -70, left: -80 }}
        />
        <div
          className="hero-blob animate-float-reverse"
          style={{ width: 300, height: 300, background: '#bae6fd', top: 30, right: -50 }}
        />
        <div
          className="hero-blob animate-float"
          style={{ width: 260, height: 260, background: '#38bdf8', bottom: -60, left: '44%' }}
        />

        <div className="container hero-grid">
          <div className="animate-fade-up">
            <span className="badge badge-sky sky-pulse">
              <Sparkles size={14} />
              {t.landing.heroBadge}
            </span>

            <h1 className="hero-title">
              {t.landing.heroTitle.split('Lumi')[0]}
              <span className="hero-highlight">Lumi</span>
              {t.landing.heroTitle.split('Lumi')[1] || ''}
            </h1>

            <p style={{ color: 'var(--text-secondary)', fontSize: '1.08rem', maxWidth: 560, marginBottom: 28 }}>
              {t.landing.heroDesc}
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Link to="/contact" className="btn btn-primary sky-pulse">
                {t.landing.heroBtnPrimary}
                <ArrowRight size={17} />
              </Link>
              <Link to="/about" className="btn btn-ghost">
                {t.landing.heroBtnSecondary}
              </Link>
            </div>
          </div>

          <div className="hero-visual-card animate-fade-up delay-2">
            <div
              className="animate-float-reverse"
              style={{
                position: 'absolute',
                bottom: -14,
                left: 24,
                zIndex: 3,
                padding: '9px 16px',
                borderRadius: 999,
                background: 'var(--bg-surface)',
                border: '1px solid rgba(56, 189, 248, 0.35)',
                boxShadow: '0 12px 26px rgba(56, 189, 248, 0.2)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                fontSize: '0.84rem',
                fontWeight: 700,
              }}
            >
              <ShieldCheck size={16} color="var(--sky-500)" />
              {t.landing.statSafety}
            </div>

            <div className="photo-frame" style={{ height: 340, borderRadius: 24 }}>
              <img src="/images/hero-lumi.jpg" alt="Lumi Kindergarten Playroom" />
            </div>
          </div>
        </div>

        {/* Stats Strip */}
        <div className="container stats-strip animate-fade-up delay-3" style={{ marginTop: 42 }}>
          {[
            { num: `${store.children.length * 14}+`, label: t.landing.statKids },
            { num: `${store.staff.length}+`, label: t.landing.statTeachers },
            { num: '5x', label: t.landing.statMeals },
            { num: '100%', label: t.landing.statSafety },
          ].map((stat, idx) => (
            <div
              key={idx}
              className="lumi-card lumi-card-hover"
              style={{ padding: '20px 22px', background: idx % 2 === 0 ? 'var(--bg-surface)' : 'var(--bg-cream)' }}
            >
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.9rem', fontWeight: 900, color: 'var(--sky-600)' }}>
                {stat.num}
              </div>
              <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="container" style={{ paddingBlock: 46 }}>
        <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 36px' }}>
          <span className="badge badge-sky">
            <HeartHandshake size={14} />
            Lumi Care
          </span>
          <h2 style={{ fontSize: 'clamp(1.7rem, 3vw, 2.35rem)', marginTop: 12 }}>{t.landing.featuresTitle}</h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: 10 }}>{t.landing.featuresSub}</p>
        </div>

        <div className="grid-4">
          {t.landing.features.map((feat, i) => {
            const Icon = featureIcons[i] || Sparkles;
            return (
              <div key={i} className="lumi-card lumi-card-hover" style={{ padding: 24 }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 16,
                    background: 'var(--sky-100)',
                    color: 'var(--sky-600)',
                    display: 'grid',
                    placeItems: 'center',
                    marginBottom: 16,
                  }}
                >
                  <Icon size={22} />
                </div>
                <h3 style={{ fontSize: '1.12rem', marginBottom: 8 }}>{feat.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', margin: 0 }}>{feat.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Aesthetic Spaces Photo Preview */}
      <section className="container" style={{ paddingBlock: 32 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 14, marginBottom: 22 }}>
          <div>
            <span className="badge badge-sky">
              <Camera size={14} />
              {t.gallery.badge}
            </span>
            <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.15rem)', marginTop: 10 }}>{t.gallery.title}</h2>
          </div>
          <Link to="/gallery" className="btn btn-ghost btn-sm">
            {t.nav.gallery} <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid-3">
          {[
            { src: '/images/montessori-room.jpg', title: 'Montessori Studio' },
            { src: '/images/creative-studio.jpg', title: 'Creative Art Room' },
            { src: '/images/garden-lumi.jpg', title: 'Eco Courtyard Garden' },
          ].map((photo) => (
            <Link to="/gallery" key={photo.src} className="lumi-card lumi-card-hover" style={{ padding: 12 }}>
              <div className="photo-frame" style={{ height: 220, borderRadius: 18 }}>
                <img src={photo.src} alt={photo.title} />
              </div>
              <div style={{ padding: '12px 6px 4px', fontWeight: 800, fontSize: '1rem' }}>{photo.title}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Age Groups Preview */}
      <section className="container" style={{ paddingBlock: 42 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 16, marginBottom: 28 }}>
          <div>
            <span className="badge badge-sky">
              <Cloud size={14} />
              Lumi Groups
            </span>
            <h2 style={{ fontSize: 'clamp(1.65rem, 3vw, 2.25rem)', marginTop: 10 }}>{t.landing.groupsTitle}</h2>
            <p style={{ color: 'var(--text-secondary)', margin: '8px 0 0' }}>{t.landing.groupsSub}</p>
          </div>
          <Link to="/team" className="btn btn-ghost btn-sm">
            {t.nav.team}
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="grid-4">
          {store.groups.map((grp) => (
            <div key={grp.id} className="lumi-card lumi-card-hover" style={{ padding: 22 }}>
              <span className="badge badge-sky">{grp.ageRange}</span>
              <h3 style={{ fontSize: '1.25rem', marginTop: 14, marginBottom: 8 }}>{grp.name}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', minHeight: 54 }}>
                {grp.description?.[lang] || grp.description?.uz}
              </p>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 700 }}>
                {grp.room} • Max {grp.capacity}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tuition / Care Plans */}
      <section className="container" style={{ paddingBlock: 40 }}>
        <div style={{ textAlign: 'center', maxWidth: 600, margin: '0 auto 30px' }}>
          <h2 style={{ fontSize: 'clamp(1.65rem, 3vw, 2.25rem)' }}>{t.landing.plansTitle}</h2>
          <p style={{ color: 'var(--text-secondary)', marginTop: 8 }}>{t.landing.plansSub}</p>
        </div>

        <div className="grid-3">
          {t.landing.plans.map((plan) => (
            <div
              key={plan.id}
              className="lumi-card lumi-card-hover"
              style={{
                padding: 26,
                display: 'flex',
                flexDirection: 'column',
                border: plan.featured ? '2px solid var(--sky-400)' : undefined,
                background: plan.featured ? 'var(--bg-surface-soft)' : 'var(--bg-surface)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <h3 style={{ fontSize: '1.15rem' }}>{plan.name}</h3>
                {plan.featured && <span className="badge badge-sky">Popular</span>}
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.55rem', fontWeight: 900, color: 'var(--sky-600)', marginBottom: 16 }}>
                {plan.price}
              </div>
              <div style={{ display: 'grid', gap: 10, flex: 1, marginBottom: 20 }}>
                {plan.perks.map((perk) => (
                  <div key={perk} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
                    <Check size={16} color="var(--sky-500)" />
                    <span>{perk}</span>
                  </div>
                ))}
              </div>
              <Link
                to={`/contact?plan=${encodeURIComponent(plan.name)}`}
                className={`btn ${plan.featured ? 'btn-primary' : 'btn-ghost'}`}
              >
                {t.landing.planChoose}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="container" style={{ paddingBlock: 32, maxWidth: 860 }}>
        <h2 style={{ fontSize: 'clamp(1.55rem, 3vw, 2.05rem)', textAlign: 'center', marginBottom: 24 }}>
          {t.landing.faqTitle}
        </h2>
        <div style={{ display: 'grid', gap: 12 }}>
          {t.landing.faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={idx} className="lumi-card" style={{ padding: '16px 20px' }}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    background: 'none',
                    border: 'none',
                    padding: 0,
                    cursor: 'pointer',
                    color: 'var(--text-primary)',
                    fontWeight: 800,
                    fontSize: '1rem',
                    textAlign: 'left',
                  }}
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    size={18}
                    color="var(--sky-500)"
                    style={{
                      transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.25s ease',
                      flexShrink: 0,
                    }}
                  />
                </button>
                {isOpen && (
                  <p style={{ color: 'var(--text-secondary)', margin: '12px 0 0', fontSize: '0.94rem' }}>
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="container" style={{ paddingTop: 28 }}>
        <div
          className="lumi-card"
          style={{
            padding: '40px 32px',
            background: 'var(--sky-50)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 24,
          }}
        >
          <div style={{ maxWidth: 620 }}>
            <h2 style={{ fontSize: 'clamp(1.5rem, 3vw, 2.1rem)', marginBottom: 10 }}>
              {t.landing.ctaTitle}
            </h2>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontWeight: 500 }}>{t.landing.ctaDesc}</p>
          </div>
          <Link to="/contact" className="btn btn-primary sky-pulse">
            {t.landing.ctaBtn}
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </div>
  );
}
