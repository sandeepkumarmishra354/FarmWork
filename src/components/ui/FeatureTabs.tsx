import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getPath } from '../../utils/paths';

const tabsData = [
  {
    title: 'Farmers',
    hi: 'किसान',
    description: 'Find workers, book machinery, and check input availability — all from one platform.',
    image: getPath('/media/farmers.jpeg'),
    caption: 'Farmers meeting in the field',
    bullets: [
      'Access verified workers and machinery when you need them.',
      'Check product availability from local retailers digitally.',
      'View all farm costs in one place — inputs, labour, machinery.',
    ],
  },
  {
    title: 'Worker Agent',
    hi: 'मज़दूर',
    description: 'Get nearby farm work based on demand — reduce idle time and build a digital track record.',
    image: getPath('/media/img-7.jpeg'),
    caption: 'Onion grading after harvest',
    bullets: [
      'Manage workers, assign jobs, and track completion easily.',
      'Maintain digital records of jobs and payments received.',
      'Build a verified reputation for consistent work opportunities.',
    ],
  },
  {
    title: 'Input Partner',
    hi: 'दुकान',
    description: 'Digitise your store — record sales, track balances, and reach more farmers.',
    image: getPath('/media/input-partner.png'),
    caption: 'A village agri-input store',
    bullets: [
      'Record all sales digitally — no more manual registers.',
      'Monitor balances and send payment reminders easily.',
      'Connect with a wider farmer network through the platform.',
    ],
  },
  {
    title: 'Mechanization Partner',
    hi: 'मशीन',
    description: 'List machines, reach more farmers, and manage bookings — all in one place.',
    image: getPath('/media/mechanization.jpeg'),
    caption: 'Power weeder between mulched beds',
    bullets: [
      'Connect with geo-clustered farmers who need machinery.',
      'Track service requests and bookings in one dashboard.',
      'Share availability and pricing updates directly.',
    ],
  },
];

const ease = [0.22, 1, 0.36, 1] as const;

export default function FeatureTabs() {
  const [active, setActive] = useState(0);
  const d = tabsData[active];

  return (
    <div className="ft">
      <div className="ft-list" role="tablist" aria-label="Stakeholders">
        {tabsData.map((t, i) => (
          <button
            key={t.title}
            role="tab"
            aria-selected={active === i}
            className={`ft-tab${active === i ? ' is-active' : ''}`}
            onClick={() => setActive(i)}
          >
            <span className="ft-num">0{i + 1}</span>
            <span className="ft-title">{t.title}</span>
            <span className="ft-hi">{t.hi}</span>
          </button>
        ))}
      </div>

      <div className="ft-stage">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            className="ft-panel"
            role="tabpanel"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <motion.figure
              className="ft-photo"
              initial={{ clipPath: 'inset(0 0 100% 0)' }}
              animate={{ clipPath: 'inset(0 0 0% 0)' }}
              transition={{ duration: 0.9, ease }}
            >
              <motion.img
                src={d.image}
                alt={d.caption}
                initial={{ scale: 1.12 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.4, ease }}
              />
              <figcaption>{d.caption}</figcaption>
            </motion.figure>

            <div className="ft-copy">
              <motion.h3 initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease, delay: 0.1 }}>
                {d.title} <span className="hi">{d.hi}</span>
              </motion.h3>
              <motion.p className="ft-desc" initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6, ease, delay: 0.18 }}>
                {d.description}
              </motion.p>
              <ul>
                {d.bullets.map((b, i) => (
                  <motion.li
                    key={b}
                    initial={{ y: 14, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.55, ease, delay: 0.26 + i * 0.08 }}
                  >
                    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                      <path d="M12 21V11" />
                      <path d="M12 13C12 8 8.5 5.5 4 5.5 4 10 7 13 12 13Z" />
                      <path d="M12 11C12 7 15 4.5 20 4.5 20 8.5 17 11 12 11Z" />
                    </svg>
                    {b}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <style>{`
        .ft {
          display: grid;
          grid-template-columns: minmax(240px, 0.8fr) 2.2fr;
          gap: clamp(1.5rem, 4vw, 4rem);
          align-items: start;
        }
        .ft-list { display: flex; flex-direction: column; border-top: 2px solid var(--ink); position: sticky; top: 6rem; }
        .ft-tab {
          display: grid;
          grid-template-columns: 2.2rem 1fr auto;
          align-items: baseline;
          gap: 0.25rem;
          text-align: left;
          padding: 1.15rem 0.25rem;
          background: none;
          border: 0;
          border-bottom: 1px solid var(--rule);
          cursor: pointer;
          color: var(--ink-3);
          position: relative;
          transition: color 0.25s ease;
        }
        .ft-tab::before {
          content: '';
          position: absolute; left: 0; bottom: -1px;
          height: 2px; width: 0;
          background: var(--leaf);
          transition: width 0.5s var(--ease-out);
        }
        .ft-tab:hover { color: var(--ink); }
        .ft-tab.is-active { color: var(--ink); }
        .ft-tab.is-active::before { width: 100%; }
        .ft-num { font-family: var(--font-heading); font-style: normal; font-size: 0.85rem; color: var(--soil); }
        .ft-title { font-family: var(--font-heading); font-size: 1.35rem; font-weight: 500; letter-spacing: -0.015em; line-height: 1.15; }
        .ft-tab.is-active .ft-title { font-style: normal; color: var(--leaf); }
        .ft-hi { font-family: var(--font-hindi); font-size: 0.95rem; }

        .ft-stage { min-height: 520px; }
        .ft-panel { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(1.5rem, 3vw, 3rem); align-items: center; }
        .ft-photo {
          position: relative;
          aspect-ratio: 4 / 5;
          border-radius: 999px 999px 16px 16px;
          overflow: hidden;
          background: var(--paper-3);
          margin: 0;
        }
        .ft-photo img { width: 100%; height: 100%; object-fit: cover; }
        .ft-photo figcaption {
          position: absolute; left: 1rem; bottom: 1rem;
          background: rgba(244, 239, 228, 0.92);
          color: var(--ink);
          font-size: 0.78rem; font-weight: 500;
          padding: 0.35rem 0.65rem; border-radius: 6px;
        }
        .ft-copy h3 { font-size: clamp(1.9rem, 3vw, 2.75rem); font-weight: 560; margin-bottom: 1rem; }
        .ft-copy h3 .hi { font-size: 0.55em; color: var(--soil); margin-left: 0.35rem; }
        .ft-desc { font-size: 1.15rem; color: var(--ink-2); line-height: 1.6; margin-bottom: 2rem; }
        .ft-copy ul { display: flex; flex-direction: column; gap: 1.1rem; }
        .ft-copy li {
          display: grid; grid-template-columns: 22px 1fr; gap: 0.85rem;
          font-size: 1.02rem; line-height: 1.5; color: var(--ink);
          padding-bottom: 1.1rem; border-bottom: 1px dashed var(--rule);
        }
        .ft-copy li:last-child { border-bottom: 0; }
        .ft-copy li svg { margin-top: 2px; fill: none; stroke: var(--leaf); stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }

        @media (max-width: 1024px) {
          .ft { grid-template-columns: 1fr; }
          .ft-list { position: static; flex-direction: row; overflow-x: auto; border-top: 0; border-bottom: 1px solid var(--rule); scrollbar-width: none; }
          .ft-tab { grid-template-columns: auto auto; gap: 0.5rem; border-bottom: 0; padding: 0.9rem 1rem 0.9rem 0; flex-shrink: 0; margin-right: 0.75rem; }
          .ft-tab .ft-hi { display: none; }
          .ft-title { font-size: 1.15rem; }
          .ft-stage { min-height: 0; }
        }
        @media (max-width: 700px) {
          .ft-panel { grid-template-columns: 1fr; }
          .ft-photo { aspect-ratio: 4 / 3.4; border-radius: 160px 160px 14px 14px; }
        }
      `}</style>
    </div>
  );
}
