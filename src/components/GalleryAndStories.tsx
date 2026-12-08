import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Expand,
  Star,
  X,
} from 'lucide-react';
import {
  CLIENT_TESTIMONIALS,
  GALLERY_LOOKS,
  GalleryLook,
} from '../data/studioData';
import { TiltCard } from './TiltCard';
import { ResilientImage } from './ResilientImage';

interface GalleryAndStoriesProps {
  onBookService: (serviceId: string) => void;
}

type GalleryFilter = 'All' | GalleryLook['category'];

const GALLERY_FILTERS: GalleryFilter[] = [
  'All',
  'Bridal',
  'Evening Glam',
  'Skin Rituals',
  'Atelier',
];

export const GalleryAndStories: React.FC<GalleryAndStoriesProps> = ({
  onBookService,
}) => {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>('All');
  const [selectedLook, setSelectedLook] = useState<GalleryLook | null>(null);
  const [storyIndex, setStoryIndex] = useState<number>(0);
  const shouldReduceMotion = useReducedMotion();

  const visibleLooks =
    activeFilter === 'All'
      ? GALLERY_LOOKS
      : GALLERY_LOOKS.filter((look) => look.category === activeFilter);

  const activeStory = CLIENT_TESTIMONIALS[storyIndex];

  useEffect(() => {
    if (!selectedLook) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedLook(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedLook]);

  const cycleStory = (delta: number) => {
    setStoryIndex(
      (prev) => (prev + delta + CLIENT_TESTIMONIALS.length) % CLIENT_TESTIMONIALS.length
    );
  };

  return (
    <section id="gallery" className="relative z-10 py-20 md:py-28 scroll-mt-20">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Gallery Header & Segmented Filter */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs sm:text-sm tracking-[0.14em] text-[#E593A2]">
              Lookbook Archive
            </p>
            <h2 className="mt-2 font-editorial headline-balance text-[clamp(2.15rem,3.6vw,3.25rem)] font-medium leading-[1.08] text-[#F7EAE4]">
              Captured in{' '}
              <span className="italic font-normal text-[#E99AA8]">
                candlelight.
              </span>
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#D2BDB6]">
              Explore recent bridal portraits, macro eye finishes, and botanical
              atelier rituals. Select any portrait to inspect key products or
              reserve the look.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter lookbook gallery"
            className="inline-flex flex-wrap gap-1.5 rounded-xl border border-[#F3CEC0]/14 bg-[#1B0D11]/85 p-1.5 self-start lg:self-auto"
          >
            {GALLERY_FILTERS.map((category) => {
              const active = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(category)}
                  className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E593A2] ${
                    active
                      ? 'bg-[#E593A2] text-[#170A0E]'
                      : 'text-[#D7C2BB] hover:text-[#F7EAE4] hover:bg-[#2F161E]/70'
                  }`}
                >
                  {category === 'All' ? 'All Looks' : category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Editorial Gallery Mosaic */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12">
          {visibleLooks.map((look, index) => {
            const isHeroSpan = activeFilter === 'All' && index === 0;
            const colSpanClass = isHeroSpan
              ? 'lg:col-span-6 sm:col-span-2'
              : activeFilter === 'All' && index < 3
                ? 'lg:col-span-3'
                : 'lg:col-span-6';

            return (
              <motion.div
                key={look.id}
                layout={!shouldReduceMotion}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: (index % 3) * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={colSpanClass}
              >
                <TiltCard
                  asButton
                  maxTilt={4}
                  ariaLabel={`Inspect ${look.title} by ${look.artist}`}
                  onClick={() => setSelectedLook(look)}
                  className="velvet-surface group h-full rounded-2xl p-2.5 hover:border-[#E593A2]/42"
                >
                  <div
                    className={`relative w-full overflow-hidden rounded-xl bg-[#180B0F] ${
                      isHeroSpan ? 'aspect-[16/10] lg:h-[340px] lg:aspect-auto' : 'aspect-[4/3] lg:h-[340px] lg:aspect-auto'
                    }`}
                  >
                    <ResilientImage
                      src={look.image}
                      alt={`${look.title} — ${look.category} makeup artistry`}
                      className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${
                        look.imagePosition || 'object-center'
                      }`}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12080B]/88 via-[#12080B]/20 to-transparent"
                    />

                    <span
                      aria-hidden="true"
                      className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-[#F7EAE4]/20 bg-[#14090C]/65 text-[#F7EAE4] opacity-85 backdrop-blur-md transition-all duration-200 group-hover:opacity-100 group-hover:border-[#E593A2] group-hover:text-[#E593A2]"
                    >
                      <Expand className="h-4 w-4" />
                    </span>

                    <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                      <p className="text-xs text-[#E8C8BF]/90">
                        {look.category} · {look.artist} · {look.duration}
                      </p>
                      <h3 className="mt-1 font-editorial text-2xl font-medium text-[#FFF6F2]">
                        {look.title}
                      </h3>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>

        {/* Client Stories & Social Proof Strip (Directly Adjacent to Lookbook) */}
        <div
          id="testimonials"
          className="mt-12 velvet-surface rounded-3xl p-6 sm:p-8 lg:p-10 scroll-mt-24"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Active Testimonial Story */}
            <div className="lg:col-span-7">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs tracking-[0.14em] text-[#E593A2]">
                  Client Reflections
                </p>
                <div
                  className="flex items-center gap-1 text-[#F0B96B]"
                  aria-label={`${activeStory.rating} out of 5 stars`}
                >
                  {Array.from({ length: activeStory.rating }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStory.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="mt-4"
                >
                  <blockquote className="font-editorial text-2xl sm:text-3xl leading-[1.3] text-[#F7EAE4]">
                    &ldquo;{activeStory.quote}&rdquo;
                  </blockquote>

                  <p className="mt-3 text-xs sm:text-sm text-[#E593A2]/90">
                    {activeStory.outcome}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#F3CEC0]/12 pt-5">
                    <div className="flex items-center gap-3.5">
                      <div className="h-12 w-12 overflow-hidden rounded-full border border-[#E593A2]/45 bg-[#241117] shrink-0">
                        <ResilientImage
                          src={activeStory.avatarImage}
                          alt={activeStory.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#F7EAE4]">
                          {activeStory.name}
                        </p>
                        <p className="text-xs text-[#C8B2AB]">
                          {activeStory.occasion} · {activeStory.serviceName}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => cycleStory(-1)}
                        aria-label="Previous client testimonial"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F3CEC0]/20 bg-[#1B0D11]/80 text-[#F7EAE4] transition-colors hover:border-[#E593A2] hover:text-[#E593A2] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E593A2]"
                      >
                        <ArrowLeft className="h-4 w-4" />
                      </button>
                      <span className="px-2 text-xs text-[#C8B2AB] tabular-nums">
                        {storyIndex + 1} / {CLIENT_TESTIMONIALS.length}
                      </span>
                      <button
                        type="button"
                        onClick={() => cycleStory(1)}
                        aria-label="Next client testimonial"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F3CEC0]/20 bg-[#1B0D11]/80 text-[#F7EAE4] transition-colors hover:border-[#E593A2] hover:text-[#E593A2] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E593A2]"
                      >
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Adjacent Curated Studio Conversion Panel */}
            <div className="lg:col-span-5 lg:border-l lg:border-[#F3CEC0]/14 lg:pl-8">
              <p className="text-xs tracking-[0.14em] text-[#E593A2]">
                Private Chair Reservation
              </p>
              <h3 className="mt-2 font-editorial text-3xl text-[#F7EAE4] leading-tight">
                Ready for your moment in the spotlight?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#D2BDB6]">
                Reserve a private suite at our SoHo atelier or schedule a bridal
                preview session with your preferred lead artist.
              </p>
              <button
                type="button"
                onClick={() => onBookService('svc-bridal-couture')}
                className="rose-cta mt-6 inline-flex min-h-[48px] items-center gap-3 rounded-full pl-6 pr-2.5 py-2 text-sm font-semibold whitespace-nowrap transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7EAE4]"
              >
                <span>Reserve your appointment</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#190B0F] text-[#F7EAE4]">
                  <ArrowRight className="h-4 w-4" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Lookbook Lightbox Modal */}
      <AnimatePresence>
        {selectedLook && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={selectedLook.title}
            onClick={() => setSelectedLook(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C0507]/85 p-4 sm:p-6 backdrop-blur-md"
          >
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="velvet-surface relative w-full max-w-4xl overflow-hidden rounded-3xl shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedLook(null)}
                aria-label="Close look preview"
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#F3CEC0]/25 bg-[#14090C]/80 text-[#F7EAE4] transition-colors hover:border-[#E593A2] hover:text-[#E593A2] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E593A2]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-7 bg-[#150A0D]">
                  <ResilientImage
                    src={selectedLook.image}
                    alt={selectedLook.title}
                    className={`h-72 w-full object-cover md:h-full ${
                      selectedLook.imagePosition || 'object-center'
                    }`}
                  />
                </div>
                <div className="md:col-span-5 flex flex-col justify-between p-6 sm:p-8">
                  <div>
                    <p className="text-xs text-[#E593A2]">
                      {selectedLook.category} · {selectedLook.duration}
                    </p>
                    <h3 className="mt-2 font-editorial text-3xl text-[#F7EAE4]">
                      {selectedLook.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#C8B2AB]">
                      Lead Artist: {selectedLook.artist}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#DECAC3]">
                      {selectedLook.description}
                    </p>

                    <div className="mt-6 border-t border-[#F3CEC0]/14 pt-5">
                      <p className="text-xs tracking-[0.06em] text-[#C8B2AB] mb-2.5">
                        Key atelier products
                      </p>
                      <ul className="space-y-1.5 text-sm text-[#F7EAE4]">
                        {selectedLook.keyProducts.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={() => {
                        const targetService = selectedLook.serviceId;
                        setSelectedLook(null);
                        onBookService(targetService);
                      }}
                      className="rose-cta flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7EAE4]"
                    >
                      <span>Book this look</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
