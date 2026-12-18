import { useState } from 'react';
import { X, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLumi } from '../../context/useLumi';

const GALLERY_ITEMS = [
  {
    id: 'g-1',
    category: 'rooms',
    image: '/images/hero-lumi.jpg',
    title: { uz: 'Quyoshcha o‘yin xonasi', ru: 'Игровая комната «Солнышко»', en: 'Sunbeam Playroom' },
    desc: {
      uz: 'Tabiiy yog‘och o‘yinchoqlar va yumshoq burchaklar bilan jihozlangan yorug‘ xona.',
      ru: 'Светлая комната с деревянными игрушками и уютными игровыми зонами.',
      en: 'Bright sunlit room filled with wooden Montessori toys and cozy corners.',
    },
  },
  {
    id: 'g-2',
    category: 'rooms',
    image: '/images/montessori-room.jpg',
    title: { uz: 'Montessori va mutolaa burchagi', ru: 'Уголок Монтессори и чтения', en: 'Montessori Reading Nook' },
    desc: {
      uz: 'Sensorika va mustaqil fikrlashni rivojlantiruvchi sokin ta’lim muhiti.',
      ru: 'Спокойная образовательная среда для развития сенсорики и логики.',
      en: 'Calm learning zone built to nurture sensory play and independent discovery.',
    },
  },
  {
    id: 'g-3',
    category: 'creative',
    image: '/images/creative-studio.jpg',
    title: { uz: 'Art va ijodiyot studiyasi', ru: 'Студия рисования и творчества', en: 'Creative Art Studio' },
    desc: {
      uz: 'Akvarel, guash va qog‘oz bilan ijod qilish uchun maxsus yorug‘ ustaxona.',
      ru: 'Светлая мастерская для рисования акварелью и творческих занятий.',
      en: 'Bright creative space for watercolor painting and hands-on art.',
    },
  },
  {
    id: 'g-4',
    category: 'garden',
    image: '/images/garden-lumi.jpg',
    title: { uz: 'Yashil eko-hovli', ru: 'Зелёный эко-дворик', en: 'Green Eco Courtyard' },
    desc: {
      uz: 'Tabiiy yog‘och o‘yin uychasi va quyoshdan himoyalovchi soyabonli hovli.',
      ru: 'Экологичный дворик с деревянным домиком и теневым навесом.',
      en: 'Outdoor wooden playhouse, soft green lawn, and sky-blue shade canopy.',
    },
  },
  {
    id: 'g-5',
    category: 'dining',
    image: '/images/dining-lumi.jpg',
    title: { uz: 'Sog‘lom taomlar oshxonasi', ru: 'Светлая столовая', en: 'Wholesome Dining Hall' },
    desc: {
      uz: 'Har kuni 5 mahal yangi pishirilgan issiq va vitaminli taomlar zali.',
      ru: 'Уютная столовая со свежими и полезными блюдами 5 раз в день.',
      en: 'Spotless sunlit dining space serving 5 freshly prepared meals daily.',
    },
  },
  {
    id: 'g-6',
    category: 'rooms',
    image: '/images/nap-room.jpg',
    title: { uz: 'Tinch uyqu xonasi', ru: 'Спальная комната', en: 'Cloud Nap Room' },
    desc: {
      uz: 'Osmon rangidagi sokin devorlar va tabiiy matoli qulay yotoqlar.',
      ru: 'Спокойные небесные тона и уютные кроватки с натуральным бельём.',
      en: 'Serene sky-blue palette with natural linen bedding for restful naps.',
    },
  },
];

export function GalleryPage() {
  const { t, lang } = useLumi();
  const [filter, setFilter] = useState('all');
  const [selectedIdx, setSelectedIdx] = useState(null);

  const categories = Object.entries(t.gallery.categories);
  const filtered = filter === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === filter);
  const selected = selectedIdx !== null ? filtered[selectedIdx] : null;

  return (
    <div className="container" style={{ paddingBlock: 48 }}>
      <div className="animate-fade-up" style={{ marginBottom: 30 }}>
        <span className="badge badge-sky">
          <Sparkles size={14} />
          {t.gallery.badge}
        </span>
        <h1 style={{ fontSize: 'clamp(2rem, 4vw, 2.8rem)', marginTop: 12, marginBottom: 10 }}>
          {t.gallery.title}
        </h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: 640 }}>{t.gallery.sub}</p>
      </div>

      {/* Category Filter */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginBottom: 28 }}>
        {categories.map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => {
              setFilter(key);
              setSelectedIdx(null);
            }}
            className={`btn btn-sm ${filter === key ? 'btn-primary' : 'btn-ghost'}`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid-3">
        {filtered.map((item, idx) => (
          <div
            key={item.id}
            onClick={() => setSelectedIdx(idx)}
            className={`lumi-card lumi-card-hover animate-fade-up delay-${(idx % 4) + 1}`}
            style={{ padding: 14, cursor: 'pointer' }}
          >
            <div className="photo-frame" style={{ height: 210, borderRadius: 18, marginBottom: 14 }}>
              <img src={item.image} alt={item.title[lang] || item.title.uz} />
            </div>
            <span className="badge badge-sky" style={{ marginBottom: 8 }}>
              {t.gallery.categories[item.category]}
            </span>
            <h3 style={{ fontSize: '1.14rem', marginBottom: 6 }}>{item.title[lang] || item.title.uz}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0 }}>
              {item.desc[lang] || item.desc.uz}
            </p>
          </div>
        ))}
      </div>

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelectedIdx(null)}>
          <div className="modal-panel" style={{ width: 'min(780px, 100%)' }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h3 style={{ fontSize: '1.35rem' }}>{selected.title[lang] || selected.title.uz}</h3>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => setSelectedIdx(null)}
                aria-label={t.common.close}
              >
                <X size={17} />
              </button>
            </div>
            <div className="photo-frame" style={{ height: 400, borderRadius: 20, marginBottom: 16 }}>
              <img src={selected.image} alt={selected.title[lang] || selected.title.uz} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 14 }}>
              <p style={{ color: 'var(--text-secondary)', margin: 0 }}>
                {selected.desc[lang] || selected.desc.uz}
              </p>
              <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => setSelectedIdx((selectedIdx - 1 + filtered.length) % filtered.length)}
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => setSelectedIdx((selectedIdx + 1) % filtered.length)}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
