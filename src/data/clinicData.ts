export interface ClinicImageAsset {
  src: string;
  alt: string;
  fallbackLabel: string;
}

export const CLINIC_IMAGES: Record<string, ClinicImageAsset> = {
  hero: {
    src: '/src/assets/images/hero_dental_clinic_1797398860929.jpg',
    alt: 'Dentist consulting comfortably with a smiling patient inside a sunlit modern dental suite',
    fallbackLabel: 'Dr. Mody Dental Care · Congress Nagar Suite',
  },
  doctor: {
    src: '/src/assets/images/doctor_dhawal_mody_1797398858964.jpg',
    alt: 'Dr. Dhawal Mody, Periodontist and Dental Implant Specialist in a crisp clinical coat',
    fallbackLabel: 'Dr. Dhawal Mody · Periodontist & Implant Specialist',
  },
  implantSuite: {
    src: '/src/assets/images/implant_care_suite_1797398860954.jpg',
    alt: 'Modern dental operatory with ergonomic blue chair, digital diagnostic screen, and sterile implant instruments',
    fallbackLabel: 'Implant & Periodontal Operatory',
  },
  consultation: {
    src: '/src/assets/images/patient_consultation_1797398861090.jpg',
    alt: 'Dental clinician reviewing digital dental radiographs on a tablet with a patient',
    fallbackLabel: 'Transparent Digital Treatment Planning',
  },
  smileResult: {
    src: '/src/assets/images/smile_care_result_1797398859784.jpg',
    alt: 'Smiling patient seated comfortably in the dental reception lounge after treatment',
    fallbackLabel: 'Patient Comfort & Natural Smiles',
  },
  operatoryWide: {
    src: '/src/assets/images/hygiene_modern_operatory_1797398861463.jpg',
    alt: 'Clean modern reception lounge and sterile clinical hallway illuminated for evening appointments',
    fallbackLabel: 'Subhedar Apartment · Evening Clinic Interior',
  },
};

export const CLINIC_INFO = {
  name: 'Dr. Mody Dental Care',
  fullTitle: 'Dr. Mody Dental Care & Implant Centre',
  doctorName: 'Dr. Dhawal Mody',
  doctorRole: 'Periodontist & Dental Implant Specialist',
  addressLine1: 'Subhedar Apartment, Congress Nagar',
  addressLine2: 'Dr. Munje Marg, Dhantoli, Nagpur, Maharashtra 440012',
  fullAddress:
    'Subhedar Apartment, Congress Nagar, Dr. Munje Marg, Dhantoli, Nagpur, Maharashtra 440012',
  phoneDisplay: '086910 07000',
  phoneHref: 'tel:+918691007000',
  hoursShort: 'Mon – Sat · 4:00 PM – 10:00 PM',
  hoursDetail: 'Monday to Saturday, 4:00 PM – 10:00 PM (Closed Sundays)',
  rating: '5.0',
  reviewCount: 6,
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Subhedar+Apartment+Congress+Nagar+Dr+Munje+Marg+Dhantoli+Nagpur+440012',
  inclusivityNotes: 'Restroom available · LGBTQ+ friendly · Evening appointments',
};

export interface TreatmentItem {
  id: string;
  index: string;
  name: string;
  shortTag: string;
  summary: string;
  details: string;
  visitWindow: string;
  highlights: string[];
  image: ClinicImageAsset;
}

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'implants',
    index: '01',
    name: 'Dental Implants',
    shortTag: 'Single Tooth & Full-Arch Replacement',
    summary:
      'Precision-planned titanium implants that restore natural chewing strength and aesthetics without altering healthy neighbouring teeth.',
    details:
      'Led by periodontist and implant specialist Dr. Dhawal Mody, every implant case starts with digital bone evaluation, clear timeline planning, and gentle local anaesthesia.',
    visitWindow: '45–60 min evening consultation',
    highlights: [
      'Digital bone & gum ridge evaluation',
      'Single-tooth, multi-unit & implant-supported crowns',
      'Step-by-step healing checkups up to 10:00 PM',
    ],
    image: CLINIC_IMAGES.implantSuite,
  },
  {
    id: 'periodontics',
    index: '02',
    name: 'Periodontal & Gum Care',
    shortTag: 'Bleeding Gums · Deep Cleaning · Flap Care',
    summary:
      'Specialized gum therapy to stop bleeding, resolve persistent bad breath, and protect the bone supporting your natural teeth.',
    details:
      'Healthy gums are the foundation of every lasting smile. We treat gingivitis, gum recession, and periodontal pockets with measured, comfortable ultrasonic and micro-surgical protocols.',
    visitWindow: '30–45 min evening visit',
    highlights: [
      'Ultrasonic scaling & root planing',
      'Periodontal pocket & mobility stabilization',
      'Preventive maintenance plans every 6 months',
    ],
    image: CLINIC_IMAGES.consultation,
  },
  {
    id: 'preventive',
    index: '03',
    name: 'Checkups & Oral Hygiene',
    shortTag: 'Routine Exams · Polishing · Digital X-Rays',
    summary:
      'Unhurried evening checkups and gentle stain removal designed to catch small concerns before they become painful emergencies.',
    details:
      'Ideal for working professionals and families in Dhantoli and Congress Nagar who prefer thorough care after work or school hours.',
    visitWindow: '30 min evening slot',
    highlights: [
      'Full-mouth examination & digital radiograph review',
      'Painless ultrasonic plaque & tartar removal',
      'Clear written care plan with zero surprise procedures',
    ],
    image: CLINIC_IMAGES.smileResult,
  },
  {
    id: 'root-canal',
    index: '04',
    name: 'Root Canal & Tooth Saving',
    shortTag: 'Pain Relief · Disinfection · Protective Crowns',
    summary:
      'Calm, well-anaesthetized endodontic treatment to relieve acute toothache and preserve your natural tooth structure.',
    details:
      'We prioritize rapid pain relief during evening hours, thorough canal disinfection, and durable tooth-coloured restorations or crowns.',
    visitWindow: '45–60 min evening session',
    highlights: [
      'Comfort-first local anaesthesia protocol',
      'Same-week evening relief for toothache',
      'Precision crown fitting for long-term strength',
    ],
    image: CLINIC_IMAGES.hero,
  },
  {
    id: 'cosmetic',
    index: '05',
    name: 'Cosmetic Dentistry & Whitening',
    shortTag: 'Teeth Whitening · Bonding · Smile Refinements',
    summary:
      'Conservative shade brightening and edge bonding tailored to look naturally healthy rather than artificially opaque.',
    details:
      'Before any cosmetic enhancement, we assess enamel health and gum symmetry so your brighter smile feels comfortable and lasts.',
    visitWindow: '45 min evening visit',
    highlights: [
      'Sensitivity-safe clinical teeth whitening',
      'Composite edge bonding for chipped front teeth',
      'Natural shade matching under clinical lighting',
    ],
    image: CLINIC_IMAGES.smileResult,
  },
  {
    id: 'extractions',
    index: '06',
    name: 'Gentle Extractions & Wisdom Teeth',
    shortTag: 'Atraumatic Removal · Post-Op Follow-Up',
    summary:
      'Careful surgical and non-surgical extractions with clear aftercare guidance when a tooth cannot be saved.',
    details:
      'Includes socket preservation planning whenever a future dental implant is recommended, ensuring smoother healing and better bone support.',
    visitWindow: '30–45 min evening visit',
    highlights: [
      'Minimal-trauma extraction techniques',
      'Socket preservation for future implants',
      'Direct phone guidance during recovery',
    ],
    image: CLINIC_IMAGES.operatoryWide,
  },
];

export interface SpecialistFocus {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
}

export const SPECIALIST_FOCUSES: SpecialistFocus[] = [
  {
    index: '01',
    title: 'Dental Implantology',
    subtitle: 'Predictable single & multi-tooth replacement',
    description:
      'Comprehensive implant assessment, guided placement, and long-term peri-implant maintenance designed around each patient’s bone density and bite.',
    tags: ['Implant Assessment', 'Crown Restoration', 'Bone Preservation'],
  },
  {
    index: '02',
    title: 'Periodontics & Gum Health',
    subtitle: 'Evidence-based treatment for gums & supporting bone',
    description:
      'Dedicated specialist care for bleeding gums, sensitivity, gum recession, and advanced periodontal stabilization to preserve natural dentition.',
    tags: ['Gum Therapy', 'Root Planing', 'Maintenance Care'],
  },
  {
    index: '03',
    title: 'Anxiety-Free Evening Consults',
    subtitle: 'Clear explanations with zero clinical rush',
    description:
      'Every patient reviews their X-rays and treatment options side-by-side before deciding—especially helpful for first-time implant or gum care patients.',
    tags: ['Digital X-Ray Review', 'Written Estimates', 'Mon–Sat 4–10 PM'],
  },
  {
    index: '04',
    title: 'Restorative & Family Care',
    subtitle: 'Crowns, tooth-coloured fillings & gentle cleanings',
    description:
      'Balanced everyday dentistry for adults and seniors across Congress Nagar, Dhantoli, and central Nagpur in a respectful, inclusive setting.',
    tags: ['Tooth-Coloured Fillings', 'Ceramic Crowns', 'Inclusive Clinic'],
  },
];

export interface CareStep {
  step: string;
  title: string;
  summary: string;
  timing: string;
}

export const CARE_STEPS: CareStep[] = [
  {
    step: '01',
    title: 'Evening Check-In',
    summary:
      'Arrive anytime between 4:00 PM and 10:00 PM without taking leave from work or college. Clean restroom and calm waiting seating are ready on arrival.',
    timing: '5 min arrival',
  },
  {
    step: '02',
    title: 'Visual Diagnosis',
    summary:
      'Dr. Dhawal Mody examines your teeth and gums, reviews digital X-rays with you on screen, and explains what needs attention now versus what can wait.',
    timing: '15 min assessment',
  },
  {
    step: '03',
    title: 'Transparent Plan & Comfort',
    summary:
      'Receive a clear step-by-step plan and fee overview upfront. Local anaesthesia and gentle pacing ensure minimal discomfort throughout treatment.',
    timing: 'Zero pressure',
  },
  {
    step: '04',
    title: 'Recovery & Follow-Up',
    summary:
      'Walk out with printed aftercare notes and direct clinic phone access at 086910 07000 for any post-visit questions.',
    timing: 'Ongoing support',
  },
];

export interface PatientReview {
  id: string;
  name: string;
  neighbourhood: string;
  treatment: string;
  quote: string;
  rating: string;
}

export const PATIENT_REVIEWS: PatientReview[] = [
  {
    id: 'r1',
    name: 'Rohan Deshmukh',
    neighbourhood: 'Dhantoli, Nagpur',
    treatment: 'Dental Implant Consultation',
    quote:
      'Dr. Dhawal Mody explained my molar implant timeline clearly using my X-rays without rushing. Being open till 10 PM made it effortless to visit right after office hours.',
    rating: '5.0',
  },
  {
    id: 'r2',
    name: 'Sneha Kulkarni',
    neighbourhood: 'Congress Nagar, Nagpur',
    treatment: 'Gum Care & Scaling',
    quote:
      'I had avoided dentists for years because of sensitivity. The ultrasonic cleaning here was gentle, spotless, and completely stress-free from start to finish.',
    rating: '5.0',
  },
  {
    id: 'r3',
    name: 'Ananya Joshi',
    neighbourhood: 'Ramdaspeth, Nagpur',
    treatment: 'Root Canal & Crown',
    quote:
      'Calm atmosphere, respectful staff, and honest advice. Everything was explained upfront before starting, and I felt zero discomfort during the procedure.',
    rating: '5.0',
  },
  {
    id: 'r4',
    name: 'Vikramaditya Patel',
    neighbourhood: 'Sitabuldi, Nagpur',
    treatment: 'Periodontal Checkup',
    quote:
      'Very clean clinic near Munje Marg with punctual evening appointments. Dr. Mody focuses on saving your natural teeth first rather than pushing extra work.',
    rating: '5.0',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What are the clinic hours at Dr. Mody Dental Care?',
    answer:
      'We are an evening-focused dental and implant clinic open Monday through Saturday from 4:00 PM to 10:00 PM (closed on Sundays). Calling ahead at 086910 07000 helps us reserve your preferred evening slot.',
  },
  {
    question: 'How do I make sure I reach the Congress Nagar / Dhantoli clinic?',
    answer:
      'Our clinic is located at Subhedar Apartment, Congress Nagar, Dr. Munje Marg, Dhantoli, Nagpur 440012. Please note there are similarly named dental clinics in Wardhaman Nagar and Gandhibagh—verify Dr. Munje Marg, Congress Nagar when booking.',
  },
  {
    question: 'Do I need a referral to see Dr. Dhawal Mody for dental implants or gum care?',
    answer:
      'No referral is needed. You can book directly for a routine dental checkup, gum bleeding evaluation, or a dedicated dental implant consultation.',
  },
  {
    question: 'Is dental implant or periodontal treatment painful?',
    answer:
      'We use effective local anaesthesia and gentle, unhurried clinical techniques so procedures stay comfortable. Before anything begins, we explain every step and answer all your questions.',
  },
  {
    question: 'What amenities and accessibility features are available at the clinic?',
    answer:
      'Clean restroom facilities are available on-site, and our practice is committed to providing a welcoming, respectful, LGBTQ+ friendly environment for every patient and family.',
  },
];
