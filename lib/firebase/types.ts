export interface ServicePillar {
  id: string;
  name: string;
  summary: string;
}

export interface CompanyProfile {
  name: string;
  tagline: string;
  oneLiner: string;
  oneLinerFr?: string;
  mission: string;
  missionFr?: string;
  servicePillars: ServicePillar[];
  ctas: string[];
}

export interface SiteSettings {
  heroRotatingWords: string[];
  heroRotatingWordsFr?: string[];
  contact: {
    generalEmail: string;
    newBusinessEmail: string;
    calendarUrl?: string;
  };
  social: {
    linkedin?: string;
    github?: string;
  };
}

export interface PortfolioSettings {
  technologies: string[] | Record<string, string[]>;
}

export interface FeaturedProject {
  rank: number;
  id: string;
  name: string;
  reason: string;
}

export interface Initiative {
  id: string;
  name: string;
  clientType: string;
  domain?: string;
  servicePillar: string;
  summary: string;
  status: string;
  highlights?: string[];
  coverImageUrl?: string;
}

export interface FeaturedWorkItem extends FeaturedProject {
  initiative?: Initiative;
}

export interface Testimonial {
  id: string;
  quote: string;
  quoteFr?: string;
  author: string;
  role: string;
  company: string;
  order: number;
  featured: boolean;
}

export interface InquiryInput {
  name: string;
  email: string;
  company?: string;
  message: string;
  locale: string;
}

export interface LandingPageData {
  company: CompanyProfile | null;
  site: SiteSettings | null;
  portfolio: PortfolioSettings | null;
  featuredWork: FeaturedWorkItem[];
  testimonials: Testimonial[];
}
