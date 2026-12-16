import {ArrowRight, Phone} from 'lucide-react';
import {CLINIC_IMAGES, CLINIC_INFO} from '../data/clinicData';
import {ClinicImage} from './ClinicImage';

interface HeroSectionProps {
  onOpenBooking: (treatment?: string) => void;
}

export function HeroSection({onOpenBooking}: HeroSectionProps) {
  return (
    <section id="top" className="pt-4 sm:pt-6 pb-8 sm:pb-12">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-[#071830] min-h-[480px] sm:min-h-[540px] lg:min-h-[580px] flex items-end">
          <ClinicImage
            asset={CLINIC_IMAGES.hero}
            priority
            className="absolute inset-0 w-full h-full object-cover object-center"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#071830]/92 via-[#071830]/70 to-[#071830]/25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#071830]/85 via-transparent to-[#071830]/35"
          />

          <div className="relative z-10 w-full p-6 sm:p-10 lg:p-14 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl space-y-5">
              <p className="text-xs sm:text-sm font-medium text-sky-200 tracking-wide">
                Congress Nagar · Dr. Munje Marg, Dhantoli, Nagpur
              </p>

              <h1 className="text-[clamp(2.25rem,4.3vw,3.75rem)] leading-[1.08] font-semibold tracking-tight text-white">
                Calm Evening{' '}
                <span className="font-serif italic font-normal text-sky-200">Smiles</span>,
                <br className="hidden sm:inline" /> Precision{' '}
                <span className="font-serif italic font-normal text-sky-200">Implant</span> Care
              </h1>

              <p className="text-base sm:text-[17px] leading-relaxed text-slate-200 max-w-xl">
                Specialist periodontal and dental implant care led by{' '}
                <span className="text-white font-medium">{CLINIC_INFO.doctorName}</span>. Open
                Monday through Saturday from 4:00 PM to 10:00 PM so families and working
                professionals never have to rush.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenBooking()}
                  className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#0F52BA] hover:bg-[#1963D8] text-white text-sm font-semibold rounded-xl transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Book Evening Visit</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-white/12 hover:bg-white/20 text-white border border-white/25 backdrop-blur-sm text-sm font-medium rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Phone className="w-4 h-4 text-sky-200" />
                  <span className="tabular-nums">Call {CLINIC_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:max-w-[270px] bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-5 text-white shrink-0">
              <div className="text-xs font-medium text-sky-200 mb-1">Evening Clinic Hours</div>
              <div className="text-xl font-semibold tabular-nums tracking-tight">
                4:00 PM – 10:00 PM
              </div>
              <p className="text-xs text-slate-200 mt-1.5 leading-relaxed">
                Mon – Sat · Subhedar Apartment, Dr. Munje Marg, Dhantoli
              </p>
            </div>
          </div>
        </div>

        {/* Full-width 4-column quick-facts bar anchored directly beneath the hero */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 bg-white border border-slate-200 rounded-xl divide-y sm:divide-y-0 sm:divide-x divide-slate-200">
          <div className="p-4 sm:px-5">
            <div className="text-xs text-slate-500 font-medium">Patient Rating</div>
            <div className="mt-1 text-base font-semibold text-[#0B1F3A] tabular-nums">
              {CLINIC_INFO.rating} / 5.0 · {CLINIC_INFO.reviewCount} Reviews
            </div>
          </div>
          <div className="p-4 sm:px-5">
            <div className="text-xs text-slate-500 font-medium">Clinic Timings</div>
            <div className="mt-1 text-base font-semibold text-[#0B1F3A] tabular-nums">
              Mon–Sat · 4 PM – 10 PM
            </div>
          </div>
          <div className="p-4 sm:px-5">
            <div className="text-xs text-slate-500 font-medium">Lead Specialist</div>
            <div className="mt-1 text-base font-semibold text-[#0B1F3A]">
              Dr. Dhawal Mody · Periodontist
            </div>
          </div>
          <div className="p-4 sm:px-5">
            <div className="text-xs text-slate-500 font-medium">Clinic Comfort</div>
            <div className="mt-1 text-base font-semibold text-[#0B1F3A]">
              Restroom · LGBTQ+ Friendly
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
