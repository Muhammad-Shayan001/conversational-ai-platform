export interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
  quickReplies?: string[];
  actionCard?: {
    type: 'order_status' | 'refund_issued' | 'booking_confirmed' | 'escalated';
    title: string;
    details: string;
    statusBadge: string;
  };
}

export interface Integration {
  id: string;
  name: string;
  category: 'Helpdesk' | 'E-commerce' | 'Messaging' | 'CRM' | 'Knowledge' | 'Developer';
  description: string;
  popular?: boolean;
  color: string;
}

export interface FeatureShowcase {
  id: string;
  badge: string;
  title: string;
  highlightText: string;
  description: string;
  bulletPoints: string[];
  previewType: 'builder' | 'analytics' | 'multichannel';
}

export interface PricingPlan {
  id: string;
  name: string;
  priceMonthly: number;
  priceAnnual: number;
  description: string;
  popular?: boolean;
  badge?: string;
  features: string[];
  chatLimit: string;
  supportLevel: string;
  ctaText: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  metric: string;
  metricLabel: string;
}
