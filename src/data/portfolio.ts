export interface EducationRecord {
  id: string;
  level: string;
  program: string;
  institution: string;
  result: string;
  resultLabel: string;
  note: string;
}

export interface InterestItem {
  id: string;
  title: string;
  category: string;
  image: string;
  imageAlt: string;
  summary: string;
  details: string;
  qualities: string[];
}

export const PROFILE = {
  name: 'Reshma Parveen',
  roleLine: 'B.Sc. Physics Honours · Gidhaur',
  headline: 'Reshma Parveen',
  intro:
    'Undergraduate student pursuing Physics Honours, building a disciplined foundation in science while nurturing creative expression through Arabic calligraphy and thoughtful public speaking.',
  heroImage: '/src/assets/images/hero_calligraphy_physics_1798292625472.jpg',
  heroImageAlt:
    'Carved reed calligraphy pen beside a glass inkwell with sapphire ink strokes and a brass geometry compass over wave sketches',
  aboutParagraphs: [
    'I am Reshma Parveen, an undergraduate student currently pursuing a Bachelor of Science with Honours in Physics. My academic journey has taught me to approach both questions and ideas with patience, structure, and curiosity.',
    'Before beginning my undergraduate studies, I passed my 10th board examinations with 84% and completed my senior secondary education from DAV Public School, Gidhaur with 71 percentile.',
    'Alongside science, I enjoy two complementary pursuits: Arabic calligraphy, which brings precision and calm to the written form, and public speaking, where I focus on sharing ideas with clarity and confidence.',
  ],
  summaryStats: [
    {
      value: '84%',
      label: '10th Board Examination',
      detail: 'Secondary Education',
    },
    {
      value: '71 percentile',
      label: 'Senior Secondary (Class 12)',
      detail: 'DAV Public School, Gidhaur',
    },
    {
      value: 'B.Sc. (Hons.)',
      label: 'Physics Honours',
      detail: 'Undergraduate · Currently Pursuing',
    },
  ],
};

export const EDUCATION_RECORDS: EducationRecord[] = [
  {
    id: 'ug-physics',
    level: 'Undergraduate',
    program: 'B.Sc. Physics Honours',
    institution: 'Undergraduate Degree Program',
    result: 'Ongoing',
    resultLabel: 'Currently Pursuing',
    note: 'Core focus on foundational physics, analytical thinking, and structured scientific writing.',
  },
  {
    id: 'class-12',
    level: 'Senior Secondary',
    program: 'Higher Secondary Education (Class 12)',
    institution: 'DAV Public School, Gidhaur',
    result: '71 percentile',
    resultLabel: 'Score',
    note: 'Completed senior secondary studies with consistent academic preparation for honours-level science.',
  },
  {
    id: 'class-10',
    level: 'Secondary',
    program: '10th Board Examination',
    institution: 'Secondary School Boards',
    result: '84%',
    resultLabel: 'Percentage',
    note: 'Built a strong base across mathematics, sciences, and languages.',
  },
];

export const INTERESTS: InterestItem[] = [
  {
    id: 'physics',
    title: 'Physics Honours',
    category: 'Academics',
    image: '/src/assets/images/interest_physics_honours_1798292623942.jpg',
    imageAlt:
      'Optical glass prism casting a soft spectrum beside an open notebook and brass vernier caliper',
    summary:
      'Exploring fundamental laws of nature through careful observation, mathematics, and clear reasoning.',
    details:
      'Currently pursuing an undergraduate degree in B.Sc. Physics Honours, focusing on understanding core physical principles and cultivating disciplined analytical habits.',
    qualities: ['Analytical reasoning', 'Structured study', 'Scientific curiosity'],
  },
  {
    id: 'calligraphy',
    title: 'Arabic Calligraphy',
    category: 'Creative Hobby',
    image: '/src/assets/images/interest_arabic_calligraphy_1798292626375.jpg',
    imageAlt:
      'Traditional bamboo reed pen, dark blue inkwell, brass spoon, and graceful Arabic calligraphy strokes on textured archival paper',
    summary:
      'Practicing the timeless craft of Arabic script with attention to proportion, flow, and stillness.',
    details:
      'Arabic calligraphy allows me to slow down and balance technical control with artistic grace—where every stroke demands focus, steady rhythm, and respect for form.',
    qualities: ['Visual balance', 'Patience & precision', 'Traditional script craft'],
  },
  {
    id: 'speaking',
    title: 'Public Speaking',
    category: 'Strength & Interest',
    image: '/src/assets/images/interest_public_speaking_1798292626600.jpg',
    imageAlt:
      'Minimal wooden lectern with a microphone and neatly arranged cue cards on a softly lit auditorium stage',
    summary:
      'Communicating ideas clearly and engagingly in academic, cultural, and community conversations.',
    details:
      'As a confident speaker, I value clear organization, attentive tone, and connecting with listeners so that even complex topics feel approachable and memorable.',
    qualities: ['Clear articulation', 'Composed delivery', 'Thoughtful storytelling'],
  },
];
