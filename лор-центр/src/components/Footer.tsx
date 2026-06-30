import React from 'react';
import { Icon } from './Icon';
import { CLINIC_INFO } from '../data';

export const Footer: React.FC = () => {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper Layout grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12 border-b border-slate-800">
          
          {/* Brand & Tagline */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2" onClick={handleScrollToTop}>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-500 flex items-center justify-center text-white shadow-lg cursor-pointer">
                <Icon name="Activity" size={22} className="stroke-[2.5]" />
              </div>
              <div>
                <span className="font-sans font-extrabold text-xl tracking-tight text-white cursor-pointer">
                  ЛОР<span className="text-sky-400 font-medium">Центр</span>
                </span>
                <span className="block text-[9px] font-mono tracking-wider uppercase text-sky-300/60 font-semibold leading-none mt-0.5">
                  Здорове Дихання
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              Сучасна клініка доказової отоларингології для всієї родини. Даруємо можливість дихати вільно та чути чітко щодня.
            </p>

            <div className="space-y-1">
              <p className="text-xs text-slate-400">Ліцензія МОЗ України:</p>
              <p className="text-[10px] font-mono text-slate-500">Серія АЕ № 674239 від 14.12.2015 р.</p>
            </div>
          </div>

          {/* Quick Contact Info */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider">Контакти клініки</h4>
            
            <ul className="space-y-3.5 text-xs sm:text-sm">
              <li className="flex items-start gap-3">
                <Icon name="MapPin" className="text-sky-400 shrink-0 mt-0.5" size={16} />
                <span className="text-slate-300 leading-tight">
                  {CLINIC_INFO.address}
                </span>
              </li>

              <li className="flex items-start gap-3">
                <Icon name="Phone" className="text-sky-400 shrink-0 mt-0.5" size={16} />
                <div className="space-y-1 font-mono">
                  <a href={`tel:${CLINIC_INFO.phonePrimary.replace(/[^0-9+]/g, '')}`} className="block text-slate-200 hover:text-white font-bold transition-colors">
                    {CLINIC_INFO.phonePrimary}
                  </a>
                  <a href={`tel:${CLINIC_INFO.phoneSecondary.replace(/[^0-9+]/g, '')}`} className="block text-slate-400 hover:text-white transition-colors">
                    {CLINIC_INFO.phoneSecondary}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Icon name="Mail" className="text-sky-400 shrink-0 mt-0.5" size={16} />
                <a href={`mailto:${CLINIC_INFO.email}`} className="text-slate-300 hover:text-white transition-colors">
                  {CLINIC_INFO.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Working Hours & Map representation */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider">Режим роботи</h4>
            
            <div className="bg-slate-950/40 border border-slate-800 p-4 rounded-xl space-y-2 text-xs sm:text-sm">
              <div className="flex justify-between border-b border-slate-800/60 pb-1.5">
                <span className="text-slate-400">Понеділок – П'ятниця</span>
                <span className="font-bold text-slate-200">{CLINIC_INFO.workingHours.weekdays.replace('Пн-Пт: ', '')}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800/60 pb-1.5">
                <span className="text-slate-400">Субота</span>
                <span className="font-bold text-slate-200">{CLINIC_INFO.workingHours.saturday.replace('Сб: ', '')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Неділя</span>
                <span className="font-bold text-slate-200">{CLINIC_INFO.workingHours.sunday.replace('Нд: ', '')}</span>
              </div>
            </div>

            {/* Quick map help directions block */}
            <div className="p-3 bg-sky-950/20 border border-sky-900/40 rounded-xl text-xs flex items-center gap-2">
              <Icon name="Shield" className="text-sky-400 shrink-0" size={14} />
              <span>Поруч є безкоштовна парковка для клієнтів. Станція метро «Університет» в 5 хвилинах пішки.</span>
            </div>
          </div>

        </div>

        {/* Self-Treatment Health Warning Banner (Legally Mandated in Ukraine) */}
        <div className="py-6 border-b border-slate-800 text-center">
          <p className="text-slate-400 text-xs sm:text-sm font-bold tracking-widest uppercase border-2 border-dashed border-slate-800 py-3 px-4 rounded-xl bg-slate-950/10">
            САМОЛІКУВАННЯ МОЖЕ БУТИ ШКІДЛИВИМ ДЛЯ ВАШОГО ЗДОРОВ’Я
          </p>
        </div>

        {/* Lower row: copyrights and back to top */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {CLINIC_INFO.name}. Всі права захищені.</p>
          
          <div className="flex items-center gap-4">
            <button
              onClick={handleScrollToTop}
              className="hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
            >
              <span>Вгору</span>
              <Icon name="ChevronUp" size={14} />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
