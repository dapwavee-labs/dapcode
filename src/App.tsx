import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Layers,
  LayoutDashboard,
  Menu,
  Play,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import {
  ECOSYSTEM_PLATES,
  FAQ_ITEMS,
  PRINCIPLES,
  PRODUCTS,
  PURCHASE_STEPS,
  RESTOFLOW_DEMO_URL,
  type ProductItem,
} from './data/catalog';
import {
  HeroCardAuth,
  HeroCardCenter,
  HeroCardCode,
  HeroCardMetric,
  HeroCardStack,
  HeroCardZip,
  ProductMockup,
} from './components/ProductVisuals';
import { ProductModal } from './components/ProductModal';
import { AuthModal, type AuthMode } from './components/AuthModal';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [authMode, setAuthMode] = useState<AuthMode | null>(null);

  const folderProducts = PRODUCTS.slice(0, 4);
  const restoflow = PRODUCTS[0];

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
      card.style.setProperty('--fd', `${(3.4 + (i % 3) * 0.7).toFixed(1)}s`);
      card.style.setProperty('--fdl', `${(-i * 0.55).toFixed(1)}s`);
      card.style.setProperty('--fa', `${i % 2 ? 4 : -4}px`);
    });

    rootEl.querySelectorAll<HTMLElement>('[data-plates]').forEach((list) => {
      const items = [...list.children] as HTMLElement[];
      const c = (items.length - 1) / 2;
      items.forEach((li, i) => {
        li.style.setProperty('--arch', c ? (1 - Math.abs(i - c) / c).toFixed(3) : '0');
      });
    });

    if (!html.classList.contains('motion')) {
      return () => {
        window.removeEventListener('scroll', onScrollHdr);
      };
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
      lenis.scrollTo(target, { offset: 0, duration: 1.1 });
    };
    document.addEventListener('click', onAnchorClick);

    const ctx = gsap.context(() => {
      const reveals = [...rootEl.querySelectorAll<HTMLElement>('[data-reveal]')];
      reveals.forEach((el) => {
        if (el.dataset.reveal === 'stagger') {
          [...el.children].forEach((k, i) => (k as HTMLElement).style.setProperty('--d', String(i)));
        }
      });
      html.classList.add('rv');
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((en) => {
            if (!en.isIntersecting) return;
            io.unobserve(en.target);
            en.target.classList.add('is-in');
          });
        },
        { rootMargin: '0px 0px -4% 0px' },
      );
      reveals.forEach((el) => io.observe(el));

      const mm = gsap.matchMedia();
      mm.add('(min-width: 781px)', () => {
        const hero = rootEl.querySelector<HTMLElement>('.hero');
        const stage = hero?.querySelector<HTMLElement>('.hero__stage');
        const flood = hero?.querySelector<HTMLElement>('[data-flood]');
        const from = hero?.querySelector<HTMLElement>('[data-flood-from]');
        if (!hero || !stage || !flood || !from) return;

        const heroObs = new IntersectionObserver(([en]) => {
          hero.classList.toggle('is-still', !en.isIntersecting);
        });
        heroObs.observe(hero);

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
        if (head) tl.to(head, { yPercent: -45, opacity: 0, duration: 0.35 }, 0);

        hero.querySelectorAll<HTMLElement>('.collage__col').forEach((col) => {
          if (col.contains(from)) return;
          tl.to(
            col,
            {
              x: () => drift(col) * window.innerWidth * 0.45,
              y: () => -Math.abs(drift(col)) * window.innerHeight * 0.55,
              duration: 0.55,
              ease: 'power1.in',
            },
            0,
          );
        });

        const text = flood.querySelector('.flood__text');
        if (text) {
          [...text.children].forEach((el, i) => {
            tl.fromTo(el, { y: 56, opacity: 0 }, { y: 0, opacity: 1, duration: 0.24, ease: 'power2.out' }, 0.48 + i * 0.06);
          });
        }
        tl.to({}, { duration: 0.18 });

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
            if (body) ftl.to(body, { '--dim': 0.22 }, 0);
          });
        });

        rootEl.querySelectorAll<HTMLElement>('[data-drift]').forEach((el) => {
          const k = parseFloat(el.dataset.drift || '0.12');
          gsap.fromTo(
            el,
            { yPercent: k * 40 },
            {
              yPercent: -k * 40,
              ease: 'none',
              scrollTrigger: { trigger: el.parentElement || el, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          );
        });

        return () => heroObs.disconnect();
      });

      rootEl.querySelectorAll<HTMLElement>('[data-steps]').forEach((list) => {
        const steps = [...list.querySelectorAll<HTMLElement>('.step')];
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
          gsap.fromTo(
            list,
            { '--prog': 0 },
            {
              '--prog': 1,
              ease: 'none',
              scrollTrigger: {
                trigger: list,
                start: down ? 'top 78%' : 'top 80%',
                end: down ? 'bottom 62%' : 'top 36%',
                scrub: 0.4,
                onRefresh: measure,
                onUpdate: (self) => {
                  steps.forEach((s, i) => s.classList.toggle('is-on', self.progress >= (marks[i] || 0) - 0.01));
                },
              },
            },
          );
        });
      });

      rootEl.querySelectorAll<HTMLElement>('[data-marquee]').forEach((row) => {
        const track = row.firstElementChild as HTMLElement | null;
        if (!track || !track.children.length) return;
        track.classList.add('is-running');
        const tween = gsap.to(track, {
          xPercent: -50,
          ease: 'none',
          repeat: -1,
          duration: Math.max(24, track.scrollWidth / 52),
          paused: true,
        });
        let over = false;
        let seen = false;
        const sync = () => (seen && !over ? tween.resume() : tween.pause());
        row.addEventListener('mouseenter', () => { over = true; sync(); });
        row.addEventListener('mouseleave', () => { over = false; sync(); });
        ScrollTrigger.create({
          trigger: row,
          start: 'top bottom',
          end: 'bottom top',
          onToggle: (self) => { seen = self.isActive; sync(); },
        });
      });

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

      const mark = rootEl.querySelector<HTMLElement>('[data-wordmark]');
      if (mark) {
        gsap.fromTo(
          mark,
          { yPercent: 32, opacity: 0.2 },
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
      {/* Fixed Editorial Header */}
      <header className="hdr" data-hdr>
        <div className="wrap hdr__in">
          <a className="logo" href="#top">
            DapCode
          </a>
          <nav className={`nav ${menuOpen ? 'is-open' : ''}`} id="site-nav" aria-label="Navigasi utama">
            <a className="link" href="#top" onClick={() => setMenuOpen(false)}>Beranda</a>
            <a className="link" href="#katalog" onClick={() => setMenuOpen(false)}>Katalog</a>
            <a className="link" href="#ekosistem" onClick={() => setMenuOpen(false)}>Roadmap</a>
            <a className="link" href="#pembelian" onClick={() => setMenuOpen(false)}>Cara Beli</a>
            <a className="link" href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
            <div className="nav__auth-row">
              <button
                type="button"
                className="btn btn--line btn--sm nav__extra"
                onClick={() => {
                  setMenuOpen(false);
                  setAuthMode('login');
                }}
              >
                Masuk
              </button>
              <button
                type="button"
                className="btn btn--sm nav__extra"
                onClick={() => {
                  setMenuOpen(false);
                  setAuthMode('signup');
                }}
              >
                Daftar <ArrowUpRight size={14} className="btn__arr" />
              </button>
            </div>
          </nav>
          <div className="hdr__tools">
            <button
              type="button"
              className="btn btn--line btn--sm hdr__auth-btn"
              onClick={() => setAuthMode('login')}
            >
              Masuk
            </button>
            <button
              type="button"
              className="btn btn--sm hdr__auth-btn"
              onClick={() => setAuthMode('signup')}
            >
              Daftar <ArrowUpRight size={14} className="btn__arr" />
            </button>
            <button
              className="ibtn menu-btn"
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
        {/* Hero with sticky collage & flood reveal */}
        <section id="hero" className="hero">
          <div className="hero__stage">
            <div className="wrap hero__head">
              <a className="ring" href={RESTOFLOW_DEMO_URL} target="_blank" rel="noreferrer" aria-label="Buka live demo RestoFlow">
                <svg className="ring__svg" viewBox="0 0 100 100">
                  <path id="ring-path" d="M11 50a39 39 0 1 1 78 0a39 39 0 1 1-78 0" fill="none" />
                  <text>
                    <textPath href="#ring-path" textLength="242" lengthAdjust="spacingAndGlyphs">
                      New Release · RestoFlow ·
                    </textPath>
                  </text>
                </svg>
                <Play size={18} className="ring__play" fill="currentColor" />
              </a>

              <p className="hero__kicker">Digital Source Code Marketplace</p>
              <h1 className="hero__title">GOOD CODE. BETTER PROJECTS.</h1>

              <button type="button" className="crew" onClick={() => setAuthMode('signup')}>
                <span className="crew__dot" />
                <span>Daftar Akun</span>
              </button>
            </div>

            <div className="wrap collage">
              <div className="collage__col col-a">
                <figure className="look look--xl">
                  <HeroCardCode />
                </figure>
                <figure className="look look--sm">
                  <HeroCardMetric num="01" label="Produk dirilis" />
                </figure>
              </div>
              <div className="collage__col col-b">
                <figure className="look look--xxl">
                  <HeroCardStack />
                </figure>
              </div>
              <div className="collage__col col-c">
                <svg className="burst" viewBox="0 0 40 40" aria-hidden="true">
                  <g stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                    <line x1="20" y1="3" x2="20" y2="37" />
                    <line x1="3" y1="20" x2="37" y2="20" />
                    <line x1="8" y1="8" x2="32" y2="32" />
                    <line x1="32" y1="8" x2="8" y2="32" />
                  </g>
                </svg>
                <figure className="look look--md" data-flood-from>
                  <HeroCardCenter />
                </figure>
                <a className="btn btn--cta" href="#katalog">
                  Jelajahi Katalog <ArrowUpRight size={15} className="btn__arr" />
                </a>
              </div>
              <div className="collage__col col-d">
                <figure className="look look--xxl">
                  <HeroCardAuth />
                </figure>
              </div>
              <div className="collage__col col-e">
                <figure className="look look--xl">
                  <HeroCardZip />
                </figure>
                <figure className="look look--sm">
                  <HeroCardMetric num="05" label="Segera hadir" dark />
                </figure>
              </div>
            </div>

            <div className="flood" data-flood>
              <div className="flood__grid-bg" aria-hidden="true" />
              <div className="flood__watermark" aria-hidden="true">DAPCODE</div>
              <div className="wrap flood__text">
                <h2 className="flood__title">Source code siap kustomisasi untuk proyek nyata.</h2>
                <div>
                  <p className="flood__lead">
                    Jelajahi katalog, coba live demo asli, checkout via Lynk.id, dan kelola semua
                    produk yang sudah kamu beli dari Dashboard Customer.
                  </p>
                  <div className="flood__meta">
                    <span>Not SaaS</span>
                    <span>Lynk.id Verified</span>
                    <span>Customer Dashboard</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Intro Statement */}
        <section id="intro" className="intro">
          <div className="wrap intro__in">
            <figure className="voice" data-reveal>
              <p className="voice__mark">DAPCODE</p>
              <blockquote className="voice__text">
                <p>
                  Source code website dan aplikasi yang modern, fungsional, dan mudah dikustomisasi
                  — dari developer untuk developer, freelancer, agency, dan kebutuhan bisnis.
                </p>
              </blockquote>
              <figcaption className="voice__who">
                <span className="sign">Good Code. Better Projects.</span>
              </figcaption>
            </figure>

            <button
              type="button"
              className="feature"
              data-reveal
              onClick={() => setSelectedProduct(restoflow)}
              style={{ textAlign: 'left' }}
            >
              <span className="feature__row">
                <span className="feature__num">01</span>
                <span className="feature__label">Rilis perdana · Live demo aktif</span>
                <span className="ibtn ibtn--bare">
                  <ArrowRight size={18} />
                </span>
              </span>
              <span className="feature__title">
                RestoFlow — Sore &amp; Saji (Menu Digital &amp; WhatsApp Ordering)
              </span>
            </button>
          </div>
        </section>

        {/* Sticky Stacked Folder Catalog */}
        <section id="katalog" className="coll">
          <div className="wrap sec-head">
            <h2 className="h2">Katalog produk untuk berbagai industri</h2>
            <div className="sec-head__side" data-reveal>
              <p className="lead">
                <strong>RestoFlow</strong> menjadi rilis pertama kami dengan live demo asli. Produk
                berikutnya disiapkan bertahap dengan desain dan kebutuhan teknis berbeda.
              </p>
              <a className="link" href="#ekosistem">Lihat semua lini produk</a>
            </div>
          </div>

          <div className="wrap folders" data-folders>
            {folderProducts.map((product) => (
              <article key={product.id} className={`folder ${product.tone}`}>
                <div className="folder__in">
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

                      <p className="folder__meta">
                        <span className="folder__num">{product.metricNumber}</span>
                        <span>{product.metricLabel}</span>
                      </p>

                      <div className="folder__actions">
                        <button
                          type="button"
                          className={`btn ${product.tone === 'tone-1' || product.tone === 'tone-4' ? 'btn--inv' : ''}`}
                          onClick={() => setSelectedProduct(product)}
                        >
                          Detail {product.name} <ArrowUpRight size={15} className="btn__arr" />
                        </button>
                        {product.demoUrl && (
                          <a
                            className={`btn btn--line ${product.tone === 'tone-1' || product.tone === 'tone-4' ? 'btn--line-inv' : ''}`}
                            href={product.demoUrl}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Live Demo <ExternalLink size={14} />
                          </a>
                        )}
                      </div>
                    </div>

                    <figure className="folder__photo">
                      <ProductMockup variant={product.mockupVariant} />
                    </figure>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 5-Column Arched Ecosystem Plates */}
        <section id="ekosistem" className="range">
          <div className="wrap sec-head">
            <h2 className="h2">Enam produk. Satu katalog berkembang.</h2>
            <div className="sec-head__side" data-reveal>
              <p className="lead">
                Bukan hanya restoran — DapCode menyiapkan katalog lintas industri dari kuliner,
                laundry, kecantikan, barbershop, retail, hingga bakery.
              </p>
              <a className="link" href="#showcase">Lihat highlight katalog</a>
            </div>
          </div>

          <ul className="wrap plates" data-plates>
            {ECOSYSTEM_PLATES.map((plate, i) => {
              const target = PRODUCTS.find((p) => p.id === plate.id) || restoflow;
              return (
                <li key={plate.id} className={`plate ${plate.tone}`}>
                  <button type="button" className="plate__card" onClick={() => setSelectedProduct(target)}>
                    <div className="plate__top">
                      <span className="plate__idx">0{i + 1}</span>
                      <span className="plate__status">{plate.status}</span>
                    </div>
                    <p className="plate__mid">{plate.product}</p>
                    <div>
                      <h3 className="plate__name">{plate.name}</h3>
                      <p className="plate__count">{plate.detail}</p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Multi-Product Showcase Grid (Not RestoFlow-only) */}
        <section id="showcase" className="lookbook">
          <div className="wrap lookbook__head">
            <span className="status-pill is-released">Katalog Pilihan</span>
            <h2 className="lookbook__title">Produk &amp; platform</h2>
            <p className="lead">
              Satu etalase untuk mencoba live demo, membeli source code, dan mengelola semua akses
              produkmu di satu tempat.
            </p>
          </div>

          <div className="wrap gallery">
            <div className="gallery__col gallery__col--a" data-drift="0.06">
              <figure className="shot">
                <div className="shot__card" style={{ padding: 12 }}>
                  <ProductMockup variant="resto" />
                </div>
                <figcaption>
                  <span>RestoFlow · Sore &amp; Saji</span>
                  <span>Live Demo</span>
                </figcaption>
              </figure>
              <figure className="shot">
                <div className="shot__card shot__card--dark">
                  <Sparkles size={20} />
                  <h3>BeautyFlow</h3>
                  <p>Etalase kosmetik dan skincare dengan filter produk, varian shade, dan alur pesan rapi.</p>
                </div>
                <figcaption><span>03 · Katalog Kecantikan</span><span>Segera Hadir</span></figcaption>
              </figure>
            </div>

            <div className="gallery__col gallery__col--b" data-drift="0.14">
              <figure className="shot">
                <div className="shot__card shot__card--dark shot__card--tall">
                  <LayoutDashboard size={22} />
                  <h3>Dashboard Customer</h3>
                  <p>
                    Setelah login dan transaksi Lynk.id diverifikasi sesuai email akunmu, seluruh
                    produk yang sudah kamu beli otomatis tampil di dashboard pribadi.
                  </p>
                  <button type="button" className="btn btn--inv btn--sm" onClick={() => setAuthMode('signup')}>
                    Daftar Akun <ArrowUpRight size={14} className="btn__arr" />
                  </button>
                </div>
                <figcaption><span>Akses Terpusat</span><span>Customer Area</span></figcaption>
              </figure>
              <figure className="shot">
                <div className="shot__card">
                  <Layers size={20} />
                  <h3>LaundryFlow</h3>
                  <p>Pencatatan transaksi, data pelanggan, status pengerjaan, nota digital, dan laporan.</p>
                </div>
                <figcaption><span>02 · Manajemen Laundry</span><span>Segera Hadir</span></figcaption>
              </figure>
            </div>

            <div className="gallery__col gallery__col--c" data-drift="0.09">
              <figure className="shot">
                <div className="shot__card">
                  <ShoppingBag size={20} />
                  <h3>StoreFlow &amp; BakeryFlow</h3>
                  <p>Solusi katalog retail dan sistem pre-order roti/hampers yang siap dikembangkan.</p>
                </div>
                <figcaption><span>05–06 · Retail &amp; Bakery</span><span>Segera Hadir</span></figcaption>
              </figure>
              <figure className="shot">
                <div className="shot__card shot__card--dark">
                  <ShieldCheck size={20} />
                  <h3>Admin Panel</h3>
                  <p>Kontrol verifikasi pembayaran Lynk.id, pencocokan email pembeli, dan rilis produk baru.</p>
                </div>
                <figcaption><span>Verifikasi Aman</span><span>Internal System</span></figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* Cara Beli & Verifikasi Timeline */}
        <section id="pembelian" className="process">
          <div className="wrap process__head">
            <div className="process__copy">
              <span className="mono">Alur Pembelian</span>
              <h2 className="h2">Dari katalog hingga masuk ke Dashboard</h2>
              <p className="lead" data-reveal>
                DapCode bukan langganan bulanan. Daftar akun sekali, bayar lewat Lynk.id, lalu
                produkmu akan tampil di dashboard setelah diverifikasi.
              </p>
            </div>

            <div className="process__panel" data-reveal>
              <span className="process__panel-label">SISTEM AKUN &amp; VERIFIKASI</span>
              <div className="process__flow">
                <span>Google Login</span>
                <span>Email &amp; Password</span>
                <span>Lynk.id Checkout</span>
                <span>Verifikasi Admin</span>
                <span>Customer Dashboard</span>
              </div>
              <div className="process__pillars">
                <span>Email akun dicocokkan dengan transaksi.</span>
                <span>Riwayat produk tersimpan rapi di dashboard.</span>
              </div>
            </div>
          </div>

          <ol className="wrap steps" data-steps>
            {PURCHASE_STEPS.map((step) => (
              <li key={step.title} className="step">
                <span className="step__dot" aria-hidden="true" />
                <p className="step__time">{step.time}</p>
                <h3 className="step__title">{step.title}</h3>
                <p className="step__text">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Principles Marquee */}
        <section id="prinsip" className="voices">
          <div className="voices__row" data-marquee>
            <ul className="voices__track">
              {[...PRINCIPLES, ...PRINCIPLES].map((item, idx) => (
                <li key={`${item.tag}-${idx}`} className="review" aria-hidden={idx >= PRINCIPLES.length}>
                  <p>{item.text}</p>
                  <span className="review__tag">{item.tag}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Account & Checkout Summary Cards */}
        <section className="pricing">
          <div className="wrap plans" data-reveal="stagger">
            <article className="plan">
              <h3 className="plan__name">Akun Customer</h3>
              <p className="plan__price">
                <span className="plan__num">Login</span>
                <span className="plan__per">Google / Email</span>
              </p>
              <p className="plan__text">
                Masuk dengan akun Google atau buat akun baru dengan email dan password sendiri.
              </p>
              <ul className="plan__list">
                <li>Simpan daftar produk yang sudah dibeli</li>
                <li>Status verifikasi pembelian transparan</li>
                <li>Akses unduhan source code terpusat</li>
              </ul>
              <button type="button" className="btn btn--line" onClick={() => setAuthMode('signup')}>
                Daftar Akun
              </button>
            </article>

            <article className="plan plan--main">
              <p className="plan__tab">Alur Utama</p>
              <h3 className="plan__name">Checkout Lynk.id</h3>
              <p className="plan__price">
                <span className="plan__num">Verified</span>
                <span className="plan__per">Email + Link ID</span>
              </p>
              <p className="plan__text">
                Pilih produk di katalog, bayar lewat Lynk.id, dan transaksi dicocokkan sesuai email akunmu.
              </p>
              <ul className="plan__list">
                <li>Paket source code ZIP + dokumentasi</li>
                <li>Tanpa biaya langganan bulanan</li>
                <li>Live demo tersedia sebelum membeli</li>
                <li>Otomatis masuk dashboard setelah verifikasi</li>
              </ul>
              <button type="button" className="btn btn--inv" onClick={() => setSelectedProduct(restoflow)}>
                Cek RestoFlow <ArrowUpRight size={15} className="btn__arr" />
              </button>
            </article>

            <article className="plan">
              <h3 className="plan__name">Admin Panel</h3>
              <p className="plan__price">
                <span className="plan__num">Kontrol</span>
                <span className="plan__per">Order &amp; Katalog</span>
              </p>
              <p className="plan__text">
                Sistem internal untuk memverifikasi pembayaran Lynk.id, akun customer, dan rilis produk.
              </p>
              <ul className="plan__list">
                <li>Verifikasi transaksi &amp; link ID pembeli</li>
                <li>Kelola status akses per customer</li>
                <li>Update katalog &amp; tautan live demo</li>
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
              <p className="lead" data-reveal>
                Informasi singkat seputar akun, verifikasi Lynk.id, dashboard customer, dan katalog produk.
              </p>
              <button type="button" className="link" onClick={() => setAuthMode('signup')} style={{ width: 'max-content' }}>
                Buat akun DapCode
              </button>
            </div>
            <div className="faq__list" data-rules>
              {FAQ_ITEMS.map((item) => (
                <details key={item.q} className="qa">
                  <summary>
                    <span>{item.q}</span>
                    <span className="ibtn" aria-hidden="true">
                      <Plus size={18} />
                    </span>
                  </summary>
                  <p className="qa__a">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Dark Editorial Footer — No GitHub link, No DapWave */}
      <footer className="foot" id="footer">
        <div className="wrap foot__top">
          <div>
            <h2 className="foot__title">GOOD CODE. BETTER PROJECTS.</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <button type="button" className="btn btn--inv" onClick={() => setAuthMode('signup')}>
                Daftar Akun <ArrowUpRight size={15} className="btn__arr" />
              </button>
              <a className="btn btn--line btn--line-inv" href={RESTOFLOW_DEMO_URL} target="_blank" rel="noreferrer">
                Demo RestoFlow <ExternalLink size={14} />
              </a>
            </div>
          </div>

          <nav className="foot__cols" aria-label="Footer">
            <div>
              <h3>Katalog</h3>
              <ul>
                <li><a className="link" href="#katalog">RestoFlow (Dirilis)</a></li>
                <li><a className="link" href="#ekosistem">LaundryFlow</a></li>
                <li><a className="link" href="#ekosistem">BeautyFlow</a></li>
                <li><a className="link" href="#ekosistem">BarberFlow</a></li>
              </ul>
            </div>
            <div>
              <h3>Platform</h3>
              <ul>
                <li><a className="link" href="#pembelian">Cara Beli</a></li>
                <li><a className="link" href="#showcase">Dashboard Customer</a></li>
                <li><a className="link" href="#faq">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h3>Akun</h3>
              <ul>
                <li><button type="button" className="link" onClick={() => setAuthMode('login')}>Masuk</button></li>
                <li><button type="button" className="link" onClick={() => setAuthMode('signup')}>Daftar</button></li>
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
          <p>
            <span>Source Code Marketplace</span>
            <span>Not a SaaS Subscription</span>
          </p>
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
