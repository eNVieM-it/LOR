import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { SymptomChecker } from './components/SymptomChecker';
import { Doctors } from './components/Doctors';
import { Reviews } from './components/Reviews';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { BookingForm } from './components/BookingForm';
import { Icon } from './components/Icon';
import { CLINIC_INFO } from './data';

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [prefilledServiceId, setPrefilledServiceId] = useState('');
  const [prefilledDoctorId, setPrefilledDoctorId] = useState('');

  const handleOpenBooking = (serviceId = '', doctorId = '') => {
    setPrefilledServiceId(serviceId);
    setPrefilledDoctorId(doctorId);
    setIsBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
    setPrefilledServiceId('');
    setPrefilledDoctorId('');
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 font-sans selection:bg-sky-500 selection:text-white antialiased">
      {/* Banner info above header */}
      <div className="bg-gradient-to-r from-sky-700 to-indigo-700 text-white text-xs py-2 px-4 text-center font-semibold tracking-wide flex items-center justify-center gap-4 flex-wrap z-50 relative">
        <span className="flex items-center gap-1">
          <Icon name="MapPin" size={12} className="text-sky-300" />
          {CLINIC_INFO.address}
        </span>
        <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-sky-300" />
        <span className="flex items-center gap-1">
          <Icon name="Clock" size={12} className="text-sky-300" />
          Прийом дорослих та дітей з 0 років
        </span>
      </div>

      {/* Main Navigation Header */}
      <Header onOpenBooking={() => handleOpenBooking()} />

      {/* Hero Banner Section */}
      <Hero
        onOpenBooking={() => handleOpenBooking()}
        onExploreServices={() => scrollToSection('services')}
      />

      {/* Clinical Tech / About Us */}
      <About />

      {/* Interactive Medical Services Catalog */}
      <Services
        onSelectService={(service) => handleOpenBooking(service.id, '')}
      />

      {/* Symptom Checker Interactive Self-Assessment Applet */}
      <SymptomChecker
        onBookService={(serviceId, doctorId) => handleOpenBooking(serviceId, doctorId)}
      />

      {/* Specialized Doctors Showcase Grid */}
      <Doctors
        onBookDoctor={(doctorId) => handleOpenBooking('', doctorId)}
      />

      {/* Trustworthiness Patient Testimonials */}
      <Reviews />

      {/* Clinic FAQ panel */}
      <FAQ />

      {/* Bottom Legal, Contact, Map, Links Footer */}
      <Footer />

      {/* Floating Call-to-Action Booking Button */}
      <motion.button
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, type: 'spring' }}
        onClick={() => handleOpenBooking()}
        className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-700 hover:to-indigo-700 text-white p-4 sm:p-5 rounded-2xl shadow-xl shadow-sky-400/30 hover:shadow-2xl hover:shadow-sky-400/50 cursor-pointer flex items-center gap-2 group transform hover:-translate-y-1 active:translate-y-0 transition-all border border-sky-400/20"
        title="Швидкий запис на прийом"
      >
        <Icon name="Calendar" size={20} className="stroke-[2.5]" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-[120px] transition-all duration-300 font-bold text-sm whitespace-nowrap block">
          Записатись
        </span>
      </motion.button>

      {/* Modal Overlay and Dialog with Transition */}
      <AnimatePresence>
        {isBookingOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            {/* Modal Overlay backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseBooking}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />

            {/* Modal Content container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="relative w-full max-w-2xl z-10 max-h-[90vh] overflow-y-auto rounded-3xl"
            >
              <BookingForm
                initialServiceId={prefilledServiceId}
                initialDoctorId={prefilledDoctorId}
                onClose={handleCloseBooking}
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
