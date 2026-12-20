import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  ArrowUpRight,
  ExternalLink,
  Instagram,
  Menu,
  Moon,
  Play,
  Plus,
  Sun,
  X,
} from 'lucide-react';
import {
  FAQ_ITEMS,
  PRODUCTS,
  PURCHASE_STEPS,
  RESTOFLOW_DEMO_URL,
  type ProductItem,
} from './data/catalog';
import {
  FullScreenAnalytics,
  FullScreenBakery,
  FullScreenBarber,
  FullScreenBeauty,
  FullScreenCode,
  FullScreenLaundry,
  FullScreenResto,
  FullScreenStore,
  ProductMockup,
} from './components/ProductVisuals';
import { ProductModal } from './components/ProductModal';
import { AuthModal, type AuthMode } from './components/AuthModal';

gsap.registerPlugin(ScrollTrigger);

const TikTokIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.04.86.12V9.4a6.33 6.33 0 0 0-.86-.06A6.34 6.34 0 0 0 3.14 15.7a6.34 6.34 0 0 0 10.82 4.48 6.3 6.3 0 0 0 1.86-4.48V8.81a8.28 8.28 0 0 0 4.84 1.56V6.93c-.36 0-.72-.08-1.07-.24Z" />
  </svg>
);

export function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [authMode, setAuthMode] = useState<AuthMode | null>(null);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      return localStorage.getItem('dapcode-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const folderProducts = PRODUCTS.slice(0, 4);
  const restoflow = PRODUCTS[0];

  useEffect(() => {
    document.documentElement.classList.toggle('light', theme === 'light');
    try {
      localStorage.setItem('dapcode-theme', theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  useEffect(() => {
    const rootEl = rootRef.current;
    const html = document.documentElement;
    if (!rootEl) return;

    const hdr = rootEl.querySelector('[data-hdr]') as HTMLElement | null;
    let lastY = window.scrollY;
    let ticking = false;
    const onScrollHdr = () => {
      if (ticking || !hdr) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const y = window.scrollY;
        hdr.classList.toggle('is-solid', y > 10);
        if (y < 90 || menuOpen) hdr.classList.remove('is-hidden');
        else if (y > lastY) hdr.classList.add('is-hidden');
        else if (y < lastY - 2) hdr.classList.remove('is-hidden');
        lastY = y;
      });
    };
    window.addEventListener('scroll', onScrollHdr, { passive: true });

    rootEl.querySelectorAll<HTMLElement>('[data-folders]').forEach((box) => {
      const items = [...box.querySelectorAll<HTMLElement>('.folder')];
      const n = items.length;
      items.forEach((f, i) => {
        f.style.setProperty('--i', String(i));
        f.style.setProperty('--p', n > 1 ? (i / (n - 1)).toFixed(3) : '0');
      });
    });

    if (!html.classList.contains('motion')) {
      return () => window.removeEventListener('scroll', onScrollHdr);
    }

    const lenis = new Lenis({ lerp: 0.1 });
    lenis.on('scroll', ScrollTrigger.update);
    const tickerFn = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    const onAnchorClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      const target = id === '#top' ? 0 : document.getElementById(id.slice(1));
      if (target === null) return;
      e.preventDefault();
      setMenuOpen(false);
      lenis.scrollTo(target, { offset: 0, duration: 1.05 });
    };
    document.addEventListener('click', onAnchorClick);

    const ctx = gsap.context(() => {
      // Hero staggered entrance
      gsap.from('.hero__head > *', {
        y: 26,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.08,
        clearProps: 'transform,opacity',
      });
      gsap.from('.collage .look', {
        y: 44,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.07,
        delay: 0.15,
        clearProps: 'transform,opacity',
      });

      // Subtle floating drift on hero columns while scrolling
      rootEl.querySelectorAll<HTMLElement>('[data-col-drift]').forEach((col) => {
        const k = parseFloat(col.dataset.colDrift || '0');
        gsap.to(col, {
          y: k,
          ease: 'none',
          scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
        });
      });

      // Tilted 3-row product wall opposing horizontal scrub (image 1!)
      rootEl.querySelectorAll<HTMLElement>('[data-wall-row]').forEach((row, idx) => {
        const dir = idx % 2 === 0 ? -1 : 1;
        gsap.fromTo(
          row,
          { xPercent: dir * -4 },
          {
            xPercent: dir * 8,
            ease: 'none',
            scrollTrigger: { trigger: '.wall', start: 'top bottom', end: 'bottom top', scrub: 0.5 },
          },
        );
      });

      // Wordmark rise in footer
      const mark = rootEl.querySelector<HTMLElement>('[data-wordmark]');
      if (mark) {
        gsap.fromTo(
          mark,
          { yPercent: 28, opacity: 0.25 },
          {
            yPercent: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: { trigger: mark, start: 'top bottom', end: 'bottom 88%', scrub: true },
          },
        );
      }
    }, rootRef);

    return () => {
      window.removeEventListener('scroll', onScrollHdr);
      document.removeEventListener('click', onAnchorClick);
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
      ctx.revert();
    };
  }, [menuOpen]);

  return (
    <div ref={rootRef}>
      {/* Top Bar (inspired by image 3: nav + theme toggle + TikTok + Instagram + Join) */}
      <header className="hdr" data-hdr>
        <div className="wrap hdr__in">
          <a className="logo" href="#top">
            DapCode
          </a>
          <nav className={`nav ${menuOpen ? 'is-open' : ''}`} id="site-nav" aria-label="Navigasi utama">
            <a href="#katalog" onClick={() => setMenuOpen(false)}>Produk</a>
            <a href="#showcase" onClick={() => setMenuOpen(false)}>Showcase</a>
            <a href="#pembelian" onClick={() => setMenuOpen(false)}>Cara beli</a>
            <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
            <div className="nav__mobile-extra">
              <button
                type="button"
                className="btn btn--line btn--sm"
                onClick={() => {
                  setMenuOpen(false);
                  setAuthMode('login');
                }}
              >
                Masuk
              </button>
              <button
                type="button"
                className="btn btn--sm"
                onClick={() => {
                  setMenuOpen(false);
                  setAuthMode('signup');
                }}
              >
                Join
              </button>
            </div>
          </nav>

          <div className="hdr__tools">
            <button
              type="button"
              className="ibtn"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              aria-label={theme === 'dark' ? 'Ubah ke mode terang' : 'Ubah ke mode gelap'}
              title={theme === 'dark' ? 'Mode terang' : 'Mode gelap'}
            >
              {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
            </button>
            <a className="ibtn hdr__desktop-only" href="#footer" aria-label="TikTok DapCode" title="TikTok">
              <TikTokIcon />
            </a>
            <a className="ibtn hdr__desktop-only" href="#footer" aria-label="Instagram DapCode" title="Instagram">
              <Instagram size={16} />
            </a>
            <span className="hdr__divider hdr__desktop-only" aria-hidden="true" />
            <button
              type="button"
              className="btn btn--line btn--sm hdr__desktop-only"
              onClick={() => setAuthMode('login')}
            >
              Masuk
            </button>
            <button
              type="button"
              className="btn btn--sm hdr__desktop-only"
              onClick={() => setAuthMode('signup')}
            >
              Join
            </button>
            <button
              className="ibtn ibtn--bordered menu-btn"
              type="button"
              aria-expanded={menuOpen}
              aria-controls="site-nav"
              aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* Hero — Dot-matrix background, Title Case headline, 5-column full-bleed folder collage */}
        <section id="hero" className="hero">
          <div className="wrap" style={{ position: 'relative' }}>
            <a className="ring" href={RESTOFLOW_DEMO_URL} target="_blank" rel="noreferrer" aria-label="Buka demo live">
              <svg className="ring__svg" viewBox="0 0 100 100">
                <path id="hero-ring" d="M11 50a39 39 0 1 1 78 0a39 39 0 1 1-78 0" fill="none" />
                <text>
                  <textPath href="#hero-ring" textLength="242" lengthAdjust="spacingAndGlyphs">
                    Buka demo live produk ·
                  </textPath>
                </text>
              </svg>
              <Play size={16} fill="currentColor" />
            </a>

            <button type="button" className="hero__avatar-pill" onClick={() => setAuthMode('signup')}>
              <span className="hero__avatar-circle">DC</span>
              <span>Akun +</span>
            </button>

            <div className="hero__head">
              <h1 className="hero__title">Source Code Web &amp; Aplikasi Tanpa Ribet</h1>
              <p className="hero__sub">
                Kumpulan source code website dan aplikasi siap kustomisasi. Coba live demo, checkout
                lewat Lynk.id, dan kelola semua pembelianmu di dashboard customer.
              </p>
              <div className="hero__actions">
                <a className="btn" href="#katalog">
                  Lihat Katalog <ArrowUpRight size={15} className="btn__arr" />
                </a>
                <a className="btn btn--line" href={RESTOFLOW_DEMO_URL} target="_blank" rel="noreferrer">
                  Demo live
                </a>
              </div>
            </div>

            {/* 5-Column Full-Bleed Folder Collage (matching images 2 & 3) */}
            <div className="collage">
              <div className="collage__col col-a" data-col-drift="-22">
                <figure className="look look--tall tab-l">
                  <FullScreenLaundry />
                </figure>
                <figure className="look look--wide">
                  <FullScreenStore />
                </figure>
              </div>

              <div className="collage__col" data-col-drift="18">
                <figure className="look look--tall tab-l">
                  <FullScreenResto />
                </figure>
              </div>

              <div className="collage__col col-mid" data-col-drift="-14">
                <svg className="burst" viewBox="0 0 40 40" aria-hidden="true">
                  <g fill="currentColor">
                    <circle cx="20" cy="5" r="2.2" />
                    <circle cx="30.6" cy="9.4" r="2.2" />
                    <circle cx="35" cy="20" r="2.2" />
                    <circle cx="30.6" cy="30.6" r="2.2" />
                    <circle cx="20" cy="35" r="2.2" />
                    <circle cx="9.4" cy="30.6" r="2.2" />
                    <circle cx="5" cy="20" r="2.2" />
                    <circle cx="9.4" cy="9.4" r="2.2" />
                    <circle cx="20" cy="20" r="3" />
                  </g>
                </svg>
                <figure className="look look--mid">
                  <FullScreenBarber />
                </figure>
              </div>

              <div className="collage__col" data-col-drift="16">
                <figure className="look look--tall tab-r">
                  <FullScreenAnalytics />
                </figure>
              </div>

              <div className="collage__col col-e" data-col-drift="-24">
                <figure className="look look--tall tab-r">
                  <FullScreenBeauty />
                </figure>
                <figure className="look look--wide">
                  <FullScreenBakery />
                </figure>
              </div>
            </div>
          </div>
        </section>

        {/* Tilted Scrolling Multi-Product Showcase Wall (matching IMAGE 1!) */}
        <section id="showcase" className="wall" aria-label="Kumpulan produk DapCode">
          <div className="wall__tilt">
            <div className="wall__row" data-wall-row>
              <div className="wall__tile"><FullScreenResto /></div>
              <div className="wall__tile"><FullScreenBakery /></div>
              <div className="wall__tile"><FullScreenCode /></div>
              <div className="wall__tile"><FullScreenStore /></div>
              <div className="wall__tile"><FullScreenBeauty /></div>
              <div className="wall__tile"><FullScreenLaundry /></div>
            </div>
            <div className="wall__row" data-wall-row>
              <div className="wall__tile"><FullScreenBarber /></div>
              <div className="wall__tile"><FullScreenAnalytics /></div>
              <div className="wall__tile"><FullScreenResto /></div>
              <div className="wall__tile"><FullScreenBakery /></div>
              <div className="wall__tile"><FullScreenBeauty /></div>
              <div className="wall__tile"><FullScreenCode /></div>
            </div>
            <div className="wall__row" data-wall-row>
              <div className="wall__tile"><FullScreenStore /></div>
              <div className="wall__tile"><FullScreenLaundry /></div>
              <div className="wall__tile"><FullScreenBarber /></div>
              <div className="wall__tile"><FullScreenResto /></div>
              <div className="wall__tile"><FullScreenCode /></div>
              <div className="wall__tile"><FullScreenAnalytics /></div>
            </div>
          </div>
          <div className="wall__scrim" aria-hidden="true" />
          <div className="wall__overlay">
            <h2 className="wall__title">Kumpulan produk dan tampilan siap pakai.</h2>
            <p className="wall__sub">
              RestoFlow sudah dirilis lengkap dengan live demo. Produk lain — LaundryFlow, BeautyFlow,
              BarberFlow, StoreFlow, dan BakeryFlow — disiapkan bertahap.
            </p>
          </div>
        </section>

        {/* Sticky Stacked Folder Catalog */}
        <section id="katalog" className="coll">
          <div className="wrap sec-head">
            <h2 className="h2">Katalog produk DapCode</h2>
            <div className="sec-head__side">
              <p className="lead">
                Buka detail setiap produk untuk melihat fitur, teknologi, dan akses live demo.
              </p>
            </div>
          </div>

          <div className="wrap folders" data-folders>
            {folderProducts.map((product) => {
              const isDarkPlate = product.tone === 'tone-1' || product.tone === 'tone-4';
              return (
                <article key={product.id} className={`folder ${product.tone}`}>
                  <h3 className="folder__tab">
                    <span>{product.name}</span>
                    <span className="folder__tab-status">· {product.statusLabel}</span>
                  </h3>
                  <div className="folder__body">
                    <div className="folder__text">
                      <div>
                        <p className="folder__lead">{product.tagline}</p>
                        <div className="folder__tags">
                          <span>{product.statusLabel}</span>
                          {product.stack.slice(0, 4).map((s) => (
                            <span key={s}>{s}</span>
                          ))}
                        </div>
                      </div>

                      <div className="folder__actions">
                        <button
                          type="button"
                          className={`btn ${isDarkPlate ? 'folder__btn-inv' : 'folder__btn-dark'}`}
                          onClick={() => setSelectedProduct(product)}
                        >
                          Detail {product.name} <ArrowUpRight size={15} className="btn__arr" />
                        </button>
                        {product.demoUrl && (
                          <a
                            className={`btn ${isDarkPlate ? 'folder__btn-line-inv' : 'btn--line'}`}
                            href={product.demoUrl}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Live demo <ExternalLink size={14} />
                          </a>
                        )}
                      </div>
                    </div>

                    <figure className="folder__photo">
                      <ProductMockup variant={product.mockupVariant} />
                    </figure>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Cara Beli & Verifikasi */}
        <section id="pembelian" className="process">
          <div className="wrap sec-head" style={{ marginBottom: 0 }}>
            <h2 className="h2">Cara beli dan akses produk</h2>
            <p className="lead">
              Daftar sekali menggunakan Google atau email &amp; password. Semua pembelian lewat
              Lynk.id diverifikasi lalu masuk ke Dashboard Customer.
            </p>
          </div>
          <ol className="wrap steps">
            {PURCHASE_STEPS.map((step) => (
              <li key={step.title} className="step">
                <span className="step__time">{step.time}</span>
                <h3 className="step__title">{step.title}</h3>
                <p className="step__text">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* 3 Platform Cards */}
        <section className="pricing">
          <div className="wrap plans">
            <article className="plan">
              <span className="plan__tag">Akun</span>
              <h3 className="plan__name">Dashboard Customer</h3>
              <p className="plan__text">
                Login Google atau email &amp; password untuk melihat riwayat dan akses source code yang sudah kamu beli.
              </p>
              <ul className="plan__list">
                <li>Daftar produk terverifikasi</li>
                <li>Status pesanan transparan</li>
                <li>Akses unduhan terpusat</li>
              </ul>
              <button type="button" className="btn btn--line" onClick={() => setAuthMode('signup')}>
                Buat akun
              </button>
            </article>

            <article className="plan plan--main">
              <span className="plan__tag">Checkout utama</span>
              <h3 className="plan__name">Lynk.id Verified</h3>
              <p className="plan__text">
                Pilih produk di katalog, bayar via Lynk.id, lalu email akun &amp; link ID transaksimu diverifikasi.
              </p>
              <ul className="plan__list">
                <li>Source code ZIP + dokumentasi</li>
                <li>Sekali beli, bukan langganan</li>
                <li>Live demo tersedia sebelum beli</li>
              </ul>
              <button type="button" className="btn" onClick={() => setSelectedProduct(restoflow)}>
                Lihat RestoFlow <ArrowUpRight size={15} className="btn__arr" />
              </button>
            </article>

            <article className="plan">
              <span className="plan__tag">Internal</span>
              <h3 className="plan__name">Admin Panel</h3>
              <p className="plan__text">
                Panel internal untuk memverifikasi pembayaran Lynk.id, mengelola akses akun customer, dan katalog produk.
              </p>
              <ul className="plan__list">
                <li>Cocokkan email &amp; link ID order</li>
                <li>Approve akses produk customer</li>
                <li>Kelola status &amp; demo katalog</li>
              </ul>
              <button type="button" className="btn btn--line" onClick={() => setAuthMode('login')}>
                Masuk
              </button>
            </article>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="faq">
          <div className="wrap faq__in">
            <div className="faq__head">
              <h2 className="h2">Pertanyaan umum</h2>
              <p className="lead">
                Info singkat seputar akun, verifikasi pembayaran Lynk.id, dashboard, dan katalog.
              </p>
            </div>
            <div>
              {FAQ_ITEMS.map((item) => (
                <details key={item.q} className="qa">
                  <summary>
                    <span>{item.q}</span>
                    <span className="ibtn ibtn--bordered" aria-hidden="true">
                      <Plus size={16} />
                    </span>
                  </summary>
                  <p className="qa__a">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Dark Footer */}
      <footer className="foot" id="footer">
        <div className="wrap foot__top">
          <div>
            <h2 className="foot__title">Good code, better projects.</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <button
                type="button"
                className="btn"
                style={{ background: '#ffffff', color: '#111111' }}
                onClick={() => setAuthMode('signup')}
              >
                Join DapCode <ArrowUpRight size={15} className="btn__arr" />
              </button>
              <a
                className="btn folder__btn-line-inv"
                href={RESTOFLOW_DEMO_URL}
                target="_blank"
                rel="noreferrer"
              >
                Demo live <ExternalLink size={14} />
              </a>
            </div>
          </div>

          <nav className="foot__cols" aria-label="Footer">
            <div>
              <h3>Produk</h3>
              <ul>
                <li><a className="link" href="#katalog">RestoFlow</a></li>
                <li><a className="link" href="#katalog">LaundryFlow</a></li>
                <li><a className="link" href="#katalog">BeautyFlow</a></li>
                <li><a className="link" href="#katalog">BarberFlow</a></li>
              </ul>
            </div>
            <div>
              <h3>Platform</h3>
              <ul>
                <li><a className="link" href="#showcase">Showcase</a></li>
                <li><a className="link" href="#pembelian">Cara beli</a></li>
                <li><a className="link" href="#faq">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h3>Sosial</h3>
              <ul>
                <li><a className="link" href="#footer">Instagram</a></li>
                <li><a className="link" href="#footer">TikTok</a></li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="wrap foot__mark">
          <span className="wordmark" style={{ ['--len' as string]: 7 }} data-wordmark>
            DapCode
          </span>
        </div>

        <div className="wrap foot__base">
          <span>© 2026 DapCode</span>
          <span>Source code marketplace · Built for real projects</span>
        </div>
      </footer>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onOpenAuth={(mode) => setAuthMode(mode)}
      />
      <AuthModal
        mode={authMode}
        onModeChange={(mode) => setAuthMode(mode)}
        onClose={() => setAuthMode(null)}
      />
    </div>
  );
}

export default App;
