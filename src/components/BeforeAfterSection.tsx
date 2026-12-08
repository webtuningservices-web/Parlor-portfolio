import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion, AnimatePresence } from 'motion/react';
import { ArrowRight, ChevronLeft, ChevronRight, ChevronUp } from 'lucide-react';
import {
  MASTER_ARTISTS,
  TRANSFORMATION_PRESETS,
  TransformationPreset,
} from '../data/studioData';
import { ResilientImage } from './ResilientImage';

interface BeforeAfterSectionProps {
  onBookService: (serviceId: string) => void;
}

export const BeforeAfterSection: React.FC<BeforeAfterSectionProps> = ({
  onBookService,
}) => {
  const [activePresetId, setActivePresetId] = useState<string>(
    TRANSFORMATION_PRESETS[0].id
  );
  const [position, setPosition] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [hasInteracted, setHasInteracted] = useState<boolean>(false);
  const [showStory, setShowStory] = useState<boolean>(false);

  const sliderRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.35 });
  const shouldReduceMotion = useReducedMotion();

  const activePreset: TransformationPreset =
    TRANSFORMATION_PRESETS.find((p) => p.id === activePresetId) ||
    TRANSFORMATION_PRESETS[0];

  // Subtle initial sweep reveal when scrolled into view so user feels the interactive curtain
  useEffect(() => {
    if (!isInView || hasInteracted || shouldReduceMotion) return;

    let frameId = 0;
    const startTime = performance.now();
    const duration = 1150;

    const animateSweep = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      // Smooth wave 50 -> 34 -> 52 -> 50
      const ease = Math.sin(t * Math.PI * 2) * (1 - t) * 14;
      setPosition(50 - ease);
      if (t < 1) {
        frameId = requestAnimationFrame(animateSweep);
      } else {
        setPosition(50);
      }
    };

    frameId = requestAnimationFrame(animateSweep);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, hasInteracted, shouldReduceMotion]);

  const updatePositionFromClientX = (clientX: number) => {
    const container = sliderRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.max(4, Math.min(96, rawPct));
    setPosition(clamped);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setHasInteracted(true);
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePositionFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      setIsDragging(false);
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setHasInteracted(true);
      setPosition((p) => Math.max(4, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setHasInteracted(true);
      setPosition((p) => Math.min(96, p + 4));
    }
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-10 py-20 md:py-28 scroll-mt-20"
    >
      <div
        id="transformations"
        className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10 scroll-mt-24"
      >
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: About Éclat Narrative & Look Presets */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="text-xs sm:text-sm tracking-[0.14em] text-[#E593A2]">
              About Éclat
            </p>

            <h2 className="mt-3 font-editorial headline-balance text-[clamp(2.2rem,3.8vw,3.35rem)] font-medium leading-[1.08] text-[#F7EAE4]">
              More than a parlour.
              <span className="block">
                A beauty{' '}
                <span className="italic font-normal text-[#E99AA8]">
                  experience.
                </span>
              </span>
            </h2>

            <p className="mt-5 text-[15px] sm:text-base leading-[1.7] text-[#D7C2BB]">
              At Éclat, we treat beauty as skin-first artistry. Our artists layer
              botanical prep, breathable luxury pigments, and custom lighting
              calibration so you look unmistakably like yourself—only luminous.
            </p>

            {/* Studio Proof Metrics — Clean Unboxed Typographic Row */}
            <div className="mt-7 grid grid-cols-3 gap-4 border-y border-[#F3CEC0]/14 py-5">
              <div>
                <p className="font-editorial text-2xl sm:text-3xl text-[#F7EAE4] tabular-nums">
                  14h+
                </p>
                <p className="mt-0.5 text-xs text-[#C6B0A9]">Wear longevity</p>
              </div>
              <div>
                <p className="font-editorial text-2xl sm:text-3xl text-[#F7EAE4] tabular-nums">
                  340+
                </p>
                <p className="mt-0.5 text-xs text-[#C6B0A9]">Bridal suites</p>
              </div>
              <div>
                <p className="font-editorial text-2xl sm:text-3xl text-[#F7EAE4] tabular-nums">
                  100%
                </p>
                <p className="mt-0.5 text-xs text-[#C6B0A9]">Cruelty-free kit</p>
              </div>
            </div>

            {/* Interactive Preset Switcher for the Before/After Canvas */}
            <div className="mt-7">
              <p className="text-xs tracking-[0.06em] text-[#C6B0A9] mb-2.5">
                Compare studio finishes
              </p>
              <div
                role="tablist"
                aria-label="Transformation looks"
                className="inline-flex flex-wrap gap-1.5 rounded-xl border border-[#F3CEC0]/14 bg-[#1D0E13]/80 p-1.5"
              >
                {TRANSFORMATION_PRESETS.map((preset) => {
                  const selected = preset.id === activePreset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => {
                        setActivePresetId(preset.id);
                        setPosition(50);
                      }}
                      className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs sm:text-[13px] font-medium whitespace-nowrap transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E593A2] ${
                        selected
                          ? 'bg-[#E593A2] text-[#170A0E]'
                          : 'text-[#DECAC3] hover:text-[#F7EAE4] hover:bg-[#31171F]/70'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setShowStory((prev) => !prev)}
                aria-expanded={showStory}
                className="inline-flex min-h-[44px] items-center gap-3 rounded-full border border-[#F3CEC0]/24 bg-[#271219]/70 pl-5 pr-2 py-1.5 text-sm font-medium text-[#F7EAE4] whitespace-nowrap transition-colors duration-200 hover:border-[#E593A2]/60 hover:bg-[#341821] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E593A2]"
              >
                <span>{showStory ? 'Hide Our Story' : 'Our Story & Artists'}</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#14090C] text-[#E593A2]">
                  {showStory ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ArrowRight className="h-4 w-4" />
                  )}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onBookService(activePreset.serviceId)}
                className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#E99AA8] hover:text-[#F7EAE4] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E593A2] rounded-md px-2"
              >
                <span>Reserve this look</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>

          {/* Right Column: High-Precision Draggable Before/After Slider */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="velvet-surface rounded-3xl p-3 sm:p-4 shadow-[0_28px_70px_-24px_rgba(0,0,0,0.75)]">
              <div
                ref={sliderRef}
                role="slider"
                tabIndex={0}
                aria-label={`Before and after comparison for ${activePreset.title}. Drag or use left and right arrow keys to compare.`}
                aria-valuemin={4}
                aria-valuemax={96}
                aria-valuenow={Math.round(position)}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                onKeyDown={handleKeyDown}
                className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#160A0E] select-none touch-none cursor-ew-resize focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E593A2]"
              >
                {/* AFTER Layer (Full Base Layer) */}
                <ResilientImage
                  src={activePreset.afterImage}
                  alt={`After makeup transformation: ${activePreset.title}`}
                  loading="eager"
                  className={`pointer-events-none absolute inset-0 h-full w-full object-cover ${
                    activePreset.afterObjectClass || 'object-center'
                  }`}
                  style={
                    activePreset.afterFilter
                      ? { filter: activePreset.afterFilter }
                      : undefined
                  }
                />

                {/* BEFORE Layer (Clipped Precisely from Right Edge) */}
                <div
                  className="pointer-events-none absolute inset-0 overflow-hidden"
                  style={{
                    clipPath: `inset(0 ${(100 - position).toFixed(2)}% 0 0)`,
                  }}
                >
                  <ResilientImage
                    src={activePreset.beforeImage}
                    alt={`Before makeup transformation: natural bare skin for ${activePreset.title}`}
                    loading="eager"
                    className={`h-full w-full object-cover ${
                      activePreset.beforeObjectClass || 'object-center'
                    }`}
                    style={
                      activePreset.beforeFilter
                        ? { filter: activePreset.beforeFilter }
                        : undefined
                    }
                  />
                </div>

                {/* Subtle Top Vignette for Label Contrast */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#12080B]/70 to-transparent"
                />

                {/* Clean Unboxed Before / After Labels */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-4 left-5 text-xs sm:text-sm font-medium tracking-[0.08em] text-[#FFF4EE] drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]"
                >
                  Before
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-4 right-5 text-xs sm:text-sm font-medium tracking-[0.08em] text-[#FFF4EE] drop-shadow-[0_1px_6px_rgba(0,0,0,0.85)]"
                >
                  After
                </span>

                {/* Vertical Luminous Divider Line */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 bottom-0 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#F9D6DC]/75 via-[#FFF7F4] to-[#F9D6DC]/75 shadow-[0_0_16px_rgba(255,220,226,0.85)]"
                  style={{ left: `${position}%` }}
                />

                {/* Circular Drag Handle */}
                <div
                  aria-hidden="true"
                  style={{ left: `${position}%` }}
                  className={`pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-[#FFF7F4] text-[#221015] shadow-[0_6px_24px_rgba(0,0,0,0.55)] transition-transform duration-150 ${
                    isDragging ? 'scale-110 ring-4 ring-[#E593A2]/45' : 'scale-100'
                  }`}
                >
                  <ChevronLeft className="h-4 w-4 -mr-0.5" />
                  <ChevronRight className="h-4 w-4 -ml-0.5" />
                </div>

                {/* Subtle Bottom Drag Hint */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-[#14090C]/70 px-3 py-1 text-[11px] tracking-[0.04em] text-[#EAD7D0] backdrop-blur-md"
                >
                  {isDragging ? `${Math.round(position)}% Reveal` : 'Drag to reveal'}
                </div>
              </div>

              {/* Transformation Details Strip Below Slider */}
              <div className="mt-4 flex flex-col gap-3 px-2 pb-1 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#C8B2AB]">
                    <span>{activePreset.artist}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activePreset.duration}</span>
                  </div>
                  <h3 className="mt-0.5 font-editorial text-xl sm:text-2xl text-[#F7EAE4]">
                    {activePreset.title}
                  </h3>
                  <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-[#CEB9B2] max-w-xl">
                    {activePreset.summary}
                  </p>
                </div>

                <div className="shrink-0 flex flex-wrap gap-x-3 gap-y-1 text-xs text-[#E593A2]/90 sm:flex-col sm:items-end">
                  {activePreset.keyProducts.map((product) => (
                    <span key={product} className="whitespace-nowrap">
                      {product}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Expandable Studio Story & Master Artist Dossier */}
        <AnimatePresence>
          {showStory && (
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="mt-12 border-t border-[#F3CEC0]/14 pt-10"
            >
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between mb-8">
                <div>
                  <p className="text-xs tracking-[0.14em] text-[#E593A2]">
                    The Atelier Team
                  </p>
                  <h3 className="mt-1 font-editorial text-3xl text-[#F7EAE4]">
                    Meet our lead artists
                  </h3>
                </div>
                <p className="text-sm text-[#C8B2AB] max-w-md">
                  Every booking includes a private 15-minute skin & undertone consultation
                  before a single brush touches your skin.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {MASTER_ARTISTS.map((artist) => (
                  <div
                    key={artist.id}
                    className="velvet-surface-subtle rounded-2xl p-6"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E593A2]/40 bg-[#2C141C] font-editorial text-lg text-[#F4C4BC]">
                        {artist.initials}
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-editorial text-2xl text-[#F7EAE4] leading-tight">
                          {artist.name}
                        </h4>
                        <p className="text-xs text-[#E593A2] truncate">
                          {artist.role}
                        </p>
                      </div>
                    </div>
                    <p className="mt-4 text-xs text-[#C6B0A9]">
                      {artist.specialty} · {artist.experience}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[#DCC8C1]">
                      {artist.bio}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
