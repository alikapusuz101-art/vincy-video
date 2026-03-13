import { useState, useRef, useEffect, useCallback, ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Film,
  ChevronDown,
  ImagePlus,
  Monitor,
  Clock,
  Volume2,
  Settings2,
  WandSparkles,
  Zap,
} from 'lucide-react';
// @ts-ignore – Vite handles .mp4 imports
import bgVideo from '../../video_background.mp4';

// ── Unified theme ──────────────────────────────────────────────────────────────
const C = {
  bg:           '#0d0b08',
  bgAlt:        '#151210',
  bgPanel:      '#110f0c',
  gold:         '#c9a84c',
  goldLight:    '#e8d08c',
  goldDark:     '#8b6f2e',
  goldBorder:   'rgba(201,168,76,0.22)',
  goldBg:       'rgba(201,168,76,0.07)',
  crimson:      '#8b2020',
  crimsonLight: '#c44040',
  teal:         '#2a7a7a',
  tealLight:    '#4ab8b8',
  parchment:    '#e8dcc8',
  parchmentDark:'#bfaf96',
  parchmentMid: 'rgba(232,220,200,0.55)',
  parchmentDim: 'rgba(191,175,150,0.38)',
  ivory:        '#f5f0e6',
  copper:       '#b87333',
};
const HEADING_FONT = "'Space Grotesk', 'Inter', sans-serif";
const MONO_FONT    = "'DM Mono', 'Space Mono', monospace";
const PIXEL_FONT   = "'Press Start 2P', monospace";

// ── Static data ────────────────────────────────────────────────────────────────
const navItems = ['Studio', 'Models', 'Gallery', 'Pricing', 'About'];

const carouselItems = [
  { id: 1, title: "The Alchemist's Garden",          accent: C.crimsonLight, gradient: 'from-red-900 via-amber-800 to-yellow-700',   image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400&h=560&fit=crop' },
  { id: 2, title: 'Selected Works from the Last Moon', accent: C.gold,        gradient: 'from-amber-900 via-red-800 to-rose-700',     image: 'https://images.unsplash.com/photo-1577720643272-265f09367456?w=400&h=560&fit=crop' },
  { id: 3, title: 'Otherworldly Places on Earth',    accent: C.tealLight,    gradient: 'from-emerald-900 via-teal-800 to-cyan-700',   image: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=400&h=560&fit=crop' },
  { id: 4, title: 'Visualizing Distorted Sound',     accent: C.copper,       gradient: 'from-blue-900 via-indigo-800 to-violet-700',  image: 'https://images.unsplash.com/photo-1549490349-8643362247b5?w=400&h=560&fit=crop' },
  { id: 5, title: 'Celestial Manuscript',            accent: C.goldLight,    gradient: 'from-amber-800 via-yellow-700 to-orange-600', image: 'https://images.unsplash.com/photo-1578321272176-b7bbc0679853?w=400&h=560&fit=crop' },
  { id: 6, title: 'The Gilded Archive',              accent: C.crimsonLight, gradient: 'from-rose-900 via-pink-800 to-fuchsia-700',   image: 'https://images.unsplash.com/photo-1574182245530-967d9b3831af?w=400&h=560&fit=crop' },
  { id: 7, title: 'Vermillion Dreams',               accent: C.copper,       gradient: 'from-orange-900 via-red-800 to-amber-700',    image: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=400&h=560&fit=crop' },
  { id: 8, title: 'Emerald Codex',                   accent: C.tealLight,    gradient: 'from-teal-900 via-emerald-800 to-green-700',  image: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=400&h=560&fit=crop' },
] as any[];

const features = [
  { title: 'Write a prompt',       accent: C.gold,      description: 'Describe your vision in plain language. The more detail, the better the result.' },
  { title: 'Choose a model',       accent: C.tealLight, description: 'Pick from 20 models for video or images. Each has unique strengths and pricing.' },
  { title: 'Download your output', accent: C.copper,    description: 'Your generation arrives in seconds or minutes. Download, share, or use it anywhere.' },
] as any[];

interface DropdownOption { label: string; value: string; }
const modeOptions: DropdownOption[]     = [{ label: 'Video', value: 'video' }, { label: 'Image', value: 'image' }, { label: 'Animation', value: 'animation' }];
const modelOptions: DropdownOption[]    = [{ label: 'Kling v3 Omni', value: 'kling-v3' }, { label: 'Kling v2 Pro', value: 'kling-v2' }, { label: 'Kling v1', value: 'kling-v1' }];
const aspectOptions: DropdownOption[]   = [{ label: '16:9 Landscape', value: '16:9' }, { label: '9:16 Portrait', value: '9:16' }, { label: '1:1 Square', value: '1:1' }, { label: '4:3 Standard', value: '4:3' }];
const durationOptions: DropdownOption[] = [{ label: '5 seconds', value: '5' }, { label: '10 seconds', value: '10' }, { label: '15 seconds', value: '15' }, { label: '30 seconds', value: '30' }];
const getCredits = (d: string) => d === '5' ? 10 : d === '10' ? 20 : d === '15' ? 30 : 50;

// ── Shared pixel ornaments ─────────────────────────────────────────────────────
// 3×3-grid corner — used on carousel cards
const PixelCorner = ({ size = 12, color = C.gold }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true" style={{ imageRendering: 'pixelated' }}>
    <rect x="0"        y="0"        width={size/3} height={size/3} fill={color} opacity="0.9" />
    <rect x={size/3}   y="0"        width={size/3} height={size/3} fill={color} opacity="0.5" />
    <rect x="0"        y={size/3}   width={size/3} height={size/3} fill={color} opacity="0.5" />
    <rect x={size/3}   y={size/3}   width={size/3} height={size/3} fill={color} opacity="0.2" />
  </svg>
);

// 2×2-grid corner — used on the generator panel
const PanelCorner = ({ size = 8, color = C.gold }: { size?: number; color?: string }) => (
  <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true" style={{ imageRendering: 'pixelated' }}>
    <rect x="0"      y="0"      width={size/2} height={size/2} fill={color} opacity="0.9" />
    <rect x={size/2} y="0"      width={size/2} height={size/2} fill={color} opacity="0.4" />
    <rect x="0"      y={size/2} width={size/2} height={size/2} fill={color} opacity="0.4" />
    <rect x={size/2} y={size/2} width={size/2} height={size/2} fill={color} opacity="0.1" />
  </svg>
);

const PixelBorder = ({ color = C.gold, className = '' }: { color?: string; className?: string }) => (
  <div className={`pointer-events-none ${className}`} aria-hidden="true">
    <svg width="100%" height="4" style={{ display: 'block' }}>
      <rect width="100%" height="4" fill={color} opacity="0.3" style={{ imageRendering: 'pixelated' }} />
      <rect x="0"  y="0" width="4" height="4" fill={color} opacity="0.7" />
      <rect x="8"  y="0" width="4" height="4" fill={color} opacity="0.5" />
      <rect x="16" y="0" width="4" height="4" fill={color} opacity="0.7" />
      <rect x="24" y="0" width="4" height="4" fill={color} opacity="0.5" />
    </svg>
  </div>
);

const PixelDivider = ({ width = '80px' }: { width?: string }) => (
  <div className="flex items-center justify-center" aria-hidden="true">
    <svg width={width} height="5" viewBox="0 0 80 5" preserveAspectRatio="none" style={{ imageRendering: 'pixelated' }}>
      <rect x="0"  y="2" width="4" height="1" fill={C.goldDark}  opacity="0.4" />
      <rect x="6"  y="2" width="4" height="1" fill={C.gold}      opacity="0.6" />
      <rect x="12" y="1" width="4" height="3" fill={C.gold}      opacity="0.8" />
      <rect x="18" y="2" width="4" height="1" fill={C.gold}      opacity="0.6" />
      <rect x="24" y="0" width="4" height="5" fill={C.gold}      opacity="1"   />
      <rect x="30" y="1" width="4" height="3" fill={C.goldLight} opacity="0.9" />
      <rect x="36" y="0" width="8" height="5" fill={C.goldLight} opacity="1"   />
      <rect x="46" y="1" width="4" height="3" fill={C.goldLight} opacity="0.9" />
      <rect x="52" y="0" width="4" height="5" fill={C.gold}      opacity="1"   />
      <rect x="58" y="2" width="4" height="1" fill={C.gold}      opacity="0.6" />
      <rect x="64" y="1" width="4" height="3" fill={C.gold}      opacity="0.8" />
      <rect x="70" y="2" width="4" height="1" fill={C.gold}      opacity="0.6" />
      <rect x="76" y="2" width="4" height="1" fill={C.goldDark}  opacity="0.4" />
    </svg>
  </div>
);

// ── Video background (fixed — persists through hero scroll) ───────────────────
const VideoBackground = ({ opacity = 0.38, overlayOpacity = 0.35 }: { opacity?: number; overlayOpacity?: number }) => (
  <div className="fixed inset-0 z-0 overflow-hidden flex items-center justify-center pointer-events-none" aria-hidden="true">
    <div style={{ position: 'relative', width: '80vw', height: '75vh', maxWidth: '1100px', flexShrink: 0 }}>
      <video
        src={bgVideo}
        autoPlay loop muted playsInline disablePictureInPicture
        style={{
          width: '100%', height: '100%', objectFit: 'cover',
          opacity,
          filter: 'blur(1px) saturate(0.6) brightness(0.7)',
          maskImage: 'radial-gradient(ellipse 55% 52% at 50% 50%, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.55) 35%, rgba(0,0,0,0.15) 60%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse 55% 52% at 50% 50%, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.55) 35%, rgba(0,0,0,0.15) 60%, transparent 80%)',
        }}
      />
    </div>
    <div
      className="absolute inset-0"
      style={{ background: `radial-gradient(ellipse 60% 55% at 50% 50%, ${C.bg}${Math.round(overlayOpacity * 255).toString(16).padStart(2, '0')} 0%, ${C.bg}cc 55%, ${C.bg} 80%)` }}
    />
  </div>
);

// ── Curved carousel ────────────────────────────────────────────────────────────
const VISIBLE_SLOTS  = 7;
const CYLINDER_RADIUS = 900;
const ARC_SPREAD_DEG  = 72;
const CARD_W = 200;
const CARD_H = 290;

const CardInner = ({ item, isCenter }: { item: (typeof carouselItems)[0]; isCenter: boolean }) => {
  const [imgError, setImgError] = useState(false);
  return (
    <div
      className="relative w-full h-full overflow-hidden"
      style={{
        borderRadius: '14px',
        border: isCenter ? `2px solid ${C.gold}55` : `1px solid ${C.goldDark}28`,
        boxShadow: isCenter
          ? `0 0 60px ${C.gold}18, 0 0 30px ${C.crimson}0c, 0 24px 60px rgba(0,0,0,0.8), inset 0 1px 0 ${C.gold}22`
          : `0 14px 40px rgba(0,0,0,0.6)`,
        transition: 'border-color 0.4s, box-shadow 0.4s',
      }}
    >
      <div className="absolute top-1.5 left-1.5 z-20"><PixelCorner color={item.accent} size={10} /></div>
      <div className="absolute top-1.5 right-1.5 z-20" style={{ transform: 'scaleX(-1)' }}><PixelCorner color={item.accent} size={10} /></div>
      <div className="absolute bottom-1.5 left-1.5 z-20" style={{ transform: 'scaleY(-1)' }}><PixelCorner color={item.accent} size={10} /></div>
      <div className="absolute bottom-1.5 right-1.5 z-20" style={{ transform: 'scale(-1,-1)' }}><PixelCorner color={item.accent} size={10} /></div>

      <div className="absolute -inset-3 rounded-2xl blur-2xl transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(ellipse at center, ${item.accent}28, transparent 70%)`, opacity: isCenter ? 0.6 : 0.05 }} />

      <div className="relative w-full h-full overflow-hidden" style={{ borderRadius: '13px', backgroundColor: '#0f0d0a' }}>
        {!imgError
          ? <img src={item.image} alt={item.title} className="w-full h-full object-cover" onError={() => setImgError(true)} loading="lazy" style={{ filter: 'saturate(0.85) contrast(1.05) sepia(0.15)' }} />
          : <div className={`w-full h-full bg-gradient-to-br ${item.gradient} flex items-center justify-center`}>
              <span className="text-white/70 px-2 text-center leading-tight" style={{ fontFamily: PIXEL_FONT, fontSize: '7px' }}>{item.title}</span>
            </div>
        }
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/30" />
        <div className="absolute inset-0 opacity-[0.055] pointer-events-none mix-blend-overlay"
          style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(201,168,76,0.3) 2px, rgba(201,168,76,0.3) 3px)', backgroundSize: '100% 4px', imageRendering: 'pixelated' }} />
        <div className="absolute bottom-0 left-0 right-0 p-3 z-10">
          <p className="text-xs leading-snug" style={{ fontFamily: MONO_FONT, color: C.parchment, fontWeight: 400, letterSpacing: '0.01em', textShadow: '0 1px 4px rgba(0,0,0,0.9)' }}>{item.title}</p>
        </div>
        <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300 z-10">
          <div className="w-11 h-11 rounded-sm flex items-center justify-center" style={{ backgroundColor: `${C.gold}20`, backdropFilter: 'blur(8px)', border: `1px solid ${C.gold}40`, boxShadow: `0 0 18px ${C.gold}18` }}>
            <div className="w-0 h-0 ml-0.5" style={{ borderLeft: `12px solid ${C.parchment}`, borderTop: '7px solid transparent', borderBottom: '7px solid transparent' }} />
          </div>
        </div>
      </div>
    </div>
  );
};

const CurvedCarousel = () => {
  const offsetRef   = useRef(0);
  const [offset, setOffset] = useState(0);
  const animRef     = useRef<number>(0);
  const isPaused    = useRef(false);
  const totalItems  = carouselItems.length;

  useEffect(() => {
    const speed = 0.022 / 60;
    const tick = () => {
      if (!isPaused.current) {
        offsetRef.current += speed;
        if (offsetRef.current >= totalItems) offsetRef.current -= totalItems;
        setOffset(offsetRef.current);
      }
      animRef.current = requestAnimationFrame(tick);
    };
    animRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animRef.current);
  }, [totalItems]);

  const handleMouseEnter = useCallback(() => { isPaused.current = true; }, []);
  const handleMouseLeave = useCallback(() => { isPaused.current = false; }, []);

  const half        = Math.floor(VISIBLE_SLOTS / 2);
  const renderRange = half + 2;
  const anchorIndex = Math.floor(offset);
  const fractional  = offset - anchorIndex;

  const slots: { itemIndex: number; slotPos: number; stableKey: number }[] = [];
  for (let s = -renderRange; s <= renderRange; s++) {
    const rawIndex  = anchorIndex + s;
    const itemIndex = (rawIndex % totalItems + totalItems) % totalItems;
    slots.push({ itemIndex, slotPos: s - fractional, stableKey: s });
  }

  return (
    <div
      className="relative w-full"
      style={{ height: `${CARD_H + 80}px`, perspective: `${CYLINDER_RADIUS * 1.6}px`, perspectiveOrigin: '50% 50%' }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="absolute left-0 top-0 bottom-0 w-32 md:w-56 z-20 pointer-events-none" style={{ background: `linear-gradient(to right, ${C.bg}cc 0%, ${C.bg}66 50%, transparent 100%)` }} />
      <div className="absolute right-0 top-0 bottom-0 w-32 md:w-56 z-20 pointer-events-none" style={{ background: `linear-gradient(to left, ${C.bg}cc 0%, ${C.bg}66 50%, transparent 100%)` }} />

      {/* Scanner beam */}
      <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[1px] z-[6] pointer-events-none" style={{ background: `linear-gradient(to bottom, transparent 5%, ${C.gold}cc 20%, ${C.goldLight}ee 50%, ${C.gold}cc 80%, transparent 95%)` }} />
      <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[18px] z-[5] pointer-events-none" style={{ background: `linear-gradient(to bottom, transparent 8%, ${C.gold}30 25%, ${C.goldLight}40 50%, ${C.gold}30 75%, transparent 92%)`, filter: 'blur(6px)' }} />
      <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[70px] z-[4] pointer-events-none" style={{ background: `linear-gradient(to bottom, transparent 10%, ${C.gold}14 30%, ${C.copper}18 50%, ${C.gold}14 70%, transparent 90%)`, filter: 'blur(18px)' }} />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[380px] z-[3] pointer-events-none" style={{ background: `radial-gradient(ellipse at center, ${C.gold}0c 0%, ${C.copper}08 35%, transparent 70%)`, filter: 'blur(35px)' }} />

      {/* Sparkles */}
      <div className="absolute z-[25] pointer-events-none" style={{ left: '50%', top: '22%' }}>
        <motion.div animate={{ opacity: [0.3, 0.9, 0.3], scale: [0.8, 1.3, 0.8] }} transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ width: 4, height: 4, borderRadius: '50%', backgroundColor: C.gold, boxShadow: `0 0 6px ${C.gold}dd` }} />
      </div>
      <div className="absolute z-[25] pointer-events-none" style={{ left: 'calc(50% - 26px)', top: '30%' }}>
        <motion.div animate={{ opacity: [0.2, 0.7, 0.2], scale: [0.5, 1, 0.5] }} transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
          style={{ width: 2, height: 2, borderRadius: '50%', backgroundColor: C.copper, boxShadow: `0 0 4px ${C.copper}cc` }} />
      </div>
      <div className="absolute z-[25] pointer-events-none" style={{ left: 'calc(50% + 22px)', top: '26%' }}>
        <motion.div animate={{ opacity: [0.4, 0.85, 0.4], scale: [0.7, 1.1, 0.7] }} transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
          style={{ width: 2, height: 2, borderRadius: '50%', backgroundColor: C.goldLight, boxShadow: `0 0 5px ${C.goldLight}aa` }} />
      </div>

      <div className="absolute inset-0 flex items-center justify-center" style={{ transformStyle: 'preserve-3d' }}>
        {slots.map(({ itemIndex, slotPos, stableKey }) => {
          const item     = carouselItems[itemIndex];
          const absSlot  = Math.abs(slotPos);
          const angleStep = ARC_SPREAD_DEG / (VISIBLE_SLOTS - 1);
          const angleDeg  = slotPos * angleStep;
          const angleRad  = angleDeg * Math.PI / 180;
          const translateX = CYLINDER_RADIUS * Math.sin(angleRad);
          const translateY = CYLINDER_RADIUS * 0.06 * (1 - Math.cos(angleRad));
          const translateZ = CYLINDER_RADIUS * (Math.cos(angleRad) - 1);
          const rotateY   = -angleDeg;
          const scale     = Math.max(0.45, Math.cos(angleRad) * 0.55 + 0.45);
          const opacity   = Math.max(0.08, Math.pow(Math.cos(angleRad), 2.2));
          const zIndex    = Math.round(100 - absSlot * 12);
          const isCenter  = absSlot < 0.7;
          if (absSlot > renderRange) return null;
          return (
            <div
              key={`slot-${stableKey}`}
              style={{
                position: 'absolute', width: `${CARD_W}px`, height: `${CARD_H}px`,
                left: '50%', top: '50%', marginLeft: `-${CARD_W / 2}px`, marginTop: `-${CARD_H / 2}px`,
                transform: `translateX(${translateX}px) translateY(${translateY}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                opacity, zIndex, willChange: 'transform, opacity', backfaceVisibility: 'hidden', transition: 'opacity 0.15s ease-out',
              }}
            >
              <CardInner item={item} isCenter={isCenter} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ── Generator panel sub-components ────────────────────────────────────────────
interface TooltipButtonProps { tooltip: string; children: ReactNode; }
const TooltipButton = ({ tooltip, children }: TooltipButtonProps) => (
  <div className="relative inline-flex group/tooltip">
    {children}
    <div
      role="tooltip"
      className="pointer-events-none absolute left-1/2 -translate-x-1/2 z-50 px-2.5 py-1 rounded opacity-0 group-hover/tooltip:opacity-100 group-hover/tooltip:-translate-y-0.5 transition-all duration-150 whitespace-nowrap bottom-full mb-1.5"
      style={{ fontFamily: MONO_FONT, fontSize: '10px', color: C.parchment, backgroundColor: C.bgAlt, border: `1px solid ${C.goldBorder}`, boxShadow: `0 4px 16px rgba(0,0,0,0.7), 0 0 8px ${C.gold}18`, letterSpacing: '0.04em' }}
    >
      {tooltip}
    </div>
  </div>
);

interface DropdownButtonProps {
  tooltip: string; icon?: ReactNode; label?: string;
  options: DropdownOption[]; value: string; onChange: (v: string) => void;
  variant?: 'bordered' | 'ghost' | 'ghostMuted';
}
const DropdownButton = ({ tooltip, icon, label, options, value, onChange, variant = 'ghost' }: DropdownButtonProps) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const h = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);
  const displayLabel = label || options.find(o => o.value === value)?.label || value;
  const styles = {
    bordered:  { backgroundColor: C.bgAlt,    border: `1px solid ${C.goldBorder}`, color: C.parchmentDark },
    ghost:     { backgroundColor: C.goldBg,   border: '1px solid transparent',     color: C.parchmentDark },
    ghostMuted:{ backgroundColor: 'rgba(201,168,76,0.05)', border: '1px solid transparent', color: C.parchmentMid },
  };
  return (
    <div className="relative" ref={ref}>
      <TooltipButton tooltip={tooltip}>
        <button type="button" className="flex items-center gap-1.5 h-7 px-2.5 rounded text-xs font-medium transition-all duration-150 cursor-pointer"
          style={{ ...styles[variant], fontFamily: MONO_FONT }}
          onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = C.goldBorder; (e.currentTarget as HTMLButtonElement).style.color = C.parchment; }}
          onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = variant === 'bordered' ? C.goldBorder : 'transparent'; (e.currentTarget as HTMLButtonElement).style.color = variant === 'ghostMuted' ? C.parchmentMid : C.parchmentDark; }}
          onClick={() => setOpen(v => !v)}
        >
          {icon}
          {displayLabel && <span className="max-w-[80px] truncate text-xs">{displayLabel}</span>}
          <ChevronDown size={10} className={`transition-transform duration-150 ${open ? 'rotate-180' : ''}`} style={{ color: C.goldDark }} aria-hidden />
        </button>
      </TooltipButton>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: 4, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 4, scale: 0.97 }} transition={{ duration: 0.12 }}
            className="absolute left-0 bottom-full mb-2 z-[60] min-w-[160px] rounded py-1 overflow-hidden"
            style={{ backgroundColor: C.bgAlt, border: `1px solid ${C.goldBorder}`, boxShadow: `0 8px 32px rgba(0,0,0,0.7), 0 0 20px ${C.gold}10` }}
          >
            <div className="w-full h-[2px] mb-0.5" style={{ background: `linear-gradient(90deg, transparent, ${C.gold}40, transparent)` }} />
            {options.map(opt => (
              <button key={opt.value} type="button" onClick={() => { onChange(opt.value); setOpen(false); }}
                className="w-full text-left px-3 py-1.5 text-xs transition-colors duration-100 cursor-pointer"
                style={{ fontFamily: MONO_FONT, color: opt.value === value ? C.goldLight : C.parchmentDark, backgroundColor: opt.value === value ? `${C.gold}12` : 'transparent', letterSpacing: '0.02em' }}
                onMouseEnter={e => { if (opt.value !== value) { (e.currentTarget as HTMLButtonElement).style.backgroundColor = C.goldBg; (e.currentTarget as HTMLButtonElement).style.color = C.parchment; } }}
                onMouseLeave={e => { if (opt.value !== value) { (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'transparent'; (e.currentTarget as HTMLButtonElement).style.color = C.parchmentDark; } }}
              >
                {opt.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ── Video generator panel ─────────────────────────────────────────────────────
const VideoGeneratorPanel = () => {
  const [prompt, setPrompt]       = useState('');
  const [mode, setMode]           = useState('video');
  const [model, setModel]         = useState('kling-v3');
  const [aspect, setAspect]       = useState('16:9');
  const [duration, setDuration]   = useState('5');
  const [audioEnabled, setAudio]  = useState(true);
  const textareaRef               = useRef<HTMLTextAreaElement>(null);
  const hasPrompt = prompt.trim().length > 0;
  const credits   = getCredits(duration);

  useEffect(() => {
    const el = textareaRef.current;
    if (el) { el.style.height = '56px'; el.style.height = Math.min(el.scrollHeight, 240) + 'px'; }
  }, [prompt]);

  const modelLabel    = modelOptions.find(o => o.value === model)?.label    || model;
  const aspectLabel   = aspectOptions.find(o => o.value === aspect)?.label  || aspect;
  const durationLabel = durationOptions.find(o => o.value === duration)?.label || duration;

  const genBtn = (extraClass = '') => (
    <motion.button type="button" disabled={!hasPrompt}
      whileHover={hasPrompt ? { scale: 1.02 } : undefined}
      whileTap={hasPrompt ? { scale: 0.97 } : undefined}
      className={`relative flex items-center gap-2 px-5 py-2 rounded text-xs font-semibold transition-all duration-200 cursor-pointer disabled:cursor-not-allowed min-w-[130px] justify-center ${extraClass}`}
      style={{
        fontFamily: HEADING_FONT, letterSpacing: '0.08em', fontWeight: 500,
        background: hasPrompt ? `linear-gradient(135deg, ${C.bgAlt} 0%, #1a1510 100%)` : C.bgAlt,
        border: hasPrompt ? `1px solid ${C.goldBorder}` : `1px solid rgba(201,168,76,0.08)`,
        color: hasPrompt ? C.parchment : C.parchmentDim,
        boxShadow: hasPrompt ? `0 0 20px ${C.gold}14, inset 0 1px 0 ${C.gold}18` : 'none',
      }}
    >
      <WandSparkles size={12} style={{ color: hasPrompt ? C.gold : C.parchmentDim }} aria-hidden />
      <span>Generate</span>
      {hasPrompt && <span className="absolute -top-px left-1/2 -translate-x-1/2 w-16 h-px pointer-events-none" style={{ background: `linear-gradient(90deg, transparent, ${C.gold}60, transparent)` }} aria-hidden="true" />}
    </motion.button>
  );

  return (
    <div className="w-full max-w-3xl sm:max-w-4xl lg:max-w-5xl">
      <div className="relative rounded-2xl overflow-hidden"
        style={{ backgroundColor: C.bgPanel, border: `1px solid ${C.goldBorder}`, boxShadow: `0 0 0 1px rgba(0,0,0,0.8), 0 24px 80px rgba(0,0,0,0.85), 0 0 40px ${C.gold}08` }}
      >
        {/* Corners */}
        <div className="absolute top-2 left-2 z-20" aria-hidden="true"><PanelCorner size={10} /></div>
        <div className="absolute top-2 right-2 z-20" style={{ transform: 'scaleX(-1)' }} aria-hidden="true"><PanelCorner size={10} /></div>
        <div className="absolute bottom-2 left-2 z-20" style={{ transform: 'scaleY(-1)' }} aria-hidden="true"><PanelCorner size={10} /></div>
        <div className="absolute bottom-2 right-2 z-20" style={{ transform: 'scale(-1,-1)' }} aria-hidden="true"><PanelCorner size={10} /></div>

        {/* Top shimmer */}
        <div className="absolute top-0 left-0 right-0 h-[1px] pointer-events-none" style={{ background: `linear-gradient(90deg, transparent, ${C.gold}55, transparent)` }} aria-hidden="true" />
        {/* Scanlines */}
        <div className="absolute inset-0 pointer-events-none rounded-2xl" style={{ backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(201,168,76,0.018) 3px, rgba(201,168,76,0.018) 4px)`, backgroundSize: '100% 4px' }} aria-hidden="true" />
        {/* Ambient glow */}
        <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 60% 40% at 50% 100%, ${C.gold}09, transparent 70%)` }} aria-hidden="true" />

        {/* Textarea */}
        <div className="relative px-4 pt-4 pb-2">
          <textarea ref={textareaRef} rows={2} placeholder="Describe your vision in plain language…" value={prompt} onChange={e => setPrompt(e.target.value)}
            className="w-full bg-transparent outline-none resize-none leading-relaxed"
            style={{ fontFamily: MONO_FONT, fontSize: '13px', fontWeight: 300, color: C.parchment, letterSpacing: '0.01em', minHeight: 56, maxHeight: 240, caretColor: C.gold } as React.CSSProperties}
          />
          <style>{`textarea::placeholder { color: ${C.parchmentDim}; font-family: ${MONO_FONT}; }`}</style>
        </div>

        {/* Inner pixel divider */}
        <div className="mx-4 mb-2" aria-hidden="true">
          <svg width="100%" height="3" preserveAspectRatio="none" style={{ display: 'block', imageRendering: 'pixelated' }}>
            <rect width="100%" height="1" y="1" fill={C.gold} opacity="0.12" />
            <rect x="0"  y="0" width="6" height="3" fill={C.gold} opacity="0.25" />
            <rect x="8"  y="1" width="4" height="1" fill={C.gold} opacity="0.15" />
            <rect x="14" y="0" width="4" height="3" fill={C.gold} opacity="0.2"  />
          </svg>
        </div>

        {/* Controls */}
        <div className="relative flex items-center gap-1.5 px-3 pt-1 pb-1 sm:pb-2 flex-wrap sm:pr-44">
          <DropdownButton tooltip="Generation mode" icon={<Film size={11} style={{ color: C.goldDark }} aria-hidden />} options={modeOptions} value={mode} onChange={setMode} variant="bordered" />
          <div className="w-px h-4 shrink-0" style={{ backgroundColor: C.goldBorder }} />
          <DropdownButton tooltip={`Model: ${modelLabel}`} label={modelLabel} options={modelOptions} value={model} onChange={setModel} variant="ghost" />

          <TooltipButton tooltip="First Frame">
            <button type="button" className="flex items-center gap-1.5 h-7 px-2.5 rounded text-xs font-medium transition-all duration-150 cursor-pointer"
              style={{ fontFamily: MONO_FONT, backgroundColor: C.goldBg, border: '1px solid transparent', color: C.parchmentDark }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = C.goldBorder; (e.currentTarget as HTMLButtonElement).style.color = C.parchment; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'transparent'; (e.currentTarget as HTMLButtonElement).style.color = C.parchmentDark; }}
            >
              <ImagePlus size={11} style={{ color: C.goldDark }} aria-hidden /><span>First Frame</span>
            </button>
          </TooltipButton>

          <DropdownButton tooltip="Aspect Ratio" icon={<Monitor size={11} style={{ color: C.goldDark }} aria-hidden />} label={aspectLabel} options={aspectOptions} value={aspect} onChange={setAspect} variant="ghostMuted" />
          <DropdownButton tooltip="Duration"     icon={<Clock   size={11} style={{ color: C.goldDark }} aria-hidden />} label={durationLabel} options={durationOptions} value={duration} onChange={setDuration} variant="ghostMuted" />

          <TooltipButton tooltip="Generate Audio">
            <button type="button" onClick={() => setAudio(v => !v)} className="flex items-center gap-1 h-7 px-2.5 rounded text-xs font-medium transition-all duration-150 cursor-pointer"
              style={{ fontFamily: MONO_FONT, backgroundColor: audioEnabled ? `${C.teal}22` : C.goldBg, border: `1px solid ${audioEnabled ? `${C.tealLight}33` : 'transparent'}`, color: audioEnabled ? C.tealLight : C.parchmentDark }}
            >
              <Volume2 size={11} aria-hidden />
            </button>
          </TooltipButton>

          <TooltipButton tooltip="Advanced settings">
            <button type="button" className="flex items-center gap-1 h-7 px-2.5 rounded text-xs font-medium transition-all duration-150 cursor-pointer"
              style={{ fontFamily: MONO_FONT, backgroundColor: C.goldBg, border: '1px solid transparent', color: C.parchmentDark }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = C.goldBorder; (e.currentTarget as HTMLButtonElement).style.color = C.parchment; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'transparent'; (e.currentTarget as HTMLButtonElement).style.color = C.parchmentDark; }}
            >
              <Settings2 size={11} aria-hidden /><span>More</span>
            </button>
          </TooltipButton>

          <div className="hidden sm:block flex-1 min-w-0" />

          <span className="shrink-0 text-[11px] whitespace-nowrap hidden sm:block" style={{ fontFamily: MONO_FONT, color: C.parchmentDim, letterSpacing: '0.03em' }}>
            Requires <span style={{ color: C.gold }}>{credits}</span> credits
          </span>

          {/* Desktop generate (absolute positioned) */}
          <div className="hidden sm:block absolute right-3 bottom-1.5">{genBtn()}</div>
        </div>

        {/* Mobile bottom row */}
        <div className="flex sm:hidden items-center justify-between px-3 pb-3 pt-1">
          <span className="text-[11px] flex items-center gap-1" style={{ fontFamily: MONO_FONT, color: C.parchmentDim }}>
            <Zap size={10} style={{ color: C.gold }} aria-hidden />
            Requires <span style={{ color: C.gold }}>{credits}</span> credits
          </span>
          {genBtn('shrink-0')}
        </div>

        {/* Bottom pixel border */}
        <div className="absolute bottom-0 left-0 right-0 h-[2px] pointer-events-none" aria-hidden="true">
          <svg width="100%" height="2" preserveAspectRatio="none" style={{ display: 'block', imageRendering: 'pixelated' }}>
            <rect width="100%" height="2" fill={C.gold} opacity="0.1" />
            <rect x="0" y="0" width="6" height="2" fill={C.gold} opacity="0.4" />
            <rect x="8" y="0" width="4" height="2" fill={C.gold} opacity="0.25" />
          </svg>
        </div>
      </div>
    </div>
  );
};

// ── Landing page ───────────────────────────────────────────────────────────────
export const Info = () => (
  <div className="w-full" style={{ backgroundColor: C.bg }}>

    {/* ══════════════════════════════════════════════════════════
        SECTION 1 — Hero
        ══════════════════════════════════════════════════════════ */}
    <section className="relative w-full overflow-hidden" style={{ backgroundColor: C.bg }}>
      <VideoBackground opacity={0.38} overlayOpacity={0.35} />

      {/* Ambient glows + texture */}
      <div className="absolute inset-0 pointer-events-none z-[1]" aria-hidden="true">
        <div className="absolute top-[16%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[340px] rounded-full blur-[120px]" style={{ backgroundColor: `${C.gold}08` }} />
        <div className="absolute top-[42%] left-1/2 -translate-x-1/2 w-[240px] h-[180px] rounded-full blur-[90px]"   style={{ backgroundColor: `${C.crimson}09` }} />
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: `radial-gradient(circle, ${C.gold} 1px, transparent 1px)`, backgroundSize: '32px 32px', imageRendering: 'pixelated' }} />
        <div className="absolute inset-0 opacity-[0.015]" style={{ backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 3px, ${C.gold}40 3px, ${C.gold}40 4px)`, backgroundSize: '100% 48px', imageRendering: 'pixelated' }} />
      </div>

      {/* Nav */}
      <motion.nav initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: 'easeOut' }}
        className="relative z-20 flex items-center justify-between px-6 sm:px-10 md:px-16 py-5 md:py-6"
      >
        <span style={{ fontFamily: HEADING_FONT, color: C.ivory, fontWeight: 600, fontSize: '15px', letterSpacing: '0.18em' }}>Vincy Video</span>
        <div className="hidden md:flex items-center gap-8">
          {navItems.map(item => (
            <a key={item} href="#" className="text-xs tracking-wider transition-colors duration-300"
              style={{ fontFamily: MONO_FONT, color: C.parchmentDark, opacity: 0.75, letterSpacing: '0.08em' }}
              onMouseEnter={e => (e.currentTarget.style.color = C.gold)}
              onMouseLeave={e => (e.currentTarget.style.color = C.parchmentDark)}
            >{item}</a>
          ))}
        </div>
      </motion.nav>

      {/* Hero copy */}
      <div className="relative z-10 flex flex-col items-center px-6" style={{ paddingTop: '72px', paddingBottom: '72px' }}>
        {/* Badge */}
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
          className="mb-5 md:mb-7 inline-flex items-center gap-2.5 px-4 py-2"
          style={{ border: `1px solid ${C.gold}25`, backgroundColor: `${C.gold}08`, borderRadius: '8px' }}
        >
          <span className="inline-block w-2 h-2" style={{ backgroundColor: C.gold, boxShadow: `0 0 8px ${C.gold}90`, imageRendering: 'pixelated' }} />
          <span style={{ fontFamily: MONO_FONT, color: `${C.gold}cc`, fontSize: '7px', letterSpacing: '0.2em', textTransform: 'uppercase' }}>Vincy Video</span>
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: 'easeOut', delay: 0.08 }}
          className="text-center max-w-4xl"
          style={{ fontFamily: HEADING_FONT, color: C.ivory, fontSize: 'clamp(40px, 6vw, 64px)', fontWeight: 600, lineHeight: 1.0, letterSpacing: '-0.04em' }}
        >
          Create stunning<br />videos and images<br />on demand
        </motion.h1>

        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.25 }} className="mt-5 md:mt-6">
          <PixelDivider width="90px" />
        </motion.div>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          className="mt-4 md:mt-5 text-sm sm:text-base leading-relaxed text-center max-w-md md:max-w-xl"
          style={{ fontFamily: MONO_FONT, color: `${C.parchmentDark}99`, fontWeight: 300, letterSpacing: '0.01em' }}
        >
          One platform, 20 state-of-the-art AI models. Luma, Kling, Veo, Flux — generate anything you can imagine.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.35, ease: 'easeOut' }} className="mt-7 md:mt-9">
          <button className="group relative inline-flex items-center gap-2.5 px-8 py-3.5 md:py-4 text-sm transition-all duration-300 active:scale-[0.97] cursor-pointer"
            style={{ background: `${C.gold}0a`, backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', border: `1px solid ${C.gold}22`, boxShadow: `0 4px 20px rgba(0,0,0,0.3), inset 0 1px 0 ${C.gold}10`, borderRadius: '16px' }}
          >
            <span className="absolute -top-[1px] left-1/2 -translate-x-1/2 w-20 h-[2px]" style={{ background: `linear-gradient(90deg, transparent, ${C.gold}90, transparent)` }} />
            <span style={{ fontFamily: HEADING_FONT, color: `${C.parchment}ee`, letterSpacing: '0.1em', fontWeight: 500, fontSize: '13px' }}>Start generating</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" style={{ color: `${C.gold}cc` }} />
          </button>
        </motion.div>
      </div>
    </section>

    {/* ══════════════════════════════════════════════════════════
        SECTION 2 — Carousel
        ══════════════════════════════════════════════════════════ */}
    <section className="relative w-full overflow-hidden" style={{ backgroundColor: 'transparent' }}>
      <div className="absolute inset-0 pointer-events-none z-[1]" aria-hidden="true">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px] rounded-full blur-[100px]" style={{ backgroundColor: `${C.crimson}09` }} />
      </div>
      <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }} className="relative z-10">
        <CurvedCarousel />
      </motion.div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.65 }} className="relative z-10 mt-8 md:mt-12 px-6 pb-2">
        <div className="max-w-4xl mx-auto" style={{ height: '1px' }}>
          <PixelBorder color={C.gold} />
        </div>
      </motion.div>
    </section>

    {/* ══════════════════════════════════════════════════════════
        SECTION 3 — Features
        ══════════════════════════════════════════════════════════ */}
    <section className="relative w-full overflow-hidden" style={{ backgroundColor: C.bg }}>
      <div className="absolute inset-0 pointer-events-none z-[1]" aria-hidden="true">
        <div className="absolute bottom-[30%] left-1/2 -translate-x-1/2 w-[380px] h-[190px] rounded-full blur-[100px]" style={{ backgroundColor: `${C.teal}06` }} />
      </div>
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.7, ease: 'easeOut' }}
        className="relative z-10 mt-12 md:mt-16 pb-16 md:pb-24 px-6"
      >
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
          {features.map((f, i) => (
            <motion.div key={f.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: i * 0.12 }}
              className="flex flex-col items-center text-center"
            >
              <div className="mb-4 flex items-center gap-1" aria-hidden="true">
                <div className="w-3 h-3" style={{ backgroundColor: f.accent, opacity: 0.8 }} />
                <div className="w-2 h-2" style={{ backgroundColor: f.accent, opacity: 0.5 }} />
              </div>
              <h3 className="text-base sm:text-lg md:text-xl leading-tight" style={{ fontFamily: HEADING_FONT, color: `${C.ivory}ee`, fontWeight: 500, letterSpacing: '-0.01em' }}>{f.title}</h3>
              <p className="mt-3 text-xs sm:text-sm leading-relaxed max-w-[280px]" style={{ fontFamily: MONO_FONT, color: `${C.parchmentDark}88`, fontWeight: 300, letterSpacing: '-0.02em', lineHeight: '1.4' }}>{f.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
      <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none z-10" style={{ background: `linear-gradient(to top, ${C.bg}, transparent)` }} />
      <div className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none" aria-hidden="true">
        <svg width="100%" height="4" preserveAspectRatio="none" style={{ imageRendering: 'pixelated', display: 'block' }}>
          <rect width="100%" height="4" fill={C.gold} opacity="0.12" />
        </svg>
      </div>
    </section>

    {/* ══════════════════════════════════════════════════════════
        SECTION 4 — Video Generator Panel
        ══════════════════════════════════════════════════════════ */}
    <section className="relative w-full overflow-hidden" style={{ backgroundColor: C.bg }}>
      <div className="absolute inset-0 pointer-events-none z-[1]" aria-hidden="true">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full blur-[120px]" style={{ backgroundColor: `${C.gold}06` }} />
      </div>

      {/* Section header */}
      <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.55, ease: 'easeOut' }}
        className="relative z-10 flex flex-col items-center pt-16 pb-10 px-4 text-center"
      >
        <PixelDivider width="60px" />
        <p className="mt-3" style={{ fontFamily: MONO_FONT, fontSize: '10px', letterSpacing: '0.22em', textTransform: 'uppercase', color: `${C.gold}99` }}>Try it now</p>
        <h2 className="mt-3 text-2xl sm:text-3xl md:text-4xl" style={{ fontFamily: HEADING_FONT, color: C.ivory, fontWeight: 600, letterSpacing: '-0.03em', lineHeight: 1.1 }}>
          What will you create today?
        </h2>
      </motion.div>

      {/* Panel */}
      <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex justify-center pb-24 px-3 sm:px-4"
      >
        <VideoGeneratorPanel />
      </motion.div>

      <div className="absolute bottom-0 left-0 right-0 pointer-events-none z-20" aria-hidden="true">
        <svg width="100%" height="4" preserveAspectRatio="none" style={{ imageRendering: 'pixelated', display: 'block' }}>
          <rect width="100%" height="4" fill={C.gold} opacity="0.12" />
        </svg>
      </div>
    </section>

    {/* ══════════════════════════════════════════════════════════
        FOOTER
        ══════════════════════════════════════════════════════════ */}
    <footer className="relative w-full" style={{ backgroundColor: C.bg }}>
      <div className="max-w-5xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span style={{ fontFamily: HEADING_FONT, color: C.ivory, fontWeight: 600, fontSize: '14px', letterSpacing: '0.18em' }}>Vincy Video</span>
        <p style={{ fontFamily: MONO_FONT, fontSize: '11px', color: C.parchmentDim, letterSpacing: '0.04em' }}>
          © 2026 Vincy Video. All rights reserved.
        </p>
        <div className="flex items-center gap-6">
          {['Privacy', 'Terms', 'Contact'].map(l => (
            <a key={l} href="#" style={{ fontFamily: MONO_FONT, fontSize: '11px', color: C.parchmentDark, letterSpacing: '0.06em', opacity: 0.6 }}
              onMouseEnter={e => (e.currentTarget.style.color = C.gold)}
              onMouseLeave={e => (e.currentTarget.style.color = C.parchmentDark)}
            >{l}</a>
          ))}
        </div>
      </div>
    </footer>

  </div>
);
