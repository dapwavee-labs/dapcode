import React from 'react';
import {
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  Scissors,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import restoflowDemoImg from '../assets/restoflow-demo.png';

/**
 * Full-bleed edge-to-edge UI previews for the 5-column hero folder collage
 * and the tilted scrolling product wall. Zero external label clutter.
 */

export const FullScreenResto: React.FC = () => (
  <div className="fui fui--photo" aria-label="Tampilan penuh website RestoFlow">
    <img src={restoflowDemoImg} alt="Website restoran Sore & Saji" />
  </div>
);

export const FullScreenLaundry: React.FC = () => (
  <div className="fui fui--laundry">
    <div className="fui__status-row">
      <span>13:40</span>
      <span className="fui__dot-row"><i /><i /><i /></span>
    </div>
    <div className="fui__app-head">
      <div className="fui__avatar">LF</div>
      <div>
        <strong>Halo, Outlet A</strong>
        <span>Order harian aktif</span>
      </div>
    </div>
    <div className="fui__blue-card">
      <span className="fui__mini-label">PROSES CUCI</span>
      <strong>ORD-2041 · Setrika</strong>
      <div className="fui__track-dots">
        <i className="is-done" /><i className="is-done" /><i className="is-on" /><i /><i />
      </div>
      <div className="fui__pills">
        <span>3 selesai</span>
        <span>2 proses</span>
        <span>1 siap</span>
      </div>
    </div>
    <div className="fui__stat-row">
      <div className="fui__mini-tile">
        <span>Hari ini</span>
        <strong>24</strong>
      </div>
      <div className="fui__mini-tile">
        <span>Selesai</span>
        <strong>88%</strong>
      </div>
      <div className="fui__mini-tile">
        <span>Nota</span>
        <strong>19</strong>
      </div>
    </div>
    <div className="fui__list">
      <div className="fui__list-item">
        <span className="fui__badge-ok"><Check size={10} /></span>
        <div>
          <strong>Cuci Komplit 5kg</strong>
          <span>Siap diambil</span>
        </div>
      </div>
      <div className="fui__list-item">
        <span className="fui__badge-wait"><Clock size={10} /></span>
        <div>
          <strong>Dry Clean Jas</strong>
          <span>Estimasi 16:00</span>
        </div>
      </div>
    </div>
  </div>
);

export const FullScreenAnalytics: React.FC = () => (
  <div className="fui fui--analytics">
    <div className="fui__status-row">
      <span>Aktivitas</span>
      <TrendingUp size={13} />
    </div>
    <div className="fui__seg">
      <span className="is-on">Hari</span>
      <span>Minggu</span>
      <span>Bulan</span>
    </div>
    <div className="fui__big-stat">
      <strong>142</strong>
      <span>transaksi</span>
    </div>
    <div className="fui__bars">
      <i style={{ height: '38%' }} />
      <i style={{ height: '62%' }} />
      <i style={{ height: '48%' }} />
      <i style={{ height: '84%' }} className="is-hi" />
      <i style={{ height: '72%' }} />
      <i style={{ height: '94%' }} className="is-hi" />
      <i style={{ height: '58%' }} />
      <i style={{ height: '76%' }} />
    </div>
    <div className="fui__stat-row">
      <div className="fui__mini-tile">
        <span>Order</span>
        <strong>142</strong>
      </div>
      <div className="fui__mini-tile">
        <span>Pelanggan</span>
        <strong>89</strong>
      </div>
      <div className="fui__mini-tile">
        <span>Baru</span>
        <strong>+18</strong>
      </div>
    </div>
  </div>
);

export const FullScreenBeauty: React.FC = () => (
  <div className="fui fui--beauty">
    <div className="fui__beauty-top">
      <Sparkles size={13} />
      <span>LUMIÈRE</span>
    </div>
    <div className="fui__beauty-hero">
      <strong>Glow Daily<br />Serum</strong>
      <span>Hydrating · 30ml</span>
    </div>
    <div className="fui__swatches">
      <i style={{ background: '#e8c4b8' }} />
      <i style={{ background: '#d49a89' }} />
      <i style={{ background: '#a96e5f' }} />
      <i style={{ background: '#6e453b' }} />
    </div>
    <div className="fui__beauty-grid">
      <div className="fui__beauty-item">
        <div className="fui__b-img" />
        <span>Tint 01</span>
      </div>
      <div className="fui__beauty-item">
        <div className="fui__b-img is-alt" />
        <span>Serum</span>
      </div>
    </div>
  </div>
);

export const FullScreenBarber: React.FC = () => (
  <div className="fui fui--barber">
    <div className="fui__status-row">
      <span><Scissors size={12} /> Studio Cut</span>
      <Calendar size={12} />
    </div>
    <div className="fui__barber-card">
      <span>BOOKING</span>
      <strong>Classic Fade &amp; Wash</strong>
      <div className="fui__slots">
        <span>10:00</span>
        <span className="is-on">13:30</span>
        <span>15:00</span>
        <span>17:30</span>
      </div>
    </div>
    <div className="fui__curve-chart">
      <svg viewBox="0 0 180 64" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0,48 C28,46 42,20 72,26 C102,32 118,8 148,18 C164,23 172,34 180,30" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="2.2" />
        <path d="M0,48 C28,46 42,20 72,26 C102,32 118,8 148,18 C164,23 172,34 180,30 L180,64 L0,64 Z" fill="rgba(255,255,255,0.08)" />
      </svg>
    </div>
    <div className="fui__stat-row">
      <div className="fui__mini-tile is-dark">
        <span>Durasi</span>
        <strong>45m</strong>
      </div>
      <div className="fui__mini-tile is-dark">
        <span>Stylist</span>
        <strong>4</strong>
      </div>
    </div>
  </div>
);

export const FullScreenBakery: React.FC = () => (
  <div className="fui fui--bakery">
    <div className="fui__bakery-bar">
      <strong>Oven &amp; Crumb</strong>
      <span>Pre-Order</span>
    </div>
    <div className="fui__bakery-tiles">
      <div className="fui__b-orange">
        <strong>4.9</strong>
        <span>Rating pelanggan</span>
      </div>
      <div className="fui__b-cream">
        <span>TOP PICKS</span>
        <strong>Sourdough<br />Croissant</strong>
      </div>
    </div>
    <div className="fui__bakery-strip">
      <span>Batch Jumat</span>
      <span>12 tersisa</span>
    </div>
  </div>
);

export const FullScreenStore: React.FC = () => (
  <div className="fui fui--store">
    <div className="fui__store-bar">
      <span className="fui__store-dot" />
      <span>Dashboard Toko</span>
      <ArrowUpRight size={12} />
    </div>
    <div className="fui__store-cards">
      <div className="is-y">
        <span>Produk</span>
        <strong>128</strong>
      </div>
      <div className="is-g">
        <span>Order</span>
        <strong>35</strong>
      </div>
      <div className="is-b">
        <span>Stok</span>
        <strong>94%</strong>
      </div>
    </div>
    <div className="fui__bars is-light">
      <i style={{ height: '42%' }} />
      <i style={{ height: '68%' }} />
      <i style={{ height: '54%' }} />
      <i style={{ height: '86%' }} />
      <i style={{ height: '62%' }} />
      <i style={{ height: '78%' }} />
    </div>
  </div>
);

export const FullScreenCode: React.FC = () => (
  <div className="fui fui--code">
    <div className="fui__code-head">
      <span className="fui__dot-row"><i /><i /><i /></span>
      <span>App.tsx</span>
    </div>
    <pre>
{`const store = {
  items: catalog,
  auth: ['google', 'email'],
  checkout: 'lynk.id',
  ready: true
};`}
    </pre>
    <div className="fui__code-foot">
      <span>TypeScript · Vite</span>
      <span>Clean Code</span>
    </div>
  </div>
);

export const ProductMockup: React.FC<{
  variant: 'resto' | 'laundry' | 'beauty' | 'barber' | 'store' | 'bakery';
}> = ({ variant }) => {
  switch (variant) {
    case 'resto':
      return <FullScreenResto />;
    case 'laundry':
      return <FullScreenLaundry />;
    case 'beauty':
      return <FullScreenBeauty />;
    case 'barber':
      return <FullScreenBarber />;
    case 'store':
      return <FullScreenStore />;
    case 'bakery':
      return <FullScreenBakery />;
  }
};
