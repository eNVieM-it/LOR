import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Icon } from './Icon';
import { SYMPTOMS, DOCTORS, SERVICES } from '../data';
import { Symptom, Doctor, Service } from '../types';

interface SymptomCheckerProps {
  onBookService: (serviceId: string, doctorId: string) => void;
}

export const SymptomChecker: React.FC<SymptomCheckerProps> = ({ onBookService }) => {
  const [selectedCategory, setSelectedCategory] = useState<'ear' | 'nose' | 'throat' | 'general'>('ear');
  const [selectedSymptom, setSelectedSymptom] = useState<Symptom | null>(
    SYMPTOMS.find(s => s.category === 'ear') || null
  );

  const categories = [
    { id: 'ear', label: 'Проблеми з вухом', icon: 'Ear' },
    { id: 'nose', label: 'Проблеми з носом', icon: 'Wind' },
    { id: 'throat', label: 'Біль у горлі / гортані', icon: 'Volume2' },
    { id: 'general', label: 'Загальні / Сон', icon: 'Activity' },
  ] as const;

  const categorySymptoms = SYMPTOMS.filter(s => s.category === selectedCategory);

  const handleCategoryChange = (catId: 'ear' | 'nose' | 'throat' | 'general') => {
    setSelectedCategory(catId);
    const firstSymptom = SYMPTOMS.find(s => s.category === catId);
    setSelectedSymptom(firstSymptom || null);
  };

  // Find recommended service and doctor based on symptom causes/categories
  const recommendedDetails = React.useMemo(() => {
    if (!selectedSymptom) return null;

    let service: Service | undefined;
    let doctor: Doctor | undefined;

    if (selectedSymptom.category === 'ear') {
      service = SERVICES.find(s => s.id === 's-ear-1'); // general ear consult
      doctor = DOCTORS.find(d => d.id === 'doc-3') || DOCTORS[0]; // Dr Boyko (surdolog)
    } else if (selectedSymptom.category === 'nose') {
      service = SERVICES.find(s => s.id === 's-nose-1'); // videoendoscopy
      doctor = DOCTORS.find(d => d.id === 'doc-4') || DOCTORS[0]; // Dr Melnyk (allergist)
    } else if (selectedSymptom.category === 'throat') {
      service = SERVICES.find(s => s.id === 's-throat-1') || SERVICES.find(s => s.id === 's-throat-3');
      doctor = DOCTORS.find(d => d.id === 'doc-1') || DOCTORS[0]; // Dr Kovalenko (surgeon)
    } else {
      service = SERVICES.find(s => s.id === 's-surg-2'); // pediatric adenoids
      doctor = DOCTORS.find(d => d.id === 'doc-2') || DOCTORS[0]; // Dr Shevchenko (pediatric)
    }

    return { service, doctor };
  }, [selectedSymptom]);

  return (
    <section id="symptoms" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-sky-600 bg-sky-50 px-4 py-2 rounded-full">
            Інтерактивний помічник
          </span>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Перевірка симптомів (Самодіагностика)
          </h2>
          <p className="text-base sm:text-lg text-slate-500 leading-relaxed">
            Оберіть турбуючий симптом, щоб дізнатися про можливі причини та отримати перші медичні рекомендації.
          </p>
        </div>

        {/* Diagnostic Applet Layout */}
        <div className="bg-slate-50 border border-slate-100 rounded-3xl overflow-hidden shadow-xl grid grid-cols-1 lg:grid-cols-12">
          
          {/* Left Navigation: Symptom Selectors */}
          <div className="lg:col-span-5 border-r border-slate-200/60 p-6 md:p-8 space-y-6">
            <h3 className="font-sans font-bold text-slate-800 text-lg border-b border-slate-200/60 pb-3 flex items-center gap-2">
              <Icon name="Activity" className="text-sky-600" size={18} />
              <span>Крок 1: Оберіть область дискомфорту</span>
            </h3>

            {/* Category tabs */}
            <div className="grid grid-cols-2 gap-2">
              {categories.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => handleCategoryChange(cat.id)}
                    className={`flex items-center gap-2 px-3.5 py-3 rounded-xl font-bold text-xs text-left transition-all cursor-pointer ${
                      isActive
                        ? 'bg-sky-600 text-white shadow-md shadow-sky-100'
                        : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
                    }`}
                  >
                    <Icon name={cat.icon} size={14} />
                    <span className="truncate">{cat.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Symptoms list in current category */}
            <div className="space-y-2.5 pt-4">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Крок 2: Оберіть симптом</p>
              <div className="space-y-2 max-h-[250px] overflow-y-auto pr-1">
                {categorySymptoms.map((sym) => {
                  const isSelected = selectedSymptom?.id === sym.id;
                  return (
                    <button
                      key={sym.id}
                      onClick={() => setSelectedSymptom(sym)}
                      className={`w-full text-left px-4 py-3 rounded-xl border transition-all flex items-center justify-between text-xs sm:text-sm font-semibold cursor-pointer ${
                        isSelected
                          ? 'bg-sky-50 border-sky-300 text-sky-800'
                          : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-700'
                      }`}
                    >
                      <span>{sym.name}</span>
                      <Icon
                        name="ArrowRight"
                        size={14}
                        className={`transition-transform ${
                          isSelected ? 'text-sky-600 translate-x-0.5' : 'text-slate-300'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Area: Diagnosis & Recommendations */}
          <div className="lg:col-span-7 p-6 md:p-8 bg-white flex flex-col justify-between">
            <AnimatePresence mode="wait">
              {selectedSymptom ? (
                <motion.div
                  key={selectedSymptom.id}
                  initial={{ opacity: 0, x: 15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -15 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  {/* Symptom Title & Urgency Badge */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                    <h4 className="font-sans font-extrabold text-lg sm:text-xl text-slate-800">
                      {selectedSymptom.name}
                    </h4>
                    
                    {/* Urgency indicators */}
                    {selectedSymptom.urgency === 'high' ? (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold">
                        <Icon name="AlertTriangle" size={12} className="animate-bounce" />
                        Потрібно звернутись терміново!
                      </span>
                    ) : selectedSymptom.urgency === 'medium' ? (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold">
                        <Icon name="Clock" size={12} />
                        Плановий візит (протягом тижня)
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-xs font-bold">
                        <Icon name="Check" size={12} />
                        Консультативний візит
                      </span>
                    )}
                  </div>

                  {/* Description */}
                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Опис проблеми</p>
                    <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-100">
                      {selectedSymptom.description}
                    </p>
                  </div>

                  {/* Possible Causes */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2.5">
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Можливі причини</p>
                      <ul className="space-y-2">
                        {selectedSymptom.possibleCauses.map((cause) => (
                          <li key={cause} className="flex items-start gap-2 text-xs text-slate-600 leading-tight">
                            <span className="w-1.5 h-1.5 rounded-full bg-sky-500 shrink-0 mt-1.5" />
                            <span>{cause}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-2.5">
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Рекомендація лікаря</p>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        {selectedSymptom.recommendation}
                      </p>
                    </div>
                  </div>

                  {/* Recommendations with specialist suggest */}
                  {recommendedDetails && (
                    <div className="bg-gradient-to-r from-sky-50 to-indigo-50 border border-sky-100 rounded-2xl p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={recommendedDetails.doctor?.image}
                          alt={recommendedDetails.doctor?.name}
                          referrerPolicy="no-referrer"
                          className="w-12 h-12 rounded-full border-2 border-white object-cover shadow-sm shrink-0"
                        />
                        <div>
                          <p className="text-[10px] text-sky-700 font-bold uppercase tracking-wide">Рекомендований лікар</p>
                          <p className="text-xs font-bold text-slate-800 leading-tight">{recommendedDetails.doctor?.name}</p>
                          <p className="text-[10px] text-slate-500 leading-none mt-0.5">{recommendedDetails.doctor?.role}</p>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          if (recommendedDetails.service && recommendedDetails.doctor) {
                            onBookService(recommendedDetails.service.id, recommendedDetails.doctor.id);
                          }
                        }}
                        className="w-full md:w-auto bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-md shadow-sky-100 cursor-pointer flex items-center justify-center gap-1"
                      >
                        <Icon name="Calendar" size={14} />
                        Записатись до лікаря
                      </button>
                    </div>
                  )}

                </motion.div>
              ) : (
                <div className="text-center py-16 text-slate-400">
                  <Icon name="Activity" size={40} className="mx-auto text-slate-300" />
                  <p className="mt-2 text-sm">Оберіть симптом ліворуч, щоб отримати інформацію.</p>
                </div>
              )}
            </AnimatePresence>

            <div className="mt-6 pt-4 border-t border-slate-100 text-[10px] text-slate-400 flex items-start gap-1.5 leading-relaxed">
              <Icon name="AlertTriangle" size={12} className="text-amber-500 shrink-0 mt-0.5" />
              <span>
                Важливо: Результати самодіагностики мають виключно ознайомлювальний характер та не можуть замінити повноцінну консультацію лікаря. Не займайтеся самолікуванням!
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
