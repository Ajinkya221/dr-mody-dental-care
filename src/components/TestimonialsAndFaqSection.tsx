import {useState} from 'react';
import {ChevronLeft, ChevronRight, Minus, Plus, Star} from 'lucide-react';
import {CLINIC_IMAGES, CLINIC_INFO, FAQ_ITEMS, PATIENT_REVIEWS} from '../data/clinicData';
import {ClinicImage} from './ClinicImage';

export function TestimonialsAndFaqSection() {
  const [reviewIdx, setReviewIdx] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const activeReview = PATIENT_REVIEWS[reviewIdx] ?? PATIENT_REVIEWS[0];

  const handlePrevReview = () => {
    setReviewIdx((prev) => (prev === 0 ? PATIENT_REVIEWS.length - 1 : prev - 1));
  };

  const handleNextReview = () => {
    setReviewIdx((prev) => (prev === PATIENT_REVIEWS.length - 1 ? 0 : prev + 1));
  };

  return (
    <>
      {/* Testimonials Section (References 1, 2 & 3 synthesis) */}
      <section id="reviews" className="py-12 sm:py-16">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-sm font-medium text-[#0F52BA] mb-2">Patient Feedback</p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#0B1F3A]">
                What Nagpur patients say about{' '}
                <span className="font-serif italic font-normal text-[#0F52BA]">
                  their visit
                </span>
              </h2>
            </div>

            <div className="flex items-center gap-6 text-sm">
              <div>
                <div className="flex items-center gap-1.5 font-semibold text-[#0B1F3A] text-xl tabular-nums">
                  <span>{CLINIC_INFO.rating}</span>
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                </div>
                <div className="text-xs text-slate-500">
                  Google Rating · {CLINIC_INFO.reviewCount} Reviews
                </div>
              </div>
              <div className="h-8 w-px bg-slate-200" aria-hidden="true" />
              <div>
                <div className="font-semibold text-[#0B1F3A] text-xl tabular-nums">
                  0{reviewIdx + 1} / 0{PATIENT_REVIEWS.length}
                </div>
                <div className="text-xs text-slate-500">Featured Stories</div>
              </div>
            </div>
          </div>

          {/* Featured Testimonial Split Card (inspired by Reference 1) */}
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-1 text-amber-500" aria-label="5 out of 5 stars">
                    {Array.from({length: 5}).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  <blockquote className="text-xl sm:text-2xl font-medium text-[#0B1F3A] leading-snug tracking-tight">
                    “{activeReview.quote}”
                  </blockquote>
                </div>

                <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-base font-semibold text-[#0B1F3A]">
                      {activeReview.name}
                    </div>
                    <div className="text-xs sm:text-sm text-slate-500 mt-0.5">
                      {activeReview.neighbourhood} · {activeReview.treatment}
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handlePrevReview}
                      aria-label="Previous patient review"
                      className="w-10 h-10 rounded-full border border-slate-300 hover:border-[#0F52BA] hover:text-[#0F52BA] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0F52BA]"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextReview}
                      aria-label="Next patient review"
                      className="w-10 h-10 rounded-full border border-slate-300 hover:border-[#0F52BA] hover:text-[#0F52BA] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0F52BA]"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 min-h-[280px] bg-slate-100">
                <ClinicImage
                  asset={CLINIC_IMAGES.smileResult}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* 3-card Secondary Grid (inspired by Reference 2 & 3) */}
          <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-5">
            {PATIENT_REVIEWS.slice(0, 3).map((review, index) => (
              <button
                key={review.id}
                type="button"
                onClick={() => setReviewIdx(index)}
                className={`text-left p-5 rounded-xl border transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0F52BA] ${
                  reviewIdx === index
                    ? 'bg-[#EAF2FD] border-[#0F52BA]/40'
                    : 'bg-white border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                  <span className="font-semibold text-[#0B1F3A]">{review.name}</span>
                  <span className="tabular-nums font-medium text-[#0F52BA]">
                    {review.rating} ★
                  </span>
                </div>
                <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
                  “{review.quote}”
                </p>
                <div className="mt-3 text-xs text-slate-500">
                  {review.neighbourhood} · {review.treatment}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Deep Navy FAQ Accordion (inspired by Reference 1) */}
      <section id="faq" className="bg-[#071830] text-white py-14 sm:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-4 space-y-4">
              <p className="text-sm font-medium text-sky-300">Common Questions</p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-tight">
                Frequently Asked{' '}
                <span className="font-serif italic font-normal text-sky-200">
                  Questions
                </span>
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                Helpful answers on evening timings, locating our Congress Nagar clinic, and
                implant or gum consultations.
              </p>
            </div>

            <div className="lg:col-span-8 divide-y divide-white/15 border-t border-b border-white/15">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-5 text-left flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
                    >
                      <span className="text-base sm:text-lg font-medium text-white">
                        {item.question}
                      </span>
                      <span className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center shrink-0 text-sky-200">
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="pb-5 pr-10 text-sm sm:text-base text-slate-300 leading-relaxed">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
