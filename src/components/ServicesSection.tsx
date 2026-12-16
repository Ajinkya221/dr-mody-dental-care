import {useState} from 'react';
import {ArrowRight, ArrowUpRight, Check} from 'lucide-react';
import {TREATMENTS} from '../data/clinicData';
import {ClinicImage} from './ClinicImage';

interface ServicesSectionProps {
  onOpenBooking: (treatment?: string) => void;
}

export function ServicesSection({onOpenBooking}: ServicesSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(TREATMENTS[0].id);
  const [cobaltIndex, setCobaltIndex] = useState<number>(0);

  const selectedTreatment =
    TREATMENTS.find((item) => item.id === selectedId) ?? TREATMENTS[0];
  const cobaltTreatment = TREATMENTS[cobaltIndex] ?? TREATMENTS[0];

  return (
    <section id="treatments" className="py-12 sm:py-16">
      {/* Part 1: Interactive Numbered Treatment Index + Synchronized Preview */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-sm font-medium text-[#0F52BA] mb-2">Clinical Treatments</p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1F3A]">
              Everything Your Smile Needs,{' '}
              <span className="font-serif italic font-normal text-[#0F52BA]">
                Under One Roof
              </span>
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 max-w-md">
            Select any treatment below to preview what to expect during your evening visit with
            Dr. Dhawal Mody.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Treatment Rows (01 - 06) */}
          <div className="lg:col-span-7 border-t border-slate-200 divide-y divide-slate-200">
            {TREATMENTS.map((treatment) => {
              const isActive = treatment.id === selectedTreatment.id;
              return (
                <button
                  key={treatment.id}
                  type="button"
                  onClick={() => setSelectedId(treatment.id)}
                  className={`w-full text-left px-4 sm:px-5 py-4 sm:py-5 transition-colors duration-150 flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0F52BA] ${
                    isActive
                      ? 'bg-[#EAF2FD] text-[#0B1F3A]'
                      : 'bg-white hover:bg-slate-50 text-[#0B1F3A]'
                  }`}
                >
                  <div className="min-w-0 flex items-baseline gap-4 sm:gap-5">
                    <span
                      className={`text-sm font-semibold tabular-nums shrink-0 ${
                        isActive ? 'text-[#0F52BA]' : 'text-slate-400'
                      }`}
                    >
                      {treatment.index}
                    </span>
                    <div className="min-w-0">
                      <div className="text-base sm:text-lg font-semibold tracking-tight">
                        {treatment.name}
                      </div>
                      <div className="text-xs sm:text-sm text-slate-600 mt-0.5 truncate">
                        {treatment.shortTag}
                      </div>
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors duration-150 ${
                      isActive
                        ? 'bg-[#0F52BA] text-white'
                        : 'border border-slate-300 text-slate-600'
                    }`}
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </button>
              );
            })}
          </div>

          {/* Synchronized Treatment Detail Card */}
          <div className="lg:col-span-5 flex">
            <div className="w-full bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between">
              <div>
                <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                  <ClinicImage
                    asset={selectedTreatment.image}
                    className="w-full h-full object-cover transition-transform duration-300"
                  />
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between gap-3 text-xs text-slate-500">
                    <span className="font-semibold text-[#0F52BA] tabular-nums">
                      Treatment {selectedTreatment.index}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{selectedTreatment.visitWindow}</span>
                  </div>

                  <div>
                    <h3 className="text-xl font-semibold text-[#0B1F3A] tracking-tight">
                      {selectedTreatment.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {selectedTreatment.details}
                    </p>
                  </div>

                  <ul className="space-y-2 pt-1">
                    {selectedTreatment.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <Check className="w-4 h-4 text-[#0F52BA] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenBooking(selectedTreatment.name)}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#0B1F3A] hover:bg-[#0F52BA] text-white text-sm font-semibold rounded-xl transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F52BA]"
                >
                  <span>Book {selectedTreatment.name}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Part 2: Cobalt Blue Signature Care Spotlight (inspired by Reference 1) */}
      <div className="mt-16 bg-[#0B4DB3] text-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-sm font-medium text-sky-200">Care Philosophy</p>
              <h3 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-tight">
                Gentle care for{' '}
                <span className="font-serif italic font-normal text-sky-200">
                  healthier smiles
                </span>
              </h3>
              <p className="text-base text-sky-100 leading-relaxed">
                {cobaltTreatment.summary}
              </p>
              <div className="text-xs sm:text-sm text-sky-200 tabular-nums">
                {cobaltTreatment.shortTag} · {cobaltTreatment.visitWindow}
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onOpenBooking(cobaltTreatment.name)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-[#0B1F3A] hover:bg-sky-50 text-sm font-semibold rounded-xl transition-colors duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col space-y-1">
              {TREATMENTS.map((item, idx) => {
                const active = idx === cobaltIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCobaltIndex(idx)}
                    className={`text-left py-2 sm:py-2.5 px-3 rounded-lg transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-white ${
                      active
                        ? 'text-white'
                        : 'text-sky-200/55 hover:text-sky-100'
                    }`}
                  >
                    <span
                      className={`text-2xl sm:text-3xl lg:text-[34px] font-semibold tracking-tight leading-tight inline-block ${
                        active ? 'underline underline-offset-8 decoration-2 decoration-sky-200' : ''
                      }`}
                    >
                      {item.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
