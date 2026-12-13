import { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowRight, ArrowUpRight, Languages, Check } from 'lucide-react';
import Logo from '../ui/Logo';

type NavLink = { key: string; href: string; label: string; short: string; desktop: boolean };
type LangLink = { code: string; name: string; href: string };
type NavStrings = {
  main: string; menu: string; openMenu: string; closeMenu: string; tagline: string;
  homeAria: string; getInTouch: string; language: string;
  contact: readonly string[];
};

interface Props {
  lang: string;
  t: NavStrings;
  links: NavLink[];
  langs: LangLink[];
}

const trim = (p: string) => p.replace(/\/$/, '') || '/';

export default function Navbar({ lang, t, links, langs }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [activePath, setActivePath] = useState('');
  const langRef = useRef<HTMLDivElement>(null);

  const home = links.find((l) => l.key === 'home')!;
  const contact = links.find((l) => l.key === 'contact')!;
  const current = langs.find((l) => l.code === lang)!;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    setActivePath(trim(window.location.pathname));
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setDrawerOpen(false); setLangOpen(false); }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [drawerOpen]);

  useEffect(() => {
    if (!langOpen) return;
    const onDown = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [langOpen]);

  const isActive = (link: NavLink) => {
    const target = trim(link.href);
    if (link.key === 'home') return activePath === target;
    return activePath === target || activePath.startsWith(target + '/');
  };

  return (
    <>
      <header className={`fw-nav${scrolled ? ' is-scrolled' : ''}`}>
        <div className="container fw-nav-inner">
          <a href={home.href} aria-label={t.homeAria} className="fw-brand">
            <Logo size={40} wordmarkSize="1.6rem" />
          </a>

          <nav className="fw-links" aria-label={t.main}>
            {links.filter((item) => item.desktop).map((item) => (
              <a key={item.key} href={item.href} className={`fw-link${isActive(item) ? ' is-active' : ''}`}>
                {item.short}
              </a>
            ))}
            <div className="fw-lang" ref={langRef}>
              <button
                className="fw-lang-btn"
                onClick={() => setLangOpen((o) => !o)}
                aria-haspopup="true"
                aria-expanded={langOpen}
                aria-label={t.language}
              >
                <Languages size={17} /> {current.name}
              </button>
              <div className={`fw-lang-menu${langOpen ? ' open' : ''}`}>
                {langs.map((l) => (
                  <a key={l.code} href={l.href} hrefLang={l.code} lang={l.code} className={l.code === lang ? 'on' : ''}>
                    {l.name} {l.code === lang && <Check size={15} />}
                  </a>
                ))}
              </div>
            </div>
            <a href={contact.href} className="btn fw-cta">
              {t.contact[1]} <ArrowUpRight size={17} className="arr" />
            </a>
          </nav>

          <button className="fw-toggle" onClick={() => setDrawerOpen(true)} aria-label={t.openMenu} aria-expanded={drawerOpen}>
            <Menu size={22} />
          </button>
        </div>
      </header>

      <div className={`fw-backdrop${drawerOpen ? ' open' : ''}`} onClick={() => setDrawerOpen(false)} />

      <div className={`fw-drawer${drawerOpen ? ' open' : ''}`} role="dialog" aria-modal="true" aria-label={t.menu}>
        <div className="fw-drawer-head">
          <Logo size={34} wordmarkSize="1.35rem" />
          <button onClick={() => setDrawerOpen(false)} aria-label={t.closeMenu} className="fw-close">
            <X size={20} />
          </button>
        </div>

        <div className="fw-drawer-langs" aria-label={t.language}>
          {langs.map((l) => (
            <a key={l.code} href={l.href} hrefLang={l.code} lang={l.code} className={l.code === lang ? 'on' : ''}>{l.name}</a>
          ))}
        </div>

        <nav className="fw-drawer-nav">
          {links.map((link, i) => {
            const active = isActive(link);
            return (
              <a
                key={link.key}
                href={link.href}
                onClick={() => setDrawerOpen(false)}
                className={`fw-drawer-link${active ? ' is-active' : ''}`}
                style={{ transitionDelay: drawerOpen ? `${80 + i * 45}ms` : '0ms' }}
              >
                <span className="num">{String(i + 1).padStart(2, '0')}</span>
                <span className="lbl">{link.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="fw-drawer-foot">
          <a href={contact.href} onClick={() => setDrawerOpen(false)} className="btn" style={{ width: '100%' }}>
            {t.getInTouch} <ArrowRight size={18} className="arr" />
          </a>
          <p>{t.tagline}</p>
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
        .fw-links { display: flex; align-items: center; gap: 1.6rem; }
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
          grid-template-columns: 2.2rem 1fr;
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
        .fw-drawer-link.is-active .lbl { color: var(--leaf); font-style: italic; }
        .fw-drawer-foot { padding-top: 1.5rem; }
        .fw-lang { position: relative; }
        .fw-lang-btn {
          display: inline-flex; align-items: center; gap: 0.4rem;
          background: transparent; border: 1px solid var(--rule-strong); border-radius: 999px;
          padding: 0.45rem 0.85rem; font-size: 0.92rem; font-weight: 500; color: var(--ink); cursor: pointer;
          transition: border-color 0.2s, background 0.2s;
        }
        .fw-lang-btn:hover { border-color: var(--ink); background: var(--card); }
        .fw-lang-menu {
          position: absolute; right: 0; top: calc(100% + 0.5rem); min-width: 170px;
          background: var(--card); border: 1px solid var(--rule); border-radius: 12px;
          box-shadow: 0 18px 40px -18px rgba(10, 29, 23, 0.35);
          padding: 0.35rem; display: flex; flex-direction: column;
          opacity: 0; transform: translateY(-6px); pointer-events: none;
          transition: opacity 0.2s ease, transform 0.25s var(--ease-out);
        }
        .fw-lang-menu.open { opacity: 1; transform: none; pointer-events: auto; }
        .fw-lang-menu a {
          display: flex; align-items: center; justify-content: space-between;
          padding: 0.55rem 0.75rem; border-radius: 8px; font-size: 1rem;
        }
        .fw-lang-menu a:hover { background: var(--paper-2); }
        .fw-lang-menu a.on { color: var(--leaf); font-weight: 600; }
        .fw-drawer-langs { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.4rem; margin-bottom: 1.5rem; }
        .fw-drawer-langs a {
          text-align: center; padding: 0.55rem 0.25rem; border: 1px solid var(--rule-strong); border-radius: 999px;
          font-size: 0.95rem;
        }
        .fw-drawer-langs a.on { background: var(--forest); color: var(--cream); border-color: var(--forest); }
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
