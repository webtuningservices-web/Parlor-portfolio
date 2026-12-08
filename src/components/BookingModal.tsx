import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Trash2,
  User,
  X,
} from 'lucide-react';
import {
  AVAILABLE_TIME_SLOTS,
  MASTER_ARTISTS,
  STUDIO_SERVICES,
} from '../data/studioData';

export interface SavedAppointment {
  id: string;
  reference: string;
  serviceId: string;
  serviceName: string;
  price: number;
  durationMin: number;
  artistName: string;
  dateLabel: string;
  timeSlot: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  notes: string;
  createdAt: string;
}

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialServiceId?: string;
  savedBookings: SavedAppointment[];
  onConfirmBooking: (appointment: SavedAppointment) => void;
  onCancelBooking: (bookingId: string) => void;
}

interface DateOption {
  iso: string;
  dayName: string;
  dayNum: string;
  monthShort: string;
  fullLabel: string;
}

const generateUpcomingDates = (): DateOption[] => {
  const results: DateOption[] = [];
  const base = new Date();
  let offset = 1;

  while (results.length < 10) {
    const candidate = new Date(base);
    candidate.setDate(base.getDate() + offset);
    // Studio open Tue-Sun (skip Monday = 1)
    if (candidate.getDay() !== 1) {
      results.push({
        iso: candidate.toISOString().split('T')[0],
        dayName: candidate.toLocaleDateString('en-US', { weekday: 'short' }),
        dayNum: candidate.toLocaleDateString('en-US', { day: '2-digit' }),
        monthShort: candidate.toLocaleDateString('en-US', { month: 'short' }),
        fullLabel: candidate.toLocaleDateString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
        }),
      });
    }
    offset += 1;
  }

  return results;
};

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  initialServiceId,
  savedBookings,
  onConfirmBooking,
  onCancelBooking,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const upcomingDates = useMemo(() => generateUpcomingDates(), []);

  const [viewMode, setViewMode] = useState<'new' | 'manage'>('new');
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    initialServiceId || STUDIO_SERVICES[0].id
  );
  const [selectedArtistId, setSelectedArtistId] = useState<string>('any');
  const [selectedDateIso, setSelectedDateIso] = useState<string>(
    upcomingDates[0]?.iso || ''
  );
  const [selectedTime, setSelectedTime] = useState<string>(AVAILABLE_TIME_SLOTS[2]);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<SavedAppointment | null>(
    null
  );

  useEffect(() => {
    if (isOpen) {
      setViewMode('new');
      setConfirmedBooking(null);
      setFormError(null);
      if (initialServiceId) {
        setSelectedServiceId(initialServiceId);
        setStep(2);
      } else {
        setStep(1);
      }
    }
  }, [isOpen, initialServiceId]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  const activeService =
    STUDIO_SERVICES.find((s) => s.id === selectedServiceId) || STUDIO_SERVICES[0];

  const activeArtistName =
    selectedArtistId === 'any'
      ? 'First Available Senior Artist'
      : MASTER_ARTISTS.find((a) => a.id === selectedArtistId)?.name ||
        'First Available Senior Artist';

  const activeDateObj =
    upcomingDates.find((d) => d.iso === selectedDateIso) || upcomingDates[0];

  const handleSubmitDetails = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = guestName.trim();
    const trimmedEmail = guestEmail.trim();
    const trimmedPhone = guestPhone.trim();

    if (trimmedName.length < 2) {
      setFormError('Please enter your full name to reserve the suite.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address for your confirmation.');
      return;
    }
    if (trimmedPhone.replace(/\D/g, '').length < 7) {
      setFormError('Please enter a reachable phone number (at least 7 digits).');
      return;
    }

    setFormError(null);

    const refCode = `ECL-${Math.floor(1000 + Math.random() * 9000)}`;
    const newBooking: SavedAppointment = {
      id: `${Date.now()}`,
      reference: refCode,
      serviceId: activeService.id,
      serviceName: activeService.name,
      price: activeService.price,
      durationMin: activeService.durationMin,
      artistName: activeArtistName,
      dateLabel: activeDateObj.fullLabel,
      timeSlot: selectedTime,
      guestName: trimmedName,
      guestEmail: trimmedEmail,
      guestPhone: trimmedPhone,
      notes: notes.trim(),
      createdAt: new Date().toISOString(),
    };

    onConfirmBooking(newBooking);
    setConfirmedBooking(newBooking);
  };

  const resetForAnother = () => {
    setConfirmedBooking(null);
    setStep(1);
    setNotes('');
    setFormError(null);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-label="Appointment reservation"
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-end bg-[#0A0406]/80 backdrop-blur-md"
        >
          <motion.div
            initial={shouldReduceMotion ? false : { x: '100%' }}
            animate={{ x: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-xl flex-col border-l border-[#F3CEC0]/16 bg-[#170B0F] shadow-2xl"
          >
            {/* Top Drawer Header */}
            <div className="flex items-center justify-between gap-4 border-b border-[#F3CEC0]/12 px-6 py-5">
              <div>
                <p className="text-xs tracking-[0.14em] text-[#E593A2]">
                  Éclat SoHo Atelier
                </p>
                <h2 className="font-editorial text-2xl sm:text-3xl text-[#F7EAE4]">
                  {viewMode === 'manage'
                    ? 'Your Appointments'
                    : confirmedBooking
                      ? 'Reservation Confirmed'
                      : 'Book Your Appointment'}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close booking drawer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F3CEC0]/20 bg-[#251218] text-[#F7EAE4] transition-colors hover:border-[#E593A2] hover:text-[#E593A2] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E593A2]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Mode Switcher if user has existing saved bookings */}
            {savedBookings.length > 0 && (
              <div className="border-b border-[#F3CEC0]/12 px-6 py-3 bg-[#1D0E13]">
                <div className="inline-flex rounded-lg border border-[#F3CEC0]/14 bg-[#14090C] p-1">
                  <button
                    type="button"
                    onClick={() => setViewMode('new')}
                    className={`min-h-[34px] rounded-md px-3.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      viewMode === 'new'
                        ? 'bg-[#E593A2] text-[#170A0E]'
                        : 'text-[#D6C1BA] hover:text-[#F7EAE4]'
                    }`}
                  >
                    New Reservation
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('manage')}
                    className={`min-h-[34px] rounded-md px-3.5 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      viewMode === 'manage'
                        ? 'bg-[#E593A2] text-[#170A0E]'
                        : 'text-[#D6C1BA] hover:text-[#F7EAE4]'
                    }`}
                  >
                    My Bookings ({savedBookings.length})
                  </button>
                </div>
              </div>
            )}

            {/* Main Scrollable Drawer Content */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {viewMode === 'manage' ? (
                <div className="space-y-4">
                  {savedBookings.length === 0 ? (
                    <p className="text-sm text-[#C8B2AB]">
                      You have no upcoming reservations yet.
                    </p>
                  ) : (
                    savedBookings.map((item) => (
                      <div
                        key={item.id}
                        className="velvet-surface-subtle rounded-2xl p-5"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <p className="text-xs text-[#E593A2] tabular-nums">
                              Confirmation {item.reference}
                            </p>
                            <h3 className="mt-1 font-editorial text-2xl text-[#F7EAE4]">
                              {item.serviceName}
                            </h3>
                            <p className="mt-1 text-xs text-[#C8B2AB]">
                              {item.artistName} · {item.durationMin} min · ${item.price}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onCancelBooking(item.id)}
                            aria-label={`Cancel reservation ${item.reference}`}
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#F3CEC0]/16 text-[#D2BDB6] hover:border-[#E593A2] hover:text-[#E593A2] transition-colors cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-[#F3CEC0]/10 pt-3 text-xs text-[#E8D7D0]">
                          <span className="inline-flex items-center gap-1.5">
                            <Calendar className="h-3.5 w-3.5 text-[#E593A2]" />
                            {item.dateLabel}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Clock className="h-3.5 w-3.5 text-[#E593A2]" />
                            {item.timeSlot}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <User className="h-3.5 w-3.5 text-[#E593A2]" />
                            {item.guestName}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              ) : confirmedBooking ? (
                <div className="py-4">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#E593A2]/50 bg-[#2D151D] text-[#E593A2]">
                    <Check className="h-7 w-7" />
                  </div>
                  <h3 className="mt-5 text-center font-editorial text-3xl text-[#F7EAE4]">
                    We look forward to welcoming you, {confirmedBooking.guestName.split(' ')[0]}.
                  </h3>
                  <p className="mt-2 text-center text-sm text-[#D2BDB6]">
                    A private itinerary has been prepared for{' '}
                    <span className="text-[#F7EAE4]">{confirmedBooking.guestEmail}</span>.
                  </p>

                  <div className="mt-6 velvet-surface-subtle rounded-2xl p-5 space-y-3 text-sm">
                    <div className="flex items-center justify-between border-b border-[#F3CEC0]/12 pb-3">
                      <span className="text-[#C8B2AB]">Reference</span>
                      <span className="font-semibold text-[#E593A2] tabular-nums">
                        {confirmedBooking.reference}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#C8B2AB]">Treatment</span>
                      <span className="text-[#F7EAE4] font-medium">
                        {confirmedBooking.serviceName}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#C8B2AB]">Lead Artist</span>
                      <span className="text-[#F7EAE4]">
                        {confirmedBooking.artistName}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[#C8B2AB]">Date &amp; Time</span>
                      <span className="text-[#F7EAE4] tabular-nums">
                        {confirmedBooking.dateLabel} at {confirmedBooking.timeSlot}
                      </span>
                    </div>
                    <div className="flex items-center justify-between border-t border-[#F3CEC0]/12 pt-3">
                      <span className="text-[#C8B2AB]">
                        Estimated Total ({confirmedBooking.durationMin} min)
                      </span>
                      <span className="font-semibold text-[#F7EAE4] tabular-nums">
                        ${confirmedBooking.price}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-xs text-center text-[#C8B2AB]">
                    No deposit is charged today. Payment is settled in-studio upon
                    completion of your ritual.
                  </p>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => setViewMode('manage')}
                      className="flex min-h-[44px] flex-1 items-center justify-center rounded-full border border-[#F3CEC0]/24 bg-[#251218] px-4 text-sm font-medium text-[#F7EAE4] hover:border-[#E593A2] cursor-pointer"
                    >
                      View My Bookings
                    </button>
                    <button
                      type="button"
                      onClick={resetForAnother}
                      className="rose-cta flex min-h-[44px] flex-1 items-center justify-center rounded-full px-4 text-sm font-semibold cursor-pointer"
                    >
                      Book Another Session
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* Step Progress Indicator */}
                  <div className="mb-6 flex items-center justify-between gap-2 text-xs text-[#C8B2AB]">
                    {[
                      { num: 1 as const, label: 'Treatment' },
                      { num: 2 as const, label: 'Artist' },
                      { num: 3 as const, label: 'Date & Time' },
                      { num: 4 as const, label: 'Details' },
                    ].map((item) => {
                      const isCurrent = step === item.num;
                      const isDone = step > item.num;
                      return (
                        <button
                          key={item.num}
                          type="button"
                          onClick={() => {
                            if (item.num <= step) setStep(item.num);
                          }}
                          className={`flex flex-1 flex-col items-start gap-1.5 pb-1 text-left transition-colors ${
                            item.num <= step ? 'cursor-pointer' : 'cursor-default opacity-50'
                          }`}
                        >
                          <span
                            className={`h-[2px] w-full rounded-full transition-colors ${
                              isCurrent || isDone ? 'bg-[#E593A2]' : 'bg-[#F3CEC0]/16'
                            }`}
                          />
                          <span
                            className={`whitespace-nowrap ${
                              isCurrent ? 'text-[#F7EAE4] font-medium' : 'text-[#BFA8A1]'
                            }`}
                          >
                            0{item.num}. {item.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Step 1: Treatment Selection */}
                  {step === 1 && (
                    <div className="space-y-3">
                      <p className="text-sm text-[#D4BFB8] mb-3">
                        Select your desired makeup artistry or botanical skin ritual.
                      </p>
                      {STUDIO_SERVICES.map((svc) => {
                        const selected = svc.id === selectedServiceId;
                        return (
                          <button
                            key={svc.id}
                            type="button"
                            onClick={() => setSelectedServiceId(svc.id)}
                            className={`w-full rounded-2xl border p-4 text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E593A2] ${
                              selected
                                ? 'border-[#E593A2] bg-[#2D141C]'
                                : 'border-[#F3CEC0]/14 bg-[#200F14]/70 hover:border-[#F3CEC0]/32'
                            }`}
                          >
                            <div className="flex items-start justify-between gap-4">
                              <div>
                                <p className="text-xs text-[#E593A2]">
                                  {svc.category} ·{' '}
                                  <span className="tabular-nums">{svc.durationMin} min</span>
                                </p>
                                <h3 className="mt-0.5 font-editorial text-xl text-[#F7EAE4]">
                                  {svc.name}
                                </h3>
                                <p className="mt-1 text-xs text-[#CDB8B1]">
                                  {svc.tagline}
                                </p>
                              </div>
                              <span className="text-sm font-semibold text-[#F7EAE4] tabular-nums shrink-0">
                                ${svc.price}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Step 2: Master Artist Selection */}
                  {step === 2 && (
                    <div className="space-y-3">
                      <p className="text-sm text-[#D4BFB8] mb-3">
                        Choose your preferred lead artist for{' '}
                        <span className="text-[#F7EAE4]">{activeService.name}</span>.
                      </p>

                      <button
                        type="button"
                        onClick={() => setSelectedArtistId('any')}
                        className={`w-full rounded-2xl border p-4 text-left transition-all duration-150 cursor-pointer ${
                          selectedArtistId === 'any'
                            ? 'border-[#E593A2] bg-[#2D141C]'
                            : 'border-[#F3CEC0]/14 bg-[#200F14]/70 hover:border-[#F3CEC0]/32'
                        }`}
                      >
                        <p className="font-editorial text-xl text-[#F7EAE4]">
                          First Available Senior Artist
                        </p>
                        <p className="mt-0.5 text-xs text-[#CDB8B1]">
                          Matched automatically based on your treatment &amp; preferred time.
                        </p>
                      </button>

                      {MASTER_ARTISTS.map((artist) => {
                        const selected = selectedArtistId === artist.id;
                        return (
                          <button
                            key={artist.id}
                            type="button"
                            onClick={() => setSelectedArtistId(artist.id)}
                            className={`w-full rounded-2xl border p-4 text-left transition-all duration-150 cursor-pointer ${
                              selected
                                ? 'border-[#E593A2] bg-[#2D141C]'
                                : 'border-[#F3CEC0]/14 bg-[#200F14]/70 hover:border-[#F3CEC0]/32'
                            }`}
                          >
                            <div className="flex items-center gap-3.5">
                              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E593A2]/40 bg-[#1B0D11] font-editorial text-lg text-[#F4C4BC]">
                                {artist.initials}
                              </div>
                              <div className="min-w-0">
                                <h3 className="font-editorial text-xl text-[#F7EAE4]">
                                  {artist.name}
                                </h3>
                                <p className="text-xs text-[#E593A2]">
                                  {artist.role} · {artist.experience}
                                </p>
                                <p className="mt-1 text-xs text-[#CDB8B1]">
                                  {artist.specialty}
                                </p>
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Step 3: Date & Time Selection */}
                  {step === 3 && (
                    <div className="space-y-6">
                      <div>
                        <p className="text-xs tracking-[0.08em] text-[#C8B2AB] mb-3">
                          Select date (SoHo Atelier open Tue – Sun)
                        </p>
                        <div className="grid grid-cols-5 gap-2">
                          {upcomingDates.map((d) => {
                            const selected = d.iso === selectedDateIso;
                            return (
                              <button
                                key={d.iso}
                                type="button"
                                onClick={() => setSelectedDateIso(d.iso)}
                                className={`flex flex-col items-center justify-center rounded-xl border py-2.5 px-1 transition-all duration-150 cursor-pointer ${
                                  selected
                                    ? 'border-[#E593A2] bg-[#E593A2] text-[#170A0E]'
                                    : 'border-[#F3CEC0]/14 bg-[#200F14]/75 text-[#E8D7D0] hover:border-[#E593A2]/50'
                                }`}
                              >
                                <span className="text-[11px] opacity-80">{d.dayName}</span>
                                <span className="mt-0.5 text-base font-semibold tabular-nums">
                                  {d.dayNum}
                                </span>
                                <span className="text-[10px] opacity-80">{d.monthShort}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <p className="text-xs tracking-[0.08em] text-[#C8B2AB] mb-3">
                          Available session times for {activeDateObj.fullLabel}
                        </p>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                          {AVAILABLE_TIME_SLOTS.map((slot) => {
                            const selected = slot === selectedTime;
                            return (
                              <button
                                key={slot}
                                type="button"
                                onClick={() => setSelectedTime(slot)}
                                className={`min-h-[44px] rounded-xl border px-3 text-sm font-medium tabular-nums transition-all duration-150 cursor-pointer ${
                                  selected
                                    ? 'border-[#E593A2] bg-[#2D141C] text-[#F7EAE4]'
                                    : 'border-[#F3CEC0]/14 bg-[#200F14]/75 text-[#D2BDB6] hover:border-[#E593A2]/45 hover:text-[#F7EAE4]'
                                }`}
                              >
                                {slot}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 4: Guest Details Form */}
                  {step === 4 && (
                    <form
                      id="booking-details-form"
                      onSubmit={handleSubmitDetails}
                      className="space-y-4"
                      noValidate
                    >
                      <div className="velvet-surface-subtle rounded-2xl p-4 text-xs space-y-1">
                        <p className="text-[#E593A2]">{activeService.name}</p>
                        <p className="text-[#F7EAE4]">
                          {activeDateObj.fullLabel} · {selectedTime} · {activeArtistName}
                        </p>
                      </div>

                      {formError && (
                        <div
                          role="alert"
                          className="rounded-xl border border-[#F08C9D]/50 bg-[#3B141D] px-4 py-3 text-xs text-[#FFE5EA]"
                        >
                          {formError}
                        </div>
                      )}

                      <div>
                        <label
                          htmlFor="booking-name"
                          className="block text-xs text-[#D6C1BA] mb-1.5"
                        >
                          Full Name
                        </label>
                        <input
                          id="booking-name"
                          type="text"
                          required
                          value={guestName}
                          onChange={(e) => setGuestName(e.target.value)}
                          placeholder="e.g., Sarah Khan"
                          className="w-full min-h-[44px] rounded-xl border border-[#F3CEC0]/18 bg-[#12080B] px-4 text-sm text-[#F7EAE4] placeholder:text-[#8E7670] focus:border-[#E593A2] focus:outline-none"
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="booking-email"
                            className="block text-xs text-[#D6C1BA] mb-1.5"
                          >
                            Email Address
                          </label>
                          <input
                            id="booking-email"
                            type="email"
                            required
                            value={guestEmail}
                            onChange={(e) => setGuestEmail(e.target.value)}
                            placeholder="sarah@example.com"
                            className="w-full min-h-[44px] rounded-xl border border-[#F3CEC0]/18 bg-[#12080B] px-4 text-sm text-[#F7EAE4] placeholder:text-[#8E7670] focus:border-[#E593A2] focus:outline-none"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="booking-phone"
                            className="block text-xs text-[#D6C1BA] mb-1.5"
                          >
                            Phone Number
                          </label>
                          <input
                            id="booking-phone"
                            type="tel"
                            required
                            value={guestPhone}
                            onChange={(e) => setGuestPhone(e.target.value)}
                            placeholder="(212) 555-0194"
                            className="w-full min-h-[44px] rounded-xl border border-[#F3CEC0]/18 bg-[#12080B] px-4 text-sm text-[#F7EAE4] placeholder:text-[#8E7670] focus:border-[#E593A2] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="booking-notes"
                          className="block text-xs text-[#D6C1BA] mb-1.5"
                        >
                          Occasion, skin sensitivities, or style notes (Optional)
                        </label>
                        <textarea
                          id="booking-notes"
                          rows={3}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="Share your outfit palette, preferred finish, or any skincare sensitivities..."
                          className="w-full rounded-xl border border-[#F3CEC0]/18 bg-[#12080B] px-4 py-3 text-sm text-[#F7EAE4] placeholder:text-[#8E7670] focus:border-[#E593A2] focus:outline-none resize-none"
                        />
                      </div>
                    </form>
                  )}
                </>
              )}
            </div>

            {/* Sticky Bottom Action Footer during New Booking Flow */}
            {viewMode === 'new' && !confirmedBooking && (
              <div className="border-t border-[#F3CEC0]/12 bg-[#14090C] px-6 py-4">
                <div className="mb-3 flex items-center justify-between text-xs text-[#C8B2AB]">
                  <span className="truncate pr-2">
                    {activeService.name} · {activeService.durationMin} min
                  </span>
                  <span className="text-sm font-semibold text-[#F7EAE4] tabular-nums shrink-0">
                    ${activeService.price}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  {step > 1 && (
                    <button
                      type="button"
                      onClick={() => setStep((prev) => (prev - 1) as 1 | 2 | 3 | 4)}
                      className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-full border border-[#F3CEC0]/22 bg-[#231116] px-4 text-sm font-medium text-[#F7EAE4] hover:border-[#E593A2] cursor-pointer"
                    >
                      <ArrowLeft className="h-4 w-4" />
                      <span>Back</span>
                    </button>
                  )}

                  {step < 4 ? (
                    <button
                      type="button"
                      onClick={() => setStep((prev) => (prev + 1) as 1 | 2 | 3 | 4)}
                      className="rose-cta flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold whitespace-nowrap cursor-pointer"
                    >
                      <span>Continue</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      form="booking-details-form"
                      className="rose-cta flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold whitespace-nowrap cursor-pointer"
                    >
                      <span>Confirm Reservation</span>
                      <Check className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
