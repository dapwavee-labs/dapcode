import React from 'react';
import {
  ArrowUpRight,
  Check,
  Code2,
  FileCode2,
  Filter,
  FolderOpen,
  Layers,
  MessageCircle,
  Search,
  ShoppingBag,
  Sparkles,
  Terminal,
} from 'lucide-react';

interface MockupProps {
  variant: 'resto' | 'laundry' | 'beauty' | 'barber' | 'store' | 'bakery';
  compact?: boolean;
}

export const ProductMockup: React.FC<MockupProps> = ({ variant, compact = false }) => {
  if (variant === 'resto') {
    return (
      <div className={`ui-mock ui-mock--resto ${compact ? 'is-compact' : ''}`} aria-label="Pratinjau antarmuka RestoFlow">
        <div className="ui-mock__bar">
          <div className="ui-mock__dots">
            <span />
            <span />
            <span />
          </div>
          <span className="ui-mock__url">restoflow · v1.0</span>
          <span className="ui-mock__pill">DIRILIS</span>
        </div>

        <div className="ui-mock__body">
          <div className="ui-mock__resto-top">
            <div>
              <p className="ui-mock__kicker">MENU DIGITAL</p>
              <p className="ui-mock__heading">Kopi &amp; Kitchen</p>
            </div>
            <div className="ui-mock__cart">
              <ShoppingBag size={14} />
              <span>3 item</span>
            </div>
          </div>

          <div className="ui-mock__search">
            <Search size={13} />
            <span>Cari menu, kategori, varian...</span>
            <Filter size={13} />
          </div>

          <div className="ui-mock__chips">
            <span className="is-active">Semua</span>
            <span>Makanan</span>
            <span>Kopi</span>
            <span>Non-Kopi</span>
          </div>

          <div className="ui-mock__grid">
            <div className="ui-mock__item">
              <div className="ui-mock__thumb" />
              <div className="ui-mock__meta">
                <strong>Nasi Goreng Kampung</strong>
                <span>Rp38.000 · 3 varian</span>
              </div>
            </div>
            <div className="ui-mock__item">
              <div className="ui-mock__thumb is-alt" />
              <div className="ui-mock__meta">
                <strong>Kopi Susu Gula Aren</strong>
                <span>Rp24.000 · Dingin/Panas</span>
              </div>
            </div>
          </div>

          <div className="ui-mock__wa">
            <MessageCircle size={14} />
            <span>Lanjut Order via WhatsApp</span>
            <ArrowUpRight size={14} />
          </div>
        </div>
      </div>
    );
  }

  const blueprintLabels: Record<
    Exclude<MockupProps['variant'], 'resto'>,
    { title: string; tag: string; rows: string[] }
  > = {
    laundry: {
      title: 'LaundryFlow',
      tag: 'MANAJEMEN LAUNDRY',
      rows: ['Input transaksi & pelanggan', 'Pelacakan status pesanan', 'Format nota & laporan'],
    },
    beauty: {
      title: 'BeautyFlow',
      tag: 'KATALOG SKINCARE',
      rows: ['Etalase kosmetik & filter', 'Detail varian & shade', 'Alur pemesanan rapi'],
    },
    barber: {
      title: 'BarberFlow',
      tag: 'BOOKING & LAYANAN',
      rows: ['Daftar layanan & tarif', 'Pilihan kapster / stylist', 'Permintaan jadwal booking'],
    },
    store: {
      title: 'StoreFlow',
      tag: 'RETAIL & KATALOG',
      rows: ['Katalog produk toko', 'Pencarian & kategori', 'Fondasi operasional dasar'],
    },
    bakery: {
      title: 'BakeryFlow',
      tag: 'PRE-ORDER BAKERY',
      rows: ['Katalog roti & hampers', 'Jadwal buka pre-order', 'Form permintaan pesanan'],
    },
  };

  const info = blueprintLabels[variant];

  return (
    <div className={`ui-mock ui-mock--blueprint ${compact ? 'is-compact' : ''}`} aria-label={`Rencana produk ${info.title}`}>
      <div className="ui-mock__bar">
        <span className="ui-mock__url">{info.tag}</span>
        <span className="ui-mock__pill is-ghost">PERENCANAAN</span>
      </div>
      <div className="ui-mock__bp-body">
        <div className="ui-mock__bp-wire">
          <div className="bp-line bp-line--lg" />
          <div className="bp-line bp-line--md" />
          <div className="bp-boxes">
            <span />
            <span />
            <span />
          </div>
        </div>
        <div className="ui-mock__bp-list">
          {info.rows.map((r) => (
            <div key={r} className="ui-mock__bp-row">
              <span className="bp-dot" />
              <span>{r}</span>
            </div>
          ))}
        </div>
        <p className="ui-mock__bp-foot">Spesifikasi &amp; visual dirancang berbeda saat masuk tahap build.</p>
      </div>
    </div>
  );
};

export const HeroCardCode: React.FC = () => (
  <div className="hcard hcard--dark">
    <div className="hcard__top">
      <Terminal size={14} />
      <span>src/catalog</span>
    </div>
    <pre className="hcard__code">
      {`export const restoflow = {
  status: "RELEASED",
  stack: ["React", "TS", "Vite"],
  type: "AI-Built",
  saas: false
};`}
    </pre>
    <div className="hcard__foot">
      <span>CLEAN STRUCTURE</span>
      <Check size={13} />
    </div>
  </div>
);

export const HeroCardMetric: React.FC<{ num: string; label: string; dark?: boolean }> = ({
  num,
  label,
  dark = false,
}) => (
  <div className={`hcard hcard--metric ${dark ? 'hcard--dark' : 'hcard--light'}`}>
    <span className="hcard__num">{num}</span>
    <span className="hcard__label">{label}</span>
  </div>
);

export const HeroCardStack: React.FC = () => (
  <div className="hcard hcard--light">
    <div className="hcard__top">
      <Layers size={14} />
      <span>TECH STACK</span>
    </div>
    <div className="hcard__stack-list">
      <span>React 19</span>
      <span>TypeScript</span>
      <span>Vite</span>
      <span>Tailwind CSS</span>
    </div>
  </div>
);

export const HeroCardCenter: React.FC = () => (
  <div className="hcard hcard--center">
    <div className="hcard__center-head">
      <span className="hcard__badge">DIRILIS</span>
      <Code2 size={15} />
    </div>
    <div className="hcard__center-title">
      <strong>RestoFlow</strong>
      <span>Digital Menu &amp; WA Order</span>
    </div>
    <div className="hcard__center-bars">
      <span />
      <span />
      <span />
    </div>
    <div className="hcard__center-foot">
      <span>Source Code ZIP</span>
      <ArrowUpRight size={14} />
    </div>
  </div>
);

export const HeroCardWorkflow: React.FC = () => (
  <div className="hcard hcard--stone">
    <div className="hcard__top">
      <Sparkles size={14} />
      <span>WORKFLOW</span>
    </div>
    <div className="hcard__wf">
      <span>Idea</span>
      <span>→ AI Build</span>
      <span>→ Human QA</span>
      <span>→ Release</span>
    </div>
  </div>
);

export const HeroCardZip: React.FC = () => (
  <div className="hcard hcard--light">
    <div className="hcard__top">
      <FolderOpen size={14} />
      <span>PACKAGE</span>
    </div>
    <div className="hcard__zip">
      <div className="hcard__zip-row">
        <FileCode2 size={13} />
        <span>src/</span>
      </div>
      <div className="hcard__zip-row">
        <FileCode2 size={13} />
        <span>README.md</span>
      </div>
      <div className="hcard__zip-row">
        <FileCode2 size={13} />
        <span>LICENSE</span>
      </div>
    </div>
  </div>
);
