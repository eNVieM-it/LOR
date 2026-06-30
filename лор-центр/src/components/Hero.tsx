import React from 'react';
import { motion } from 'motion/react';
import { Icon } from './Icon';
import { CLINIC_INFO } from '../data';

interface HeroProps {
  onOpenBooking: () => void;
  onExploreServices: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking, onExploreServices }) => {
  return (
    <section className="relative min-h-screen pt-28 pb-16 md:pt-36 md:pb-24 flex items-center overflow-hidden bg-slate-50">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-sky-200/30 blur-3xl -z-10 translate-x-1/4 -translate-y-1/4" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-indigo-200/20 blur-3xl -z-10 -translate-x-1/4 translate-y-1/4" />

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e0f2fe_1px,transparent_1px),linear-gradient(to_bottom,#e0f2fe_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30 -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Text Area */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-sky-50 border border-sky-100/80 text-sky-700 text-xs sm:text-sm font-semibold tracking-wide"
            >
              <span className="w-2 h-2 rounded-full bg-sky-500 animate-pulse" />
              <span>Сучасна клініка доказової отоларингології</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-sans font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-slate-900 tracking-tight leading-tight"
            >
              Вільне дихання та <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-indigo-600">чистий слух</span> для дорослих та дітей
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg md:text-xl text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
            >
              Професійна діагностика під контролем 4K відеоендоскопа, лазерне та кріолікування без болю та госпіталізації. Повертаємо комфорт життя за 1 візит.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4"
            >
              <button
                onClick={onOpenBooking}
                className="w-full sm:w-auto bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-700 hover:to-indigo-700 text-white text-base font-bold px-8 py-4 rounded-2xl shadow-lg shadow-sky-200 hover:shadow-xl hover:shadow-sky-300 transition-all cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0"
              >
                Записатись на прийом
              </button>
              
              <button
                onClick={onExploreServices}
                className="w-full sm:w-auto bg-white hover:bg-slate-50 text-slate-800 border-2 border-slate-200 text-base font-bold px-8 py-4 rounded-2xl transition-all cursor-pointer flex items-center justify-center gap-2 group hover:border-sky-300"
              >
                Наші послуги
                <Icon name="ArrowRight" size={18} className="text-slate-400 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>

            {/* Small trust triggers */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-3 gap-3 pt-6 border-t border-slate-200/60 max-w-md mx-auto lg:mx-0"
            >
              <div className="flex items-center gap-2">
                <Icon name="Check" className="text-emerald-500 shrink-0" size={16} />
                <span className="text-xs font-semibold text-slate-600">Ендоскопія 4K</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="Check" className="text-emerald-500 shrink-0" size={16} />
                <span className="text-xs font-semibold text-slate-600">Без проколів</span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="Check" className="text-emerald-500 shrink-0" size={16} />
                <span className="text-xs font-semibold text-slate-600">Для дітей 0+</span>
              </div>
            </motion.div>
          </div>

          {/* Hero Visual Area */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative mx-auto max-w-md lg:max-w-none"
            >
              {/* Outer soft shadow background */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-sky-400 to-indigo-400 opacity-20 blur-xl" />

              {/* Main Vector Card with rich graphic content */}
              <div className="relative bg-white border border-slate-100 rounded-3xl shadow-2xl overflow-hidden p-6 md:p-8">
                {/* Simulated Device Head */}
                <div className="flex items-center justify-between pb-6 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center text-sky-600">
                      <Icon name="Stethoscope" size={20} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800 text-sm md:text-base">Черговий лікар</h3>
                      <p className="text-xs text-emerald-500 font-semibold flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                        Зараз у клініці
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-400">Гаряча лінія</p>
                    <p className="font-bold text-slate-800 text-sm font-mono">{CLINIC_INFO.phonePrimary}</p>
                  </div>
                </div>

                {/* Medical graphic / Info rows */}
                <div className="py-6 space-y-4">
                  <div className="bg-sky-50/50 rounded-2xl p-4 border border-sky-100/40 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-sky-100 text-sky-600 flex items-center justify-center shrink-0">
                      <Icon name="ShieldCheck" size={16} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm">Безпечна дитяча медицина</h4>
                      <p className="text-xs text-slate-500 mt-0.5">Лікування аденоїдів та отитів без психологічної травми та болю.</p>
                    </div>
                  </div>

                  <div className="bg-indigo-50/50 rounded-2xl p-4 border border-indigo-100/40 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
                      <Icon name="Award" size={16} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm">Німецьке ЛОР-обладнання</h4>
                      <p className="text-xs text-slate-500 mt-0.5">Точна цифрова діагностика за методиками доказової європейської медицини.</p>
                    </div>
                  </div>
                </div>

                {/* Quick Reservation Simulator Widget */}
                <div className="bg-gradient-to-r from-sky-900 to-indigo-950 rounded-2xl p-4 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-sky-200 uppercase font-bold tracking-widest font-mono">Швидкий запис</span>
                      <p className="text-sm font-bold mt-0.5">Бажаєте проконсультуватися?</p>
                    </div>
                    <button
                      onClick={onOpenBooking}
                      className="bg-white hover:bg-sky-50 text-sky-900 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                    >
                      Оформити
                    </button>
                  </div>
                </div>
              </div>

              {/* Floating review card */}
              <div className="absolute -bottom-6 -left-6 bg-white border border-slate-100 rounded-2xl p-4 shadow-xl hidden md:flex items-center gap-3 max-w-xs">
                <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center text-amber-500 shrink-0">
                  <Icon name="Star" size={20} className="fill-amber-400 stroke-amber-500" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800">Рейтинг клініки 4.9/5.0</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">на основі 1,200+ відгуків пацієнтів</p>
                </div>
              </div>

              {/* Floating tech badge */}
              <div className="absolute -top-6 -right-6 bg-white border border-slate-100 rounded-2xl px-4 py-3 shadow-xl hidden md:flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs font-bold text-slate-800">Прийом за записом</span>
              </div>
            </motion.div>
          </div>

        </div>

        {/* Counters / Stats Section */}
        <div className="mt-16 sm:mt-24 grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 max-w-6xl mx-auto border-t border-slate-200 pt-10">
          <div className="text-center sm:text-left space-y-1">
            <span className="block font-sans font-black text-3xl sm:text-4xl lg:text-5xl text-slate-800">
              15+ <span className="text-sky-600 text-2xl sm:text-3xl font-bold">років</span>
            </span>
            <span className="block text-xs sm:text-sm font-medium text-slate-500 uppercase tracking-wide">
              Досвіду лікарів
            </span>
          </div>
          <div className="text-center sm:text-left space-y-1">
            <span className="block font-sans font-black text-3xl sm:text-4xl lg:text-5xl text-slate-800">
              15,000+
            </span>
            <span className="block text-xs sm:text-sm font-medium text-slate-500 uppercase tracking-wide">
              Успішних пацієнтів
            </span>
          </div>
          <div className="text-center sm:text-left space-y-1">
            <span className="block font-sans font-black text-3xl sm:text-4xl lg:text-5xl text-slate-800">
              100%
            </span>
            <span className="block text-xs sm:text-sm font-medium text-slate-500 uppercase tracking-wide">
              Безпечний наркоз
            </span>
          </div>
          <div className="text-center sm:text-left space-y-1">
            <span className="block font-sans font-black text-3xl sm:text-4xl lg:text-5xl text-slate-800">
              4.9 <span className="text-amber-500 text-xl sm:text-2xl font-bold">★</span>
            </span>
            <span className="block text-xs sm:text-sm font-medium text-slate-500 uppercase tracking-wide">
              Оцінка на Google Maps
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};
