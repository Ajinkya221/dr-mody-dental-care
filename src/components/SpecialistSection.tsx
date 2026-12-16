import {useState} from 'react';
import {ArrowRight, ChevronLeft, ChevronRight} from 'lucide-react';
import {CLINIC_IMAGES, CLINIC_INFO, SPECIALIST_FOCUSES} from '../data/clinicData';
import {ClinicImage} from './ClinicImage';

interface SpecialistSectionProps {
  onOpenBooking: (treatment?: string) => void;
}

export function SpecialistSection({onOpenBooking}: SpecialistSectionProps) {
  const [focusIdx, setFocusIdx] = useState(0);
  const activeFocus = SPECIALIST_FOCUSES[focusIdx] ?? SPECIALIST_FOCUSES[0];

  const handlePrev = () => {
    setFocusIdx((prev) => (prev === 0 ? SPECIALIST_FOCUSES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setFocusIdx((prev) => (prev === SPECIALIST_FOCUSES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="specialist" className="py-12 sm:py-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-sm font-medium text-[#0F52BA] mb-2">Lead Clinician</p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1F3A]">
              Dedicated{' '}
              <span className="font-serif italic font-normal text-[#0F52BA]">
                specialist
              </span>{' '}
              attention at every visit
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md">
            Every consultation and procedure is directly overseen by {CLINIC_INFO.doctorName} —
            combining periodontal precision with calm, patient-first care.
          </p>
        </div>

        {/* 2-Column Specialist Spotlight Card (inspired by References 1 & 3) */}
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-5 bg-[#EAF1FA] min-h-[340px] lg:min-h-[460px]">
              <ClinicImage
                asset={CLINIC_IMAGES.doctor}
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-8">
              <div className="space-y-6">
                <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-slate-200 pb-5">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-semibold text-[#0B1F3A] tracking-tight">
                      {CLINIC_INFO.doctorName}
                    </h3>
                    <p className="text-sm font-medium text-[#0F52BA] mt-1">
                      {CLINIC_INFO.doctorRole}
                    </p>
                  </div>
                  <div className="text-xs sm:text-sm text-slate-500 tabular-nums">
                    Mon–Sat · 4:00 PM – 10:00 PM
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="text-xs font-semibold text-slate-500 tabular-nums">
                    Clinical Focus {activeFocus.index} · {activeFocus.subtitle}
                  </div>
                  <h4 className="text-xl font-semibold text-[#0B1F3A] tracking-tight">
                    {activeFocus.title}
                  </h4>
                  <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                    {activeFocus.description}
                  </p>
                  <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-500">
                    {activeFocus.tags.map((tag, i) => (
                      <span key={tag} className="inline-flex items-center gap-3">
                        <span className="font-medium text-slate-700">{tag}</span>
                        {i < activeFocus.tags.length - 1 && (
                          <span aria-hidden="true" className="text-slate-300">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous clinical focus"
                    className="w-10 h-10 rounded-full border border-slate-300 hover:border-[#0F52BA] hover:text-[#0F52BA] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0F52BA]"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next clinical focus"
                    className="w-10 h-10 rounded-full border border-slate-300 hover:border-[#0F52BA] hover:text-[#0F52BA] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0F52BA]"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <span className="text-sm font-medium text-slate-500 tabular-nums ml-1">
                    0{focusIdx + 1} / 0{SPECIALIST_FOCUSES.length}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenBooking(activeFocus.title)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#0F52BA] hover:bg-[#0B3E91] text-white text-sm font-semibold rounded-xl transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F52BA]"
                >
                  <span>Consult with Dr. Dhawal Mody</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
