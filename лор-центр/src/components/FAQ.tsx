import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Icon } from './Icon';
import { FAQS } from '../data';

export const FAQ: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-4 mb-16">
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-sky-600 bg-sky-50 px-4 py-2 rounded-full">
            Часті запитання
          </span>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Відповіді на ваші запитання
          </h2>
          <p className="text-base text-slate-500 leading-relaxed max-w-2xl mx-auto">
            Зібрали тут відповіді на найпопулярніші запитання пацієнтів щодо методів лікування, знеболення та роботи нашого ЛОР-центру.
          </p>
        </div>

        {/* Accordions */}
        <div className="space-y-4">
          {FAQS.map((faq) => {
            const isExpanded = expandedId === faq.id;
            return (
              <div
                key={faq.id}
                className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                  isExpanded
                    ? 'border-sky-300 bg-sky-50/10 shadow-lg shadow-sky-100/50'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                {/* Question Row */}
                <button
                  onClick={() => toggleExpand(faq.id)}
                  className="w-full flex items-center justify-between p-5 text-left font-sans font-bold text-slate-800 text-sm sm:text-base gap-4 cursor-pointer focus:outline-none"
                >
                  <span className="flex-1 leading-snug hover:text-sky-600 transition-colors">{faq.question}</span>
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all shrink-0 ${
                      isExpanded ? 'bg-sky-600 text-white' : 'bg-slate-50 text-slate-400'
                    }`}
                  >
                    <Icon
                      name="ChevronDown"
                      size={16}
                      className={`transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`}
                    />
                  </div>
                </button>

                {/* Answer Box */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="p-5 pt-0 border-t border-slate-100 text-slate-600 text-xs sm:text-sm leading-relaxed space-y-2">
                        <p>{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Small CTA bottom */}
        <div className="mt-12 text-center bg-slate-50 border border-slate-100 p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h4 className="font-bold text-slate-800 text-sm">Не знайшли відповідь на своє запитання?</h4>
            <p className="text-xs text-slate-500 mt-1">Отримайте безкоштовну консультацію по телефону або задайте питання адміністратору.</p>
          </div>
          <a
            href="tel:+380443334455"
            className="w-full sm:w-auto bg-white hover:bg-slate-100 border text-slate-800 font-bold px-5 py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-all shadow-sm"
          >
            <Icon name="Phone" size={14} className="text-sky-600" />
            Зв’язатися з нами
          </a>
        </div>

      </div>
    </section>
  );
};
