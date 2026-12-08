import { useEffect, useState } from 'react';
import { ServiceCategory } from './data/studioData';
import { FloatingAtmosphere } from './components/FloatingAtmosphere';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { ServicesSection } from './components/ServicesSection';
import { GalleryAndStories } from './components/GalleryAndStories';
import { BookingModal, SavedAppointment } from './components/BookingModal';
import { Footer } from './components/Footer';

const STORAGE_KEY = 'eclat_beauty_studio_bookings_v1';

const loadSavedBookings = (): SavedAppointment[] => {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<
    ServiceCategory | 'All'
  >('All');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [preselectedServiceId, setPreselectedServiceId] = useState<
    string | undefined
  >(undefined);
  const [savedBookings, setSavedBookings] = useState<SavedAppointment[]>(() =>
    loadSavedBookings()
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedBookings));
    } catch {
      // Ignore storage quota issues in restricted iframes
    }
  }, [savedBookings]);

  const handleOpenBooking = (serviceId?: string) => {
    setPreselectedServiceId(serviceId);
    setBookingOpen(true);
  };

  const handleConfirmBooking = (appointment: SavedAppointment) => {
    setSavedBookings((prev) => [appointment, ...prev]);
  };

  const handleCancelBooking = (bookingId: string) => {
    setSavedBookings((prev) => prev.filter((item) => item.id !== bookingId));
  };

  return (
    <div className="relative min-h-screen bg-[#12080B] text-[#F7EAE4]">
      <FloatingAtmosphere />

      <Navbar
        onOpenBooking={() => handleOpenBooking()}
        savedCount={savedBookings.length}
      />

      <main className="relative z-10">
        <HeroSection
          onBookAppointment={handleOpenBooking}
          onSelectCategory={(category) => setSelectedCategory(category)}
        />

        <BeforeAfterSection onBookService={handleOpenBooking} />

        <ServicesSection
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onReserveService={handleOpenBooking}
        />

        <GalleryAndStories onBookService={handleOpenBooking} />
      </main>

      <Footer onOpenBooking={() => handleOpenBooking()} />

      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        initialServiceId={preselectedServiceId}
        savedBookings={savedBookings}
        onConfirmBooking={handleConfirmBooking}
        onCancelBooking={handleCancelBooking}
      />
    </div>
  );
}
