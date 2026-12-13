import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, ArrowUpRight } from 'lucide-react';
import { getPath } from '../../utils/paths';
import Logo from '../ui/Logo';

const navItems = [
  { href: '/',                  label: 'Home',              short: 'Home',              hi: 'होम',          desktop: false },
  { href: '/farmers',           label: 'For Farmers',       short: 'Farmers',           hi: 'किसान',        desktop: true  },
  { href: '/service-providers', label: 'Service Providers', short: 'Service Providers', hi: 'सेवा प्रदाता',   desktop: true  },
  { href: '/fpc',               label: 'FPC Dashboard',     short: 'FPCs',              hi: 'FPC',          desktop: true  },
  { href: '/product',           label: 'The App',           short: 'App',               hi: 'ऐप',           desktop: true  },
  { href: '/about',             label: 'Vision',            short: 'Vision',            hi: 'दृष्टि',         desktop: false },
  { href: '/partner-with-us',   label: 'Partner With Us',   short: 'Partner',           hi: 'साझेदारी',      desktop: false },
  { href: '/contact',           label: 'Contact',           short: 'Contact',           hi: 'संपर्क',         desktop: false },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activePath, setActivePath] = useState('/');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    setActivePath(window.location.pathname.replace(/\/$/, '') || '/');
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setDrawerOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [drawerOpen]);

  const isActive = (href: string) => {
    const resolved = getPath(href).replace(/\/$/, '') || '/';
    return activePath === resolved || (href !== '/' && activePath.startsWith(resolved));
  };

  return (
    <>
      <header className={`fw-nav${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container fw-nav-inner">
          <a href={getPath('/')} aria-label="Farmwork home" className="fw-brand">
            <Logo size={40} wordmarkSize="1.6rem" />
          </a>

          <nav className="fw-links" aria-label="Main">
            {navItems.filter((item) => item.desktop).map((item) => (
              <a key={item.href} href={getPath(item.href)} className={`fw-link${isActive(item.href) ? ' is-active' : ''}`}>
                {item.short}
              </a>
            ))}
            <a href={getPath('/contact')} className="btn fw-cta">
              Contact <ArrowUpRight size={17} className="arr" />
            </a>
          </nav>

          <button className="fw-toggle" onClick={() => setDrawerOpen(true)} aria-label="Open menu" aria-expanded={drawerOpen}>
            <Menu size={22} />
          </button>
        </div>
      </header>

      <div className={`fw-backdrop${drawerOpen ? ' open' : ''}`} onClick={() => setDrawerOpen(false)} />

      <div className={`fw-drawer${drawerOpen ? ' open' : ''}`} role="dialog" aria-modal="true" aria-label="Menu">
        <div className="fw-drawer-head">
          <Logo size={34} wordmarkSize="1.35rem" />
          <button onClick={() => setDrawerOpen(false)} aria-label="Close menu" className="fw-close">
            <X size={20} />
          </button>
        </div>

        <nav className="fw-drawer-nav">
          {navItems.map(({ href, label, hi }, i) => {
            const active = isActive(href);
            return (
              <a
                key={href}
                href={getPath(href)}
                onClick={() => setDrawerOpen(false)}
                className={`fw-drawer-link${active ? ' is-active' : ''}`}
                style={{ transitionDelay: drawerOpen ? `${80 + i * 45}ms` : '0ms' }}
              >
                <span className="num">{String(i + 1).padStart(2, '0')}</span>
                <span className="lbl">{label}</span>
                <span className="hi">{hi}</span>
              </a>
            );
          })}
        </nav>

        <div className="fw-drawer-foot">
          <a href={getPath('/contact')} onClick={() => setDrawerOpen(false)} className="btn" style={{ width: '100%' }}>
            Get in touch <ArrowRight size={18} className="arr" />
          </a>
          <p>Building India's agricultural operating system.</p>
        </div>
      </div>

      <style>{`
        .fw-nav {
          position: fixed;
          inset: 0 0 auto 0;
          z-index: 100;
          padding: 1.4rem 0;
          transition: padding 0.4s var(--ease-out), background 0.4s ease, border-color 0.4s ease;
          border-bottom: 1px solid transparent;
        }
        .fw-nav.is-scrolled {
          padding: 0.7rem 0;
          background: rgba(244, 239, 228, 0.9);
          backdrop-filter: blur(12px) saturate(1.2);
          -webkit-backdrop-filter: blur(12px) saturate(1.2);
          border-bottom-color: var(--rule);
        }
        .fw-nav-inner { display: flex; align-items: center; justify-content: space-between; gap: 2rem; }
        .fw-brand { display: flex; align-items: center; }
        .fw-links { display: flex; align-items: center; gap: 2rem; }
        .fw-link {
          position: relative;
          font-weight: 500;
          font-size: 0.98rem;
          color: var(--ink);
          padding: 0.35rem 0;
        }
        .fw-link::after {
          content: '';
          position: absolute;
          left: 0; right: 0; bottom: -2px;
          height: 2px;
          background: var(--wheat);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.35s var(--ease-out);
        }
        .fw-link:hover::after, .fw-link.is-active::after { transform: scaleX(1); }
        .fw-cta { padding: 0.75rem 1.15rem; font-size: 0.95rem; }
        .fw-cta .arr { transition: transform 0.3s var(--ease-out); }
        .fw-cta:hover .arr { transform: translate(2px, -2px); }

        .fw-toggle {
          display: none;
          background: var(--card);
          border: 1px solid var(--rule);
          border-radius: 10px;
          padding: 0.55rem;
          color: var(--ink);
          cursor: pointer;
          line-height: 0;
        }

        .fw-backdrop {
          position: fixed; inset: 0; z-index: 149;
          background: rgba(10, 29, 23, 0);
          pointer-events: none;
          transition: background 0.35s ease;
        }
        .fw-backdrop.open { background: rgba(10, 29, 23, 0.45); pointer-events: auto; }

        .fw-drawer {
          position: fixed; top: 0; right: 0; bottom: 0;
          width: min(88vw, 380px);
          z-index: 150;
          background: var(--paper);
          display: flex; flex-direction: column;
          padding: calc(1.25rem + env(safe-area-inset-top)) 1.5rem calc(1.5rem + env(safe-area-inset-bottom));
          transform: translateX(105%);
          transition: transform 0.45s var(--ease-out);
          overflow-y: auto;
          box-shadow: -12px 0 40px rgba(10, 29, 23, 0.15);
          visibility: hidden;
        }
        .fw-drawer.open { transform: none; visibility: visible; }
        .fw-drawer-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 2.25rem; }
        .fw-close {
          background: transparent; border: 1px solid var(--rule); border-radius: 10px;
          padding: 0.5rem; line-height: 0; cursor: pointer; color: var(--ink);
        }
        .fw-drawer-nav { display: flex; flex-direction: column; flex: 1; border-top: 1px solid var(--rule); }
        .fw-drawer-link {
          display: grid;
          grid-template-columns: 2.2rem 1fr auto;
          align-items: baseline;
          padding: 0.85rem 0.25rem;
          border-bottom: 1px solid var(--rule);
          opacity: 0;
          transform: translateX(16px);
          transition: opacity 0.4s ease, transform 0.5s var(--ease-out), color 0.2s;
        }
        .fw-drawer.open .fw-drawer-link { opacity: 1; transform: none; }
        .fw-drawer-link .num { font-family: var(--font-heading); font-style: italic; font-size: 0.85rem; color: var(--soil); }
        .fw-drawer-link .lbl { font-family: var(--font-heading); font-size: 1.4rem; font-weight: 500; letter-spacing: -0.02em; line-height: 1.1; }
        .fw-drawer-link .hi { font-family: var(--font-hindi); font-size: 0.95rem; color: var(--ink-3); }
        .fw-drawer-link.is-active .lbl { color: var(--leaf); font-style: italic; }
        .fw-drawer-foot { padding-top: 1.5rem; }
        .fw-drawer-foot p { text-align: center; font-size: 0.8rem; color: var(--ink-3); margin-top: 1rem; }

        @media (max-width: 980px) {
          .fw-links { display: none; }
          .fw-toggle { display: block; }
          .fw-nav { padding: 0.85rem 0; }
        }
      `}</style>
    </>
  );
}
