export interface Pathway {
  id: string;
  title: string;
  sanskritName: string;
  category: 'Self-Mastery' | 'Leadership' | 'Language & Sound' | 'Health & Life' | 'Logic & Ethics' | 'Applied Gita';
  duration: string;
  format: string;
  description: string;
  excerpt: string;
  modules: string[];
  prerequisites: string;
  outcomes: string[];
  featuredMentor: {
    name: string;
    title: string;
    image: string;
  };
  image: string;
}

export interface Sutra {
  id: string;
  day: string;
  sanskrit: string;
  transliteration: string;
  source: string;
  meaning: string;
  modernInsight: string;
  contemplationPrompt: string;
}

export interface Mentor {
  id: string;
  name: string;
  sanskritTitle: string;
  role: string;
  bio: string;
  background: string;
  image: string;
  specialization: string;
}

export interface Sanctuary {
  id: string;
  name: string;
  location: string;
  type: string;
  description: string;
  features: string[];
  image: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  avatar: string;
}

export interface WisdomResponse {
  sutra: {
    sanskrit: string;
    transliteration: string;
    source: string;
    meaning: string;
  };
  essence: string;
  modernApplication: string[];
  contemplationPractice: string;
  reflectionQuestion: string;
}

export interface InquiryFormData {
  name: string;
  email: string;
  phone?: string;
  role: 'Student' | 'Parent' | 'Working Professional' | 'Leader/Founder' | 'Researcher' | 'Other';
  pathwayOfInterest: string;
  message: string;
}
