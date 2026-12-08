import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { HERO_PILLARS, STUDIO_IMAGES, ServiceCategory } from '../data/studioData';
import { BridalLineArt, PartyLipsLineArt, SkinLotusLineArt } from './BrandIcons';
import { TiltCard } from './TiltCard';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onBookAppointment: (serviceId?: string) => void;
  onSelectCategory: (category: ServiceCategory) => void;
}

const renderPillarIcon = (key: 'bridal' | 'party' | 'skin') => {
  switch (key) {
    case 'bridal':
      return <BridalLineArt className="h-12 w-12 text-[#F2C3BC] transition-transform duration-200 group-hover:scale-105" />;
    case 'party':
      return <PartyLipsLineArt className="h-12 w-12 text-[#F2C3BC] transition-transform duration-200 group-hover:scale-105" />;
    case 'skin':
      return <SkinLotusLineArt className="h-12 w-12 text-[#F2C3BC] transition-transform duration-200 group-hover:scale-105" />;
  }
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  onBookAppointment,
  onSelectCategory,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[780px] lg:min-h-[860px] flex flex-col justify-between overflow-hidden pt-24 pb-12 md:pt-28 md:pb-16"
    >
      {/* Full-bleed Parallax Beauty Campaign Backdrop */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <motion.div
          style={shouldReduceMotion ? undefined : { y: portraitY, scale: portraitScale }}
          className="h-full w-full will-change-transform"
        >
          <ResilientImage
            src={STUDIO_IMAGES.heroPortrait}
            alt="Editorial beauty portrait showcasing rose-gold eyeshadow and luminous skin at Éclat Beauty Studio"
            loading="eager"
            className="h-full w-full object-cover object-[72%_20%] sm:object-[68%_22%] lg:object-[74%_18%]"
          />
        </motion.div>

        {/* Measured multi-directional dark espresso scrim for >7:1 headline legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#12080B] via-[#12080B]/78 sm:via-[#12080B]/62 to-[#12080B]/15"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#12080B] via-transparent to-[#12080B]/45"
        />
      </div>

      {/* Desktop Left Edge Scroll Cue */}
      <a
        href="#services"
        aria-label="Scroll to explore services"
        className="hidden xl:flex flex-col items-center gap-3 absolute left-7 top-1/2 -translate-y-1/2 z-20 text-[#D4BEB7]/80 hover:text-[#F7EAE4] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E593A2] rounded-full py-2 px-1"
      >
        <span className="h-14 w-px bg-gradient-to-b from-transparent via-[#E593A2]/60 to-[#E593A2]" />
        <span className="flex h-7 w-4 items-start justify-center rounded-full border border-[#E593A2]/55 p-1">
          <span className="h-1.5 w-1 rounded-full bg-[#E593A2]" />
        </span>
        <span className="text-[11px] leading-tight tracking-[0.04em] text-center">
          Scroll
          <br />
          to explore
        </span>
      </a>

      {/* Main Hero Editorial Content */}
      <div className="relative z-10 mx-auto w-full max-w-[1280px] flex-1 flex items-center px-5 sm:px-8 lg:px-10 pt-10 pb-14 lg:pt-14 lg:pb-20">
        <motion.div
          style={shouldReduceMotion ? undefined : { y: copyY }}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl"
        >
          <p className="mb-4 text-xs sm:text-sm tracking-[0.14em] text-[#E593A2]">
            SoHo Beauty Atelier · By Appointment
          </p>

          <h1 className="font-editorial headline-balance text-[clamp(2.85rem,6vw,5rem)] font-medium leading-[1.02] tracking-[-0.015em] text-[#F7EAE4]">
            Your beauty,
            <span className="block italic font-normal text-[#E99AA8]">
              reimagined.
            </span>
          </h1>

          <p className="mt-5 max-w-md text-base sm:text-lg leading-relaxed text-[#E3D1CA]/92">
            Step into a world of elegance, artistry, and self-love. Bespoke makeup
            and skin-first rituals tailored to your natural radiance.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => onBookAppointment()}
              className="rose-cta group inline-flex min-h-[52px] items-center gap-4 rounded-full pl-6 pr-2.5 py-2 text-sm sm:text-[15px] font-semibold tracking-[0.01em] whitespace-nowrap transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7EAE4]"
            >
              <span>Book your appointment</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#190B0F] text-[#F7EAE4] transition-transform duration-200 group-hover:translate-x-0.5">
                <ArrowRight className="h-4 w-4" />
              </span>
            </button>

            <a
              href="#transformations"
              className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[#EAD7D0] hover:text-[#E593A2] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E593A2] rounded-md px-2"
            >
              <span>Explore transformations</span>
              <ArrowRight className="h-4 w-4 opacity-80" />
            </a>
          </div>
        </motion.div>
      </div>

      {/* 3 Interactive 3D-Tilt Service Pillar Cards Anchoring Lower Hero */}
      <div className="relative z-20 mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          {HERO_PILLARS.map((pillar, index) => (
            <motion.div
              key={pillar.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: 0.12 + index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <TiltCard
                asButton
                ariaLabel={`Explore ${pillar.title} — ${pillar.subtitle}`}
                onClick={() => {
                  onSelectCategory(pillar.title);
                  const el = document.getElementById('services');
                  el?.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
                }}
                className="velvet-surface group rounded-2xl px-6 py-5 hover:border-[#E593A2]/42 hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,0.65)]"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="shrink-0">{renderPillarIcon(pillar.iconKey)}</div>
                    <div className="min-w-0">
                      <h2 className="font-editorial text-2xl font-medium leading-tight text-[#F7EAE4] truncate">
                        {pillar.title}
                      </h2>
                      <p className="mt-0.5 text-xs sm:text-sm text-[#D1BBB4] truncate">
                        {pillar.subtitle}
                      </p>
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#F3CEC0]/22 bg-[#211015]/70 text-[#F2C3BC] transition-all duration-200 group-hover:border-[#E593A2] group-hover:bg-[#E593A2] group-hover:text-[#160A0E]"
                  >
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
