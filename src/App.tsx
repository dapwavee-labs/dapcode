import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Menu,
  MessageCircle,
  Play,
  Plus,
  Search,
  ShoppingBag,
  Smartphone,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  ECOSYSTEM_PLATES,
  FAQ_ITEMS,
  PRINCIPLES,
  PROCESS_STEPS,
  PRODUCTS,
  REPO_URL,
  TRANSPARENCY_BARS,
  type ProductItem,
} from './data/catalog';
import {
  HeroCardCenter,
  HeroCardCode,
  HeroCardMetric,
  HeroCardStack,
  HeroCardWorkflow,
  HeroCardZip,
  ProductMockup,
} from './components/ProductVisuals';
import { ProductModal } from './components/ProductModal';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);

  const folderProducts = PRODUCTS.slice(0, 4);
  const restoflow = PRODUCTS[0];

  useEffect(() => {
    const rootEl = rootRef.current;
    const html = document.documentElement;
    if (!rootEl) return;

    // Header hide/show on scroll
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

    // Folders CSS vars
    rootEl.querySelectorAll<HTMLElement>('[data-folders]').forEach((box) => {
      const items = [...box.querySelectorAll<HTMLElement>('.folder')];
      const n = items.length;
      items.forEach((f, i) => {
        f.style.setProperty('--i', String(i));
        f.style.setProperty('--p', n > 1 ? (i / (n - 1)).toFixed(3) : '0');
      });
    });

    // Collage float timing
    rootEl.querySelectorAll<HTMLElement>('.collage .look').forEach((card, i) => {
      card.style.setProperty('--fd', `${(3.4 + (i % 3) * 0.7).toFixed(1)}s`);
      card.style.setProperty('--fdl', `${(-i * 0.55).toFixed(1)}s`);
      card.style.setProperty('--fa', `${i % 2 ? 4 : -4}px`);
    });

    // Arched plates CSS vars
    rootEl.querySelectorAll<HTMLElement>('[data-plates]').forEach((list) => {
      const items = [...list.children] as HTMLElement[];
      const c = (items.length - 1) / 2;
      items.forEach((li, i) => {
        li.style.setProperty('--arch', c ? (1 - Math.abs(i - c) / c).toFixed(3) : '0');
      });
    });

    // Bar widths
    rootEl.querySelectorAll<HTMLElement>('[data-chart] .bar').forEach((bar) => {
      const v = parseFloat(bar.querySelector('.bar__value')?.textContent || '0');
      const fill = bar.querySelector<HTMLElement>('.bar__fill');
      if (fill && !Number.isNaN(v)) fill.style.width = `${Math.max(0, Math.min(100, v))}%`;
    });

    if (!html.classList.contains('motion')) {
      return () => {
        window.removeEventListener('scroll', onScrollHdr);
      };
    }

    // Lenis smooth scroll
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
      lenis.scrollTo(target, { offset: 0, duration: 1.15 });
    };
    document.addEventListener('click', onAnchorClick);

    const ctx = gsap.context(() => {
      // Reveal observer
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
        { rootMargin: '0px 0px -8% 0px' },
      );
      reveals.forEach((el) => io.observe(el));

      // Desktop Hero flood reveal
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

        // Stacked folders scale & dim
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

        // Gallery parallax drift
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

      // Timeline steps progress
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

      // Chart bar fill reveal
      rootEl.querySelectorAll<HTMLElement>('[data-chart]').forEach((chart) => {
        const fills = chart.querySelectorAll<HTMLElement>('.bar__fill');
        gsap.set(fills, { scaleX: 0 });
        ScrollTrigger.create({
          trigger: chart,
          start: 'top 82%',
          once: true,
          onEnter: () => gsap.to(fills, { scaleX: 1, duration: 1.25, ease: 'power3.inOut', stagger: 0.1 }),
        });
      });

      // Marquee loop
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

      // FAQ animated rules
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
            DapCode <span>× DapWave</span>
          </a>
          <nav className={`nav ${menuOpen ? 'is-open' : ''}`} id="site-nav" aria-label="Navigasi utama">
            <a className="link" href="#top" onClick={() => setMenuOpen(false)}>Beranda</a>
            <a className="link" href="#katalog" onClick={() => setMenuOpen(false)}>Katalog</a>
            <a className="link" href="#ekosistem" onClick={() => setMenuOpen(false)}>Roadmap</a>
            <a className="link" href="#proses" onClick={() => setMenuOpen(false)}>Proses</a>
            <a className="link" href="#tentang" onClick={() => setMenuOpen(false)}>DapWave</a>
            <a className="link" href="#faq" onClick={() => setMenuOpen(false)}>FAQ</a>
            <button
              type="button"
              className="btn btn--sm nav__extra"
              onClick={() => {
                setMenuOpen(false);
                setSelectedProduct(restoflow);
              }}
            >
              Detail RestoFlow <ArrowUpRight size={14} className="btn__arr" />
            </button>
          </nav>
          <div className="hdr__tools">
            <a className="ibtn ibtn--bare hdr__search" href="#katalog" aria-label="Lihat katalog source code">
              <Search size={18} />
            </a>
            <button
              type="button"
              className="btn btn--sm"
              onClick={() => setSelectedProduct(restoflow)}
            >
              Lihat RestoFlow <ArrowUpRight size={14} className="btn__arr" />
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
              <a className="ring" href="#katalog" aria-label="Lihat RestoFlow yang sudah dirilis">
                <svg className="ring__svg" viewBox="0 0 100 100">
                  <path id="ring-path" d="M11 50a39 39 0 1 1 78 0a39 39 0 1 1-78 0" fill="none" />
                  <text>
                    <textPath href="#ring-path" textLength="242" lengthAdjust="spacingAndGlyphs">
                      RestoFlow dirilis · AI-Built ·
                    </textPath>
                  </text>
                </svg>
                <Play size={18} className="ring__play" fill="currentColor" />
              </a>

              <p className="hero__kicker">Source Code Marketplace · Built by DapWave</p>
              <h1 className="hero__title">GOOD CODE. BETTER PROJECTS.</h1>

              <a className="crew" href="#tentang">
                <span className="crew__dot" />
                <span>DapWave Studio</span>
              </a>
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
                  <HeroCardWorkflow />
                </figure>
              </div>
              <div className="collage__col col-e">
                <figure className="look look--xl">
                  <HeroCardZip />
                </figure>
                <figure className="look look--sm">
                  <HeroCardMetric num="05" label="Roadmap produk" dark />
                </figure>
              </div>
            </div>

            <div className="flood" data-flood>
              <div className="flood__grid-bg" aria-hidden="true" />
              <div className="flood__watermark" aria-hidden="true">DAPCODE</div>
              <div className="wrap flood__text">
                <h2 className="flood__title">Bukan sekadar template. Fondasi untuk proyek nyata.</h2>
                <div>
                  <p className="flood__lead">
                    Source code website dan aplikasi yang dibangun melalui AI-driven workflow oleh DapWave,
                    diperiksa manusia, dan didistribusikan melalui DapCode tanpa langganan bulanan.
                  </p>
                  <div className="flood__meta">
                    <span>Built with AI</span>
                    <span>Directed by Humans</span>
                    <span>Not SaaS</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Intro Brand Statement */}
        <section id="intro" className="intro">
          <div className="wrap intro__in">
            <figure className="voice" data-reveal>
              <p className="voice__mark">BRAND STATEMENT</p>
              <blockquote className="voice__text">
                <p>
                  We turn ideas into functional digital products through AI-driven development, and bring them
                  to developers and businesses through DapCode.
                </p>
              </blockquote>
              <figcaption className="voice__who">
                <span className="sign">DapWave × DapCode</span>
              </figcaption>
            </figure>

            <button type="button" className="feature" data-reveal onClick={() => setSelectedProduct(restoflow)} style={{ textAlign: 'left' }}>
              <span className="feature__row">
                <span className="feature__num">01</span>
                <span className="feature__label">Produk pertama yang dirilis</span>
                <span className="ibtn ibtn--bare">
                  <ArrowRight size={18} />
                </span>
              </span>
              <span className="feature__title">
                RestoFlow — Website Restoran Digital &amp; WhatsApp Ordering
              </span>
            </button>
          </div>
        </section>

        {/* Sticky Stacked Folder Catalog */}
        <section id="katalog" className="coll">
          <div className="wrap sec-head">
            <h2 className="h2">Katalog source code untuk kebutuhan industri nyata</h2>
            <div className="sec-head__side" data-reveal>
              <p className="lead">
                Untuk tahap awal, hanya <strong>RestoFlow</strong> yang telah dirilis. Produk lainnya masih berada
                pada tahap perencanaan dan akan memiliki identitas visual serta arsitektur berbeda.
              </p>
              <a className="link" href="#ekosistem">Lihat seluruh roadmap produk</a>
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
                          <span>{product.aiClassification}</span>
                          {product.stack.slice(0, 3).map((s) => (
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
            <h2 className="h2">Enam lini produk. Satu ekosistem bertahap.</h2>
            <div className="sec-head__side" data-reveal>
              <p className="lead">
                Setiap produk dikembangkan berdasarkan kebutuhan bisnis UMKM nyata — dari kuliner, laundry,
                kecantikan, barbershop, hingga toko retail dan bakery.
              </p>
              <a className="link" href="#showcase">Lihat rincian RestoFlow</a>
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

        {/* Lookbook / RestoFlow Detail Showcase */}
        <section id="showcase" className="lookbook">
          <div className="wrap lookbook__head">
            <span className="status-pill is-released">Rilis Perdana</span>
            <h2 className="lookbook__title">RestoFlow in detail</h2>
            <p className="lead" data-reveal>
              Dirancang dengan React, TypeScript, Vite, dan Tailwind CSS. Siap dipelajari developer maupun
              dikustomisasi menjadi website pemesanan restoran.
            </p>
            <button type="button" className="btn" onClick={() => setSelectedProduct(restoflow)}>
              Buka Spesifikasi Lengkap <ArrowUpRight size={15} className="btn__arr" />
            </button>
          </div>

          <div className="wrap gallery">
            <div className="gallery__col gallery__col--a" data-drift="0.06">
              <figure className="shot">
                <div className="shot__card">
                  <Search size={20} />
                  <h3>Pencarian &amp; filter menu</h3>
                  <p>Pengunjung dapat menemukan kategori makanan dan minuman secara cepat tanpa reload halaman.</p>
                </div>
                <figcaption><span>01 · Filter &amp; Search</span><span>Interactive</span></figcaption>
              </figure>
              <figure className="shot">
                <div className="shot__card shot__card--dark shot__card--tall">
                  <Code2 size={20} />
                  <pre className="shot__code">
                    {`src/
├─ components/
├─ data/menu.ts
├─ hooks/useCart.ts
└─ App.tsx`}
                  </pre>
                  <p>Struktur folder modular yang mudah dipahami mahasiswa IT, freelancer, dan agency.</p>
                </div>
                <figcaption><span>02 · Arsitektur Kode</span><span>Modular</span></figcaption>
              </figure>
            </div>

            <div className="gallery__col gallery__col--b" data-drift="0.16">
              <figure className="shot">
                <div className="shot__card" style={{ padding: 12 }}>
                  <ProductMockup variant="resto" />
                </div>
                <figcaption><span>03 · Storefront Utama</span><span>React · TS · Vite</span></figcaption>
              </figure>
              <figure className="shot">
                <div className="shot__card">
                  <SlidersHorizontal size={20} />
                  <h3>Varian produk &amp; catatan</h3>
                  <p>Mendukung pilihan ukuran, level, atau varian sebelum item ditambahkan ke keranjang belanja.</p>
                </div>
                <figcaption><span>04 · Product Variants</span><span>Ready</span></figcaption>
              </figure>
            </div>

            <div className="gallery__col gallery__col--c" data-drift="0.1">
              <figure className="shot">
                <div className="shot__card shot__card--dark">
                  <ShoppingBag size={20} />
                  <h3>Keranjang belanja</h3>
                  <p>Ringkasan jumlah item, perubahan kuantitas, dan kalkulasi subtotal yang jelas.</p>
                </div>
                <figcaption><span>05 · Cart System</span><span>Client State</span></figcaption>
              </figure>
              <figure className="shot">
                <div className="shot__card">
                  <MessageCircle size={20} />
                  <h3>WhatsApp ordering</h3>
                  <p>Pesanan terformat otomatis agar alur pemesanan ke nomor bisnis restoran tetap praktis.</p>
                </div>
                <figcaption><span>06 · WA Checkout</span><span>No Backend Needed</span></figcaption>
              </figure>
              <figure className="shot">
                <div className="shot__card">
                  <Smartphone size={20} />
                  <h3>Desain responsif</h3>
                  <p>Nyaman digunakan dari layar smartphone pelanggan maupun desktop pengelola.</p>
                </div>
                <figcaption><span>07 · Mobile First</span><span>Tailwind CSS</span></figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* AI-First Vibe Coding Process */}
        <section id="proses" className="process">
          <div className="wrap process__head">
            <div className="process__copy">
              <span className="mono">AI-First Development</span>
              <h2 className="h2">Cara DapWave membangun setiap produk</h2>
              <p className="lead" data-reveal>
                Vibe coding bukan berarti melepas standar engineering. AI membantu mempercepat perencanaan,
                desain, dan kode — sementara manusia tetap memegang kendali keputusan dan persetujuan rilis.
              </p>
            </div>

            <div className="process__panel" data-reveal>
              <span className="process__panel-label">WORKFLOW PRINCIPLE</span>
              <div className="process__flow">
                <span>Idea</span>
                <span>AI Planning</span>
                <span>AI Design</span>
                <span>AI Dev</span>
                <span>Human Review</span>
                <span>QA</span>
                <span>Release</span>
              </div>
              <div className="process__pillars">
                <span>AI-Assisted Creation.</span>
                <span>Human-Directed Decisions.</span>
                <span>Quality-Controlled Delivery.</span>
              </div>
            </div>
          </div>

          <ol className="wrap steps" data-steps>
            {PROCESS_STEPS.map((step) => (
              <li key={step.title} className="step">
                <span className="step__dot" aria-hidden="true" />
                <p className="step__time">{step.time}</p>
                <h3 className="step__title">{step.title}</h3>
                <p className="step__text">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Honest Transparency Progress Bars */}
        <section id="transparansi" className="facts">
          <div className="wrap facts__in">
            <div className="facts__copy">
              <h2 className="h2">Status pengembangan yang jujur</h2>
              <p className="lead" data-reveal>
                Kami tidak menampilkan angka penjualan palsu atau klaim yang belum terjadi. Berikut status
                katalog DapCode saat ini berdasarkan tahap rilis sebenarnya.
              </p>
              <div className="figs" data-reveal="stagger">
                <p className="fig">
                  <span className="fig__num">01</span>
                  <span className="fig__label">produk source code sudah dirilis (RestoFlow)</span>
                </p>
                <p className="fig">
                  <span className="fig__num">05</span>
                  <span className="fig__label">produk dalam tahap perencanaan katalog</span>
                </p>
              </div>
            </div>

            <ul className="bars" data-chart>
              {TRANSPARENCY_BARS.map((bar) => (
                <li key={bar.label} className={`bar ${bar.tone}`}>
                  <p className="bar__head">
                    <span className="bar__label">
                      {bar.label}
                      <span className="bar__note">{bar.note}</span>
                    </span>
                    <span className="bar__value">{bar.value}</span>
                  </p>
                  <div className="bar__track" aria-hidden="true">
                    <div className="bar__fill" />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* DapWave vs DapCode Ecosystem Split */}
        <section id="tentang" className="team">
          <div className="wrap sec-head">
            <h2 className="h2">Dua peran dalam satu ekosistem</h2>
            <div className="sec-head__side" data-reveal>
              <p className="lead">
                DapWave mengembangkan produk. DapCode membawanya ke developer, mahasiswa IT, freelancer,
                agency, dan kebutuhan bisnis nyata.
              </p>
              <a className="link" href={REPO_URL} target="_blank" rel="noreferrer">
                Lihat repository GitHub ↗
              </a>
            </div>
          </div>

          <ul className="wrap people" data-reveal="stagger">
            <li className="eco-card eco-card--dark">
              <div>
                <span className="eco-card__num">01 · STUDIO</span>
                <h3 className="eco-card__name">DapWave</h3>
                <p className="eco-card__role">AI-Powered Development Studio</p>
              </div>
              <ul className="eco-card__list">
                <li>Perencanaan produk &amp; PRD</li>
                <li>UI/UX design &amp; prototyping</li>
                <li>Frontend &amp; backend development</li>
                <li>QA, dokumentasi &amp; maintenance</li>
              </ul>
            </li>
            <li className="eco-card">
              <div>
                <span className="eco-card__num">02 · MARKETPLACE</span>
                <h3 className="eco-card__name">DapCode</h3>
                <p className="eco-card__role">Product Storefront &amp; Distribution</p>
              </div>
              <ul className="eco-card__list">
                <li>Katalog &amp; detail source code</li>
                <li>Live demo &amp; info lisensi</li>
                <li>Distribusi paket &amp; changelog</li>
                <li>Pengelolaan komunitas pengguna</li>
              </ul>
            </li>
            <li className="eco-card">
              <div>
                <span className="eco-card__num">03 · KLARIFIKASI</span>
                <h3 className="eco-card__name">AI-Built ≠ AI-Powered</h3>
                <p className="eco-card__role">Komunikasi Produk Jujur</p>
              </div>
              <ul className="eco-card__list">
                <li>AI-Built: dibuat dengan workflow AI</li>
                <li>AI-Powered: punya fitur AI aktif</li>
                <li>RestoFlow adalah AI-Built Product</li>
                <li>Tidak ada chatbot tempelan tanpa fungsi</li>
              </ul>
            </li>
            <li className="eco-card">
              <div>
                <span className="eco-card__num">04 · TARGET</span>
                <h3 className="eco-card__name">Developer &amp; UMKM</h3>
                <p className="eco-card__role">Pembeli vs Pengguna Akhir</p>
              </div>
              <ul className="eco-card__list">
                <li>Developer &amp; mahasiswa IT untuk belajar</li>
                <li>Freelancer &amp; agency untuk proyek klien</li>
                <li>UMKM sebagai pengguna akhir aplikasi</li>
                <li>Kode rapi untuk dikustomisasi lanjut</li>
              </ul>
            </li>
          </ul>
        </section>

        {/* Manifesto & Principles Marquee (Replaces Fake Testimonials) */}
        <section id="prinsip" className="voices">
          <figure className="wrap voices__lead">
            <span className="mono">PRINSIP DAPCODE × DAPWAVE</span>
            <blockquote>
              <p className="voices__quote">
                Good code bukan tentang terlihat rumit. Good code adalah fondasi yang bersih,
                terdokumentasi, dan siap dipakai untuk membangun proyek nyata lebih cepat.
              </p>
            </blockquote>
            <figcaption className="voices__who">
              <span className="sign">Design First · Build Functional · Test Thoroughly</span>
            </figcaption>
          </figure>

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

        {/* Purchase Channels (Not SaaS) */}
        <section id="pembelian" className="pricing">
          <div className="wrap sec-head">
            <h2 className="h2">Model produk digital, tanpa langganan bulanan</h2>
            <div className="sec-head__side" data-reveal>
              <p className="lead">
                Website DapCode berfungsi sebagai etalase resmi. Checkout dilakukan melalui redirect ke
                kanal pembayaran yang tersedia.
              </p>
            </div>
          </div>

          <div className="wrap plans" data-reveal="stagger">
            <article className="plan">
              <h3 className="plan__name">BeliSC</h3>
              <p className="plan__price">
                <span className="plan__num">Kanal 01</span>
                <span className="plan__per">Marketplace</span>
              </p>
              <p className="plan__text">
                Marketplace source code eksternal sebagai salah satu kanal distribusi produk DapCode.
              </p>
              <ul className="plan__list">
                <li>Pilihan alternatif pembelian source code</li>
                <li>Produk tersedia sesuai daftar rilis aktif</li>
                <li>Mengikuti ketentuan lisensi produk</li>
              </ul>
              <button type="button" className="btn btn--line" onClick={() => setSelectedProduct(restoflow)}>
                Cek Status RestoFlow
              </button>
            </article>

            <article className="plan plan--main">
              <p className="plan__tab">Alur Utama</p>
              <h3 className="plan__name">DapCode × Lynk.id</h3>
              <p className="plan__price">
                <span className="plan__num">Source Code</span>
                <span className="plan__per">ZIP + Docs</span>
              </p>
              <p className="plan__text">
                Buka katalog, tinjau detail produk, lalu klik Buy Now untuk diarahkan ke checkout resmi di Lynk.id.
              </p>
              <ul className="plan__list">
                <li>Paket source code ZIP siap dikembangkan</li>
                <li>Dokumentasi instalasi dan penggunaan</li>
                <li>Tidak memerlukan langganan SaaS</li>
                <li>Tautan resmi dihubungkan saat publikasi</li>
              </ul>
              <button type="button" className="btn btn--inv" onClick={() => setSelectedProduct(restoflow)}>
                Lihat RestoFlow <ArrowUpRight size={15} className="btn__arr" />
              </button>
            </article>

            <article className="plan">
              <h3 className="plan__name">Discord DapCode</h3>
              <p className="plan__price">
                <span className="plan__num">Komunitas</span>
                <span className="plan__per">Ecosystem</span>
              </p>
              <p className="plan__text">
                Ruang informasi rilis, changelog, diskusi developer, laporan bug, dan masukan produk.
              </p>
              <ul className="plan__list">
                <li>Info produk baru &amp; pembaruan katalog</li>
                <li>Dibantu bot DapCode Assistant</li>
                <li>Bukan pengganti dokumentasi produk</li>
              </ul>
              <a className="btn btn--line" href="#komunitas">
                Info Komunitas
              </a>
            </article>
          </div>
          <p className="wrap pricing__note">
            Catatan: Pembelian source code tidak otomatis mencakup layanan hosting atau pengembangan custom.
          </p>
        </section>

        {/* FAQ */}
        <section id="faq" className="faq">
          <div className="wrap faq__in">
            <div className="faq__head">
              <h2 className="h2">Pertanyaan umum</h2>
              <p className="lead" data-reveal>
                Hal-hal penting seputar perbedaan DapCode &amp; DapWave, status produk, AI workflow, dan alur pembelian.
              </p>
              <a className="link" href="#komunitas">Hubungi ekosistem DapCode</a>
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

        {/* Community & Repo Contact */}
        <section id="komunitas" className="contact">
          <div className="wrap contact__in">
            <div className="contact__copy">
              <h2 className="contact__title">Ikuti perkembangan katalog &amp; komunitas</h2>
              <a className="contact__mail" href={REPO_URL} target="_blank" rel="noreferrer">
                github.com/dapwavee-labs/dapcode
              </a>
              <dl className="contact__list" data-reveal="stagger">
                <div>
                  <dt>Development Studio</dt>
                  <dd>DapWave<br />AI-Powered Studio</dd>
                </div>
                <div>
                  <dt>Marketplace</dt>
                  <dd>DapCode<br />Product Storefront</dd>
                </div>
                <div>
                  <dt>Komunitas</dt>
                  <dd>Discord DapCode<br />+ DapCode Assistant</dd>
                </div>
                <div>
                  <dt>Tahap Berikutnya</dt>
                  <dd>DapWave AI Office<br /><span style={{ fontSize: 13, color: 'var(--muted)' }}>(Rencana jangka panjang)</span></dd>
                </div>
              </dl>
              <div className="contact__actions">
                <button type="button" className="btn" onClick={() => setSelectedProduct(restoflow)}>
                  Jelajahi RestoFlow <ArrowUpRight size={15} className="btn__arr" />
                </button>
                <a className="btn btn--line" href={REPO_URL} target="_blank" rel="noreferrer">
                  Buka GitHub
                </a>
              </div>
            </div>

            <div className="contact__panel">
              <div className="contact__panel-head">
                <span className="mono" style={{ opacity: 0.7 }}>ECOSYSTEM ROADMAP</span>
                <span className="status-pill" style={{ color: '#fff', borderColor: 'rgba(255,255,255,0.35)' }}>
                  2026
                </span>
              </div>
              <ul className="contact__panel-list">
                <li><span>Tahap 1 · Katalog UMKM</span><span>RestoFlow Dirilis</span></li>
                <li><span>Tahap 2 · Official Storefront</span><span>Sedang Berjalan</span></li>
                <li><span>Tahap 3 · Ekspansi Produk</span><span>Perencanaan</span></li>
                <li><span>Tahap 4 · DapWave AI Office</span><span>Konsep Masa Depan</span></li>
              </ul>
              <p style={{ fontSize: 13, opacity: 0.65 }}>
                Built with AI. Directed by Humans. Developed by DapWave. Available on DapCode.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Dark Editorial Footer */}
      <footer className="foot" id="footer">
        <div className="wrap foot__top">
          <div>
            <h2 className="foot__title">GOOD CODE. BETTER PROJECTS.</h2>
            <button type="button" className="btn btn--inv" onClick={() => setSelectedProduct(restoflow)}>
              Lihat RestoFlow <ArrowUpRight size={15} className="btn__arr" />
            </button>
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
              <h3>Ekosistem</h3>
              <ul>
                <li><a className="link" href="#tentang">DapWave Studio</a></li>
                <li><a className="link" href="#proses">AI-First Process</a></li>
                <li><a className="link" href="#transparansi">Status Katalog</a></li>
              </ul>
            </div>
            <div>
              <h3>Informasi</h3>
              <ul>
                <li><a className="link" href="#pembelian">Alur Pembelian</a></li>
                <li><a className="link" href="#faq">FAQ</a></li>
                <li><a className="link" href="#komunitas">Discord DapCode</a></li>
              </ul>
            </div>
            <div>
              <h3>Kode</h3>
              <ul>
                <li>
                  <a className="link" href={REPO_URL} target="_blank" rel="noreferrer">
                    GitHub Repository
                  </a>
                </li>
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
          <span>© 2026 DapCode · Built by DapWave</span>
          <p>
            <span>AI-Built Software Products</span>
            <span>Not a SaaS Subscription</span>
          </p>
        </div>
      </footer>

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  );
}

export default App;
