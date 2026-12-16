import {useState} from 'react';
import {AboutAndTrustSection} from './components/AboutAndTrustSection';
import {BookingModal} from './components/BookingModal';
import {CareJourneySection} from './components/CareJourneySection';
import {HeroSection} from './components/HeroSection';
import {Navbar} from './components/Navbar';
import {ServicesSection} from './components/ServicesSection';
import {SpecialistSection} from './components/SpecialistSection';
import {TestimonialsAndFaqSection} from './components/TestimonialsAndFaqSection';
import {VisitAndFooterSection} from './components/VisitAndFooterSection';

export default function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingTreatment, setBookingTreatment] = useState<string | undefined>(undefined);

  const handleOpenBooking = (treatment?: string) => {
    setBookingTreatment(treatment);
    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <Navbar onOpenBooking={handleOpenBooking} />
      <main>
        <HeroSection onOpenBooking={handleOpenBooking} />
        <ServicesSection onOpenBooking={handleOpenBooking} />
        <AboutAndTrustSection onOpenBooking={handleOpenBooking} />
        <SpecialistSection onOpenBooking={handleOpenBooking} />
        <CareJourneySection />
        <TestimonialsAndFaqSection />
        <VisitAndFooterSection onOpenBooking={handleOpenBooking} />
      </main>
      <BookingModal
        isOpen={bookingOpen}
        initialTreatment={bookingTreatment}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
