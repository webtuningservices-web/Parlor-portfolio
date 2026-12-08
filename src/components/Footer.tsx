import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { EclatLotusMark } from './BrandIcons';

interface FooterProps {
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'subscribed'>('idle');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setStatus('error');
      return;
    }
    setStatus('subscribed');
    setEmail('');
  };

  return (
    <footer className="relative z-10 border-t border-[#F3CEC0]/14 bg-[#100709]/95">
      <div className="mx-auto max-w-[1280px] px-5 py-12 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left: Brand & Atelier Info */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E593A2] rounded-md"
            >
              <EclatLotusMark className="h-6 w-8 text-[#E593A2]" />
              <span className="font-editorial text-2xl font-medium tracking-[0.14em] text-[#F7EAE4]">
                ÉCLAT
              </span>
            </a>
            <p className="mt-3 text-xs leading-relaxed text-[#C8B2AB]">
              42 Mercer Atelier, SoHo · New York
              <br />
              Tuesday – Sunday, 10:00 AM – 8:00 PM
            </p>
          </div>

          {/* Center: Editorial Signature & Navigation Mirror */}
          <div className="lg:col-span-4 lg:text-center">
            <p className="font-editorial italic text-2xl text-[#E9C3BA]">
              Be Bold. Be Beautiful.
            </p>
            <nav
              aria-label="Footer links"
              className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#C8B2AB] lg:justify-center"
            >
              <a href="#services" className="hover:text-[#F7EAE4] transition-colors">
                Services
              </a>
              <a href="#transformations" className="hover:text-[#F7EAE4] transition-colors">
                Before &amp; After
              </a>
              <a href="#gallery" className="hover:text-[#F7EAE4] transition-colors">
                Our Gallery
              </a>
              <button
                type="button"
                onClick={onOpenBooking}
                className="text-[#E593A2] hover:text-[#F7EAE4] transition-colors cursor-pointer"
              >
                Book Now
              </button>
            </nav>
          </div>

          {/* Right: Beauty Circle Newsletter Signup */}
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-[#F7EAE4]">
              Join our beauty circle
            </p>
            <p className="mt-1 text-xs text-[#C8B2AB]">
              Receive seasonal skin-prep notes and private bridal booking openings.
            </p>

            {status === 'subscribed' ? (
              <div className="mt-3.5 inline-flex items-center gap-2 rounded-full border border-[#E593A2]/40 bg-[#28131A] px-4 py-2 text-xs text-[#F7EAE4]">
                <Check className="h-3.5 w-3.5 text-[#E593A2]" />
                <span>Welcome to the Éclat circle.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-3.5" noValidate>
                <div className="flex items-center rounded-full border border-[#F3CEC0]/22 bg-[#1D0E13] p-1 focus-within:border-[#E593A2]">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === 'error') setStatus('idle');
                    }}
                    placeholder="Your email address"
                    className="w-full bg-transparent px-4 py-2 text-xs sm:text-sm text-[#F7EAE4] placeholder:text-[#967E78] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Join beauty circle"
                    className="rose-cta flex h-9 w-9 shrink-0 items-center justify-center rounded-full cursor-pointer transition-transform duration-150 hover:scale-105"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
                {status === 'error' && (
                  <p className="mt-1.5 text-xs text-[#F08C9D]">
                    Please enter a valid email address.
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#F3CEC0]/10 pt-6 text-xs text-[#9C857F] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Éclat Beauty Studio. All rights reserved.</p>
          <p>Private appointments · Cruelty-free dermatological artistry</p>
        </div>
      </div>
    </footer>
  );
};
