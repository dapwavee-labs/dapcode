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

const TIKTOK_URL = 'https://www.tiktok.com/@dapwave?lang=en';

const TikTokIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.04.86.12V9.4a6.33 6.33 0 0 0-.86-.06A6.34 6.34 0 0 0 3.14 15.7a6.34 6.34 0 0 0 10.82 4.48 6.3 6.3 0 0 0 1.86-4.48V8.81a8.28 8.28 0 0 0 4.84 1.56V6.93c-.36 0-.72-.08-1.07-.24Z" />
  </svg>
);

const AvatarIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="8.2" r="3.8" fill="#f5f5f3" />
    <path d="M4.8 19.6c0-3.4 3.2-5.6 7.2-5.6s7.2 2.2 7.2 5.6" fill="#f5f5f3" />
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

    rootEl.querySelectorAll<HTMLElement>('.collage .look').forEach((card, i) => {
      card.style.setProperty('--fd', `${(3.2 + (i % 3) * 0.7).toFixed(1)}s`);
      card.style.setProperty('--fdl', `${(-i * 0.6).toFixed(1)}s`);
      card.style.setProperty('--fa', `${i % 2 ? 4 : -4}px`);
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
        y: 24,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        stagger: 0.08,
        clearProps: 'transform,opacity',
      });
      gsap.from('.collage .look', {
        y: 40,
        opacity: 0,
        duration: 0.95,
        ease: 'power3.out',
        stagger: 0.06,
        delay: 0.12,
        clearProps: 'transform,opacity',
      });

      // Restored original HTML Sticky Hero -> Flood Zoom-Reveal into tilted product wall!
      const mm = gsap.matchMedia();
      mm.add('(min-width: 901px)', () => {
        const hero = rootEl.querySelector<HTMLElement>('.hero');
        const stage = hero?.querySelector<HTMLElement>('.hero__stage');
        const flood = hero?.querySelector<HTMLElement>('[data-flood]');
        const from = hero?.querySelector<HTMLElement>('[data-flood-from]');
        if (!hero || !stage || !flood || !from) return;

        const startClip = () => {
          const s = stage.getBoundingClientRect();
          const f = from.getBoundingClientRect();
          const r = parseFloat(getComputedStyle(from).borderTopLeftRadius) || 16;
          return `inset(${(f.top - s.top).toFixed(1)}px ${(s.right - f.right).toFixed(1)}px ${(s.bottom - f.bottom).toFixed(1)}px ${(f.left - s.left).toFixed(1)}px round ${r}px)`;
        };
        const drift = (el: HTMLElement) => {
          const s = stage.getBoundingClientRect();
          const f = el.getBoundingClientRect();
          return (f.left + f.width / 2 - (s.left + s.width / 2)) / s.width;
        };

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.55,
            invalidateOnRefresh: true,
          },
        });

        tl.fromTo(
          flood,
          { clipPath: startClip },
          { clipPath: 'inset(0px 0px 0px 0px round 0px)', duration: 0.55, ease: 'power2.inOut' },
          0,
        ).fromTo(flood, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.08 }, 0);

        const head = hero.querySelector('.hero__head');
        if (head) tl.to(head, { yPercent: -40, opacity: 0, duration: 0.35 }, 0);

        hero.querySelectorAll<HTMLElement>('.collage__col').forEach((col) => {
          if (col.contains(from)) return;
          tl.to(
            col,
            {
              x: () => drift(col) * window.innerWidth * 0.45,
              y: () => -Math.abs(drift(col)) * window.innerHeight * 0.5,
              duration: 0.55,
              ease: 'power1.in',
            },
            0,
          );
        });

        // Subtle horizontal scrub on the tilted rows INSIDE the zoomed flood wall!
        flood.querySelectorAll<HTMLElement>('[data-wall-row]').forEach((row, idx) => {
          const dir = idx % 2 === 0 ? -1 : 1;
          tl.fromTo(row, { xPercent: dir * -3 }, { xPercent: dir * 6, duration: 1, ease: 'none' }, 0);
        });

        const overlay = flood.querySelector('.wall__overlay');
        if (overlay) {
          tl.fromTo([...overlay.children], { y: 44, opacity: 0 }, { y: 0, opacity: 1, duration: 0.24, stagger: 0.06, ease: 'power2.out' }, 0.5);
        }
        tl.to({}, { duration: 0.16 });

        // Stacked folders scale & dim (restored from Loudcloth HTML!)
        rootEl.querySelectorAll<HTMLElement>('[data-folders]').forEach((box) => {
          const items = [...box.querySelectorAll<HTMLElement>('.folder')];
          items.forEach((f, i) => {
            const next = items[i + 1];
            const inner = f.querySelector<HTMLElement>('.folder__in');
            const body = f.querySelector<HTMLElement>('.folder__body');
            if (!next || !inner) return;
            const ftl = gsap.timeline({
              defaults: { ease: 'none' },
              scrollTrigger: {
                trigger: next,
                start: 'top bottom',
                end: () => `top ${parseFloat(getComputedStyle(next).top) || 0}px`,
                scrub: true,
                invalidateOnRefresh: true,
              },
            });
            ftl.to(inner, { scale: 0.955 }, 0);
            if (body) ftl.to(body, { '--dim': 0.26 }, 0);
          });
        });
      });

      // Animated Timeline Steps progress bar & glowing dots (real DOM bar scrub!)
      rootEl.querySelectorAll<HTMLElement>('[data-steps]').forEach((list) => {
        const steps = [...list.querySelectorAll<HTMLElement>('.step')];
        const bar = list.querySelector<HTMLElement>('.steps__progress');
        let marks: number[] = [];
        mm.add({ wide: '(min-width: 821px)', narrow: '(max-width: 820px)' }, (mc) => {
          const down = Boolean(mc.conditions?.narrow);
          const measure = () => {
            const r = list.getBoundingClientRect();
            marks = steps.map((s) => {
              const b = s.getBoundingClientRect();
              return down ? (b.top - r.top) / Math.max(1, r.height) : (b.left - r.left) / Math.max(1, r.width);
            });
          };
          measure();
          if (bar) {
            gsap.fromTo(
              bar,
              down ? { scaleY: 0, scaleX: 1 } : { scaleX: 0, scaleY: 1 },
              {
                ...(down ? { scaleY: 1 } : { scaleX: 1 }),
                ease: 'none',
                scrollTrigger: {
                  trigger: list,
                  start: down ? 'top 80%' : 'top 86%',
                  end: down ? 'bottom 58%' : 'top 36%',
                  scrub: 0.35,
                  onRefresh: measure,
                  onUpdate: (self) => {
                    steps.forEach((s, i) => s.classList.toggle('is-on', self.progress >= (marks[i] || 0) - 0.02));
                  },
                },
              },
            );
          }
        });
      });

      // Animated FAQ rules (restored from Loudcloth HTML!)
      rootEl.querySelectorAll<HTMLElement>('[data-rules]').forEach((list) => {
        const rows = list.querySelectorAll<HTMLElement>('.qa');
        gsap.fromTo(
          rows,
          { '--rule': 0 },
          {
            '--rule': 1,
            ease: 'none',
            stagger: 0.14,
            scrollTrigger: { trigger: list, start: 'top 86%', end: 'bottom 70%', scrub: 0.45 },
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
      {/* Top Bar */}
      <header className="hdr" data-hdr>
        <div className="wrap hdr__in">
          <a className="logo" href="#top">
            DapCode
          </a>
          <nav className={`nav ${menuOpen ? 'is-open' : ''}`} id="site-nav" aria-label="Navigasi utama">
            <a href="#katalog" onClick={() => setMenuOpen(false)}>Produk</a>
            <a href="#pembelian" onClick={() => setMenuOpen(false)}>Cara beli</a>
            <a href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
            <div className="nav__mobile-extra">
              <a className="ibtn ibtn--bordered" href={TIKTOK_URL} target="_blank" rel="noreferrer" aria-label="TikTok DapCode">
                <TikTokIcon />
              </a>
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
            <a
              className="ibtn hdr__desktop-only"
              href={TIKTOK_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="TikTok DapCode"
              title="TikTok @dapwave"
            >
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
        {/* Sticky Hero -> Scroll Zoom-Reveal into Tilted Multi-Product Wall */}
        <section id="hero" className="hero">
          <div className="hero__stage">
            <div className="wrap hero__head">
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

              <a
                className="avatar-pill"
                href={TIKTOK_URL}
                target="_blank"
                rel="noreferrer"
                aria-label="Kunjungi profil TikTok @dapwave"
                title="TikTok @dapwave"
              >
                <span className="avatar-pill__img">
                  <AvatarIcon />
                </span>
                <span className="avatar-pill__plus">
                  <Plus size={15} strokeWidth={2.4} />
                </span>
              </a>

              <h1 className="hero__title">Source Code Web &amp; Aplikasi Tanpa Ribet</h1>
              <div className="hero__actions">
                <a className="btn" href="#katalog">
                  Lihat Katalog <ArrowUpRight size={15} className="btn__arr" />
                </a>
                <a className="btn btn--line" href={RESTOFLOW_DEMO_URL} target="_blank" rel="noreferrer">
                  Demo live
                </a>
              </div>
            </div>

            {/* 5-Column Full-Bleed Folder Collage */}
            <div className="wrap collage">
              <div className="collage__col col-a">
                <figure className="look look--tall tab-l">
                  <FullScreenLaundry />
                </figure>
                <figure className="look look--wide">
                  <FullScreenStore />
                </figure>
              </div>

              <div className="collage__col">
                <figure className="look look--resto-card">
                  <FullScreenResto />
                </figure>
                <figure className="look look--wide">
                  <FullScreenCode />
                </figure>
              </div>

              <div className="collage__col col-mid">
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
                <figure className="look look--mid" data-flood-from>
                  <FullScreenBarber />
                </figure>
              </div>

              <div className="collage__col">
                <figure className="look look--tall tab-r">
                  <FullScreenAnalytics />
                </figure>
              </div>

              <div className="collage__col col-e">
                <figure className="look look--tall tab-r">
                  <FullScreenBeauty />
                </figure>
                <figure className="look look--wide">
                  <FullScreenBakery />
                </figure>
              </div>
            </div>

            {/* Zoom-In Flood Wall of Products (original HTML scroll-zoom mechanic!) */}
            <div className="flood" data-flood aria-label="Kumpulan produk DapCode">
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
                  RestoFlow sudah dirilis lengkap dengan live demo. Produk berikutnya disiapkan
                  bertahap dengan desain dan fungsi berbeda untuk tiap industri.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Sticky Stacked Folder Catalog */}
        <section id="katalog" className="coll">
          <div className="wrap sec-head">
            <h2 className="h2">Katalog produk pilihan</h2>
            <div className="sec-head__side">
              <p className="lead">
                Buka detail setiap produk untuk melihat fitur, teknologi, dan akses live demo.
              </p>
            </div>
          </div>

          <div className="wrap folders" data-folders>
            {folderProducts.map((product) => {
              const isDarkPlate = product.tone === 'tone-1' || product.tone === 'tone-4';
              const mobileCompanion =
                product.mockupVariant === 'resto' ? (
                  <FullScreenAnalytics />
                ) : product.mockupVariant === 'laundry' ? (
                  <FullScreenLaundry />
                ) : product.mockupVariant === 'beauty' ? (
                  <FullScreenBeauty />
                ) : (
                  <FullScreenBarber />
                );
              return (
                <article key={product.id} className={`folder ${product.tone}`}>
                  <div className="folder__in">
                    <h3 className="folder__tab">
                      <span
                        className={`folder__dot ${product.status === 'released' ? 'is-live' : ''}`}
                        aria-hidden="true"
                      />
                      <span>{product.name}</span>
                    </h3>
                    <div className="folder__body">
                      <div className="folder__text">
                        <div>
                          <p className="folder__eyebrow">
                            <span
                              className={`folder__status-text ${product.status === 'released' ? 'is-live' : ''}`}
                            >
                              {product.status === 'released' ? 'Tersedia' : 'Segera hadir'}
                            </span>
                            <span className="folder__sep" aria-hidden="true">/</span>
                            <span>{product.category}</span>
                          </p>
                          <p className="folder__lead">{product.tagline}</p>
                          <p className="folder__stack">
                            {product.stack.join(' · ')}
                          </p>
                        </div>

                        <div className="folder__stat">
                          <span className="folder__stat-num">{product.metricNumber}</span>
                          <span className="folder__stat-label">{product.metricLabel}</span>
                        </div>

                        <div className="folder__actions">
                          <button
                            type="button"
                            className={`btn ${isDarkPlate ? 'btn-plate-light' : 'btn-plate-dark'}`}
                            onClick={() => setSelectedProduct(product)}
                          >
                            Detail {product.name} <ArrowUpRight size={15} className="btn__arr" />
                          </button>
                          {product.demoUrl && (
                            <a
                              className={`btn ${isDarkPlate ? 'btn-plate-light-line' : 'btn-plate-dark-line'}`}
                              href={product.demoUrl}
                              target="_blank"
                              rel="noreferrer"
                            >
                              Live demo <ExternalLink size={14} />
                            </a>
                          )}
                        </div>
                      </div>

                      <div className="folder__stage">
                        <div className="folder__desktop">
                          <ProductMockup variant={product.mockupVariant} />
                        </div>
                        <div className="folder__mobile" aria-hidden="true">
                          {mobileCompanion}
                        </div>
                      </div>
                    </div>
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
          <ol className="wrap steps" data-steps>
            <span className="steps__progress" aria-hidden="true" />
            {PURCHASE_STEPS.map((step) => (
              <li key={step.title} className="step">
                <span className="step__dot" aria-hidden="true" />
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
              <span className="plan__tab">Alur Utama</span>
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
            <div data-rules>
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
                className="btn btn-plate-light"
                onClick={() => setAuthMode('signup')}
              >
                Join DapCode <ArrowUpRight size={15} className="btn__arr" />
              </button>
              <a
                className="btn btn-plate-light-line"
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
                <li><a className="link" href="#hero">Showcase</a></li>
                <li><a className="link" href="#pembelian">Cara beli</a></li>
                <li><a className="link" href="#faq">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h3>Sosial</h3>
              <ul>
                <li><a className="link" href={TIKTOK_URL} target="_blank" rel="noreferrer">TikTok</a></li>
                <li><a className="link" href="#footer">Instagram</a></li>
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
