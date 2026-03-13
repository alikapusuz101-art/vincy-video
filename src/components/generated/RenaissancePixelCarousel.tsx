import { useEffect, useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
// In dev mode Vite resolves this import to a URL; for static preview use the assets path.
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore – Vite handles .mp4 imports
import bgVideo from '../../video_background.mp4';
const HEADING_FONT = "'Space Grotesk', 'Inter', sans-serif";
const MONO_FONT = "'DM Mono', 'Space Mono', monospace";
const PIXEL_FONT = "'Press Start 2P', monospace";
const COLORS = {
  bg: '#0d0b08',
  bgAlt: '#151210',
  gold: '#c9a84c',
  goldLight: '#e8d08c',
  goldDark: '#8b6f2e',
  crimson: '#8b2020',
  crimsonLight: '#c44040',
  teal: '#2a7a7a',
  tealLight: '#4ab8b8',
  parchment: '#e8dcc8',
  parchmentDark: '#bfaf96',
  ivory: '#f5f0e6',
  warmWhite: '#ede6d6',
  copper: '#b87333'
};
const carouselItems = [{
  id: 1,
  title: "The Alchemist's Garden",
  gradient: 'from-red-900 via-amber-800 to-yellow-700',
  accent: COLORS.crimsonLight,
  image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=400&h=560&fit=crop'
}, {
  id: 2,
  title: 'Selected Works from the Last Moon',
  gradient: 'from-amber-900 via-red-800 to-rose-700',
  accent: COLORS.gold,
  image: 'https://images.unsplash.com/photo-1577720643272-265f09367456?w=400&h=560&fit=crop'
}, {
  id: 3,
  title: 'Otherworldly Places on Earth',
  gradient: 'from-emerald-900 via-teal-800 to-cyan-700',
  accent: COLORS.tealLight,
  image: 'https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=400&h=560&fit=crop'
}, {
  id: 4,
  title: 'Visualizing Distorted Sound',
  gradient: 'from-blue-900 via-indigo-800 to-violet-700',
  accent: COLORS.copper,
  image: 'https://images.unsplash.com/photo-1549490349-8643362247b5?w=400&h=560&fit=crop'
}, {
  id: 5,
  title: 'Celestial Manuscript',
  gradient: 'from-amber-800 via-yellow-700 to-orange-600',
  accent: COLORS.goldLight,
  image: 'https://images.unsplash.com/photo-1578321272176-b7bbc0679853?w=400&h=560&fit=crop'
}, {
  id: 6,
  title: 'The Gilded Archive',
  gradient: 'from-rose-900 via-pink-800 to-fuchsia-700',
  accent: COLORS.crimsonLight,
  image: 'https://images.unsplash.com/photo-1574182245530-967d9b3831af?w=400&h=560&fit=crop'
}, {
  id: 7,
  title: 'Vermillion Dreams',
  gradient: 'from-orange-900 via-red-800 to-amber-700',
  accent: COLORS.copper,
  image: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=400&h=560&fit=crop'
}, {
  id: 8,
  title: 'Emerald Codex',
  gradient: 'from-teal-900 via-emerald-800 to-green-700',
  accent: COLORS.tealLight,
  image: 'https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=400&h=560&fit=crop'
}] as any[];
const features = [{
  title: "Write a prompt",
  description: "Describe your vision in plain language. The more detail, the better the result."
}, {
  title: "Choose a model\n",
  description: "Pick from 20 models for video or images. Each has unique strengths and pricing."
}, {
  title: "Download your output\n",
  description: "Your generation arrives in seconds or minutes. Download, share, or use it anywhere.\n\n"
}] as any[];
const navItems = ['Places', 'Authors', 'Navigator', 'About', 'Connect'];
const PixelBorder = ({
  color = COLORS.gold,
  className = ''
}: {
  color?: string;
  className?: string;
}) => <div className={`pointer-events-none ${className}`} aria-hidden="true">
    <svg width="100%" height="4" style={{
    display: 'block'
  }}>
      <rect width="100%" height="4" fill={color} opacity="0.3" style={{
      imageRendering: 'pixelated'
    }} />
      <rect x="0" y="0" width="4" height="4" fill={color} opacity="0.7" />
      <rect x="8" y="0" width="4" height="4" fill={color} opacity="0.5" />
      <rect x="16" y="0" width="4" height="4" fill={color} opacity="0.7" />
      <rect x="24" y="0" width="4" height="4" fill={color} opacity="0.5" />
    </svg>
  </div>;
const PixelCorner = ({
  size = 12,
  color = COLORS.gold
}: {
  size?: number;
  color?: string;
}) => <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="pixelated" aria-hidden="true">
    <rect x="0" y="0" width={size / 3} height={size / 3} fill={color} opacity="0.9" />
    <rect x={size / 3} y="0" width={size / 3} height={size / 3} fill={color} opacity="0.5" />
    <rect x="0" y={size / 3} width={size / 3} height={size / 3} fill={color} opacity="0.5" />
    <rect x={size / 3} y={size / 3} width={size / 3} height={size / 3} fill={color} opacity="0.2" />
  </svg>;
const PixelDivider = ({
  width = '80px'
}: {
  width?: string;
}) => <div className="flex items-center justify-center" aria-hidden="true">
    <svg width={width} height="5" viewBox="0 0 80 5" className="pixelated" preserveAspectRatio="none" style={{
    background: 'rgba(0,0,0,0)'
  }}>
      <rect x="0" y="2" width="4" height="1" fill={COLORS.goldDark} opacity="0.4" />
      <rect x="6" y="2" width="4" height="1" fill={COLORS.gold} opacity="0.6" />
      <rect x="12" y="1" width="4" height="3" fill={COLORS.gold} opacity="0.8" />
      <rect x="18" y="2" width="4" height="1" fill={COLORS.gold} opacity="0.6" />
      <rect x="24" y="0" width="4" height="5" fill={COLORS.gold} opacity="1" />
      <rect x="30" y="1" width="4" height="3" fill={COLORS.goldLight} opacity="0.9" />
      <rect x="36" y="0" width="8" height="5" fill={COLORS.goldLight} opacity="1" />
      <rect x="46" y="1" width="4" height="3" fill={COLORS.goldLight} opacity="0.9" />
      <rect x="52" y="0" width="4" height="5" fill={COLORS.gold} opacity="1" />
      <rect x="58" y="2" width="4" height="1" fill={COLORS.gold} opacity="0.6" />
      <rect x="64" y="1" width="4" height="3" fill={COLORS.gold} opacity="0.8" />
      <rect x="70" y="2" width="4" height="1" fill={COLORS.gold} opacity="0.6" />
      <rect x="76" y="2" width="4" height="1" fill={COLORS.goldDark} opacity="0.4" />
    </svg>
  </div>;

// ─── Video Background ─────────────────────────────────────────────────────────
const VideoBackground = ({
  opacity = 0.38,
  overlayOpacity = 0.35,
}: {
  opacity?: number;
  overlayOpacity?: number;
}) => (
  <div className="fixed inset-0 z-0 overflow-hidden flex items-center justify-center pointer-events-none" aria-hidden="true">
    <div
      style={{
        position: 'relative',
        width: '80vw',
        height: '75vh',
        maxWidth: '1100px',
        flexShrink: 0,
      }}
    >
      <video
        src={bgVideo}
        autoPlay
        loop
        muted
        playsInline
        disablePictureInPicture
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity,
          filter: 'blur(1px) saturate(0.6) brightness(0.7)',
          maskImage: 'radial-gradient(ellipse 55% 52% at 50% 50%, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.55) 35%, rgba(0,0,0,0.15) 60%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse 55% 52% at 50% 50%, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.55) 35%, rgba(0,0,0,0.15) 60%, transparent 80%)',
        }}
      />
    </div>
    {/* Dark overlay for text readability */}
    <div
      className="absolute inset-0"
      style={{
        background: `radial-gradient(ellipse 60% 55% at 50% 50%, ${COLORS.bg}${Math.round(overlayOpacity * 255).toString(16).padStart(2, '0')} 0%, ${COLORS.bg}cc 55%, ${COLORS.bg} 80%)`,
      }}
    />
  </div>
);

// ─── Circular Carousel ────────────────────────────────────────────────────────

// How many items are visible at once along the front arc
const VISIBLE_SLOTS = 7;
// Radius of the invisible cylinder (in px). Larger = flatter arc, smaller = tighter curve.
const CYLINDER_RADIUS = 900;
// Angular spread of the visible arc in degrees
const ARC_SPREAD_DEG = 72;
// Card dimensions
const CARD_W = 200;
const CARD_H = 290;
const CurvedCarousel = () => {
  const offsetRef = useRef(0);
  const [offset, setOffset] = useState(0);
  const animRef = useRef<number>(0);
  const isPaused = useRef(false);
  const totalItems = carouselItems.length;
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
  const handleMouseEnter = useCallback(() => {
    isPaused.current = true;
  }, []);
  const handleMouseLeave = useCallback(() => {
    isPaused.current = false;
  }, []);

  // Build a list of cards to render. We render VISIBLE_SLOTS + 2 buffer cards each side.
  const half = Math.floor(VISIBLE_SLOTS / 2);
  const renderRange = half + 2;

  // offset = fractional index of the item currently centered
  const centerFloat = offset;

  // Use Math.floor for stable anchoring — avoids the snap-jump that Math.round
  // causes when crossing .5 boundaries (which shuffled all keys and caused blinking).
  const anchorIndex = Math.floor(centerFloat);
  const fractional = centerFloat - anchorIndex;

  // For each slot position relative to center, compute transform values
  const slots: {
    itemIndex: number;
    slotPos: number;
    stableKey: number;
  }[] = [];
  for (let s = -renderRange; s <= renderRange; s++) {
    const rawIndex = anchorIndex + s;
    const itemIndex = (rawIndex % totalItems + totalItems) % totalItems;
    slots.push({
      itemIndex,
      // slotPos is the visual offset from center: 0 = perfectly centered
      slotPos: s - fractional,
      // stableKey stays constant for each logical slot position
      stableKey: s
    });
  }
  return <div className="relative w-full" style={{
    height: `${CARD_H + 80}px`,
    perspective: `${CYLINDER_RADIUS * 1.6}px`,
    perspectiveOrigin: '50% 50%'
  }} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
      {/* Edge fade masks */}
      <div className="absolute left-0 top-0 bottom-0 w-32 md:w-56 z-20 pointer-events-none" style={{
      background: `linear-gradient(to right, ${COLORS.bg}cc 0%, ${COLORS.bg}66 50%, transparent 100%)`
    }} />
      <div className="absolute right-0 top-0 bottom-0 w-32 md:w-56 z-20 pointer-events-none" style={{
      background: `linear-gradient(to left, ${COLORS.bg}cc 0%, ${COLORS.bg}66 50%, transparent 100%)`
    }} />

      {/* Center scanner beam — thin bright line */}
      <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[1px] z-[6] pointer-events-none" style={{
      background: `linear-gradient(to bottom, transparent 5%, ${COLORS.gold}cc 20%, ${COLORS.goldLight}ee 50%, ${COLORS.gold}cc 80%, transparent 95%)`
    }} />
      {/* Inner glow — soft warm bloom around the line */}
      <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[18px] z-[5] pointer-events-none" style={{
      background: `linear-gradient(to bottom, transparent 8%, ${COLORS.gold}30 25%, ${COLORS.goldLight}40 50%, ${COLORS.gold}30 75%, transparent 92%)`,
      filter: 'blur(6px)'
    }} />
      {/* Mid-range glow — broader diffused light */}
      <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-[70px] z-[4] pointer-events-none" style={{
      background: `linear-gradient(to bottom, transparent 10%, ${COLORS.gold}14 30%, ${COLORS.copper}18 50%, ${COLORS.gold}14 70%, transparent 90%)`,
      filter: 'blur(18px)'
    }} />
      {/* Ambient bloom — wide soft halo */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[260px] h-[380px] z-[3] pointer-events-none" style={{
      background: `radial-gradient(ellipse at center, ${COLORS.gold}0c 0%, ${COLORS.copper}08 35%, transparent 70%)`,
      filter: 'blur(35px)'
    }} />

      {/* Sparkle particles */}
      <div className="absolute left-1/2 top-[22%] -translate-x-1/2 z-[25] pointer-events-none">
        <motion.div animate={{
        opacity: [0.3, 0.9, 0.3],
        scale: [0.8, 1.3, 0.8]
      }} transition={{
        duration: 2.5,
        repeat: Infinity,
        ease: 'easeInOut'
      }} className="w-1 h-1 rounded-full" style={{
        backgroundColor: COLORS.gold,
        boxShadow: `0 0 6px ${COLORS.gold}dd`
      }} />
      </div>
      <div className="absolute left-[calc(50%-26px)] top-[30%] z-[25] pointer-events-none">
        <motion.div animate={{
        opacity: [0.2, 0.7, 0.2],
        scale: [0.5, 1, 0.5]
      }} transition={{
        duration: 3,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: 0.7
      }} className="w-0.5 h-0.5 rounded-full" style={{
        backgroundColor: COLORS.copper,
        boxShadow: `0 0 4px ${COLORS.copper}cc`
      }} />
      </div>
      <div className="absolute left-[calc(50%+22px)] top-[26%] z-[25] pointer-events-none">
        <motion.div animate={{
        opacity: [0.4, 0.85, 0.4],
        scale: [0.7, 1.1, 0.7]
      }} transition={{
        duration: 2.8,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: 1.2
      }} className="w-0.5 h-0.5 rounded-full" style={{
        backgroundColor: COLORS.goldLight,
        boxShadow: `0 0 5px ${COLORS.goldLight}aa`
      }} />
      </div>

      {/* The 3D stage — all cards are positioned absolutely from the center */}
      <div className="absolute inset-0 flex items-center justify-center" style={{
      transformStyle: 'preserve-3d'
    }}>
        {slots.map(({
        itemIndex,
        slotPos,
        stableKey
      }) => {
        const item = carouselItems[itemIndex];
        const absSlot = Math.abs(slotPos);

        // Map slotPos to an angle along the front arc of the cylinder
        // slotPos = 0 → angle = 0 (front-facing)
        // slotPos = ±renderRange → angle = ±(ARC_SPREAD_DEG/2)
        const angleStep = ARC_SPREAD_DEG / (VISIBLE_SLOTS - 1);
        const angleDeg = slotPos * angleStep;
        const angleRad = angleDeg * Math.PI / 180;

        // Position on the cylinder surface:
        // X = R * sin(angle)
        // Z = R * (cos(angle) - 1)  → 0 at center, negative (receding) at edges
        const translateX = CYLINDER_RADIUS * Math.sin(angleRad);
        // Slight vertical arc — cards at edges drop a tiny bit (simulates cylinder top-view)
        const translateY = CYLINDER_RADIUS * 0.06 * (1 - Math.cos(angleRad));
        const translateZ = CYLINDER_RADIUS * (Math.cos(angleRad) - 1);

        // The card faces the camera at the center, rotates around Y-axis on the cylinder
        const rotateY = -angleDeg;

        // Visual scale: center = 1, edges taper off
        const scale = Math.max(0.45, Math.cos(angleRad) * 0.55 + 0.45);

        // Opacity: center is fully opaque, edges fade
        const opacity = Math.max(0.08, Math.pow(Math.cos(angleRad), 2.2));

        // zIndex: center card on top
        const zIndex = Math.round(100 - absSlot * 12);
        const isCenter = absSlot < 0.7;

        // Only render if within visible range
        const visible = absSlot <= renderRange;
        if (!visible) return null;
        // Use stableKey so React reuses the same DOM node per visual slot
        // instead of destroying/recreating on every frame
        return <div key={`slot-${stableKey}`} style={{
          position: 'absolute',
          width: `${CARD_W}px`,
          height: `${CARD_H}px`,
          left: '50%',
          top: '50%',
          marginLeft: `-${CARD_W / 2}px`,
          marginTop: `-${CARD_H / 2}px`,
          transform: `translateX(${translateX}px) translateY(${translateY}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
          opacity,
          zIndex,
          willChange: 'transform, opacity',
          backfaceVisibility: 'hidden',
          transition: 'opacity 0.15s ease-out'
        }}>
              <CardInner item={item} isCenter={isCenter} />
            </div>;
      })}
      </div>
    </div>;
};
const CardInner = ({
  item,
  isCenter
}: {
  item: (typeof carouselItems)[0];
  isCenter: boolean;
}) => {
  const [imgError, setImgError] = useState(false);
  return <div className="relative w-full h-full overflow-hidden" style={{
    borderRadius: '14px',
    border: isCenter ? `2px solid ${COLORS.gold}55` : `1px solid ${COLORS.goldDark}28`,
    boxShadow: isCenter ? `0 0 60px ${COLORS.gold}18, 0 0 30px ${COLORS.crimson}0c, 0 24px 60px rgba(0,0,0,0.8), inset 0 1px 0 ${COLORS.gold}22` : `0 14px 40px rgba(0,0,0,0.6)`,
    transition: 'border-color 0.4s, box-shadow 0.4s'
  }}>
      {/* Pixel corner decorations */}
      <div className="absolute top-1.5 left-1.5 z-20">
        <PixelCorner color={item.accent} size={10} />
      </div>
      <div className="absolute top-1.5 right-1.5 z-20" style={{
      transform: 'scaleX(-1)'
    }}>
        <PixelCorner color={item.accent} size={10} />
      </div>
      <div className="absolute bottom-1.5 left-1.5 z-20" style={{
      transform: 'scaleY(-1)'
    }}>
        <PixelCorner color={item.accent} size={10} />
      </div>
      <div className="absolute bottom-1.5 right-1.5 z-20" style={{
      transform: 'scale(-1,-1)'
    }}>
        <PixelCorner color={item.accent} size={10} />
      </div>

      {/* Accent glow halo */}
      <div className="absolute -inset-3 rounded-2xl blur-2xl transition-opacity duration-500 pointer-events-none" style={{
      background: `radial-gradient(ellipse at center, ${item.accent}28, transparent 70%)`,
      opacity: isCenter ? 0.6 : 0.05
    }} />

      {/* Image / fallback */}
      <div className="relative w-full h-full overflow-hidden" style={{
      borderRadius: '13px',
      backgroundColor: '#0f0d0a'
    }}>
        {!imgError ? <img src={item.image} alt={item.title} className="w-full h-full object-cover" onError={() => setImgError(true)} loading="lazy" style={{
        filter: 'saturate(0.85) contrast(1.05) sepia(0.15)'
      }} /> : <div className={`w-full h-full bg-gradient-to-br ${item.gradient} flex items-center justify-center`}>
            <span className="text-white/70 px-2 text-center leading-tight" style={{
          fontFamily: PIXEL_FONT,
          fontSize: '7px'
        }}>
              {item.title}
            </span>
          </div>}

        {/* Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/30" />

        {/* Pixel scanlines */}
        <div className="absolute inset-0 opacity-[0.055] pointer-events-none mix-blend-overlay" style={{
        backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(201,168,76,0.3) 2px, rgba(201,168,76,0.3) 3px)',
        backgroundSize: '100% 4px',
        imageRendering: 'pixelated'
      }} />

        {/* Title */}
        <div className="absolute bottom-0 left-0 right-0 p-3 z-10">
          <p className="text-xs leading-snug" style={{
          fontFamily: MONO_FONT,
          color: COLORS.parchment,
          fontWeight: 400,
          letterSpacing: '0.01em',
          textShadow: '0 1px 4px rgba(0,0,0,0.9)'
        }}>
            {item.title}
          </p>
        </div>

        {/* Play button on hover */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300 z-10">
          <div className="w-11 h-11 rounded-sm flex items-center justify-center" style={{
          backgroundColor: `${COLORS.gold}20`,
          backdropFilter: 'blur(8px)',
          border: `1px solid ${COLORS.gold}40`,
          boxShadow: `0 0 18px ${COLORS.gold}18`
        }}>
            <div className="w-0 h-0 ml-0.5" style={{
            borderLeft: `12px solid ${COLORS.parchment}`,
            borderTop: '7px solid transparent',
            borderBottom: '7px solid transparent'
          }} />
          </div>
        </div>
      </div>
    </div>;
};

// @component: RenaissancePixelCarousel
export const RenaissancePixelCarousel = () => {
  return <div className="w-full" style={{ backgroundColor: COLORS.bg }}>
      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 1 — Hero (Nav + Headline + CTA)
          ═══════════════════════════════════════════════════════════════════════ */}
      <section className="relative w-full overflow-hidden" style={{ backgroundColor: COLORS.bg }}>
        {/* Video background layer */}
        <VideoBackground opacity={0.38} overlayOpacity={0.35} />

        {/* Background ambient glows */}
        <div className="absolute inset-0 pointer-events-none z-[1]" aria-hidden="true">
          <div className="absolute top-[16%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[340px] rounded-full blur-[120px]" style={{
            backgroundColor: `${COLORS.gold}08`
          }} />
          <div className="absolute top-[42%] left-1/2 -translate-x-1/2 w-[240px] h-[180px] rounded-full blur-[90px]" style={{
            backgroundColor: `${COLORS.crimson}09`
          }} />
          <div className="absolute inset-0 opacity-[0.02]" style={{
            backgroundImage: `radial-gradient(circle, ${COLORS.gold} 1px, transparent 1px)`,
            backgroundSize: '32px 32px',
            imageRendering: 'pixelated'
          }} />
          <div className="absolute inset-0 opacity-[0.015]" style={{
            backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 3px, ${COLORS.gold}40 3px, ${COLORS.gold}40 4px)`,
            backgroundSize: '100% 48px',
            imageRendering: 'pixelated'
          }} />
        </div>

        {/* Navigation — foreground */}
        <motion.nav initial={{
          opacity: 0,
          y: -10
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.5,
          ease: 'easeOut'
        }} className="relative z-20 flex items-center justify-between px-6 sm:px-10 md:px-16 py-5 md:py-6">
          <div className="flex items-center gap-3">
            <span className="text-sm sm:text-base tracking-widest" style={{
              fontFamily: HEADING_FONT,
              color: COLORS.ivory,
              fontWeight: 600,
              letterSpacing: '0.18em'
            }}>Vincy Video</span>
            <div className="w-8 h-[2px] ml-1" style={{
              backgroundColor: `${COLORS.gold}60`,
              display: "none"
            }} />
          </div>
          <div className="hidden md:flex items-center gap-8">
            {navItems.map(item => <a key={item} href="#" className="text-xs tracking-wider transition-colors duration-300" style={{
              fontFamily: MONO_FONT,
              color: COLORS.parchmentDark,
              opacity: 0.75,
              letterSpacing: '0.08em',
              fontWeight: 400
            }} onMouseEnter={e => e.currentTarget.style.color = COLORS.gold} onMouseLeave={e => e.currentTarget.style.color = COLORS.parchmentDark}>
              {item}
            </a>)}
          </div>
        </motion.nav>

        {/* Hero text — foreground */}
        <div className="relative z-10 flex flex-col items-center px-6" style={{
          paddingTop: '72px',
          paddingBottom: '72px',
          gap: 0
        }}>
          {/* Badge */}
          <motion.div initial={{
            opacity: 0,
            y: 8
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.5,
            ease: 'easeOut'
          }} className="mb-5 md:mb-7 inline-flex items-center gap-2.5 px-4 py-2" style={{
            border: `1px solid ${COLORS.gold}25`,
            backgroundColor: `${COLORS.gold}08`,
            borderRadius: '8px'
          }}>
            <span className="w-2 h-2" style={{
              backgroundColor: COLORS.gold,
              boxShadow: `0 0 8px ${COLORS.gold}90`,
              imageRendering: 'pixelated'
            }} />
            <span className="tracking-[0.2em] uppercase" style={{
              color: `${COLORS.gold}cc`,
              fontSize: '7px',
              lineHeight: '1.4',
              fontFamily: 'DM Mono'
            }}>
              Vincy Video
            </span>
          </motion.div>

          <motion.h1 initial={{
            opacity: 0,
            y: 30
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.7,
            ease: 'easeOut',
            delay: 0.08
          }} className="text-3xl sm:text-4xl md:text-5xl lg:text-[4.2rem] text-center max-w-4xl" style={{
            fontFamily: HEADING_FONT,
            color: COLORS.ivory,
            lineHeight: 1.0,
            letterSpacing: '-0.04em',
            fontSize: '64px',
            fontWeight: 600
          }}>
            Create stunning<br />videos and images<br />on demand
          </motion.h1>

          <motion.div initial={{
            opacity: 0,
            scale: 0.8
          }} animate={{
            opacity: 1,
            scale: 1
          }} transition={{
            duration: 0.5,
            delay: 0.25
          }} className="mt-5 md:mt-6">
            <PixelDivider width="90px" />
          </motion.div>

          <motion.p initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6,
            delay: 0.2,
            ease: 'easeOut'
          }} className="mt-4 md:mt-5 text-sm sm:text-base leading-relaxed text-center max-w-md md:max-w-xl" style={{
            fontFamily: MONO_FONT,
            color: `${COLORS.parchmentDark}99`,
            fontWeight: 300,
            letterSpacing: '0.01em'
          }}>
            One platform, 20 state-of-the-art AI models. Luma, Kling, Veo, Flux — generate anything you can imagine.
          </motion.p>

          {/* CTA */}
          <motion.div initial={{
            opacity: 0,
            y: 20
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.6,
            delay: 0.35,
            ease: 'easeOut'
          }} className="mt-7 md:mt-9">
            <button className="group relative inline-flex items-center gap-2.5 px-8 py-3.5 md:py-4 text-sm transition-all duration-300 active:scale-[0.97] cursor-pointer" style={{
              background: `${COLORS.gold}0a`,
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              border: `1px solid ${COLORS.gold}22`,
              boxShadow: `0 4px 20px rgba(0,0,0,0.3), inset 0 1px 0 ${COLORS.gold}10`,
              borderRadius: '16px'
            }}>
              <span className="absolute -top-[1px] left-1/2 -translate-x-1/2 w-20 h-[2px]" style={{
                background: `linear-gradient(90deg, transparent, ${COLORS.gold}90, transparent)`
              }} />
              <span style={{
                fontFamily: HEADING_FONT,
                color: `${COLORS.parchment}ee`,
                letterSpacing: '0.1em',
                fontWeight: 500,
                fontSize: '13px'
              }}>
                Generate image
              </span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" style={{
                color: `${COLORS.gold}cc`
              }} />
            </button>
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 2 — Carousel
          ═══════════════════════════════════════════════════════════════════════ */}
      <section className="relative w-full overflow-hidden" style={{ backgroundColor: 'transparent' }}>
        {/* Ambient glow for carousel */}
        <div className="absolute inset-0 pointer-events-none z-[1]" aria-hidden="true">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px] rounded-full blur-[100px]" style={{
            backgroundColor: `${COLORS.crimson}09`
          }} />
        </div>

        {/* Carousel — foreground */}
        <motion.div initial={{
          opacity: 0,
          y: 40
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8,
          delay: 0.5,
          ease: 'easeOut'
        }} className="relative z-10">
          <CurvedCarousel />
        </motion.div>

        {/* Divider */}
        <motion.div initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} transition={{
          duration: 0.5,
          delay: 0.65
        }} className="relative z-10 mt-8 md:mt-12 px-6 pb-2">
          <div className="max-w-4xl mx-auto" style={{
            height: "1px"
          }}>
            <PixelBorder color={COLORS.gold} />
          </div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════════════
          SECTION 3 — Features
          ═══════════════════════════════════════════════════════════════════════ */}
      <section className="relative w-full overflow-hidden" style={{ backgroundColor: COLORS.bg }}>
        {/* Ambient glow for features */}
        <div className="absolute inset-0 pointer-events-none z-[1]" aria-hidden="true">
          <div className="absolute bottom-[30%] left-1/2 -translate-x-1/2 w-[380px] h-[190px] rounded-full blur-[100px]" style={{
            backgroundColor: `${COLORS.teal}06`
          }} />
        </div>

        {/* Feature highlights — foreground */}
        <motion.div initial={{
          opacity: 0,
          y: 30
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.7,
          delay: 0.7,
          ease: 'easeOut'
        }} className="relative z-10 mt-12 md:mt-16 pb-16 md:pb-24 px-6">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
            {features.map((feature, i) => <motion.div key={feature.title} initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              duration: 0.5,
              delay: 0.8 + i * 0.12
            }} className="flex flex-col items-center text-center">
              <div className="mb-4 flex items-center gap-1" aria-hidden="true">
                <div className="w-2 h-2" style={{
                  backgroundColor: i === 0 ? COLORS.gold : i === 1 ? COLORS.tealLight : COLORS.copper,
                  opacity: 0.5,
                  display: "none"
                }} />
                <div className="w-3 h-3" style={{
                  backgroundColor: i === 0 ? COLORS.gold : i === 1 ? COLORS.tealLight : COLORS.copper,
                  opacity: 0.8
                }} />
                <div className="w-2 h-2" style={{
                  backgroundColor: i === 0 ? COLORS.gold : i === 1 ? COLORS.tealLight : COLORS.copper,
                  opacity: 0.5,
                  display: "block"
                }} />
              </div>
              <h3 className="text-base sm:text-lg md:text-xl leading-tight" style={{
                fontFamily: HEADING_FONT,
                color: `${COLORS.ivory}ee`,
                fontWeight: 500,
                lineHeight: "1",
                letterSpacing: "-0.01em"
              }}>{feature.title.trim()}</h3>
              <p className="mt-3 text-xs sm:text-sm leading-relaxed max-w-[280px]" style={{
                fontFamily: MONO_FONT,
                color: `${COLORS.parchmentDark}88`,
                fontWeight: 300,
                letterSpacing: "-0.02em",
                lineHeight: "1.4"
              }}>{feature.description.trim()}</p>
            </motion.div>)}
          </div>
        </motion.div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none z-10" style={{
          background: `linear-gradient(to top, ${COLORS.bg}, transparent)`
        }} />

        {/* Bottom pixel border */}
        <div className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none" aria-hidden="true">
          <svg width="100%" height="4" className="pixelated" preserveAspectRatio="none">
            <rect width="100%" height="4" fill={COLORS.gold} opacity="0.12" />
          </svg>
        </div>
      </section>
    </div>;
};