
export interface Sport {
  id: string;
  name: string;
  icon: string;
  description: string;
  trainingTimes: string[];
  trainer: string;
  contact: string;
  successes: string[];
  imageUrl: string;
}

export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: string;
  imageUrl: string;
}

export interface Sponsor {
  id: string;
  name: string;
  tier: 'Premium' | 'Gold' | 'Partner';
  logoUrl: string;
  websiteUrl: string;
}

export interface Achievement {
  year: string;
  title: string;
  description: string;
}
