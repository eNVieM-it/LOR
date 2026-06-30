import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Icon } from './Icon';
import { DOCTORS } from '../data';
import { Doctor } from '../types';

interface DoctorsProps {
  onBookDoctor: (doctorId: string) => void;
}

export const Doctors: React.FC<DoctorsProps> = ({ onBookDoctor }) => {
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  return (
    <section id="doctors" className="py-20 bg-slate-50 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-sky-600 bg-sky-50 px-4 py-2 rounded-full">
            Наша команда
          </span>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Висококваліфіковані ЛОР-спеціалісти
          </h2>
          <p className="text-base sm:text-lg text-slate-500 leading-relaxed">
            Наші лікарі — це практикуючі ЛОР-хірурги та отоларингологи вищої категорії, які регулярно проходять стажування у клініках Австрії, Німеччини та Польщі.
          </p>
        </div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {DOCTORS.map((doc, idx) => (
            <motion.div
              key={doc.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="bg-white border border-slate-100/80 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-sky-200 transition-all duration-300 group flex flex-col justify-between"
            >
              {/* Doctor Image Container */}
              <div className="relative aspect-square overflow-hidden bg-slate-100">
                <img
                  src={doc.image}
                  alt={doc.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                
                {/* Rating Badge */}
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm border border-slate-100 rounded-xl px-2.5 py-1 text-xs font-bold text-slate-800 flex items-center gap-1 shadow-sm">
                  <Icon name="Star" size={14} className="fill-amber-400 stroke-amber-500" />
                  <span>{doc.rating.toFixed(1)}</span>
                </div>

                {/* Experience Badge */}
                <div className="absolute bottom-4 right-4 bg-sky-900/90 backdrop-blur-sm rounded-xl px-3 py-1 text-xs font-bold text-white shadow-sm">
                  {doc.experience} років досвіду
                </div>
              </div>

              {/* Doctor Details */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-1">
                  <h3 className="font-sans font-bold text-slate-800 text-base leading-tight group-hover:text-sky-600 transition-colors">
                    {doc.name}
                  </h3>
                  <p className="text-xs font-semibold text-sky-600">{doc.role}</p>
                </div>

                <div className="space-y-2">
                  <p className="text-xs text-slate-400 line-clamp-2">
                    {doc.bio}
                  </p>
                  
                  {/* Small specialties chips */}
                  <div className="flex flex-wrap gap-1">
                    {doc.specialties.slice(0, 2).map((spec) => (
                      <span key={spec} className="inline-block text-[9px] bg-slate-50 text-slate-500 font-semibold px-2 py-0.5 rounded-md truncate max-w-[130px]">
                        {spec}
                      </span>
                    ))}
                    {doc.specialties.length > 2 && (
                      <span className="inline-block text-[9px] bg-slate-50 text-slate-400 font-bold px-1.5 py-0.5 rounded-md">
                        +{doc.specialties.length - 2}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-50">
                  <button
                    onClick={() => setSelectedDoctor(doc)}
                    className="w-full bg-slate-50 hover:bg-slate-100 text-slate-700 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer text-center"
                  >
                    Детальніше
                  </button>
                  <button
                    onClick={() => onBookDoctor(doc.id)}
                    className="w-full bg-sky-600 hover:bg-sky-700 text-white py-2 rounded-xl text-xs font-bold transition-all shadow-md shadow-sky-100/50 cursor-pointer text-center"
                  >
                    Запис
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Doctor Detail Modal */}
        <AnimatePresence>
          {selectedDoctor && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
              {/* Overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedDoctor(null)}
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
              />

              {/* Modal Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 15 }}
                transition={{ type: 'spring', damping: 25, stiffness: 350 }}
                className="relative bg-white border border-slate-100 rounded-3xl overflow-hidden shadow-2xl max-w-2xl w-full z-10 max-h-[90vh] overflow-y-auto"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedDoctor(null)}
                  className="absolute top-4 right-4 z-10 w-9 h-9 bg-white/80 hover:bg-white text-slate-700 rounded-full flex items-center justify-center border border-slate-100 cursor-pointer hover:shadow-md transition-all"
                >
                  <Icon name="X" size={16} />
                </button>

                {/* Hero / Header Row of Modal */}
                <div className="bg-gradient-to-tr from-sky-50 via-sky-50/30 to-white p-6 sm:p-8 flex flex-col sm:flex-row gap-6 border-b border-slate-100">
                  <img
                    src={selectedDoctor.image}
                    alt={selectedDoctor.name}
                    referrerPolicy="no-referrer"
                    className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover border-2 border-white shadow-md self-center sm:self-start shrink-0"
                  />
                  <div className="space-y-3 text-center sm:text-left">
                    <div className="space-y-1">
                      <h4 className="font-sans font-extrabold text-xl sm:text-2xl text-slate-800 leading-tight">
                        {selectedDoctor.name}
                      </h4>
                      <p className="text-sm font-semibold text-sky-600">{selectedDoctor.role}</p>
                    </div>

                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs font-bold text-slate-500">
                      <span className="flex items-center gap-1">
                        <Icon name="Star" size={14} className="fill-amber-400 stroke-amber-500" />
                        Рейтинг: {selectedDoctor.rating} / 5.0
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-300 hidden sm:inline" />
                      <span className="flex items-center gap-1">
                        <Icon name="Award" size={14} className="text-sky-600" />
                        Стаж: {selectedDoctor.experience} років
                      </span>
                    </div>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 sm:p-8 space-y-6">
                  {/* Bio */}
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Про лікаря</p>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {selectedDoctor.bio}
                    </p>
                  </div>

                  {/* Specialties */}
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Основна спеціалізація</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedDoctor.specialties.map((spec) => (
                        <span key={spec} className="inline-flex items-center gap-1 bg-sky-50 text-sky-800 text-xs font-semibold px-3 py-1.5 rounded-xl border border-sky-100">
                          <Icon name="Check" size={12} className="text-sky-500" />
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Education */}
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Освіта та сертифікація</p>
                    <ul className="space-y-3">
                      {selectedDoctor.education.map((edu) => (
                        <li key={edu} className="flex items-start gap-3 text-xs sm:text-sm text-slate-600">
                          <div className="w-5 h-5 rounded-md bg-slate-100 text-slate-500 flex items-center justify-center shrink-0 mt-0.5">
                            <Icon name="Award" size={12} />
                          </div>
                          <span>{edu}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Booking Trigger inside modal */}
                  <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="text-center sm:text-left">
                      <p className="text-xs text-slate-400">Консультація лікаря</p>
                      <p className="font-extrabold text-slate-800 text-lg">від 650 грн</p>
                    </div>
                    
                    <button
                      onClick={() => {
                        onBookDoctor(selectedDoctor.id);
                        setSelectedDoctor(null);
                      }}
                      className="w-full sm:w-auto bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-700 hover:to-indigo-700 text-white font-bold px-8 py-3 rounded-2xl shadow-lg shadow-sky-200 cursor-pointer text-center text-sm"
                    >
                      Записатись на прийом
                    </button>
                  </div>
                </div>

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
};
