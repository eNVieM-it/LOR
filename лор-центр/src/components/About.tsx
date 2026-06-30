import React from 'react';
import { motion } from 'motion/react';
import { Icon } from './Icon';

export const About: React.FC = () => {
  const benefits = [
    {
      icon: 'Eye',
      title: 'Цифрова Відеоендоскопія 4K',
      description: 'Жодних оглядів «наосліп». Пацієнт бачить стан ЛОР-органів на екрані монітора під час огляду разом із лікарем. Запис зберігається в електронній карті.'
    },
    {
      icon: 'Wind',
      title: 'Лікування без проколів (пункцій)',
      description: 'Гайморити та фронтити лікуємо за допомогою м’яких та безболісних катетерних методик та терапії «Зозуля», не вдаючись до хірургічного проколу пазух.'
    },
    {
      icon: 'Baby',
      title: 'Дружні до дітей (0+ років)',
      description: 'Наші кабінети обладнані дитячими зонами, а лікарі вміють заспокоїти малюка. Для огляду використовуються ультратонкі ендоскопи діаметром усього 2.7 мм.'
    },
    {
      icon: 'ShieldCheck',
      title: 'Доказова медицина та чесність',
      description: 'Не призначаємо «фуфломіцини», гомеопатію чи непотрібні аналізи. Працюємо виключно за європейськими та американськими клінічними протоколами.'
    },
    {
      icon: 'Snowflake',
      title: 'Кріолікування ЛОР-органів',
      description: 'Унікальний метод загартовування горла та носа рідким азотом. Знищує патогенні бактерії, знімає набряк та зміцнює місцевий імунітет без ліків.'
    },
    {
      icon: 'Zap',
      title: 'Лазерна ЛОР-хірургія',
      description: 'Операції та терапія проводяться за допомогою діодного лазера. Це забезпечує безкровність, швидку регенерацію тканин та відсутність рубців.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-sky-600 bg-sky-50 px-4 py-2 rounded-full">
            Чому обирають нас
          </span>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Золоті стандарти отоларингології в одному місці
          </h2>
          <p className="text-base sm:text-lg text-slate-500 leading-relaxed">
            Ми відмовилися від застарілих та болісних радянських методів лікування. У нашому центрі пацієнт отримує безпечну, безболісну допомогу європейського рівня.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, idx) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="bg-slate-50 border border-slate-100/80 rounded-2xl p-6 md:p-8 hover:bg-white hover:border-sky-200 hover:shadow-xl hover:shadow-sky-100/50 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-xl bg-sky-100/60 text-sky-600 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-gradient-to-tr group-hover:from-sky-500 group-hover:to-indigo-500 group-hover:text-white transition-all duration-300">
                <Icon name={benefit.icon} size={24} />
              </div>
              <h3 className="font-sans font-bold text-lg sm:text-xl text-slate-800 mb-3 group-hover:text-sky-700 transition-colors">
                {benefit.title}
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Diagnostic CTA / Equipment Showcase block */}
        <div className="mt-16 bg-gradient-to-tr from-sky-900 via-sky-950 to-indigo-950 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden shadow-2xl">
          {/* Background overlay */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-sky-500/10 blur-3xl -z-0 translate-x-1/3 -translate-y-1/3" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-4">
              <span className="text-[10px] sm:text-xs font-mono font-bold tracking-widest text-sky-300 uppercase">Сучасне оснащення</span>
              <h3 className="font-sans font-extrabold text-2xl sm:text-3xl tracking-tight">
                Обстеження проводиться на ЛОР-комбайнах Otopront (Німеччина)
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-3xl">
                Наші робочі місця лікарів повністю інтегровані з мікроскопами Zeiss та високочутливими ендоскопічними системами. Ми гарантуємо стерильність інструментів за міжнародним стандартом ДСТУ ISO.
              </p>
            </div>
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 text-center w-full max-w-sm">
                <span className="block text-3xl font-black text-sky-300">0%</span>
                <span className="block text-sm font-bold mt-1">Дискомфорту та страху</span>
                <p className="text-xs text-slate-300 mt-2">Використовуємо індивідуальні дитячі та дорослі ультратонкі насадки.</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
