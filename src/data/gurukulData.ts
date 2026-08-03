import { Pathway, Sutra, Mentor, Sanctuary, Testimonial } from '../types';

export const PATHWAYS: Pathway[] = [
  {
    id: 'atmavidya',
    title: 'Atmavidya & Self-Mastery',
    sanskritName: 'आत्मविद्या',
    category: 'Self-Mastery',
    duration: '12 Weeks Fellowship',
    format: 'Cohort + 1-on-1 Acharya Mentorship',
    excerpt: 'Deconstruct the architecture of mind and consciousness through Mandukya Upanishad & Patanjali Yoga Sutras.',
    description: 'An intensive fellowship examining the four states of consciousness (Jagrat, Swapna, Sushupti, Turiya). Gain unshakeable mental clarity, mastery over inner dialogue, and emotional sovereignty in high-stakes environments.',
    modules: [
      'Architecture of the Antahkarana (Mind, Intellect, Ego, Memory)',
      'Mandukya Upanishad: The Science of OM & Turiya',
      'Patanjali Kriya Yoga for Cognitive Resilience',
      'Neuro-deconstruction of Stress & Desires (Vasanas)',
      'Integrating Silence into High-Execution Workflows'
    ],
    prerequisites: 'Open mind and dedication to 20 minutes daily contemplative practice.',
    outcomes: [
      'Deep mastery over reactive emotional states',
      'Cognitive stamina and effortless focus',
      'Clarity on personal purpose and core values'
    ],
    featuredMentor: {
      name: 'Acharya Dr. Vishwanathan Shastri',
      title: 'Senior Scholar in Advaita Vedanta & Cognitive Science',
      image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=800'
    },
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'vedic-leadership',
    title: 'Raja Dharma & Ethical Governance',
    sanskritName: 'राजधर्म',
    category: 'Leadership',
    duration: '8 Weeks Executive Track',
    format: 'Executive Seminars & Case Studies',
    excerpt: 'Timeless governance frameworks from Kautilya Arthashastra and Vidura Niti for modern founders and executives.',
    description: 'Designed for CEOs, decision-makers, and public leaders. Learn how ancient Indian statecraft managed power, ethical capital, multi-generational stewardship, and decision-making during systemic uncertainty.',
    modules: [
      'The Saptanga Model of Organizational Health',
      'Vidura Niti: Uncompromising Ethics under High Pressure',
      'Kautilya’s Strategic Forethought & Risk Mitigation',
      'Dharmic Capital: Sustainable Wealth Creation',
      'Conflict Resolution through Sama, Dama, Bheda, Danda'
    ],
    prerequisites: 'Foundational experience in leadership or management.',
    outcomes: [
      'Strategic calm in volatile situations',
      'Frameworks for long-term ethical value creation',
      'Enhanced organizational trust and authority'
    ],
    featuredMentor: {
      name: 'Acharya Prof. Devashish Roy',
      title: 'Former Oxford Fellow & Shastra Scholar',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800'
    },
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'sanskrit-sound',
    title: 'Sanskrit Etymology & Sacred Sound',
    sanskritName: 'शब्दब्रह्म',
    category: 'Language & Sound',
    duration: '10 Weeks Immersion',
    format: 'Audio Lab & Phonetic Workshops',
    excerpt: 'Unlock the precision of Paninian grammar, root etymology (Nirukta), and the vibrational science of Beeja Mantras.',
    description: 'Sanskrit is not merely a language; it is a mathematical acoustic code. Discover how Panini’s Ashtadhyayi mirrors modern computational linguistics, and learn to chant sacred texts with perfect phonetic accuracy.',
    modules: [
      'Phonetics of the 52 Varnas (Mouth Position & Breath)',
      'Panini’s Sutras: Mathematical Logic in Grammar',
      'Nirukta: Unlocking the Root Meaning of Words',
      'Acoustic Vibrations of Vedic Chanting',
      'Recitation of Vedic Peace Invocations (Shanti Mantras)'
    ],
    prerequisites: 'No prior knowledge of Devanagari required.',
    outcomes: [
      'Flawless Sanskrit pronunciation & text deciphering',
      'Appreciation of linguistic logic and vocal resonance',
      'Direct access to original primary texts'
    ],
    featuredMentor: {
      name: 'Dr. Maitreyi Varma',
      title: 'Linguist & Paninian Shastra Practitioner',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800'
    },
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'ayurveda-circadian',
    title: 'Ayurveda & Bio-Optimization',
    sanskritName: 'आयुर्वेद',
    category: 'Health & Life',
    duration: '6 Weeks Living Lab',
    format: 'Personalized Health Audit & Guided Practice',
    excerpt: 'Harmonize your biological rhythm using Dinacharya, Ritucharya, and Sattvic nutritional wisdom.',
    description: 'Transform your physical vitality through the ancient science of longevity. Map your unique Prakriti (mind-body constitution) and align diet, sleep cycles, and daily routines with natural solar & seasonal rhythms.',
    modules: [
      'Prakriti Assessment: Vata, Pitta, and Kapha Dynamics',
      'Dinacharya: Optimal Morning & Evening Rituals',
      'Agni (Digestive Fire) and Ojas (Immune Vitality)',
      'Circadian Sleep Optimization & Restorative Practices',
      'Seasonal Detocs & Sattvic Bio-nourishment'
    ],
    prerequisites: 'Willingness to adjust daily habits.',
    outcomes: [
      'Sustained physical energy without stimulant crashes',
      'Deeper sleep quality and biological resilience',
      'Intuitive understanding of personal nutrition'
    ],
    featuredMentor: {
      name: 'Vaidya Ananya Nambiar',
      title: 'Ayurvedic Physician & Integrative Researcher',
      image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=800'
    },
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'applied-gita',
    title: 'Bhagavad Gita for Modern Execution',
    sanskritName: 'कर्मयोग',
    category: 'Applied Gita',
    duration: '8 Weeks Interactive Masterclass',
    format: 'Weekly Dialogue & Practical Exercises',
    excerpt: 'Master the art of action without anxiety (Nishkama Karma) and unwavering mental focus in high-stress realities.',
    description: 'Set on a battlefield of moral dilemma, the Gita is the ultimate guide to psychological strength. Learn how Arjuna transformed acute burnout and paralysis into supreme clarity and heroic execution.',
    modules: [
      'Deconstructing Paralysis: Gita Chapter 1 Analysis',
      'Karma Yoga: Detaching Execution from Outcome Anxiety',
      'Jnana Yoga: Developing the Unshakable Intellect (Sthitaprajna)',
      'Bhakti & Dedication: Elevating Work into Worship',
      'The 3 Gunas: Mastering Energy & Focus States'
    ],
    prerequisites: 'Open to all backgrounds.',
    outcomes: [
      'Ability to act decisively under extreme pressure',
      'Freedom from fear of failure or paralysis',
      'Deep sense of daily purpose in professional work'
    ],
    featuredMentor: {
      name: 'Swami Ramananda Das',
      title: 'Gita Scholar & Executive Coach',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800'
    },
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'nyaya-logic',
    title: 'Nyaya Epistemology & Critical Thought',
    sanskritName: 'न्यायशास्त्र',
    category: 'Logic & Ethics',
    duration: '8 Weeks Intellectual Seminar',
    format: 'Logic Socratic Circle & Debates',
    excerpt: 'Master ancient formal logic (Pramana Shastra) to discern truth from illusion in an age of AI and noise.',
    description: 'The Nyaya school developed a rigorous 16-category system for logic, perception, and debate. Learn how to identify cognitive fallacies, test hypotheses, and arrive at objective truth through direct perception (Pratyaksha) and inference (Anumana).',
    modules: [
      'The 4 Valid Means of Knowledge (Pramanas)',
      'Structure of the 5-Step Nyaya Syllogism',
      'Identifying Logical Fallacies (Hetvabhasa)',
      'Debating Ethics & Debate Protocols (Vada)',
      'Epistemology for the Digital Information Age'
    ],
    prerequisites: 'Interest in critical reasoning and philosophy.',
    outcomes: [
      'Sharp critical thinking & fallacies immunity',
      'Clear, persuasive argumentation skills',
      'Discerning truth in complex information streams'
    ],
    featuredMentor: {
      name: 'Dr. Arvind Mahadevan',
      title: 'Professor of Logic & Sanskrit Epistemology',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=800'
    },
    image: 'https://images.unsplash.com/photo-1457369804613-52c61a468e7d?auto=format&fit=crop&q=80&w=1200'
  }
];

export const DAILY_SUTRAS: Sutra[] = [
  {
    id: 'sutra-1',
    day: 'Monday',
    sanskrit: 'योगः चित्तवृत्ति निरोधः।',
    transliteration: 'Yogah chitta vritti nirodhah',
    source: 'Yoga Sutras of Patanjali 1.2',
    meaning: 'Yoga is the quietening of the turbulent fluctuations of the mind.',
    modernInsight: 'True peace is not the absence of external noise, but the quiet mastery over internal chatter. When the mental lake is still, your true nature shines clearly.',
    contemplationPrompt: 'Pause for 60 seconds. Notice three thoughts passing by like clouds. Do not fight them; simply observe without joining them.'
  },
  {
    id: 'sutra-2',
    day: 'Tuesday',
    sanskrit: 'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।',
    transliteration: 'Karmanye vadhikaraste ma phaleshu kadachana',
    source: 'Bhagavad Gita 2.47',
    meaning: 'You have a right to your effort, but never to the fruits of your action.',
    modernInsight: 'Anxiety is born when our attention lives in the future outcome rather than present craft. Immersion in execution brings flow and excellence.',
    contemplationPrompt: 'Identify one task today where you are anxious about the result. Shift your total devotion to the quality of the next step.'
  },
  {
    id: 'sutra-3',
    day: 'Wednesday',
    sanskrit: 'सत्यं ब्रूयात् प्रियं ब्रूयात् न ब्रूयात् सत्यमप्रियम्।',
    transliteration: 'Satyam bruyat priyam bruyat na bruyat satyam apriyam',
    source: 'Manusmriti 4.138',
    meaning: 'Speak what is true, speak what is pleasant; do not speak unpalatable truth nor pleasing falsehood.',
    modernInsight: 'Communication in leadership requires both truth and compassion. Harsh truth damages relationship; comfortable lies damage reality. Balance both.',
    contemplationPrompt: 'Before speaking today, ask: Is it true? Is it necessary? Is it delivered with kindness?'
  },
  {
    id: 'sutra-4',
    day: 'Thursday',
    sanskrit: 'विद्यया विन्दतेऽमृतम्।',
    transliteration: 'Vidyaya vindate amritam',
    source: 'Kena Upanishad 2.4',
    meaning: 'Through true self-knowledge, one attains immortality.',
    modernInsight: 'Information gives skill, but knowledge of the Seer bestows freedom from existential fear. Learn not just to conquer the world, but to know yourself.',
    contemplationPrompt: 'Ask yourself quietly: Who is the one observing my thoughts right now?'
  },
  {
    id: 'sutra-5',
    day: 'Friday',
    sanskrit: 'उद्धरेदात्मनात्मानं नात्मानमवसादयेत्।',
    transliteration: 'Uddhared atmanatmanam natmanam avasadayet',
    source: 'Bhagavad Gita 6.5',
    meaning: 'Elevate yourself by your own mind; do not degrade yourself.',
    modernInsight: 'Your mind can be your ultimate ally or your fiercest adversary. Take full responsibility for your mental environment.',
    contemplationPrompt: 'What negative self-talk can you consciously dissolve right now?'
  },
  {
    id: 'sutra-6',
    day: 'Saturday',
    sanskrit: 'अहिंसा प्रतिष्ठायां तत्सन्निधौ वैरत्यागः।',
    transliteration: 'Ahimsa pratishthayam tat sannidhau vaira tyagah',
    source: 'Yoga Sutras of Patanjali 2.35',
    meaning: 'When one is established in non-violence (Ahimsa), all hostility in their presence ceases.',
    modernInsight: 'True strength is non-aggressiveness. Calmness in a leader radiates peace and neutralizes toxicity in any room.',
    contemplationPrompt: 'Soften your shoulders and jaw. Drop defensive posturing in your next conversation.'
  },
  {
    id: 'sutra-7',
    day: 'Sunday',
    sanskrit: 'ईशा वास्यमिदं सर्वम्।',
    transliteration: 'Isha vasyam idam sarvam',
    source: 'Isha Upanishad 1',
    meaning: 'All this, whatsoever exists in this changing universe, is pervaded by the Divine.',
    modernInsight: 'Reverence for nature and life is the highest ecology. See every person and natural element as a sacred manifestation.',
    contemplationPrompt: 'Step outside or look at a plant. Feel gratitude for the quiet energy sustaining your breathing.'
  }
];

export const MENTORS: Mentor[] = [
  {
    id: 'm1',
    name: 'Acharya Dr. Vishwanathan Shastri',
    sanskritTitle: 'वेदान्त मार्तण्ड',
    role: 'Head of Philosophical Studies',
    bio: '30+ years teaching Upanishadic literature and Sanskrit epistemology. Formally trained in Varanasi and Sringeri, with guest lectures at Oxford and Harvard.',
    background: 'Ph.D. in Sanskrit Epistemology, Mahamahopadhyaya Scholar',
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=800',
    specialization: 'Advaita Vedanta & Mandukya Upanishad'
  },
  {
    id: 'm2',
    name: 'Dr. Maitreyi Varma',
    sanskritTitle: 'व्याकरण विदुषी',
    role: 'Dean of Language & Sound Lab',
    bio: 'Leading scholar in Paninian grammar and computational linguistics. Pioneer in applying ancient acoustic science to modern vocal therapy.',
    background: 'Ph.D. Cambridge University, Traditional Shastram Master',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800',
    specialization: 'Panini Grammar & Vocal Resonance'
  },
  {
    id: 'm3',
    name: 'Acharya Prof. Devashish Roy',
    sanskritTitle: 'अर्थशास्त्र मर्मज्ञ',
    role: 'Chair of Ethical Governance',
    bio: 'Former global strategy advisor who spent a decade living in Himalayan ashrams studying Artha Shastra and Rajadharma.',
    background: 'Ex-McKinsey Partner, Traditional Mimamsa Scholar',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800',
    specialization: 'Raja Dharma & Strategic Statecraft'
  }
];

export const SANCTUARIES: Sanctuary[] = [
  {
    id: 'rishikesh',
    name: 'The Himalayan River Sanctuary',
    location: 'Rishikesh Foothills, Uttarakhand',
    type: 'Physical Retreat Campus',
    description: 'Set on a serene private bluff overlooking the sacred Ganges. Crafted with natural stone, warm teakwood, and silent contemplation courtyards.',
    features: ['Silent Banyan Reading Hall', 'Open-air Yoga & Meditation Pavilion', 'Organic Sattvic Dining', 'Solar Powered Eco Architecture'],
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'coorg',
    name: 'The Forest Study Grove',
    location: 'Coorg Rainforest Reserve, Karnataka',
    type: 'Physical Research Sanctuary',
    description: 'Nestled amidst ancient trees and spice gardens. Designed for deep manuscript studies, quiet writing sabbaticals, and bio-optimization.',
    features: ['Ayurvedic Herbal Garden', 'Acoustic Sound Lab', 'Individual Writing Pavilions', 'Natural Mineral Water Springs'],
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'digital',
    name: 'Global Digital Fellowship',
    location: 'Worldwide Virtual Sanctuary',
    type: 'Digital Portal & Community',
    description: 'A quiet, distraction-free digital sanctuary. Immersive live audio dialogues, curated library, and global peer reflection circles.',
    features: ['Live Interactive Acharya Dialogues', 'High-Fidelity Audio Library', '1-on-1 Mentorship Portal', 'Ad-Free Minimalist Interface'],
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1200'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote: 'My Gurukul stripped away the religious sensationalism and presented Upanishadic philosophy with the rigor of higher physics. It completely transformed my approach to tech leadership.',
    author: 'Aarav Mehta',
    role: 'Vice President of Engineering',
    organization: 'Global AI Enterprise, San Francisco',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: 't2',
    quote: 'As a parent, finding an authentic space that teaches my children roots with intellect rather than dogmatism was a blessing. The atmosphere is incomparably calm and high-minded.',
    author: 'Dr. Sunita Kulkarni',
    role: 'Neurosurgeon & Parent',
    organization: 'London Health Sciences',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: 't3',
    quote: 'The study of Paninian Sanskrit and Gita in the Atmavidya pathway gave me an inner fortress during intense startup scaling. This is luxury education in its truest form.',
    author: 'Siddharth Nair',
    role: 'Founder & CEO',
    organization: 'CleanTech Ventures, Bengaluru',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=300'
  }
];

export const ETHICAL_PLEDGE = [
  {
    title: 'Authenticity & Lineage',
    sanskrit: 'सत्यम्',
    desc: 'Rooted directly in primary Shastric texts without dilution or commercial sensationalism.'
  },
  {
    title: 'Intellectual Freedom',
    sanskrit: 'स्वाध्यायः',
    desc: 'Encouraging rigorous inquiry, questioning, and critical logic over blind dogma.'
  },
  {
    title: 'Holistic Mastery',
    sanskrit: 'तपः',
    desc: 'Integrating mind, body, intellect, and speech into unified personal excellence.'
  },
  {
    title: 'Selfless Stewardship',
    sanskrit: 'सेवा',
    desc: 'Applying knowledge to serve society, ecology, and future generations.'
  }
];

export const ABOUT_STORY = {
  tagline: 'Preserving Sacred Lineage in a Fast-Paced World',
  title: 'Why My Gurukul Exists',
  excerpt: 'In an era dominated by superficial hacks and noisy information, My Gurukul was founded to restore the sanctity of deep, contemplative education.',
  paragraphs: [
    'For five thousand years, the ancient Gurukul system was not merely a place of rote learning; it was a sanctuary where master and seeker lived, inquired, and evolved together in communion with nature.',
    'We have resurrected this eternal ethos for the 21st century. By combining timeless Upanishadic wisdom with modern cognitive science and ethical leadership frameworks, we empower modern thinkers to live with unshakeable purpose.'
  ],
  vision: 'To nurture a global generation of ethically grounded, mentally sovereign leaders who lead with wisdom and calm strength.',
  mission: 'To make authentic ancient Indian Shastras accessible, practical, and transformative without dogma or dilution.',
  image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=1200'
};

export const WHY_CHOOSE_US = [
  {
    id: 'w1',
    sanskrit: 'सद्गुरु परम्परा',
    title: 'Authentic Lineage Mentors',
    description: 'Direct 1-on-1 guidance from scholars formally trained in traditional Shastric institutions and global research universities.',
    conventional: 'Recorded mass videos without personal guidance or deep feedback.',
    gurukul: 'Direct dialogue with an Acharya who understands your personal evolution.'
  },
  {
    id: 'w2',
    sanskrit: 'अव्याकृत ज्ञानम्',
    title: 'Undiluted Primary Texts',
    description: 'We study primary texts in original Sanskrit with precise etymology rather than shallow secondary summaries.',
    conventional: 'Superficial motivational hacks and pop-psychology summaries.',
    gurukul: 'Rigorous 5,000-year-old frameworks tested over millennia.'
  },
  {
    id: 'w3',
    sanskrit: 'शान्त वातावरणम्',
    title: 'Contemplative Sanctuary',
    description: 'Ad-free, calm learning spaces engineered for deep focus, emotional regulation, and quiet inner stillness.',
    conventional: 'Noisy, gamified apps designed for dopamine addiction.',
    gurukul: 'Serene physical and digital sanctuaries built for deep contemplation.'
  },
  {
    id: 'w4',
    sanskrit: 'धर्मबद्ध जीवनम्',
    title: 'Ethical Execution Frameworks',
    description: 'Translate philosophy directly into daily decisions, corporate governance, leadership resilience, and health.',
    conventional: 'Abstract theory isolated from real-world execution and stress.',
    gurukul: 'Practical tools applied directly to high-stakes modern life.'
  }
];

export const COMMUNITY_MOMENTS = [
  {
    id: 'c1',
    title: 'Himalayan Sunrise Contemplation',
    location: 'Rishikesh Sanctuary',
    category: 'Retreat',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800',
    description: 'Fellows gathered at dawn on the Ganges banks for silent meditation and Upanishadic dialogue.'
  },
  {
    id: 'c2',
    title: 'Paninian Phonetics Workshop',
    location: 'Coorg Forest Grove',
    category: 'Syllabus Lab',
    image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=800',
    description: 'Mastering the mathematical acoustics of Sanskrit vowels in an open-air forest pavilion.'
  },
  {
    id: 'c3',
    title: 'Raja Dharma Executive Circle',
    location: 'Global Digital Portal',
    category: 'Leadership Dialogue',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
    description: 'Founders and executives discussing ethical governance and Kautilyan statecraft.'
  },
  {
    id: 'c4',
    title: 'Sattvic Bio-Nourishment Lab',
    location: 'Ayurvedic Sanctuary',
    category: 'Living Practice',
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800',
    description: 'Exploring seasonal herbs, digestive fire (Agni), and biological optimization rituals.'
  }
];

export const FAQS = [
  {
    question: 'Do I need prior knowledge of Sanskrit or Indian philosophy?',
    answer: 'No prior background is required. Every pathway begins with foundational concepts explained in clear, contemporary language with exact English transliterations and etymological guides.'
  },
  {
    question: 'Is My Gurukul associated with a specific religious dogma?',
    answer: 'My Gurukul is strictly non-sectarian and educational. We treat the Upanishads, Gita, and Shastras as timeless philosophical and psychological texts open to critical inquiry, logic, and practical life application.'
  },
  {
    question: 'How is the fellowship structured for busy working professionals?',
    answer: 'Our programs are engineered for high-execution individuals. Live sessions are held on weekends or early mornings, supplemented by 20 minutes of daily contemplation and flexible 1-on-1 Acharya office hours.'
  },
  {
    question: 'What is the difference between Digital Fellowship and Physical Retreats?',
    answer: 'The Digital Fellowship offers year-round access to live cohorts, audio archives, and virtual mentorship. Physical Retreats are immersive 5-to-7 day sabbaticals held at our Rishikesh and Coorg sanctuaries.'
  },
  {
    question: 'How does the 1-on-1 Acharya mentorship work?',
    answer: 'Upon enrollment, you are paired with a dedicated faculty mentor based on your background and goals. You have scheduled bi-weekly private dialogues to review your daily practice and real-world execution.'
  },
  {
    question: 'How can I apply for a scholarship or cohort seat?',
    answer: 'Click "Apply Fellowship" or fill out the Inquiry Dialogue form. The Admissions Council reviews every application on merit, intent, and commitment to personal growth.'
  }
];

