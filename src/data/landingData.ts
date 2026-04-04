import { ChatMessage, Integration, FeatureShowcase, PricingPlan, FAQItem, Testimonial } from '../types';

export const HERO_DEMO_CONVERSATION: ChatMessage[] = [
  {
    id: 'msg-1',
    sender: 'user',
    text: "Hi! My order #AP-88492 says delivered, but I haven't received it yet. Can you help?",
    timestamp: '10:42 AM'
  },
  {
    id: 'msg-2',
    sender: 'bot',
    text: "Hello Sarah! I pulled up your account. Order #AP-88492 was delivered today at 10:15 AM and signed for at the Front Desk Reception.",
    timestamp: '10:42 AM',
    actionCard: {
      type: 'order_status',
      title: 'Order #AP-88492 (Velocity Headphones)',
      details: 'Signed by: M. Taylor • Front Desk • Courier: FedEx Express',
      statusBadge: 'Delivered (Signed)'
    }
  },
  {
    id: 'msg-3',
    sender: 'user',
    text: "Oh perfect! M. Taylor is our office manager. Could you also issue a VAT invoice for my accounting team?",
    timestamp: '10:43 AM'
  },
  {
    id: 'msg-4',
    sender: 'bot',
    text: "Done! I generated your official tax invoice #INV-2026-991 ($249.00) and emailed it to sarah@acme.com. Need anything else?",
    timestamp: '10:43 AM',
    quickReplies: ['Track another order', 'Return an item', 'Speak with human']
  }
];

export const INTEGRATIONS_DATA: Integration[] = [
  { id: 'shopify', name: 'Shopify', category: 'E-commerce', description: 'Auto-sync products, order statuses, & refunds', popular: true, color: '#96BF48' },
  { id: 'zendesk', name: 'Zendesk', category: 'Helpdesk', description: 'Bi-directional ticket creation & handoffs', popular: true, color: '#03363D' },
  { id: 'slack', name: 'Slack', category: 'Messaging', description: 'Internal team agent & instant escalation alerts', popular: true, color: '#4A154B' },
  { id: 'hubspot', name: 'HubSpot', category: 'CRM', description: 'Log lead transcripts & customer CRM data', popular: true, color: '#FF7A59' },
  { id: 'whatsapp', name: 'WhatsApp', category: 'Messaging', description: 'Official WhatsApp Business API integration', popular: true, color: '#25D366' },
  { id: 'notion', name: 'Notion', category: 'Knowledge', description: 'Train bot directly on internal docs & pages', popular: true, color: '#000000' },
  { id: 'salesforce', name: 'Salesforce', category: 'CRM', description: 'Sync Service Cloud tickets & lead pipelines', color: '#00A1E0' },
  { id: 'intercom', name: 'Intercom', category: 'Helpdesk', description: 'Seamless inbox takeover & human routing', color: '#1F8CEB' },
  { id: 'stripe', name: 'Stripe', category: 'E-commerce', description: 'Lookup subscriptions, invoices & charges', color: '#635BFF' },
  { id: 'github', name: 'GitHub', category: 'Developer', description: 'Index technical docs, markdown & code bases', color: '#181717' },
  { id: 'gdrive', name: 'Google Drive', category: 'Knowledge', description: 'Auto-ingest PDFs, Docs, & Sheets on upload', color: '#4285F4' },
  { id: 'jira', name: 'Jira', category: 'Developer', description: 'Auto-file bug reports from customer chats', color: '#0052CC' },
];

export const MARQUEE_INTEGRATIONS = [
  'Freshdesk', 'WordPress', 'WooCommerce', 'Zapier', 'Telegram', 'Discord',
  'Intercom', 'Linear', 'Segment', 'Airtable', 'Confluence', 'Klaviyo'
];

export const FEATURE_SHOWCASES: FeatureShowcase[] = [
  {
    id: 'flow-builder',
    badge: 'NO-CODE FLOW CANVAS',
    title: 'Visual Workflow Builder with ',
    highlightText: 'Autonomous Fallback Logic',
    description: 'Design complex support journeys without touching code. Combine deterministic visual nodes (if/then, API calls) with LLM reasoning nodes to handle unpredictable customer edge cases.',
    bulletPoints: [
      'Drag-and-drop visual node canvas with live execution testing',
      'Instant API webhooks for checking databases, stock, & inventory',
      'Dynamic sentiment evaluation & automatic tier-2 human escalation'
    ],
    previewType: 'builder'
  },
  {
    id: 'analytics',
    badge: 'REAL-TIME COMMAND CENTER',
    title: 'Turn Conversations into ',
    highlightText: 'Actionable Product Insights',
    description: 'Track resolution velocity, CSAT scores, common complaint trends, and human agent efficiency in one real-time dashboard.',
    bulletPoints: [
      '82.4% average autonomous resolution rate out of the box',
      'Real-time customer sentiment heatmaps & topic clustering',
      'Hallucination detection logs with instant human verification'
    ],
    previewType: 'analytics'
  },
  {
    id: 'multichannel',
    badge: 'OMNICHANNEL DEPLOYMENT',
    title: 'Deploy One AI Agent Across ',
    highlightText: 'All Your Customer Touchpoints',
    description: 'Configure your agent persona and knowledge base once, then publish instantaneously across web widgets, iOS/Android SDKs, WhatsApp Business, and internal Slack teams.',
    bulletPoints: [
      'Zero-flicker lightweight web chat widget (<18kb load footprint)',
      'Native WhatsApp Business API & SMS fallback support',
      'Cross-channel conversation continuity for returning users'
    ],
    previewType: 'multichannel'
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    priceMonthly: 49,
    priceAnnual: 39,
    description: 'Ideal for growing startups looking to automate basic FAQ & order tracking inquiries.',
    chatLimit: '1,500 resolved chats/mo',
    supportLevel: 'Standard Email Support',
    ctaText: 'Start 14-Day Free Trial',
    features: [
      '1,500 automated resolution credits/mo',
      '1 Custom AI Agent Persona',
      'Website & Document Training (Up to 5MB)',
      'Shopify & Slack Integrations',
      'Standard Web Chat Widget',
      '99.5% Uptime SLA'
    ]
  },
  {
    id: 'growth',
    name: 'Growth',
    priceMonthly: 149,
    priceAnnual: 119,
    description: 'Designed for scaling e-commerce brands and SaaS teams requiring multi-channel AI.',
    popular: true,
    badge: 'MOST POPULAR',
    chatLimit: '10,000 resolved chats/mo',
    supportLevel: 'Priority Support & Slack Channel',
    ctaText: 'Start Free 14-Day Trial',
    features: [
      '10,000 automated resolution credits/mo',
      '5 Custom Multi-Channel AI Agents',
      'Unlimited Knowledge Ingestion (PDF, Notion, Web)',
      'All 12+ Integrations (Zendesk, HubSpot, WhatsApp)',
      'Visual No-Code Flow Builder',
      'Custom CSS Branding & White-Labeling',
      'Live Human Agent Co-Pilot Mode',
      'Gemini 2.5 Flash & GPT-4o Model Selection'
    ]
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    priceMonthly: 499,
    priceAnnual: 399,
    description: 'For enterprise organizations demanding custom SLA, dedicated hosting, & SOC2 audit logs.',
    chatLimit: 'Unlimited chats (Volume pricing)',
    supportLevel: 'Dedicated Account Manager & 24/7 Phone',
    ctaText: 'Contact Sales Team',
    features: [
      'Unlimited resolution credits & custom volume discount',
      'Unlimited AI Agents & Custom Workflows',
      'Custom Fine-Tuned Local LLMs & Dedicated Cloud',
      'Bi-directional REST API & Custom Webhook Engine',
      'SOC2 Type II, HIPAA & GDPR Compliance Suite',
      '99.99% Guaranteed Service Uptime SLA',
      'Custom SSO (SAML, Okta, Azure AD)',
      'Custom Security Audits & Onboarding SLA'
    ]
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'Training',
    question: 'How do I train AgentPulse on my existing business data?',
    answer: 'You simply paste your website URL, connect your Zendesk/Shopify account, or upload files (PDFs, Word docs, Notion pages, CSVs). Our automated vector crawler parses and organizes your data in under 3 minutes with zero manual vector database setup required.'
  },
  {
    id: 'faq-2',
    category: 'Accuracy',
    question: 'How do you prevent the AI from making up false answers or hallucinating?',
    answer: 'AgentPulse uses strict strict grounded-RAG (Retrieval-Augmented Generation) combined with confidence thresholds. If the AI cannot verify an answer with 95%+ confidence from your approved knowledge sources, it gracefully falls back to your custom response or smoothly routes the conversation to a human support agent.'
  },
  {
    id: 'faq-3',
    category: 'Integrations',
    question: 'What happens when a customer needs to talk to a real human agent?',
    answer: 'AgentPulse integrates bi-directionally with human helpdesks like Zendesk, Intercom, Freshdesk, and Front. When a chat is escalated, the full AI conversation transcript, summary, and customer sentiment score are passed directly to your agent inbox with zero friction.'
  },
  {
    id: 'faq-4',
    category: 'Setup',
    question: 'How long does it take to get a chatbot live on our website?',
    answer: 'Most customers go live in under 10 minutes. After training your bot on your website URL, copy and paste a single 1-line JavaScript snippet onto your site or install our native Shopify/WordPress plugin.'
  },
  {
    id: 'faq-5',
    category: 'Security',
    question: 'Is my company and customer data kept secure and private?',
    answer: 'Yes, security is our foundational priority. All data is encrypted in transit (TLS 1.3) and at rest (AES-256). We never use your proprietary data or customer chat logs to train public foundation models, and we are fully SOC2 Type II and GDPR compliant.'
  },
  {
    id: 'faq-6',
    category: 'Billing',
    question: 'What counts as a "resolved chat"?',
    answer: 'A resolved chat is counted only when AgentPulse successfully answers a customer inquiry without requiring human intervention. Spam messages, incomplete sessions, or chats immediately routed to a human are never billed against your resolution limit.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    quote: "AgentPulse reduced our Shopify support ticket backlog by 78% within 48 hours of installation. Our customer satisfaction score actually went UP because buyers get instant answers at 2 AM.",
    author: "Elena Rostova",
    role: "VP of Customer Experience",
    company: "LuxeApparel Co.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    metric: "78% Drop",
    metricLabel: "In Ticket Volume"
  },
  {
    id: 't-2',
    quote: "We trained our bot on 400 pages of technical developer docs in 5 minutes. It handles complex API integration queries far better than our old keyword-based chatbot ever did.",
    author: "Marcus Chen",
    role: "Head of Support Engineering",
    company: "DevSync Cloud",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    metric: "< 1.2 sec",
    metricLabel: "Avg Latency"
  },
  {
    id: 't-3',
    quote: "The visual node flow builder is incredible. We created a custom return authorization workflow that looks up order statuses in Stripe and issues FedEx labels automatically.",
    author: "Sophia Vance",
    role: "E-commerce Director",
    company: "Nordic Goods",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80",
    metric: "$32,000/mo",
    metricLabel: "Labor Cost Saved"
  }
];
