import {useEffect, useState, type FormEvent} from 'react';
import {Check, Phone, X} from 'lucide-react';
import {CLINIC_INFO, TREATMENTS} from '../data/clinicData';

interface BookingModalProps {
  isOpen: boolean;
  initialTreatment?: string;
  onClose: () => void;
}

const MODAL_SLOTS = [
  '4:00 PM – 5:30 PM',
  '5:30 PM – 7:00 PM',
  '7:00 PM – 8:30 PM',
  '8:30 PM – 10:00 PM',
];

export function BookingModal({isOpen, initialTreatment, onClose}: BookingModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [treatment, setTreatment] = useState(TREATMENTS[0].name);
  const [day, setDay] = useState('This Week (Mon–Sat)');
  const [slot, setSlot] = useState(MODAL_SLOTS[1]);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialTreatment) {
      setTreatment(initialTreatment);
    }
    setError('');
    setSubmitted(false);
  }, [initialTreatment, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const digits = phone.replace(/[\s\-+()]/g, '');
    if (name.trim().length < 2) {
      setError('Please enter the patient name.');
      return;
    }
    if (digits.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#071830]/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <p className="text-xs font-semibold text-[#0F52BA]">
              Congress Nagar · Dr. Munje Marg, Dhantoli
            </p>
            <h3
              id="booking-modal-title"
              className="text-xl sm:text-2xl font-semibold text-[#0B1F3A] mt-1"
            >
              Book an Evening Visit
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="w-9 h-9 rounded-lg text-slate-500 hover:text-[#0B1F3A] hover:bg-slate-100 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="pt-6 space-y-5">
            <div className="w-11 h-11 rounded-full bg-[#EAF2FD] text-[#0F52BA] flex items-center justify-center">
              <Check className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-lg font-semibold text-[#0B1F3A]">
                Appointment Details Prepared
              </h4>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                We have noted <span className="font-semibold text-[#0B1F3A]">{name}</span> for{' '}
                <span className="font-semibold text-[#0B1F3A]">{treatment}</span> ({day}, {slot}).
                To finalize your slot immediately with our clinic desk, call{' '}
                <span className="font-semibold text-[#0B1F3A] tabular-nums">
                  {CLINIC_INFO.phoneDisplay}
                </span>
                .
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0F52BA] hover:bg-[#0B3E91] text-white text-sm font-semibold rounded-xl transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span className="tabular-nums">Call {CLINIC_INFO.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-[#0B1F3A] cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="pt-5 space-y-4">
            {error && (
              <div
                role="alert"
                className="text-sm text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-4 py-2.5"
              >
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="modal-name"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Patient Name
                </label>
                <input
                  id="modal-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl text-[#0B1F3A] focus:outline-none focus:border-[#0F52BA] focus:ring-2 focus:ring-[#0F52BA]/15"
                />
              </div>
              <div>
                <label
                  htmlFor="modal-phone"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Mobile Number
                </label>
                <input
                  id="modal-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="086910 07000"
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl text-[#0B1F3A] tabular-nums focus:outline-none focus:border-[#0F52BA] focus:ring-2 focus:ring-[#0F52BA]/15"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="modal-treatment"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Treatment / Concern
                </label>
                <input
                  id="modal-treatment"
                  type="text"
                  value={treatment}
                  onChange={(e) => setTreatment(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl text-[#0B1F3A] focus:outline-none focus:border-[#0F52BA] focus:ring-2 focus:ring-[#0F52BA]/15"
                />
              </div>
              <div>
                <label
                  htmlFor="modal-day"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Preferred Day
                </label>
                <select
                  id="modal-day"
                  value={day}
                  onChange={(e) => setDay(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl text-[#0B1F3A] focus:outline-none focus:border-[#0F52BA] focus:ring-2 focus:ring-[#0F52BA]/15"
                >
                  <option>Today (Mon–Sat)</option>
                  <option>Tomorrow (Mon–Sat)</option>
                  <option>This Week (Mon–Sat)</option>
                  <option>Saturday Evening</option>
                </select>
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-700 mb-2">
                Evening Hours (Mon–Sat, 4:00 PM – 10:00 PM)
              </span>
              <div className="grid grid-cols-2 gap-2">
                {MODAL_SLOTS.map((timeWindow) => (
                  <button
                    key={timeWindow}
                    type="button"
                    onClick={() => setSlot(timeWindow)}
                    className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer tabular-nums ${
                      slot === timeWindow
                        ? 'bg-[#0F52BA] text-white border-[#0F52BA]'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {timeWindow}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <a
                href={CLINIC_INFO.phoneHref}
                className="text-xs font-medium text-slate-600 hover:text-[#0F52BA] tabular-nums"
              >
                Or call directly: {CLINIC_INFO.phoneDisplay}
              </a>
              <button
                type="submit"
                className="px-5 py-2.5 bg-[#0F52BA] hover:bg-[#0B3E91] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
              >
                Request Slot
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
