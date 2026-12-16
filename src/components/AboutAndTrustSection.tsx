import {ArrowRight} from 'lucide-react';
import {CLINIC_IMAGES} from '../data/clinicData';
import {ClinicImage} from './ClinicImage';

interface AboutAndTrustSectionProps {
  onOpenBooking: (treatment?: string) => void;
}

const TRUST_PILLARS = [
  {
    index: '01',
    title: 'Evening Hours Built for Real Schedules',
    description:
      'Open Monday to Saturday from 4:00 PM to 10:00 PM in Congress Nagar so working adults, students, and families can visit calmly after daytime commitments.',
  },
  {
    index: '02',
    title: 'Periodontist & Implant Specialist Care',
    description:
      'Gum health and dental implants require specialized precision. Dr. Dhawal Mody plans every procedure with digital diagnostics and gentle local anaesthesia.',
  },
  {
    index: '03',
    title: 'Clear, Pressure-Free Explanations',
    description:
      'You view your radiographs alongside us and receive straightforward options before deciding—focused on preserving your natural teeth first.',
  },
  {
    index: '04',
    title: 'Welcoming, Inclusive Environment',
    description:
      'Clean on-site restroom access, thoughtful hygiene protocols, and an explicitly LGBTQ+ friendly, respectful practice for every patient in Nagpur.',
  },
];

export function AboutAndTrustSection({onOpenBooking}: AboutAndTrustSectionProps) {
  return (
    <section id="about" className="py-12 sm:py-16">
      {/* Asymmetric Editorial About Split (inspired by Reference 1) */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <p className="text-sm font-medium text-[#0F52BA]">About the Clinic</p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1F3A] leading-tight">
                A dental clinic designed to{' '}
                <span className="font-serif italic font-normal text-[#0F52BA]">
                  put you at ease
                </span>
              </h2>
              <p className="text-base leading-relaxed text-slate-600 max-w-lg">
                From the moment you step into Subhedar Apartment on Dr. Munje Marg, every detail
                is calm, unhurried, and transparent. We focus on gentle clinical technique and
                honest dialogue—especially for patients who feel anxious about dental visits.
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => onOpenBooking()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B1F3A] hover:bg-[#0F52BA] text-white text-sm font-semibold rounded-xl transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F52BA]"
                >
                  <span>Book Evening Visit</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="aspect-[4/3] overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                <ClinicImage
                  asset={CLINIC_IMAGES.consultation}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
                <ClinicImage
                  asset={CLINIC_IMAGES.implantSuite}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[340px] lg:min-h-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
              <ClinicImage
                asset={CLINIC_IMAGES.operatoryWide}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Deep Navy 4-Pillar Trust Band (inspired by Reference 3) */}
      <div className="mt-16 bg-[#0B1F3A] text-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-sm font-medium text-sky-300 mb-2">Why Nagpur Families Trust Us</p>
              <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                Specialist standards in{' '}
                <span className="font-serif italic font-normal text-sky-200">
                  Congress Nagar &amp; Dhantoli
                </span>
              </h3>
            </div>
            <p className="text-sm text-slate-300 tabular-nums">
              5.0 Rating · 6 Verified Google Reviews
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TRUST_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="bg-white/6 border border-white/12 rounded-xl p-6 flex flex-col justify-between gap-4"
              >
                <span className="text-xs font-semibold text-sky-300 tabular-nums">
                  {pillar.index}
                </span>
                <div>
                  <h4 className="text-base font-semibold text-white leading-snug">
                    {pillar.title}
                  </h4>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
