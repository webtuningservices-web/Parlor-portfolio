import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Check } from 'lucide-react';
import {
  STUDIO_SERVICES,
  ServiceCategory,
  StudioService,
} from '../data/studioData';
import { TiltCard } from './TiltCard';
import { ResilientImage } from './ResilientImage';

interface ServicesSectionProps {
  selectedCategory: ServiceCategory | 'All';
  onSelectCategory: (category: ServiceCategory | 'All') => void;
  onReserveService: (serviceId: string) => void;
}

const FILTER_OPTIONS: Array<ServiceCategory | 'All'> = [
  'All',
  'Bridal Glam',
  'Party Makeup',
  'Skin Rituals',
  'Editorial',
];

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  selectedCategory,
  onSelectCategory,
  onReserveService,
}) => {
  const shouldReduceMotion = useReducedMotion();

  const filteredServices: StudioService[] =
    selectedCategory === 'All'
      ? STUDIO_SERVICES
      : STUDIO_SERVICES.filter((svc) => svc.category === selectedCategory);

  return (
    <section
      id="services"
      className="relative z-10 py-20 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Section Header + Category Filter Segmented Control */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs sm:text-sm tracking-[0.14em] text-[#E593A2]">
              Curated Menu
            </p>
            <h2 className="mt-2 font-editorial headline-balance text-[clamp(2.15rem,3.6vw,3.25rem)] font-medium leading-[1.08] text-[#F7EAE4]">
              Signature rituals &amp;{' '}
              <span className="italic font-normal text-[#E99AA8]">
                artistry.
              </span>
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#D2BDB6]">
              Transparent session durations, custom botanical prep, and finishes
              built to photograph effortlessly in natural light and flash.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter treatments by category"
            className="inline-flex flex-wrap gap-1.5 rounded-xl border border-[#F3CEC0]/14 bg-[#1B0D11]/85 p-1.5 self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const active = selectedCategory === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectCategory(option)}
                  className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E593A2] ${
                    active
                      ? 'bg-[#E593A2] text-[#170A0E]'
                      : 'text-[#D7C2BB] hover:text-[#F7EAE4] hover:bg-[#2F161E]/70'
                  }`}
                >
                  {option === 'All' ? 'All Treatments' : option}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive 3D-Tilt Service Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service, idx) => (
            <motion.div
              key={service.id}
              layout={!shouldReduceMotion}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: (idx % 3) * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="flex"
            >
              <TiltCard
                maxTilt={4.5}
                className="velvet-surface group flex w-full flex-col rounded-2xl p-4 hover:border-[#E593A2]/40 hover:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.7)]"
              >
                {/* Uniform 4:3 Editorial Media Frame */}
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#180B0F]">
                  <ResilientImage
                    src={service.image}
                    alt={`${service.name} — ${service.category}`}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#12080B]/70 via-transparent to-transparent"
                  />
                  <p className="absolute bottom-3 left-3.5 text-xs tracking-[0.04em] text-[#F7EAE4]/90">
                    {service.finishNote}
                  </p>
                </div>

                {/* Clean Card Body */}
                <div className="mt-4 flex flex-1 flex-col px-1">
                  {/* Unboxed Metadata Row */}
                  <div className="flex items-center justify-between gap-2 text-xs text-[#C8B2AB]">
                    <span>
                      {service.category} ·{' '}
                      <span className="tabular-nums">{service.durationMin} min</span>
                    </span>
                    <span className="text-sm font-semibold text-[#F7EAE4] tabular-nums">
                      ${service.price}
                    </span>
                  </div>

                  <h3 className="mt-2 font-editorial text-2xl font-medium text-[#F7EAE4] leading-snug">
                    {service.name}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#D4BFB8]">
                    {service.description}
                  </p>

                  {/* Concise Inclusions */}
                  <ul className="mt-4 space-y-1.5 border-t border-[#F3CEC0]/12 pt-4 text-xs text-[#CBB6AF]">
                    {service.includes.slice(0, 3).map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <Check className="h-3.5 w-3.5 shrink-0 text-[#E593A2]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Card Footer Action */}
                  <div className="mt-auto pt-5">
                    <button
                      type="button"
                      onClick={() => onReserveService(service.id)}
                      className="flex min-h-[44px] w-full items-center justify-between rounded-xl border border-[#F3CEC0]/20 bg-[#261218]/80 px-4 py-2.5 text-sm font-medium text-[#F7EAE4] whitespace-nowrap transition-all duration-200 hover:border-[#E593A2] hover:bg-[#E593A2] hover:text-[#160A0E] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E593A2]"
                    >
                      <span>Reserve treatment</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
