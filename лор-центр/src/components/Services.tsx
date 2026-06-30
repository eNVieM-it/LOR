import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Icon } from './Icon';
import { SERVICES } from '../data';
import { Service } from '../types';

interface ServicesProps {
  onSelectService: (service: Service) => void;
}

export const Services: React.FC<ServicesProps> = ({ onSelectService }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: 'all', label: 'Всі послуги', icon: 'Activity' },
    { id: 'ear', label: 'Вухо', icon: 'Ear' },
    { id: 'nose', label: 'Ніс', icon: 'Wind' },
    { id: 'throat', label: 'Горло', icon: 'Volume2' },
    { id: 'pediatric', label: 'Дитячий ЛОР', icon: 'Baby' },
    { id: 'surgery', label: 'Хірургія (ЛОР)', icon: 'Scissors' },
  ];

  // Filter and search services
  const filteredServices = useMemo(() => {
    return SERVICES.filter((service) => {
      const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory;
      const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        service.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="services" className="py-20 bg-slate-50 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <span className="text-xs sm:text-sm font-extrabold uppercase tracking-widest text-sky-600 bg-sky-50 px-4 py-2 rounded-full">
            Послуги та ціни
          </span>
          <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Професійні послуги нашої клініки
          </h2>
          <p className="text-base sm:text-lg text-slate-500 leading-relaxed">
            Повний спектр діагностики, терапевтичних процедур та хірургічних втручань. Прозорі та фіксовані ціни без прихованих платежів.
          </p>
        </div>

        {/* Search and Filters panel */}
        <div className="space-y-6 mb-10 max-w-4xl mx-auto">
          {/* Search Input */}
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
              <Icon name="Search" size={18} />
            </div>
            <input
              type="text"
              placeholder="Шукаєте конкретну послугу чи процедуру? (наприклад: 'Зозуля', 'аденоіди', 'пробка')..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-12 pr-4 py-4 rounded-2xl bg-white border border-slate-200 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-sm md:text-base shadow-sm transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <Icon name="X" size={16} />
              </button>
            )}
          </div>

          {/* Categories Tab Buttons (scrollable on mobile) */}
          <div className="flex items-center gap-2 overflow-x-auto pb-3 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none scroll-smooth">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`flex items-center gap-2 px-4 py-3 rounded-xl font-semibold text-xs sm:text-sm whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? 'bg-sky-600 text-white shadow-md shadow-sky-100/80 scale-[1.02]'
                      : 'bg-white text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-slate-200'
                  }`}
                >
                  <Icon name={cat.icon} size={16} />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Services Grid with Animations */}
        {filteredServices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredServices.map((service) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  key={service.id}
                  className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:border-sky-200 transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    {/* Header Row */}
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center">
                        <Icon name={service.iconName} size={20} />
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold font-mono">
                        <Icon name="Clock" size={12} />
                        <span>{service.duration}</span>
                      </div>
                    </div>

                    {/* Service Body */}
                    <div className="space-y-2">
                      <h3 className="font-sans font-bold text-slate-800 text-base sm:text-lg leading-snug hover:text-sky-600 transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-500 leading-relaxed line-clamp-3">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  {/* Pricing and Booking */}
                  <div className="mt-6 pt-4 border-t border-slate-50 flex items-center justify-between">
                    <div>
                      <span className="block text-[10px] text-slate-400 uppercase font-bold">Вартість</span>
                      <span className="text-xl font-black text-slate-800 font-mono">
                        {service.price} <span className="text-sm font-medium">грн</span>
                      </span>
                    </div>
                    
                    <button
                      onClick={() => onSelectService(service)}
                      className="bg-sky-50 hover:bg-sky-600 text-sky-700 hover:text-white px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 group"
                    >
                      Записатись
                      <Icon name="ArrowRight" size={12} className="group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-2xl border border-slate-200 shadow-inner max-w-2xl mx-auto space-y-4">
            <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 mx-auto">
              <Icon name="Search" size={30} />
            </div>
            <div className="space-y-1">
              <h3 className="font-bold text-slate-700 text-lg">Нічого не знайдено</h3>
              <p className="text-slate-400 text-sm max-w-sm mx-auto">
                За вашим запитом «{searchQuery}» не знайдено жодної послуги. Спробуйте змінити ключові слова або виберіть категорію.
              </p>
            </div>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
              }}
              className="text-xs font-bold text-sky-600 hover:text-sky-700 border border-sky-100 rounded-lg px-4 py-2 hover:bg-sky-50 transition-colors"
            >
              Скинути фільтри
            </button>
          </div>
        )}

        {/* Small informational notice */}
        <div className="mt-12 text-center text-slate-400 text-xs leading-relaxed max-w-2xl mx-auto flex items-start gap-2 justify-center bg-white border border-slate-100 p-4 rounded-xl">
          <Icon name="Shield" className="text-sky-500 shrink-0 mt-0.5" size={14} />
          <span>
            * У вартість консультації входить повний ендоскопічний огляд та призначення схеми лікування. Повторні прийоми проводяться зі знижкою 15%.
          </span>
        </div>

      </div>
    </section>
  );
};
