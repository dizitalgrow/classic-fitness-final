export const BUSINESS = {
  name: 'Classic Fitness',
  phonePrimary: '8660562988',
  phoneSecondary: '6364578148',
  whatsapp: '918660562988',
  email: 'gousingalagi@gmail.com',
  address: 'ITI Layout, HSR Layout Sector 2, Bengaluru, Karnataka, India.',
  alternateAddress:
    '17th A Main Road, opposite HSR Government School, Neelakanteshwara Layout, Sector 3, HSR Layout, Bengaluru, Karnataka 560068.',
  rating: '4.7',
  reviews: 47,
  hours: [
    { day: 'Monday – Friday', time: '5:45 AM – 10:30 AM · 5:00 PM – 10:00 PM' },
    { day: 'Saturday', time: 'Unknown · Enquire' },
    { day: 'Sunday', time: '6:00 PM – 8:00 PM' },
  ],
};

export interface Plan {
  id: string;
  name: string;
  price: string;
  numericPrice: number;
  period?: string;
  months: number;
  detail: string;
  note: string;
  featured?: boolean;
}

export const PLANS: Plan[] = [
  {
    id: 'first-month',
    name: 'First month',
    price: '₹1,300',
    numericPrice: 1300,
    months: 1,
    detail: 'Initial month',
    note: 'First month membership fee',
  },
  {
    id: 'ongoing-monthly',
    name: 'Second month onwards',
    price: '₹1,000',
    numericPrice: 1000,
    period: '/month',
    months: 1,
    detail: 'Monthly continuation',
    note: 'From your second month onwards',
  },
  {
    id: 'three-months',
    name: 'Three months',
    price: '₹2,700',
    numericPrice: 2700,
    months: 3,
    detail: 'Quarterly',
    note: 'Three-month membership',
  },
  {
    id: 'pair-three-months',
    name: 'Three-month pair membership',
    price: '₹4,999',
    numericPrice: 4999,
    months: 3,
    detail: 'Two people · 3 months',
    note: 'Train together for three months',
  },
  {
    id: 'six-months',
    name: 'Half-year membership',
    price: '₹4,444',
    numericPrice: 4444,
    months: 6,
    detail: '6 months',
    note: 'Six-month membership',
  },
  {
    id: 'annual',
    name: 'Yearly membership',
    price: '₹6,999',
    numericPrice: 6999,
    months: 12,
    detail: '12 months',
    note: 'Annual membership',
    featured: true,
  },
];

export interface ProgramItem {
  id: string;
  name: string;
  category: 'Strength & Physique' | 'Conditioning & Combat' | 'Mobility & Support';
  text: string;
  focus: string;
}

export const PROGRAMS: ProgramItem[] = [
  {
    id: 'strength-training',
    name: 'Strength Training',
    category: 'Strength & Physique',
    text: 'Build foundational force through barbell, dumbbell, and progressive resistance work.',
    focus: 'Compound lifts & progressive overload',
  },
  {
    id: 'cardio',
    name: 'Cardio',
    category: 'Conditioning & Combat',
    text: 'Structured endurance work to build stamina, heart health, and steady work capacity.',
    focus: 'Aerobic base & conditioning',
  },
  {
    id: 'bodybuilding',
    name: 'Bodybuilding',
    category: 'Strength & Physique',
    text: 'Focused hypertrophy and resistance training tailored for muscular balance and physique.',
    focus: 'Hypertrophy & targeted volume',
  },
  {
    id: 'weight-loss',
    name: 'Weight Loss',
    category: 'Conditioning & Combat',
    text: 'Consistent training routines designed around sustainable energy expenditure and habit building.',
    focus: 'Metabolic conditioning & consistency',
  },
  {
    id: 'muscle-gain',
    name: 'Muscle Gain',
    category: 'Strength & Physique',
    text: 'Structured resistance programming aimed at adding lean mass and measurable strength.',
    focus: 'Progressive resistance & recovery',
  },
  {
    id: 'personal-training',
    name: 'Personal Training',
    category: 'Mobility & Support',
    text: 'One-on-one coaching at the gym. Enquire with the team for trainer availability.',
    focus: 'Gym coaching options',
  },
  {
    id: 'home-personal-training',
    name: 'Home Personal Training',
    category: 'Mobility & Support',
    text: 'Dedicated one-on-one coaching arranged at home. Enquire for trainer availability.',
    focus: 'At-home guided sessions',
  },
  {
    id: 'yoga',
    name: 'Yoga',
    category: 'Mobility & Support',
    text: 'Breath-led movement, posture work, and controlled balance to complement heavy training.',
    focus: 'Posture, breath & joint control',
  },
  {
    id: 'zumba',
    name: 'Zumba',
    category: 'Conditioning & Combat',
    text: 'High-energy rhythm and group sessions. Ask our team about current batch timings.',
    focus: 'Rhythm-led group conditioning',
  },
  {
    id: 'dance-fitness',
    name: 'Dance Fitness',
    category: 'Conditioning & Combat',
    text: 'Cardio-driven dance fitness sessions designed for coordination and energy.',
    focus: 'Choreographed endurance',
  },
  {
    id: 'kickboxing',
    name: 'Kickboxing',
    category: 'Conditioning & Combat',
    text: 'Strike-based conditioning for coordination, footwork, and full-body intensity.',
    focus: 'Footwork, strikes & agility',
  },
  {
    id: 'flexibility-training',
    name: 'Flexibility Training',
    category: 'Mobility & Support',
    text: 'Dedicated range-of-motion work to keep joints moving cleanly under load.',
    focus: 'Range of motion & recovery',
  },
  {
    id: 'diet-counselling',
    name: 'Diet Counselling',
    category: 'Mobility & Support',
    text: 'Practical nutrition guidance to support your training routine. Enquire for details.',
    focus: 'Everyday nutrition alignment',
  },
  {
    id: 'crossfit-friendly',
    name: 'CrossFit-friendly Training',
    category: 'Strength & Physique',
    text: 'Functional, multi-joint movement blocks built around varied intensity and conditioning.',
    focus: 'Functional movement & work capacity',
  },
  {
    id: 'adult-sports',
    name: 'Adult Sports',
    category: 'Conditioning & Combat',
    text: 'Active adult sports and agility-focused conditioning options. Enquire for details.',
    focus: 'Agility & active play',
  },
];

export const PHILOSOPHY_MARQUEE = [
  'STRENGTH',
  'MOVEMENT',
  'DISCIPLINE',
  'CONSISTENCY',
  'PROGRESS',
  'CLASSIC FITNESS',
];

export const GOOGLE_REVIEWS = [
  {
    quote: 'Good place to workout',
    source: 'Google review',
  },
  {
    quote: 'Well trainers, good environment, Ravi coach is friendly to all.',
    source: 'Google review',
  },
];
