import React from 'react';
import {
  ArrowUpRight,
  Check,
  Code2,
  FileCode2,
  FolderOpen,
  Layers,
  ShieldCheck,
  Terminal,
  UserCheck,
} from 'lucide-react';
import restoflowDemoImg from '../assets/restoflow-demo.png';

interface MockupProps {
  variant: 'resto' | 'laundry' | 'beauty' | 'barber' | 'store' | 'bakery';
  compact?: boolean;
}

export const ProductMockup: React.FC<MockupProps> = ({ variant, compact = false }) => {
  if (variant === 'resto') {
    return (
      <div className={`ui-mock ui-mock--demo ${compact ? 'is-compact' : ''}`} aria-label="Tampilan asli demo RestoFlow — Sore & Saji">
        <div className="ui-mock__bar">
          <div className="ui-mock__dots">
            <span />
            <span />
            <span />
          </div>
          <span className="ui-mock__url">Sore &amp; Saji · Live Demo</span>
          <span className="ui-mock__pill">DIRILIS</span>
        </div>
        <div className="ui-mock__screen">
          <img
            src={restoflowDemoImg}
            alt="Tampilan asli demo RestoFlow — Sore & Saji Resto Nusantara"
            className="ui-mock__img"
          />
        </div>
        <div className="ui-mock__caption">
          <span>Menu digital · Varian · Keranjang · WhatsApp Order</span>
          <ArrowUpRight size={13} />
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
        <span className="ui-mock__pill is-ghost">SEGERA</span>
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
        <p className="ui-mock__bp-foot">Identitas visual &amp; live demo diumumkan saat siap rilis.</p>
      </div>
    </div>
  );
};

export const HeroCardCode: React.FC = () => (
  <div className="hcard hcard--dark">
    <div className="hcard__top">
      <Terminal size={14} />
      <span>dapcode/catalog</span>
    </div>
    <pre className="hcard__code">
      {`export const catalog = {
  brand: "DapCode",
  released: 1,
  upcoming: 5,
  saas: false
};`}
    </pre>
    <div className="hcard__foot">
      <span>SOURCE CODE</span>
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
      <span>KATEGORI</span>
    </div>
    <div className="hcard__stack-list">
      <span>RestoFlow</span>
      <span>LaundryFlow</span>
      <span>BeautyFlow</span>
      <span>BarberFlow</span>
      <span>Store &amp; Bakery</span>
    </div>
  </div>
);

export const HeroCardCenter: React.FC = () => (
  <div className="hcard hcard--center">
    <div className="hcard__center-head">
      <span className="hcard__badge">NEW</span>
      <Code2 size={15} />
    </div>
    <div className="hcard__demo-mini">
      <img src={restoflowDemoImg} alt="Pratinjau RestoFlow" />
    </div>
    <div className="hcard__center-title">
      <strong>RestoFlow</strong>
      <span>Rilis Perdana</span>
    </div>
    <div className="hcard__center-foot">
      <span>Live Demo Aktif</span>
      <ArrowUpRight size={14} />
    </div>
  </div>
);

export const HeroCardAuth: React.FC = () => (
  <div className="hcard hcard--stone">
    <div className="hcard__top">
      <UserCheck size={14} />
      <span>AKUN &amp; AKSES</span>
    </div>
    <div className="hcard__wf">
      <span>Login Google</span>
      <span>Email &amp; Password</span>
      <span>Verifikasi Lynk.id</span>
      <span>Dashboard Customer</span>
    </div>
    <div className="hcard__foot" style={{ borderColor: 'rgba(17,17,17,0.14)', opacity: 0.72 }}>
      <span>ADMIN PANEL</span>
      <ShieldCheck size={13} />
    </div>
  </div>
);

export const HeroCardZip: React.FC = () => (
  <div className="hcard hcard--light">
    <div className="hcard__top">
      <FolderOpen size={14} />
      <span>PAKET PRODUK</span>
    </div>
    <div className="hcard__zip">
      <div className="hcard__zip-row">
        <FileCode2 size={13} />
        <span>source-code.zip</span>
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
