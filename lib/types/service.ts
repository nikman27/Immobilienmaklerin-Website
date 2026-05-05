export interface ServiceBenefit {
  title: string;
  description: string;
}

export interface ServiceStep {
  number: number;
  title: string;
  description: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface Service {
  slug: string;
  icon: string;
  title: string;
  shortTitle: string;
  shortDescription: string;
  description: string;
  heroImage: string;
  includes: string[];
  steps: ServiceStep[];
  benefits: ServiceBenefit[];
  faqs: ServiceFAQ[];
}
