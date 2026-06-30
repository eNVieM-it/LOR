import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Icon } from './Icon';
import { SERVICES, DOCTORS, AVAILABLE_TIME_SLOTS, CLINIC_INFO } from '../data';
import { Service, Doctor, Appointment } from '../types';

interface BookingFormProps {
  initialServiceId?: string;
  initialDoctorId?: string;
  onClose?: () => void;
}

export const BookingForm: React.FC<BookingFormProps> = ({
  initialServiceId = '',
  initialDoctorId = '',
  onClose,
}) => {
  // Booking states
  const [selectedServiceId, setSelectedServiceId] = useState<string>(initialServiceId);
  const [selectedDoctorId, setSelectedDoctorId] = useState<string>(initialDoctorId);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [patientName, setPatientName] = useState<string>('');
  const [patientPhone, setPatientPhone] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [formError, setFormError] = useState<string>('');

  // Confirmation state
  const [confirmedBooking, setConfirmedBooking] = useState<Appointment | null>(null);
  const [activeBookings, setActiveBookings] = useState<Appointment[]>([]);

  // Load existing bookings from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('lor_center_appointments');
    if (saved) {
      try {
        setActiveBookings(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Sync initial values
  useEffect(() => {
    if (initialServiceId) setSelectedServiceId(initialServiceId);
    if (initialDoctorId) setSelectedDoctorId(initialDoctorId);
  }, [initialServiceId, initialDoctorId]);

  // Clear error on input changes
  useEffect(() => {
    setFormError('');
  }, [selectedServiceId, selectedDoctorId, selectedDate, selectedTime, patientName, patientPhone]);

  const selectedService = SERVICES.find((s) => s.id === selectedServiceId);
  const selectedDoctor = DOCTORS.find((d) => d.id === selectedDoctorId);

  // Simple min date is today
  const getTodayDateString = () => {
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, '0');
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const yyyy = today.getFullYear();
    return `${yyyy}-${mm}-${dd}`;
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedServiceId || !selectedDoctorId || !selectedDate || !selectedTime || !patientName || !patientPhone) {
      setFormError('Будь ласка, заповніть всі обовʼязкові поля!');
      return;
    }

    setFormError('');
    const newAppointment: Appointment = {
      id: `LOR-${Math.floor(100000 + Math.random() * 900000)}`,
      patientName,
      phone: patientPhone,
      doctorId: selectedDoctorId,
      serviceId: selectedServiceId,
      date: selectedDate,
      time: selectedTime,
      notes,
      createdAt: new Date().toISOString(),
    };

    const updatedBookings = [newAppointment, ...activeBookings];
    setActiveBookings(updatedBookings);
    localStorage.setItem('lor_center_appointments', JSON.stringify(updatedBookings));

    setConfirmedBooking(newAppointment);
  };

  const handleDeleteBooking = (id: string) => {
    const updated = activeBookings.filter((b) => b.id !== id);
    setActiveBookings(updated);
    localStorage.setItem('lor_center_appointments', JSON.stringify(updated));
  };

  const handleResetForm = () => {
    setSelectedServiceId('');
    setSelectedDoctorId('');
    setSelectedDate('');
    setSelectedTime('');
    setPatientName('');
    setPatientPhone('');
    setNotes('');
    setFormError('');
    setConfirmedBooking(null);
  };

  return (
    <div className="bg-white border border-slate-100 rounded-3xl shadow-2xl overflow-hidden p-6 md:p-8">
      
      {/* Tab/Selector Section Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
        <div>
          <h3 className="font-sans font-extrabold text-lg sm:text-xl text-slate-800 flex items-center gap-2">
            <Icon name="Calendar" className="text-sky-600 animate-bounce" size={20} />
            <span>Онлайн-запис на прийом</span>
          </h3>
          <p className="text-xs text-slate-400 mt-1">Оберіть послугу, лікаря та зручний для вас час</p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-500 flex items-center justify-center cursor-pointer transition-colors border border-slate-100"
          >
            <Icon name="X" size={14} />
          </button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {confirmedBooking ? (
          /* Confirmation Ticket state */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="space-y-6"
            key="confirmed"
          >
            <div className="text-center space-y-2">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-md">
                <Icon name="Check" size={32} className="stroke-[3]" />
              </div>
              <h4 className="font-sans font-black text-xl text-slate-800">Запис підтверджено успішно!</h4>
              <p className="text-slate-400 text-xs">Дякуємо! Наш адміністратор зв’яжеться з вами найближчим часом для підтвердження детальних деталей.</p>
            </div>

            {/* Electronic Clinical Ticket layout */}
            <div className="border border-sky-100 bg-sky-50/20 rounded-2xl overflow-hidden relative">
              {/* Receipt Circles on margins */}
              <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white border-r border-sky-100" />
              <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white border-l border-sky-100" />

              {/* Ticket details */}
              <div className="p-5 space-y-4 border-b border-dashed border-sky-200">
                <div className="flex items-center justify-between text-xs font-mono font-bold text-sky-700">
                  <span>ЕЛЕКТРОННИЙ ТАЛОН</span>
                  <span>КОД: {confirmedBooking.id}</span>
                </div>

                <div className="space-y-3 pt-2 text-sm">
                  <div className="flex items-start gap-2.5">
                    <Icon name="User" className="text-slate-400 shrink-0 mt-0.5" size={16} />
                    <div>
                      <p className="text-[10px] text-slate-400 font-bold uppercase leading-none">Пацієнт</p>
                      <p className="font-bold text-slate-800 mt-1">{confirmedBooking.patientName}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Icon name="Stethoscope" className="text-slate-400 shrink-0 mt-0.5" size={16} />
                    <div>
                      <p className="text-[10px] text-slate-400 font-bold uppercase leading-none">Лікар</p>
                      <p className="font-bold text-slate-800 mt-1">
                        {DOCTORS.find((d) => d.id === confirmedBooking.doctorId)?.name || 'Черговий отоларинголог'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5">
                    <Icon name="Activity" className="text-slate-400 shrink-0 mt-0.5" size={16} />
                    <div>
                      <p className="text-[10px] text-slate-400 font-bold uppercase leading-none">Послуга</p>
                      <p className="font-bold text-slate-800 mt-1">
                        {SERVICES.find((s) => s.id === confirmedBooking.serviceId)?.title || 'Первинна консультація'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Date and Address panel */}
              <div className="p-5 bg-sky-50/50 grid grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="flex items-start gap-2">
                  <Icon name="Calendar" className="text-sky-600 shrink-0 mt-0.5" size={16} />
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Дата та Час</p>
                    <p className="font-bold text-slate-800 mt-1 font-mono">{confirmedBooking.date}</p>
                    <p className="font-bold text-sky-600 font-mono">{confirmedBooking.time}</p>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <Icon name="MapPin" className="text-sky-600 shrink-0 mt-0.5" size={16} />
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">Адреса клініки</p>
                    <p className="font-semibold text-slate-700 mt-1 leading-snug">{CLINIC_INFO.address}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleResetForm}
                className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 py-3 rounded-2xl text-center font-bold text-sm transition-all cursor-pointer"
              >
                Новий запис
              </button>
              {onClose && (
                <button
                  onClick={onClose}
                  className="w-full bg-sky-600 hover:bg-sky-700 text-white py-3 rounded-2xl text-center font-bold text-sm transition-all shadow-md cursor-pointer"
                >
                  Закрити вікно
                </button>
              )}
            </div>
          </motion.div>
        ) : (
          /* Main Form state */
          <form onSubmit={handleBookingSubmit} className="space-y-5" key="form">
            
            {formError && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3.5 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-xs sm:text-sm font-semibold flex items-center gap-2"
              >
                <Icon name="AlertTriangle" size={16} className="text-rose-600 shrink-0" />
                <span>{formError}</span>
              </motion.div>
            )}

            {/* Service select */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wide">1. Оберіть ЛОР-послугу *</label>
              <div className="relative">
                <select
                  value={selectedServiceId}
                  onChange={(e) => setSelectedServiceId(e.target.value)}
                  required
                  className="block w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 shadow-sm"
                >
                  <option value="">-- Оберіть послугу із переліку --</option>
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.title} ({s.price} грн)
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Doctor select */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wide">2. Оберіть лікаря-спеціаліста *</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {DOCTORS.map((doc) => {
                  const isSelected = selectedDoctorId === doc.id;
                  return (
                    <button
                      type="button"
                      key={doc.id}
                      onClick={() => setSelectedDoctorId(doc.id)}
                      className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-sky-50 border-sky-400 ring-2 ring-sky-100'
                          : 'bg-white border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <img
                        src={doc.image}
                        alt={doc.name}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-full object-cover border border-white shrink-0 shadow-sm"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-slate-800 truncate">{doc.name}</p>
                        <p className="text-[10px] text-sky-600 font-semibold truncate mt-0.5">{doc.role}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Date and Time selectors */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wide">3. Оберіть дату візиту *</label>
                <input
                  type="date"
                  value={selectedDate}
                  min={getTodayDateString()}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  required
                  className="block w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 font-mono shadow-sm"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wide">4. Оберіть зручний час *</label>
                <div className="relative">
                  <select
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    required
                    className="block w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 shadow-sm font-mono"
                  >
                    <option value="">-- Оберіть час --</option>
                    {AVAILABLE_TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Patient Name and Phone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-slate-100 pt-4">
              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wide">Ваше ПІБ *</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    placeholder="Шевченко Ольга Іванівна"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    className="block w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 shadow-sm"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wide">Номер телефону *</label>
                <input
                  type="tel"
                  required
                  placeholder="+380 (97) 123-45-67"
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  className="block w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 font-mono shadow-sm"
                />
              </div>
            </div>

            {/* Notes */}
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wide">Коментар до запису / Симптоми (необов’язково)</label>
              <textarea
                placeholder="Опишіть коротко скарги, наприклад: 'заклало вухо після купання', 'дитина хропить вночі'..."
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="block w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500 shadow-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-700 hover:to-indigo-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-sky-200 hover:shadow-xl transition-all duration-300 text-center text-sm sm:text-base cursor-pointer transform hover:-translate-y-0.5"
            >
              Підтвердити запис та отримати талон
            </button>
          </form>
        )}
      </AnimatePresence>

      {/* Active Appointments Dashboard Widget (if any) */}
      {activeBookings.length > 0 && !confirmedBooking && (
        <div className="mt-8 pt-6 border-t border-slate-200">
          <p className="text-xs font-extrabold text-slate-400 uppercase tracking-wider mb-3">Ваші поточні записи у клініці</p>
          <div className="space-y-2 max-h-[150px] overflow-y-auto pr-1">
            {activeBookings.map((b) => (
              <div key={b.id} className="bg-slate-50 border border-slate-100 rounded-xl p-3 flex items-center justify-between text-xs gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-sky-700 bg-sky-100/60 px-1.5 py-0.5 rounded text-[10px]">{b.id}</span>
                    <span className="font-semibold text-slate-700 font-mono">{b.date} о {b.time}</span>
                  </div>
                  <p className="font-bold text-slate-800 truncate mt-1">
                    {SERVICES.find((s) => s.id === b.serviceId)?.title || 'Прийом'}
                  </p>
                </div>
                <button
                  onClick={() => handleDeleteBooking(b.id)}
                  className="text-slate-400 hover:text-rose-500 p-1.5 rounded-lg hover:bg-rose-50 transition-colors shrink-0 cursor-pointer"
                  title="Скасувати запис"
                >
                  <Icon name="X" size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
