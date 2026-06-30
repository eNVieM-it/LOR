import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Icon } from './Icon';
import { CLINIC_INFO } from '../data';

interface HeaderProps {
  onOpenBooking: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenBooking }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'about', label: 'Про клініку' },
    { id: 'services', label: 'Послуги та ціни' },
    { id: 'symptoms', label: 'Самодіагностика' },
    { id: 'doctors', label: 'Наші лікарі' },
    { id: 'reviews', label: 'Відгуки' },
    { id: 'faq', label: 'Питання' },
  ];

  const handleNavClick = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of fixed header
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
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md py-3 border-b border-sky-100'
            : 'bg-gradient-to-b from-sky-50/80 via-sky-50/50 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div 
              className="flex items-center gap-2 cursor-pointer group"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-sky-200 group-hover:scale-105 transition-transform">
                <Icon name="Activity" size={22} className="stroke-[2.5]" />
              </div>
              <div>
                <span className="font-sans font-extrabold text-xl tracking-tight text-slate-800 bg-gradient-to-r from-sky-700 to-indigo-700 bg-clip-text text-transparent">
                  ЛОР<span className="text-sky-500 font-medium">Центр</span>
                </span>
                <span className="block text-[9px] font-mono tracking-wider uppercase text-slate-400 font-semibold">
                  Здорове Дихання
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="text-sm font-medium text-slate-600 hover:text-sky-600 transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-sky-500 hover:after:w-full after:transition-all"
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Contact & CTA */}
            <div className="hidden sm:flex items-center gap-4">
              <a
                href={`tel:${CLINIC_INFO.phonePrimary.replace(/[^0-9+]/g, '')}`}
                className="flex items-center gap-2 text-slate-700 hover:text-sky-600 transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-sky-50 flex items-center justify-center text-sky-600">
                  <Icon name="Phone" size={14} className="animate-pulse" />
                </div>
                <div className="text-left">
                  <span className="block text-xs text-slate-400 leading-none">Дзвоніть нам</span>
                  <span className="text-xs sm:text-sm font-bold text-slate-800 font-mono">
                    {CLINIC_INFO.phonePrimary}
                  </span>
                </div>
              </a>

              <button
                onClick={onOpenBooking}
                className="bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-700 hover:to-indigo-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold shadow-md shadow-sky-100 transition-all hover:shadow-lg hover:shadow-sky-200 cursor-pointer"
              >
                Записатись онлайн
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex lg:hidden items-center gap-3">
              <a
                href={`tel:${CLINIC_INFO.phonePrimary.replace(/[^0-9+]/g, '')}`}
                className="sm:hidden w-9 h-9 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center border border-sky-100"
              >
                <Icon name="Phone" size={16} />
              </a>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200 transition-all cursor-pointer"
                aria-label="Toggle menu"
              >
                <Icon name={isMobileMenuOpen ? 'X' : 'Menu'} size={18} />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[64px] left-0 right-0 z-40 bg-white border-b border-slate-100 shadow-xl py-6 px-4 lg:hidden"
          >
            <div className="flex flex-col gap-3">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="w-full text-left py-2.5 px-4 rounded-xl text-slate-700 hover:bg-sky-50 hover:text-sky-600 font-medium transition-all text-sm"
                >
                  {item.label}
                </button>
              ))}
              <hr className="my-2 border-slate-100" />
              <div className="flex flex-col gap-4 p-2">
                <div className="flex items-center gap-3">
                  <Icon name="Clock" className="text-sky-500" size={16} />
                  <div className="text-xs text-slate-500">
                    <p className="font-semibold text-slate-700">Години роботи:</p>
                    <p>{CLINIC_INFO.workingHours.weekdays}</p>
                    <p>{CLINIC_INFO.workingHours.saturday}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Icon name="MapPin" className="text-sky-500" size={16} />
                  <span className="text-xs text-slate-500 leading-tight">
                    {CLINIC_INFO.address}
                  </span>
                </div>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="w-full bg-gradient-to-r from-sky-600 to-indigo-600 text-white py-3 rounded-xl text-center font-semibold text-sm shadow-md"
                >
                  Записатись онлайн
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
