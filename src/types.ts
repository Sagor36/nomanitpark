export interface NavItem {
  name: string;
  href: string;
}

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  sublabel?: string;
  iconName: string;
}

export interface Skill {
  name: string;
  percentage: number;
  category: 'SEO' | 'Ads' | 'Growth' | 'Social';
  description?: string;
}

export interface Service {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  benefits: string[];
  tags: string[];
  deliverables: string[];
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  filterCategory: 'youtube-seo' | 'google-ads' | 'monetization' | 'promotion' | 'channel-growth';
  image: string;
  description: string;
  metrics: {
    label: string;
    value: string;
    growth?: string;
  }[];
  client: string;
  timeframe: string;
  tags: string[];
}

export interface CaseStudyResult {
  id: string;
  title: string;
  metric: string;
  growth: string;
  category: string;
  period: string;
  iconName: string;
  description: string;
  before: string;
  after: string;
  highlightTag: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company?: string;
  avatar: string;
  rating: number;
  quote: string;
  channelMetric?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  service: string;
  channelOrWebsite?: string;
  budget?: string;
  message: string;
}
