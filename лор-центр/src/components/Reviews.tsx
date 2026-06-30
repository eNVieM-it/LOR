import React from 'react';
import { motion } from 'motion/react';
import { Icon } from './Icon';
import { REVIEWS } from '../data';

export const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-sky-600 bg-sky-50 px-4 py-2 rounded-full">
            Відгуки пацієнтів
          </span>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Що говорять про нас наші пацієнти
          </h2>
          <p className="text-base text-slate-500 leading-relaxed">
            Ми пишаємося тим, що тисячі сімей довіряють нам здоровʼя своїх дітей та власне самопочуття. Читайте чесні відгуки про нашу роботу.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {REVIEWS.map((rev, idx) => (
            <motion.div
              key={rev.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-slate-50 border border-slate-100/80 rounded-2xl p-6 md:p-8 flex flex-col justify-between relative hover:shadow-lg hover:bg-white hover:border-sky-100 transition-all duration-300"
            >
              <div className="space-y-4">
                {/* Review Header */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-sky-100 text-sky-700 font-extrabold text-sm flex items-center justify-center">
                      {rev.patientName.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-sans font-bold text-slate-800 text-sm sm:text-base">{rev.patientName}</h4>
                      <p className="text-[10px] text-slate-400 font-semibold font-mono">{rev.date}</p>
                    </div>
                  </div>
                  
                  {/* Star rating */}
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, starIdx) => (
                      <Icon
                        key={starIdx}
                        name="Star"
                        size={14}
                        className={
                          starIdx < rev.rating
                            ? 'fill-amber-400 stroke-amber-500'
                            : 'text-slate-200'
                        }
                      />
                    ))}
                  </div>
                </div>

                {/* Review text */}
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                  «{rev.text}»
                </p>
              </div>

              {/* Related Service Tag */}
              {rev.serviceName && (
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-1.5 text-xs">
                  <span className="text-slate-400 font-medium">Процедура:</span>
                  <span className="text-sky-700 font-bold bg-sky-50 px-2.5 py-1 rounded-lg border border-sky-100/50">
                    {rev.serviceName}
                  </span>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Outer summary info */}
        <div className="mt-16 text-center max-w-xl mx-auto space-y-4">
          <p className="text-slate-500 text-sm">
            Залишили свій відгук на Google Maps або в нашій соціальній мережі? Ми безмежно вдячні за ваші теплі слова та конструктивні зауваження!
          </p>
          <div className="flex justify-center gap-4">
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs font-bold text-slate-600 hover:text-sky-600 border border-slate-200 rounded-xl px-4 py-2 hover:bg-slate-50 transition-colors"
            >
              Читати на Google Maps
              <Icon name="ArrowRight" size={12} />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
