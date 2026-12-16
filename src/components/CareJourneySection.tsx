import {useState} from 'react';
import {CARE_STEPS, CLINIC_IMAGES} from '../data/clinicData';
import {ClinicImage} from './ClinicImage';

export function CareJourneySection() {
  const [activeStep, setActiveStep] = useState(0);
  const current = CARE_STEPS[activeStep] ?? CARE_STEPS[0];

  return (
    <section className="py-12 sm:py-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Two-tone editorial statement inspired by Reference 2 */}
        <div className="max-w-4xl mx-auto text-center mb-10 sm:mb-12">
          <p className="text-xl sm:text-2xl lg:text-[28px] font-medium tracking-tight leading-snug text-[#0B1F3A]">
            More than just healthy teeth, we focus on calm, unhurried evening visits.{' '}
            <span className="text-slate-400">
              Our clinic listens, explains your X-rays clearly, and guides you through every
              step with zero pressure.
            </span>
          </p>
        </div>

        {/* Full-bleed Journey Showcase (inspired by Reference 1) */}
        <div className="relative overflow-hidden rounded-2xl bg-[#071830] min-h-[440px] flex flex-col justify-between p-6 sm:p-10 lg:p-12">
          <ClinicImage
            asset={CLINIC_IMAGES.operatoryWide}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#071830]/92 via-[#071830]/70 to-[#071830]/65"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-start justify-between gap-6">
            <div className="max-w-lg">
              <p className="text-xs sm:text-sm font-medium text-sky-200 mb-2">
                Your Evening Care Journey
              </p>
              <h3 className="text-2xl sm:text-4xl font-semibold text-white tracking-tight leading-tight">
                How we guide you through every step of{' '}
                <span className="font-serif italic font-normal text-sky-200">
                  your treatment
                </span>
              </h3>
            </div>

            <div className="bg-white/12 backdrop-blur-md border border-white/20 rounded-xl p-5 max-w-sm text-white">
              <div className="flex items-center justify-between text-xs text-sky-200 font-medium mb-2 tabular-nums">
                <span>Step {current.step}</span>
                <span>{current.timing}</span>
              </div>
              <h4 className="text-lg font-semibold">{current.title}</h4>
              <p className="mt-1.5 text-sm text-slate-200 leading-relaxed">{current.summary}</p>
            </div>
          </div>

          <div className="relative z-10 mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3">
            {CARE_STEPS.map((item, idx) => {
              const isSelected = idx === activeStep;
              return (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`text-left p-4 rounded-xl border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
                    isSelected
                      ? 'bg-white text-[#0B1F3A] border-white'
                      : 'bg-white/10 hover:bg-white/18 text-white border-white/20 backdrop-blur-sm'
                  }`}
                >
                  <div
                    className={`text-xs font-semibold tabular-nums ${
                      isSelected ? 'text-[#0F52BA]' : 'text-sky-200'
                    }`}
                  >
                    {item.step}
                  </div>
                  <div className="mt-1 text-sm font-semibold leading-snug">{item.title}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
