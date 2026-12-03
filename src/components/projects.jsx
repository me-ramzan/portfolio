import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Lock } from 'lucide-react';
import MobileProjects from './MobileProjects';

import aiDocProcessing from '../assets/images/AIDocumentProcessingWorkflow.png';
import invoiceAutomation from '../assets/images/AutomatedInvoiceProcessingWorkflow.png';
import aiCallingAgent from '../assets/images/AIVoiceCallingAgentPipeline.png';
import futureMineralForum from '../assets/images/FutureMineralForum.png';
import sadiaChicken from '../assets/images/SadiaChicken.png';
import hybrdx from '../assets/images/hybrdx.jpg';
import cboj from '../assets/images/CBOJ.jpg';
import bunningsAU from '../assets/images/bunningsAU.svg';
import wellskyARCC from '../assets/images/wellskyARCC.png';
import machShip from '../assets/images/machShip.jpg';
import powerBI from '../assets/images/powerBI.png';
import pulse from '../assets/images/pulse-logo-for-dark-backgrounds.svg';
import edb from '../assets/images/edb.png';
import { useIsMobile, useIsDark, useIsTablet, useIsShort, SectionLabel, EASE } from '../lib/ui';

gsap.registerPlugin(ScrollTrigger);


/*   CHANGE THE ORDER OF YOUR PROJECTS HERE                         */
/*  Delete a line to hide that project.                               */

const ORDER = [
  'wellsky',
  'bunnings',
  'sadia', 
  'fmf', 
  'pulse',
  'hybrdx',
  'edb',
  'calling-agent',
  'invoice',
  'doc-ai',         
  'machship', 
  'cboj',              
  'powerbi',        
];

const projectData = [
  {
    id: 'doc-ai',
    title: 'AI-Powered Document Processing System',
    stack: ['n8n', 'OpenAI', 'Pinecone', 'Vector Search'],
    description: 'End-to-end n8n workflow integrated with OpenAI and Pinecone to intelligently process and analyze documents. Implemented vector-based semantic search that reduced manual document review time by 70%.',
    tag: 'AI / AUTOMATION',
    image: aiDocProcessing,
    bgColor: '#ffffff',
  },
  {
    id: 'invoice',
    title: 'Invoice Processing Automation',
    stack: ['UiPath', 'SharePoint', 'Outlook', 'OCR'],
    description: 'RPA solution that automatically retrieves invoice PDFs and client signatures from Outlook, merges documents, embeds digital signatures, and archives to SharePoint. Saved 10+ hours of manual work per week.',
    tag: 'RPA / ENTERPRISE',
    image: invoiceAutomation,
    bgColor: '#FBF4EC',
  },
  {
    id: 'calling-agent',
    title: 'AI Calling Agent for Customer Support',
    stack: ['n8n', 'Twilio', 'ElevenLabs', 'LLM'],
    description: 'AI-powered voice calling agent integrated with Twilio for call automation and ElevenLabs for natural voice synthesis, enabling autonomous handling and resolution of customer queries.',
    tag: 'AI / VOICE',
    image: aiCallingAgent,
    bgColor: '#ffffff',
  },
  {
    id: 'fmf',
    title: 'Future Mineral Forum - UI',
    stack: ['React.js', 'HTML', 'CSS', 'JavaScript'],
    description: 'Built and maintained a responsive front-end website including reusable UI components. Diagnosed and resolved cross-device UI/UX inconsistencies based on visual QA review and feedback.',
    tag: 'FRONTEND / WEB',
    image: futureMineralForum,
    bgColor: '#ffffff',
    link: 'https://www.futuremineralsforum.com/',
  },
  {
    id: 'hybrdx',
    imgPadding: '1rem',
    title: 'HYBRDX - Shamal Group',
    stack: ['JavaScript', 'HTML', 'CSS', 'Mailchimp'],
    description: "Contributed to the front-end of a public-facing campaign site for Dubai's hybrid fitness competition. Built responsive layouts, animations and a live event countdown, and designed the Mailchimp emailer for participant updates.",
    tag: 'FRONTEND / WEB',
    image: hybrdx,
    bgColor: '#06313e',
    link: 'https://www.hybrdx.ae/',
  },
  {
    id: 'sadia',
    title: 'Sadia Chicken',
    stack: ['React.js', 'HTML', 'CSS', 'JavaScript'],
    description: 'Developed and maintained a responsive front-end, ensuring a consistent user experience across desktop, tablet, and mobile devices.',
    tag: 'FRONTEND / WEB',
    image: sadiaChicken,
    bgColor: '#FFCD00',
    link: 'https://www.sadia-life.com/en/',
  },
  {
    id: 'cboj',
    title: 'CBOJ',
    stack: ['React.js', 'HTML', 'C#', 'JavaScript'],
    description: 'Implemented responsive user interfaces using C#, ensuring consistent functionality and an optimized experience across desktop and mobile devices.',
    tag: 'FRONTEND / WEB',
    image: cboj,
    bgColor: '#ffffff',
  },
  {
    id: 'bunnings',
    title: 'Bunnings AU',
    stack: ['UiPath', 'AppScript', 'VB.NET', 'GoogleSheets'],
    description: 'Automated product validation for Bunnings AU by matching product name and model number with Regex against a Google Sheets catalog, and emailing requesters when an item was unavailable. Built with UiPath.',
    tag: 'RPA / Enterprise',
    image: bunningsAU,
    bgColor: '#06313e',
  },
  {
    id: 'wellsky',
    title: 'WellSky ARCC',
    stack: ['UiPath', 'AppScript', 'VB.NET', 'Regex', 'GoogleSheets'],
    description: 'Built an automated appointment scheduling system for WellSky ARCC that synced doctor and patient appointments to calendars and sent timely email notifications, using UiPath, Google Apps Script, VB.NET, Regex, and Google Sheets.',
    tag: 'RPA / Enterprise',
    image: wellskyARCC,
    bgColor: '#ffffff',
  },
  {
    id: 'machship',
    title: 'MachShip Consignment Automation',
    stack: ['UiPath', 'HubSpot', 'GoogleSheets', 'Regex', 'VB.NET'],
    description: 'Engineered an automated order-tracking workflow for Machship that verifies order IDs, returns order status, and creates HubSpot tickets with customer details for unmatched orders.',
    tag: 'RPA / Enterprise',
    image: machShip,
    bgColor: '#004AAD',
  },
  {
    id: 'powerbi',
    title: 'Automation Monitoring Dashboard',
    stack: ['PowerBI'],
    description: 'Built a Power BI dashboard that monitors all ongoing automation projects, showing total projects, running status, queue allocation, and successful versus failed runs at a glance.',
    tag: 'RPA / Analytics',
    image: powerBI,
    bgColor: '#ffffff',
  },
  {
    id: 'pulse',
    title: 'Pulse - Fitness App',
    stack: ['React Native', 'Expo', 'TypeScript', 'Supabase'],
    description: 'Designed and developed a cross-platform fitness app that combines workout tracking, guided training plans, step counting and nutrition logging in a single codebase for iOS and Android.',
    tag: 'MOBILE / iOS & Android',
    image: pulse,
    bgColor: '#0E1116',
  },
  {
    id: 'edb',
    title: 'EDB Bahrain',
    stack: ['WordPress', 'QA Testing', 'Cross-Browser Testing', 'Responsive Testing'],
    description: 'Independently managed all website content on WordPress and performed QA testing across devices and browsers for the Bahrain Economic Development Board. ',
    tag: 'FRONTEND / CMS & QA',
    image: edb,
    bgColor: '#ffffff',
    link: 'https://www.bahrainedb.com/',
  },
];

// Builds the final list in the ORDER above and numbers it 01, 02, 03...
const projects = ORDER
  .map((id) => projectData.find((p) => p.id === id))
  .filter(Boolean)
  .map((p, i) => ({ ...p, number: String(i + 1).padStart(2, '0') }));

const FILTERS = [
  { key: 'ALL', label: 'All' },
  { key: 'AI', label: 'AI' },
  { key: 'RPA', label: 'RPA' },
  { key: 'FRONTEND', label: 'Web' },
  { key: 'MOBILE', label: 'Mobile' },
];
const categoryOf = (p) => p.tag.split('/')[0].trim().toUpperCase();
const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const isMetric = (w) => /^\d/.test(w);

function getTheme(isDark) {
  return isDark
    ? {
        bg: '#121018',
        sectionBorder: '#343148',
        text: '#F4F1EA',
        muted: 'rgba(244,241,234,0.55)',
        faint: 'rgba(244,241,234,0.32)',
        line: 'rgba(244,241,234,0.12)',
        accent: '#D7C49E',
        accentText: '#121018',
        panel: '#1b1824',
        chip: 'rgba(244,241,234,0.08)',
      }
    : {
        bg: '#343148',
        sectionBorder: '#1A1A1A',
        text: '#FFFFFF',
        muted: 'rgba(255,255,255,0.65)',
        faint: 'rgba(255,255,255,0.38)',
        line: 'rgba(255,255,255,0.14)',
        accent: '#D7C49E',
        accentText: '#343148',
        panel: '#2a2740',
        chip: 'rgba(0,0,0,0.22)',
      };
}

/* ------------------------------------------------------------------ */
/* Draggable filter switch (iPhone segmented-control style)            */
/* ------------------------------------------------------------------ */
function FilterSwitch({ value, onChange, countFor, t }) {
  const wrapRef = useRef(null);
  const btnRefs = useRef([]);
  const dragRef = useRef(null);
  const suppressClickUntil = useRef(0);
  const [segs, setSegs] = useState([]);
  const [drag, setDrag] = useState(null); // { left, width, idx }

  const activeIdx = Math.max(0, FILTERS.findIndex((f) => f.key === value));

  // Measure each button so the pill knows where to sit
  useLayoutEffect(() => {
    const measure = () =>
      setSegs(btnRefs.current.map((b) => (b ? { left: b.offsetLeft, width: b.offsetWidth } : { left: 0, width: 0 })));
    measure();
    document.fonts?.ready?.then(measure);
    const ro = new ResizeObserver(measure);
    if (wrapRef.current) ro.observe(wrapRef.current);
    return () => ro.disconnect();
  }, []);

  const localX = (e) => {
    const n = wrapRef.current;
    return e.clientX - n.getBoundingClientRect().left - n.clientLeft;
  };
  const indexAt = (x) => {
    let best = 0;
    let bestD = Infinity;
    segs.forEach((s, i) => {
      const d = Math.abs(s.left + s.width / 2 - x);
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    });
    return best;
  };

  const onPointerDown = (e) => {
    if (e.button !== 0 || !segs.length) return;
    const x = localX(e);
    const s = segs[activeIdx];
    if (!s || x < s.left || x > s.left + s.width) return; // only the gold pill is draggable
    dragRef.current = { id: e.pointerId, startX: x, offset: x - s.left, w0: s.width, moved: false, idx: activeIdx };
  };

  const onPointerMove = (e) => {
    const d = dragRef.current;
    if (!d || d.id !== e.pointerId) return;
    const x = localX(e);
    if (!d.moved) {
      if (Math.abs(x - d.startX) < 4) return; // small movement = tap
      d.moved = true;
      wrapRef.current.setPointerCapture(e.pointerId);
    }
    const center = x - d.offset + d.w0 / 2;
    const idx = indexAt(center);
    const w = segs[idx].width;
    const first = segs[0];
    const last = segs[segs.length - 1];
    const left = Math.max(first.left, Math.min(last.left + last.width - w, center - w / 2));
    d.idx = idx;
    setDrag({ left, width: w, idx });
  };

  const onPointerUp = (e) => {
    const d = dragRef.current;
    if (!d || d.id !== e.pointerId) return;
    dragRef.current = null;
    if (!d.moved) return; // plain tap: button onClick handles it
    suppressClickUntil.current = performance.now() + 300;
    setDrag(null);
    if (d.idx !== activeIdx) onChange(FILTERS[d.idx].key);
  };

  const pill = drag || segs[activeIdx];
  const shown = drag ? drag.idx : activeIdx;

  return (
    <div
      ref={wrapRef}
      role="tablist"
      aria-label="Filter projects"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      style={{
        position: 'relative',
        display: 'flex',
        gap: 4,
        padding: 5,
        borderRadius: 999,
        backgroundColor: t.chip,
        border: `1px solid ${t.line}`,
        touchAction: 'pan-y',
        userSelect: 'none',
        WebkitUserSelect: 'none',
      }}
    >
      {/* Gold pill: follows the pointer while dragging, springs into place otherwise */}
      {pill && (
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{ x: pill.left, width: pill.width, scale: drag ? 1.06 : 1 }}
          transition={
            drag
              ? {
                  x: { type: 'spring', stiffness: 1400, damping: 70 },
                  width: { type: 'spring', stiffness: 700, damping: 45 },
                  scale: { duration: 0.2 },
                }
              : { type: 'spring', stiffness: 420, damping: 34 }
          }
          style={{
            position: 'absolute',
            top: 5,
            bottom: 5,
            left: 0,
            borderRadius: 999,
            backgroundColor: t.accent,
            boxShadow: 'none',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />
      )}

      {FILTERS.map((f, i) => {
        const on = i === shown;
        return (
          <button
            key={f.key}
            ref={(el) => (btnRefs.current[i] = el)}
            type="button"
            role="tab"
            aria-selected={i === activeIdx}
            onClick={() => {
              if (performance.now() < suppressClickUntil.current) return;
              onChange(f.key);
            }}
            style={{
              position: 'relative',
              padding: '10px 20px',
              border: 'none',
              borderRadius: 999,
              background: 'transparent',
              color: on ? t.accentText : t.text,
              fontSize: '0.85rem',
              fontWeight: 600,
              cursor: i === activeIdx ? (drag ? 'grabbing' : 'grab') : 'pointer',
              transition: 'color 0.2s',
            }}
          >
            <span style={{ position: 'relative', zIndex: 1 }}>
              {f.label}
              <sup className="mono" style={{ fontSize: '0.58rem', marginLeft: 3, opacity: 0.7 }}>{countFor(f.key)}</sup>
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* One project card in the horizontal gallery                          */
/* ------------------------------------------------------------------ */
const CARD_SHADOW = '0 30px 60px rgba(0,0,0,0.25), 0 0 0 0px rgba(215,196,158,0)';
const CARD_GLOW = '0 30px 70px rgba(0,0,0,0.35), 0 0 0 4px rgba(215,196,158,0.12)';

function ProjectCard({ project, total, t, index, isTablet, isShort, onHover, customCursor }) {
  const open = () => project.link && window.open(project.link, '_blank', 'noopener,noreferrer');
  return (
    <motion.article
      initial={{ opacity: 0, y: 40, borderColor: t.line, boxShadow: CARD_SHADOW }}
      animate={{ opacity: 1, y: 0, borderColor: t.line, boxShadow: CARD_SHADOW }}
      variants={{ hover: { y: -10, borderColor: t.accent, boxShadow: CARD_GLOW, transition: { duration: 0.35, ease: EASE } } }}
      transition={{ duration: 0.7, delay: Math.min(index, 4) * 0.07, ease: EASE }}
      whileHover="hover"
      onHoverStart={() => onHover?.({ link: !!project.link })}
      onHoverEnd={() => onHover?.(null)}
      onClick={open}
      style={{
        cursor: customCursor ? 'none' : project.link ? 'pointer' : 'default',
        flex: '0 0 auto',
        // width follows the screen height too, so cards keep their shape on short laptops
        width: isTablet ? 'clamp(260px, min(42vw, 58vh), 380px)' : 'clamp(270px, min(30vw, 62vh), 460px)',
        height: '100%',
        maxHeight: isShort ? 500 : 580,
        borderRadius: 24,
        overflow: 'hidden',
        backgroundColor: t.panel,
        borderWidth: 1,
        borderStyle: 'solid',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Image */}
      <div style={{ position: 'relative', flex: '0 0 46%', overflow: 'hidden', backgroundColor: project.bgColor || '#000' }}>
        {/* parallax wrapper: moved sideways by the scroll tween, slightly wider than the card */}
        <div data-parallax style={{ position: 'absolute', top: 0, bottom: 0, left: '-6%', right: '-6%', willChange: 'transform' }}>
          <motion.img
            src={project.image}
            alt={project.title}
            variants={{ hover: { scale: 1.06 } }}
            transition={{ duration: 0.8, ease: EASE }}
            style={{
              width: '100%',
              height: '100%',
              objectFit: project.fill ? 'cover' : 'contain',
              padding: project.fill ? 0 : (project.imgPadding || '1.75rem'),
              boxSizing: 'border-box',
              display: 'block',
            }}
          />
        </div>
        {/* soft shade at the bottom of the image */}
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'linear-gradient(180deg, rgba(0,0,0,0) 55%, rgba(0,0,0,0.28) 100%)' }} />
        <span
          className="mono"
          style={{
            position: 'absolute',
            top: 14,
            left: 14,
            padding: '5px 11px',
            borderRadius: 999,
            fontSize: '0.6rem',
            letterSpacing: '0.12em',
            color: '#fff',
            backgroundColor: 'rgba(0,0,0,0.55)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
          }}
        >
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        {project.link && (
          <span
            className="mono"
            style={{
              position: 'absolute',
              top: 14,
              right: 14,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '5px 11px',
              borderRadius: 999,
              fontSize: '0.6rem',
              letterSpacing: '0.12em',
              color: '#fff',
              backgroundColor: 'rgba(0,0,0,0.55)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#3ddc84' }} />
            LIVE
          </span>
        )}
      </div>

      {/* Details */}
      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', padding: isShort ? '0.9rem 1.1rem 1rem' : '1.25rem 1.4rem 1.3rem' }}>
        <span className="mono" style={{ fontSize: '0.6rem', letterSpacing: '0.14em', color: t.accent }}>
          {project.tag.toUpperCase()}
        </span>
        <h3 style={{ fontSize: 'clamp(1.15rem, 1.5vw, 1.4rem)', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.2, color: t.text, margin: '0.45rem 0 0.5rem' }}>
          {project.title}
        </h3>
        <p
          style={{
            fontSize: '0.85rem',
            lineHeight: 1.6,
            color: t.muted,
            margin: 0,
            display: '-webkit-box',
            WebkitLineClamp: isShort ? 3 : 4,
            flexShrink: 0,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {project.description.split(' ').map((w, i) => (
            <span key={i} style={isMetric(w) ? { color: t.accent, fontWeight: 700 } : undefined}>
              {w}{' '}
            </span>
          ))}
        </p>

        <div style={{ marginTop: 'auto', paddingTop: '0.9rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, minWidth: 0 }}>
            {project.stack.slice(0, 3).map((s) => (
              <span key={s} className="mono" style={{ fontSize: '0.58rem', padding: '4px 9px', borderRadius: 999, backgroundColor: t.chip, color: t.text, whiteSpace: 'nowrap' }}>
                {s}
              </span>
            ))}
            {project.stack.length > 3 && (
              <span className="mono" title={project.stack.slice(3).join(', ')} style={{ fontSize: '0.58rem', padding: '4px 9px', borderRadius: 999, color: t.accent, whiteSpace: 'nowrap' }}>
                +{project.stack.length - 3}
              </span>
            )}
          </div>
          {project.link ? (
            <motion.a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${project.title}`}
              onClick={(e) => e.stopPropagation()}
              variants={{ hover: { rotate: 45 } }}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              style={{
                flexShrink: 0,
                width: 40,
                height: 40,
                borderRadius: '50%',
                display: 'grid',
                placeItems: 'center',
                backgroundColor: t.accent,
                color: t.accentText,
              }}
            >
              <ArrowUpRight size={18} />
            </motion.a>
          ) : (
            <span title="Private client project" style={{ flexShrink: 0, color: t.faint, display: 'inline-flex' }}>
              <Lock size={15} />
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}

/* ------------------------------------------------------------------ */
/* Section: desktop locks the screen and scrolling slides the cards    */
/* sideways like a gallery. Mobile keeps its own card layout.          */
/* ------------------------------------------------------------------ */
export default function Projects() {
  const ref = useRef(null);
  const pinRef = useRef(null);
  const trackRef = useRef(null);
  const ticksRef = useRef(null);
  const countRef = useRef(null);
  const stRef = useRef(null);
  const bubbleRef = useRef(null);
  const [hovered, setHovered] = useState(null); // { link } while a card is hovered
  // the round "View site" cursor only makes sense with a real mouse
  const [customCursor] = useState(
    () => typeof window !== 'undefined' && !!window.matchMedia?.('(hover: hover) and (pointer: fine)').matches && !prefersReducedMotion()
  );
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();
  const isShort = useIsShort();
  const isDark = useIsDark();
  const t = getTheme(isDark);

  const [filter, setFilter] = useState('ALL');
  const visible = filter === 'ALL' ? projects : projects.filter((p) => categoryOf(p) === filter);
  const countFor = (key) => (key === 'ALL' ? projects.length : projects.filter((p) => categoryOf(p) === key).length);

  const handleFilter = (key) => {
    const start = stRef.current?.start;
    if (start != null && window.scrollY > start) {
      window.scrollTo({ top: start, behavior: 'instant' });
    }
    setHovered(null);
    setFilter(key);
  };

  // Preload images so cards never flash empty
  useEffect(() => {
    projects.forEach((p) => {
      const img = new Image();
      img.src = p.image;
    });
  }, []);

  // Cursor bubble follows the mouse with a little lag
  useEffect(() => {
    if (isMobile || !customCursor || !bubbleRef.current) return undefined;
    const xTo = gsap.quickTo(bubbleRef.current, 'x', { duration: 0.35, ease: 'power3' });
    const yTo = gsap.quickTo(bubbleRef.current, 'y', { duration: 0.35, ease: 'power3' });
    const move = (e) => {
      xTo(e.clientX - 42);
      yTo(e.clientY - 42);
    };
    window.addEventListener('mousemove', move);
    return () => window.removeEventListener('mousemove', move);
  }, [isMobile, customCursor]);

  // Lock the section and turn vertical scrolling into sideways movement
  useLayoutEffect(() => {
    if (isMobile) return undefined;
    const track = trackRef.current;
    const total = visible.length;
    const distance = () => Math.max(0, track.scrollWidth - track.clientWidth);

    // Per-frame touches, based on how far each card is from the centre of the screen:
    // - image parallax: the image drifts a little against the scroll direction
    // - focus: cards towards the edges get slightly smaller and dimmer (--away, used in CSS)
    const reduce = prefersReducedMotion();
    const parallax = () => {
      if (reduce) return;
      const vw = window.innerWidth;
      track.querySelectorAll('[data-card]').forEach((card) => {
        const r = card.getBoundingClientRect();
        const off = r.left + r.width / 2 - vw / 2;
        const d = Math.max(-1, Math.min(1, off / vw));
        const away = Math.min(1, Math.abs(off) / (vw / 2));
        card.style.setProperty('--away', away.toFixed(3));
        const img = card.querySelector('[data-parallax]');
        if (img) img.style.transform = `translate3d(${(d * -28).toFixed(1)}px,0,0)`;
      });
    };

    // Lean while scrolling: the track skews with scroll speed and settles when you stop
    const skewTo = gsap.quickSetter(track, 'skewX', 'deg');
    const lean = { skew: 0 };

    // Progress ticks: one per project, filled up to the current one
    const paintTicks = (i) => {
      const ticks = ticksRef.current?.children || [];
      Array.from(ticks).forEach((el, j) => {
        el.style.backgroundColor = j < i ? t.accent : t.line;
        el.style.height = j === i - 1 ? '4px' : '2px';
      });
    };

    const ctx = gsap.context(() => {
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        onUpdate: parallax,
        scrollTrigger: {
          trigger: pinRef.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 1,
          onUpdate: (self) => {
            const i = Math.min(total, 1 + Math.round(self.progress * (total - 1)));
            paintTicks(i);
            if (countRef.current) {
              countRef.current.textContent = `${String(i).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
            }
            if (!reduce) {
              const s = gsap.utils.clamp(-8, 8, self.getVelocity() / -300);
              if (Math.abs(s) > Math.abs(lean.skew)) {
                lean.skew = s;
                gsap.to(lean, { skew: 0, duration: 0.8, ease: 'power3', overwrite: true, onUpdate: () => skewTo(lean.skew) });
              }
            }
          },
        },
      });
      stRef.current = tween.scrollTrigger;
    }, pinRef);
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
    parallax();
    paintTicks(1);

    // re-measure once images and fonts have loaded
    const refresh = () => ScrollTrigger.refresh();
    const late = setTimeout(refresh, 600);
    window.addEventListener('load', refresh);
    return () => {
      clearTimeout(late);
      window.removeEventListener('load', refresh);
      gsap.killTweensOf(lean);
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMobile, filter, isDark]);

  // Mobile: App Store-style expanding case-study cards
  if (isMobile) {
    return <MobileProjects projects={projects} isDark={isDark} sectionRef={ref} />;
  }

  return (
    <div style={{ backgroundColor: t.bg }}>
      {/* Focus effect: off-centre cards shrink and dim a little; the hovered one is always in focus */}
      <style>{`
        .pj-card {
          opacity: calc(1 - var(--away, 0) * 0.45);
          transform: scale(calc(1 - var(--away, 0) * 0.06));
          transition: opacity 0.45s, transform 0.45s cubic-bezier(.2,.8,.2,1);
        }
        .pj-card:hover { opacity: 1; transform: none; }
        @media (prefers-reduced-motion: reduce) { .pj-card { opacity: 1; transform: none; } }
      `}</style>

      {/* Round cursor label: "View site" on live projects, "Private" on client work */}
      {customCursor && (
        <div ref={bubbleRef} aria-hidden="true" style={{ position: 'fixed', left: 0, top: 0, zIndex: 50, pointerEvents: 'none' }}>
          <motion.div
            initial={false}
            animate={{ scale: hovered ? 1 : 0.3, opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.2, ease: EASE }}
            className="mono"
            style={{
              width: 84,
              height: 84,
              borderRadius: '50%',
              display: 'grid',
              placeItems: 'center',
              textAlign: 'center',
              fontSize: '0.62rem',
              fontWeight: 600,
              letterSpacing: '0.12em',
              lineHeight: 1.3,
              backgroundColor: t.accent,
              color: t.accentText,
              boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
            }}
          >
            {hovered?.link ? <span>VIEW<br />SITE</span> : <span>PRIVATE</span>}
          </motion.div>
        </div>
      )}

      <section
        id="projects"
        ref={(el) => {
          ref.current = el;
          pinRef.current = el;
        }}
        style={{
          position: 'relative',
          height: '100vh',
          minHeight: isShort ? 500 : 600,
          display: 'flex',
          flexDirection: 'column',
          padding: 'clamp(84px, 11vh, 104px) 0 clamp(20px, 4vh, 36px)',
          boxSizing: 'border-box',
          backgroundColor: t.bg,
          borderTop: `1px solid ${t.sectionBorder}`,
          overflow: 'hidden',
        }}
      >
        {/* Header */}
        <div style={{ padding: '0 var(--gutter, 6vw)' }}>
          <SectionLabel index="03" title="Projects" color={t.text} accent={t.accent} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '2rem', flexWrap: 'wrap', marginBottom: 'clamp(1.25rem, 3.5vh, 2.5rem)' }}>
            <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.3 }} style={{ overflow: 'hidden' }}>
              <motion.h2
                variants={{ hidden: { y: '105%' }, show: { y: '0%' } }}
                transition={{ duration: 1, ease: EASE }}
                style={{ fontSize: 'clamp(2.4rem, 5vw, 4.6rem)', fontWeight: 700, letterSpacing: '-0.045em', lineHeight: 0.95, color: t.text, margin: 0, paddingBottom: '0.1em' }}
              >
                Selected work<span style={{ color: t.accent }}>.</span>
              </motion.h2>
            </motion.div>
            <FilterSwitch value={filter} onChange={handleFilter} countFor={countFor} t={t} />
          </div>
        </div>

        {/* Horizontal track */}
        <div style={{ flex: 1, minHeight: 0, overflow: 'visible' }}>
          <div
            ref={trackRef}
            key={filter}
            style={{
              display: 'flex',
              gap: 'clamp(16px, 1.8vw, 28px)',
              height: '100%',
              alignItems: 'center',
              padding: '0 var(--gutter, 6vw)',
              willChange: 'transform',
            }}
          >
            {visible.map((p, i) => (
              <div key={p.id} data-card className="pj-card" style={{ flex: '0 0 auto', height: '100%', display: 'flex', alignItems: 'center' }}>
                <ProjectCard
                  project={p}
                  total={visible.length}
                  t={t}
                  index={i}
                  isTablet={isTablet}
                  isShort={isShort}
                  onHover={setHovered}
                  customCursor={customCursor}
                />
              </div>
            ))}
            {/* end spacer so the last card can reach the right margin */}
            <div aria-hidden="true" style={{ flex: '0 0 1px' }} />
          </div>
        </div>

        {/* Progress */}
        <div style={{ padding: '0 var(--gutter, 6vw)', marginTop: 'clamp(0.75rem, 3vh, 2rem)', display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <span ref={countRef} className="mono" style={{ fontSize: '0.7rem', letterSpacing: '0.12em', color: t.text, minWidth: 56 }}>
            01 / {String(visible.length).padStart(2, '0')}
          </span>
          <div ref={ticksRef} style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 6 }}>
            {visible.map((p) => (
              <span key={p.id} style={{ flex: 1, height: 2, borderRadius: 2, backgroundColor: t.line, transition: 'background-color 0.3s, height 0.3s' }} />
            ))}
          </div>
          <span className="mono" style={{ fontSize: '0.62rem', letterSpacing: '0.14em', color: t.muted }}>
            SCROLL →
          </span>
        </div>
      </section>
    </div>
  );
}