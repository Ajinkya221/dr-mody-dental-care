import {useState, type FormEvent} from 'react';
import {
  ArrowRight,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Info,
  MapPin,
  Phone,
} from 'lucide-react';
import {CLINIC_IMAGES, CLINIC_INFO, TREATMENTS} from '../data/clinicData';
import {ClinicImage} from './ClinicImage';

interface VisitAndFooterSectionProps {
  onOpenBooking: (treatment?: string) => void;
}

const EVENING_SLOTS = [
  '4:00 PM – 5:30 PM',
  '5:30 PM – 7:00 PM',
  '7:00 PM – 8:30 PM',
  '8:30 PM – 10:00 PM',
];

export function VisitAndFooterSection({onOpenBooking}: VisitAndFooterSectionProps) {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [treatment, setTreatment] = useState(TREATMENTS[0].name);
  const [slot, setSlot] = useState(EVENING_SLOTS[1]);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(CLINIC_INFO.fullAddress);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleQuickSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedPhone = phone.replace(/[\s\-+()]/g, '');
    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (cleanedPhone.length < 10) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <>
      {/* Visit & Contact Hub */}
      <section id="visit" className="py-14 sm:py-20 bg-[#F8FAFC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left: Clinic Address, Hours, Landmark Clarity */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
              <div className="space-y-6">
                <div>
                  <p className="text-sm font-medium text-[#0F52BA] mb-2">Visit the Clinic</p>
                  <h2 className="text-3xl font-semibold tracking-tight text-[#0B1F3A]">
                    Congress Nagar &amp;{' '}
                    <span className="font-serif italic font-normal text-[#0F52BA]">
                      Dhantoli, Nagpur
                    </span>
                  </h2>
                </div>

                <div className="space-y-5 divide-y divide-slate-200">
                  <div className="pt-1 flex items-start gap-3.5">
                    <MapPin className="w-5 h-5 text-[#0F52BA] shrink-0 mt-0.5" />
                    <div className="space-y-2">
                      <div className="text-xs font-medium text-slate-500">Clinic Address</div>
                      <p className="text-sm sm:text-base font-medium text-[#0B1F3A] leading-relaxed">
                        {CLINIC_INFO.addressLine1}
                        <br />
                        {CLINIC_INFO.addressLine2}
                      </p>
                      <div className="flex flex-wrap items-center gap-3 pt-1">
                        <a
                          href={CLINIC_INFO.mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0F52BA] hover:text-[#0B3E91] transition-colors"
                        >
                          <span>Open in Google Maps</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>
                        <button
                          type="button"
                          onClick={handleCopyAddress}
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-600 hover:text-[#0B1F3A] transition-colors cursor-pointer"
                        >
                          {copied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-700" />
                              <span className="text-emerald-700">Address copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy address</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="pt-5 flex items-start gap-3.5">
                    <Clock className="w-5 h-5 text-[#0F52BA] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-medium text-slate-500">Evening Timings</div>
                      <p className="text-sm sm:text-base font-semibold text-[#0B1F3A] mt-0.5 tabular-nums">
                        Monday – Saturday · 4:00 PM – 10:00 PM
                      </p>
                      <p className="text-xs sm:text-sm text-slate-500 mt-1">
                        Closed on Sundays · Restroom available · LGBTQ+ friendly
                      </p>
                    </div>
                  </div>

                  <div className="pt-5 flex items-start gap-3.5">
                    <Phone className="w-5 h-5 text-[#0F52BA] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-medium text-slate-500">Direct Clinic Line</div>
                      <a
                        href={CLINIC_INFO.phoneHref}
                        className="text-lg font-semibold text-[#0B1F3A] hover:text-[#0F52BA] transition-colors tabular-nums inline-block mt-0.5"
                      >
                        {CLINIC_INFO.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Helpful Congress Nagar vs Wardhaman Nagar clarity notice */}
              <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-4 flex items-start gap-3">
                <Info className="w-4 h-4 text-[#0F52BA] shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  <span className="font-semibold text-[#0B1F3A]">Location Note:</span> This is
                  Dr. Dhawal Mody’s Congress Nagar / Dr. Munje Marg clinic in Dhantoli (5.0★).
                  Please confirm the Dhantoli address if comparing similarly named clinics in
                  Wardhaman Nagar or Gandhibagh.
                </p>
              </div>
            </div>

            {/* Right: Validated Evening Appointment Request Card */}
            <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              {submitted ? (
                <div className="h-full flex flex-col justify-center items-start space-y-5 py-6">
                  <div className="w-11 h-11 rounded-full bg-[#EAF2FD] text-[#0F52BA] flex items-center justify-center">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-[#0B1F3A]">
                      Evening Visit Request Ready
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                      Thank you, <span className="font-semibold text-[#0B1F3A]">{name}</span>.
                      Your preferred request for{' '}
                      <span className="font-semibold text-[#0B1F3A]">{treatment}</span> ({slot})
                      has been prepared. Please tap below to confirm directly with the reception
                      desk at Subhedar Apartment.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={CLINIC_INFO.phoneHref}
                      className="inline-flex items-center gap-2 px-5 py-3 bg-[#0F52BA] hover:bg-[#0B3E91] text-white text-sm font-semibold rounded-xl transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                      <span className="tabular-nums">Call {CLINIC_INFO.phoneDisplay}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setPhone('');
                      }}
                      className="px-4 py-3 text-sm font-medium text-slate-600 hover:text-[#0B1F3A] transition-colors cursor-pointer"
                    >
                      Submit another request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleQuickSubmit} noValidate className="space-y-5">
                  <div>
                    <p className="text-sm font-medium text-[#0F52BA] mb-1">
                      Appointment Request
                    </p>
                    <h3 className="text-2xl font-semibold text-[#0B1F3A] tracking-tight">
                      Schedule an Evening Slot
                    </h3>
                    <p className="text-sm text-slate-600 mt-1">
                      Mon – Sat between 4:00 PM and 10:00 PM at Dr. Munje Marg, Dhantoli.
                    </p>
                  </div>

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
                        htmlFor="visit-name"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Patient Name
                      </label>
                      <input
                        id="visit-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Priya Deshpande"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl text-[#0B1F3A] placeholder:text-slate-400 focus:outline-none focus:border-[#0F52BA] focus:ring-2 focus:ring-[#0F52BA]/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="visit-phone"
                        className="block text-xs font-semibold text-slate-700 mb-1.5"
                      >
                        Mobile Number
                      </label>
                      <input
                        id="visit-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="10-digit mobile number"
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl text-[#0B1F3A] placeholder:text-slate-400 tabular-nums focus:outline-none focus:border-[#0F52BA] focus:ring-2 focus:ring-[#0F52BA]/15"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="visit-treatment"
                      className="block text-xs font-semibold text-slate-700 mb-1.5"
                    >
                      Treatment Needed
                    </label>
                    <select
                      id="visit-treatment"
                      value={treatment}
                      onChange={(e) => setTreatment(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-xl text-[#0B1F3A] focus:outline-none focus:border-[#0F52BA] focus:ring-2 focus:ring-[#0F52BA]/15"
                    >
                      {TREATMENTS.map((item) => (
                        <option key={item.id} value={item.name}>
                          {item.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-slate-700 mb-2">
                      Preferred Evening Window
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {EVENING_SLOTS.map((timeWindow) => {
                        const active = slot === timeWindow;
                        return (
                          <button
                            key={timeWindow}
                            type="button"
                            onClick={() => setSlot(timeWindow)}
                            className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors cursor-pointer tabular-nums ${
                              active
                                ? 'bg-[#0F52BA] text-white border-[#0F52BA]'
                                : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300'
                            }`}
                          >
                            {timeWindow}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#0F52BA] hover:bg-[#0B3E91] text-white text-sm font-semibold rounded-xl transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F52BA]"
                  >
                    <span>Confirm Evening Request</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Rounded Bottom CTA Banner (inspired by Reference 3) */}
      <section className="pb-12 sm:pb-16 bg-[#F8FAFC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl bg-[#0B4DB3] text-white p-8 sm:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-4">
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-tight">
                  Ready for a{' '}
                  <span className="font-serif italic font-normal text-sky-200">
                    Healthier, Brighter
                  </span>{' '}
                  Smile?
                </h2>
                <p className="text-sm sm:text-base text-sky-100 max-w-xl">
                  Visit {CLINIC_INFO.fullTitle} in Congress Nagar / Dhantoli any Monday through
                  Saturday evening between 4:00 PM and 10:00 PM.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenBooking()}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-white text-[#0B1F3A] hover:bg-sky-50 text-sm font-semibold rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Book Appointment</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-white/12 hover:bg-white/20 border border-white/25 text-white text-sm font-medium rounded-xl transition-colors whitespace-nowrap tabular-nums"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call {CLINIC_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="aspect-[4/3] overflow-hidden rounded-xl border border-white/20">
                  <ClinicImage
                    asset={CLINIC_IMAGES.smileResult}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Structured Footer */}
      <footer className="bg-[#071830] text-slate-300 border-t border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-white/10">
            <div className="md:col-span-5 space-y-3">
              <div className="text-lg font-bold text-white tracking-tight">
                {CLINIC_INFO.name}
              </div>
              <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
                {CLINIC_INFO.fullTitle} · Led by {CLINIC_INFO.doctorName} (
                {CLINIC_INFO.doctorRole}).
              </p>
              <p className="text-xs text-slate-400">
                {CLINIC_INFO.inclusivityNotes}
              </p>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-sm">
              <div className="font-semibold text-white">Clinic Navigation</div>
              <ul className="space-y-2">
                <li>
                  <a href="#treatments" className="hover:text-white transition-colors">
                    Treatments
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-white transition-colors">
                    About Clinic
                  </a>
                </li>
                <li>
                  <a href="#specialist" className="hover:text-white transition-colors">
                    Dr. Dhawal Mody
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="hover:text-white transition-colors">
                    Patient Reviews
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition-colors">
                    Common Questions
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4 space-y-2.5 text-sm">
              <div className="font-semibold text-white">Congress Nagar / Dhantoli</div>
              <p className="text-slate-300 leading-relaxed">{CLINIC_INFO.fullAddress}</p>
              <p className="tabular-nums text-white font-medium">
                Phone:{' '}
                <a href={CLINIC_INFO.phoneHref} className="hover:text-sky-300 transition-colors">
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </p>
              <p className="tabular-nums text-slate-400">{CLINIC_INFO.hoursDetail}</p>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-400">
            <span>© {new Date().getFullYear()} Dr. Mody Dental Care. All rights reserved.</span>
            <span>Subhedar Apartment, Dr. Munje Marg, Dhantoli, Nagpur</span>
          </div>
        </div>
      </footer>
    </>
  );
}
