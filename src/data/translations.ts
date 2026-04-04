export type Language = 'en' | 'es' | 'fr';

export interface TranslationKeys {
  nav: {
    features: string;
    integrations: string;
    calculator: string;
    pricing: string;
    faq: string;
    docs: string;
    sandbox: string;
    startFree: string;
  };
  hero: {
    badge: string;
    badgeLink: string;
    headlinePrefix: string;
    headlineHighlight: string;
    subheadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    noCard: string;
    instantSetup: string;
    soc2: string;
    stat1Label: string;
    stat2Label: string;
    stat3Label: string;
    stat4Label: string;
  };
  chatDemo: {
    title: string;
    subtitle: string;
    autoWalkthrough: string;
    liveSandbox: string;
    inputPlaceholderDemo: string;
    inputPlaceholderLive: string;
    groundedNote: string;
    thinking: string;
  };
  integrations: {
    badge: string;
    title: string;
    subtitle: string;
    popular: string;
    marqueeNote: string;
  };
  features: {
    badge: string;
    title: string;
    subtitle: string;
    flowBuilder: {
      badge: string;
      title: string;
      titleHighlight: string;
      desc: string;
      bullets: string[];
    };
    analytics: {
      badge: string;
      title: string;
      titleHighlight: string;
      desc: string;
      bullets: string[];
      resRate: string;
      avgTime: string;
      sentimentTitle: string;
      pos: string;
      neu: string;
      esc: string;
    };
    omnichannel: {
      badge: string;
      title: string;
      titleHighlight: string;
      desc: string;
      bullets: string[];
      webTab: string;
      waTab: string;
      slackTab: string;
    };
  };
  calculator: {
    badge: string;
    title: string;
    subtitle: string;
    labelChats: string;
    labelCost: string;
    labelAuto: string;
    estimatedSavings: string;
    perMonth: string;
    annualSavings: string;
    chatsAutomated: string;
    hoursSaved: string;
    paybackPeriod: string;
    cta: string;
  };
  testimonials: {
    badge: string;
    title: string;
    subtitle: string;
  };
  pricing: {
    badge: string;
    title: string;
    subtitle: string;
    monthly: string;
    annual: string;
    saveBadge: string;
    billedAnnually: string;
    whatsIncluded: string;
    riskFree: string;
    noCard: string;
    cancelAnytime: string;
  };
  faq: {
    badge: string;
    title: string;
    subtitle: string;
  };
  cta: {
    badge: string;
    title: string;
    subtitle: string;
    btnPrimary: string;
    btnSecondary: string;
  };
  footer: {
    tagline: string;
    newsletterTitle: string;
    newsletterSuccess: string;
    subscribeBtn: string;
    placeholderEmail: string;
    status: string;
    rights: string;
  };
  modal: {
    title: string;
    subtitle: string;
    tabSandbox: string;
    tabTour: string;
    personaLabel: string;
    closeBtn: string;
  };
}

export const translations: Record<Language, TranslationKeys> = {
  en: {
    nav: {
      features: 'Features',
      integrations: 'Integrations',
      calculator: 'ROI Calculator',
      pricing: 'Pricing',
      faq: 'FAQ',
      docs: 'Docs',
      sandbox: 'Live Sandbox',
      startFree: 'Start Building Free',
    },
    hero: {
      badge: 'Multimodal AI Agents 2.0',
      badgeLink: 'See what is new →',
      headlinePrefix: 'Resolve 82% of customer chats ',
      headlineHighlight: 'instantly & accurately',
      subheadline: 'Train intelligent AI support agents on your Shopify store, Zendesk docs, and Notion pages in under 3 minutes. Zero engineering code required.',
      ctaPrimary: 'Start Building Free',
      ctaSecondary: 'Watch 2-Min Walkthrough',
      noCard: 'No credit card required',
      instantSetup: '3-minute instant setup',
      soc2: 'SOC2 Type II Compliant',
      stat1Label: 'Auto-Resolution Rate',
      stat2Label: 'Avg Response Latency',
      stat3Label: 'Chats Handled in 2026',
      stat4Label: 'Verified Customer Reviews',
    },
    chatDemo: {
      title: 'AgentPulse Assistant',
      subtitle: 'Autonomous Support • Grounded RAG',
      autoWalkthrough: 'Auto Walkthrough',
      liveSandbox: 'Live Sandbox',
      inputPlaceholderDemo: 'Click or type to switch to Live AI Sandbox...',
      inputPlaceholderLive: 'Ask AgentPulse AI a question (e.g. "How do returns work?")...',
      groundedNote: 'Grounded in enterprise vector knowledge base',
      thinking: 'AgentPulse AI analyzing knowledge base...',
    },
    integrations: {
      badge: 'NATIVE CONNECTORS',
      title: 'Works seamlessly with your existing tech stack',
      subtitle: 'Connect AgentPulse to your helpdesk, e-commerce storefront, or CRM with 1-click OAuth authentication.',
      popular: 'Popular',
      marqueeNote: '+ 50 More Pre-Built Connectors & Custom Webhooks',
    },
    features: {
      badge: 'CORE CAPABILITIES',
      title: 'Built for enterprise reliability, designed for simplicity',
      subtitle: 'Combine visual workflow logic with sovereign AI reasoning in one unified management control panel.',
      flowBuilder: {
        badge: 'NO-CODE CANVAS',
        title: 'Visual Workflow Builder with ',
        titleHighlight: 'Autonomous Reasoning',
        desc: 'Construct structured customer support flows without writing code. Map visual decision logic, query inventory databases via API webhooks, and let Gemini handle unexpected edge cases gracefully.',
        bullets: [
          'Drag-and-drop workflow canvas with real-time test execution',
          'Instant webhooks for Shopify orders, stock checks & refunds',
          'Automatic sentiment tracking and seamless human handoff'
        ],
      },
      analytics: {
        badge: 'REAL-TIME ANALYTICS',
        title: 'Turn Unstructured Conversations into ',
        titleHighlight: 'Actionable Product Data',
        desc: 'AgentPulse monitors every single customer conversation. Cluster recurring customer complaints, detect product bugs early, and track resolution speeds automatically.',
        bullets: [
          'Real-time topic clustering & instant issue detection',
          'Grounded response logs with clear source citations',
          'Automatic post-resolution CSAT surveys & sentiment metrics'
        ],
        resRate: 'Autonomous Resolution Rate',
        avgTime: 'Avg Resolution Time',
        sentimentTitle: 'Customer Sentiment Distribution',
        pos: 'Positive / Resolved',
        neu: 'General Inquiries',
        esc: 'Escalated to Human',
      },
      omnichannel: {
        badge: 'OMNICHANNEL DEPLOYMENT',
        title: 'Configure Once, Deploy to ',
        titleHighlight: 'Web, WhatsApp & Slack',
        desc: 'Your AI agent maintains conversation context across every channel. Customers starting on your website can seamlessly continue on WhatsApp Business with complete history.',
        bullets: [
          'Lightweight 18kb web widget script with custom CSS themes',
          'Official WhatsApp Business Cloud API integration',
          'Internal Slack assistant for support agent co-pilot'
        ],
        webTab: 'Web Widget',
        waTab: 'WhatsApp API',
        slackTab: 'Slack Bot',
      },
    },
    calculator: {
      badge: 'ROI CALCULATOR',
      title: 'Estimate your team\'s monthly labor & cost savings',
      subtitle: 'See how much time and budget AgentPulse saves your customer support team every single month.',
      labelChats: 'Monthly Support Conversations',
      labelCost: 'Avg Human Cost per Ticket',
      labelAuto: 'Target Automation Rate',
      estimatedSavings: 'ESTIMATED NET SAVINGS',
      perMonth: '/ month',
      annualSavings: 'annual net savings',
      chatsAutomated: 'Automated Conversations:',
      hoursSaved: 'Support Hours Saved:',
      paybackPeriod: 'Payback Period:',
      cta: 'Unlock These Savings Now',
    },
    testimonials: {
      badge: 'CUSTOMER RESULTS',
      title: 'Trusted by over 2,400 modern support teams',
      subtitle: 'See how fast-growing e-commerce brands and SaaS companies cut resolution times down to seconds.',
    },
    pricing: {
      badge: 'TRANSPARENT PRICING',
      title: 'Simple, predictable plans that scale with you',
      subtitle: 'No surprise fees or hidden charges. Pay only for successfully automated resolutions.',
      monthly: 'Monthly Billing',
      annual: 'Annual Billing',
      saveBadge: 'SAVE 20%',
      billedAnnually: 'Billed annually',
      whatsIncluded: 'What\'s Included:',
      riskFree: '14-day risk-free trial',
      noCard: 'No credit card required',
      cancelAnytime: 'Cancel anytime in 1-click',
    },
    faq: {
      badge: 'FREQUENTLY ASKED QUESTIONS',
      title: 'Everything you need to know about AgentPulse',
      subtitle: 'Got a question not listed here? Our technical team is available 24/7.',
    },
    cta: {
      badge: 'READY IN 3 MINUTES',
      title: 'Start resolving support chats automatically today',
      subtitle: 'Join over 2,400+ businesses automating 80%+ of repetitive support inquiries with AgentPulse AI.',
      btnPrimary: 'Start Free 14-Day Trial',
      btnSecondary: 'Interactive Live Sandbox',
    },
    footer: {
      tagline: 'The autonomous support platform for modern brands. Resolve 80%+ of customer inquiries accurately with zero hallucination.',
      newsletterTitle: 'Subscribe to our Engineering Digest',
      newsletterSuccess: 'Subscribed! Check your inbox for updates.',
      subscribeBtn: 'Subscribe',
      placeholderEmail: 'Enter your work email...',
      status: 'All Systems Operational (99.99% Uptime)',
      rights: 'AgentPulse AI Inc. All rights reserved.',
    },
    modal: {
      title: 'AgentPulse AI Interactive Sandbox',
      subtitle: 'Test autonomous support responses in real time',
      tabSandbox: 'Live AI Sandbox',
      tabTour: '2-Min Guided Product Tour',
      personaLabel: 'Select Persona Preset:',
      closeBtn: 'Close Sandbox',
    },
  },

  es: {
    nav: {
      features: 'Características',
      integrations: 'Integraciones',
      calculator: 'Calculadora ROI',
      pricing: 'Precios',
      faq: 'Preguntas Frecuentes',
      docs: 'Documentación',
      sandbox: 'Demostración en Vivo',
      startFree: 'Empezar Gratis',
    },
    hero: {
      badge: 'Agentes IA Multimodales 2.0',
      badgeLink: 'Ver novedades →',
      headlinePrefix: 'Resuelve el 82% de tus chats de soporte ',
      headlineHighlight: 'al instante y con precisión',
      subheadline: 'Entrena agentes de soporte con Inteligencia Artificial en tu tienda Shopify, Zendesk y Notion en menos de 3 minutos. Sin programar.',
      ctaPrimary: 'Comenzar Prueba Gratuita',
      ctaSecondary: 'Ver Demostración 2 min',
      noCard: 'Sin tarjeta de crédito',
      instantSetup: 'Configuración en 3 minutos',
      soc2: 'Certificación SOC2 Tipo II',
      stat1Label: 'Tasa de Auto-Resolución',
      stat2Label: 'Tiempo de Respuesta Promedio',
      stat3Label: 'Chats Gestionados en 2026',
      stat4Label: 'Reseñas Verificadas de Clientes',
    },
    chatDemo: {
      title: 'Asistente AgentPulse',
      subtitle: 'Soporte Autónomo • RAG Verificado',
      autoWalkthrough: 'Demostración Guiada',
      liveSandbox: 'Prueba Interactiva',
      inputPlaceholderDemo: 'Haz clic para probar la IA en vivo...',
      inputPlaceholderLive: 'Escribe tu consulta (ej. "¿Cómo rastreo mi pedido?")...',
      groundedNote: 'Basado en la base de conocimientos empresarial',
      thinking: 'AgentPulse IA analizando la base de datos...',
    },
    integrations: {
      badge: 'CONECTORES NATIVOS',
      title: 'Integración perfecta con tus herramientas actuales',
      subtitle: 'Conecta AgentPulse a tu plataforma de soporte, tienda o CRM con un solo clic mediante OAuth seguro.',
      popular: 'Popular',
      marqueeNote: '+ 50 Conectores Integrados y Webhooks Personalizados',
    },
    features: {
      badge: 'CAPACIDADES CLAVE',
      title: 'Diseñado para escalabilidad empresarial y simplicidad de uso',
      subtitle: 'Combina flujos de trabajo visuales con la potencia de la Inteligencia Artificial en un solo panel.',
      flowBuilder: {
        badge: 'CONSTRUCTOR SIN CÓDIGO',
        title: 'Creador Visual de Flujos con ',
        titleHighlight: 'Razonamiento Autónomo',
        desc: 'Construye experiencias de soporte complejas sin escribir código. Conecta APIs, consulta inventarios y deja que la IA responda casos imprevistos.',
        bullets: [
          'Lienzo visual interactivo con prueba en tiempo real',
          'Integración directa con Shopify, Stripe y APIs REST',
          'Detección de sentimiento y derivación a agentes humanos'
        ],
      },
      analytics: {
        badge: 'ANALÍTICA EN TIEMPO REAL',
        title: 'Convierte Conversaciones en ',
        titleHighlight: 'Datos de Producto Útiles',
        desc: 'Monitorea cada consulta de tus clientes. Identifica patrones de problemas, detecta fallos en productos y mide la satisfacción automáticamente.',
        bullets: [
          'Clasificación automática de temas y alertas instantáneas',
          'Respuestas verificadas con citación de fuentes originales',
          'Encuestas de satisfacción (CSAT) tras cada resolución'
        ],
        resRate: 'Tasa de Resolución Autónoma',
        avgTime: 'Tiempo Promedio de Respuesta',
        sentimentTitle: 'Distribución de Sentimiento',
        pos: 'Positivo / Resuelto',
        neu: 'Consultas Generales',
        esc: 'Transferido a Humano',
      },
      omnichannel: {
        badge: 'DESPLIEGUE MULTICANAL',
        title: 'Configura Una Vez y Publica en ',
        titleHighlight: 'Web, WhatsApp y Slack',
        desc: 'El agente mantiene el contexto completo a través de todos los canales. El cliente puede comenzar en tu web y continuar en WhatsApp sin perder historial.',
        bullets: [
          'Widget web ultraligero de 18kb con temas personalizables',
          'Integración oficial con WhatsApp Business API',
          'Asistente interno para Slack como co-piloto de agentes'
        ],
        webTab: 'Widget Web',
        waTab: 'WhatsApp API',
        slackTab: 'Slack Bot',
      },
    },
    calculator: {
      badge: 'CALCULADORA ROI',
      title: 'Calcula el ahorro estimado de tiempo y costes',
      subtitle: 'Descubre cuánto presupuesto y horas de soporte puedes ahorrar cada mes con AgentPulse.',
      labelChats: 'Conversaciones Mensuales de Soporte',
      labelCost: 'Coste Promedio por Ticket Humano',
      labelAuto: 'Tasa de Automatización Objetivo',
      estimatedSavings: 'AHORRO NETO ESTIMADO',
      perMonth: '/ mes',
      annualSavings: 'ahorro neto anual',
      chatsAutomated: 'Conversaciones Automatizadas:',
      hoursSaved: 'Horas de Soporte Ahorradas:',
      paybackPeriod: 'Periodo de Retorno:',
      cta: 'Obtener Este Ahorro Ahora',
    },
    testimonials: {
      badge: 'RESULTADOS COMPROBADOS',
      title: 'Confiado por más de 2.400 equipos de soporte',
      subtitle: 'Descubre cómo marcas de comercio electrónico y SaaS reducen los tiempos de respuesta a segundos.',
    },
    pricing: {
      badge: 'PRECIOS TRANSPARENTES',
      title: 'Planes claros y predecibles que crecen contigo',
      subtitle: 'Sin comisiones sorpresa. Paga únicamente por resoluciones automáticas exitosas.',
      monthly: 'Pago Mensual',
      annual: 'Pago Anual',
      saveBadge: 'AHORRA 20%',
      billedAnnually: 'Facturado anualmente',
      whatsIncluded: 'Incluido en el plan:',
      riskFree: 'Prueba de 14 días sin riesgo',
      noCard: 'Sin tarjeta de crédito',
      cancelAnytime: 'Cancela cuando quieras en 1 clic',
    },
    faq: {
      badge: 'PREGUNTAS FRECUENTES',
      title: 'Todo lo que necesitas saber sobre AgentPulse',
      subtitle: '¿Tienes alguna duda no resuelta aquí? Nuestro equipo técnico te ayuda 24/7.',
    },
    cta: {
      badge: 'LISTO EN 3 MINUTOS',
      title: 'Empieza a automatizar tus chats de soporte hoy',
      subtitle: 'Únete a más de 2.400 empresas que automatizan más del 80% de sus consultas repetitivas.',
      btnPrimary: 'Probar Gratis 14 Días',
      btnSecondary: 'Demostración Interactiva',
    },
    footer: {
      tagline: 'La plataforma de soporte autónomo para empresas modernas. Resuelve más del 80% de consultas sin errores.',
      newsletterTitle: 'Suscríbete a nuestro boletín técnico',
      newsletterSuccess: '¡Suscrito! Revisa tu bandeja de entrada.',
      subscribeBtn: 'Suscribirse',
      placeholderEmail: 'Tu correo profesional...',
      status: 'Todos los sistemas operativos (99,99% Uptime)',
      rights: 'AgentPulse AI Inc. Todos los derechos reservados.',
    },
    modal: {
      title: 'Sandbox Interactivo AgentPulse AI',
      subtitle: 'Prueba las respuestas de soporte autónomo en tiempo real',
      tabSandbox: 'Prueba IA en Vivo',
      tabTour: 'Tour Guiado de 2 Minutos',
      personaLabel: 'Seleccionar Perfil de Demostración:',
      closeBtn: 'Cerrar Sandbox',
    },
  },

  fr: {
    nav: {
      features: 'Fonctionnalités',
      integrations: 'Intégrations',
      calculator: 'Calculateur ROI',
      pricing: 'Tarifs',
      faq: 'FAQ',
      docs: 'Documentation',
      sandbox: 'Démo en Direct',
      startFree: 'Essai Gratuit',
    },
    hero: {
      badge: 'Agents IA Multimodaux 2.0',
      badgeLink: 'Voir les nouveautés →',
      headlinePrefix: 'Résolvez 82% de vos chats support ',
      headlineHighlight: 'immédiatement et avec précision',
      subheadline: 'Entraînez des agents support intelligents sur votre boutique Shopify, Zendesk et Notion en moins de 3 minutes. Sans aucun code.',
      ctaPrimary: 'Démarrer l\'Essai Gratuit',
      ctaSecondary: 'Regarder la Démo de 2 min',
      noCard: 'Sans carte de crédit',
      instantSetup: 'Configuration en 3 minutes',
      soc2: 'Conforme Certificat SOC2 Type II',
      stat1Label: 'Taux d\'Auto-Résolution',
      stat2Label: 'Temps de Réponse Moyen',
      stat3Label: 'Chats Traités en 2026',
      stat4Label: 'Avis Clients Vérifiés',
    },
    chatDemo: {
      title: 'Assistant AgentPulse',
      subtitle: 'Support Autonome • RAG Vérifié',
      autoWalkthrough: 'Démo Automatique',
      liveSandbox: 'Bac à Sable Interactif',
      inputPlaceholderDemo: 'Cliquez ou tapez pour tester l\'IA en direct...',
      inputPlaceholderLive: 'Posez votre question (ex. "Comment suivre ma commande ?")...',
      groundedNote: 'Basé sur la base de connaissances d\'entreprise',
      thinking: 'AgentPulse IA analyse les documents...',
    },
    integrations: {
      badge: 'CONNECTEURS NATIFS',
      title: 'S\'intègre parfaitement avec vos outils existants',
      subtitle: 'Connectez AgentPulse à votre helpdesk, boutique en ligne ou CRM en 1 clic grâce à l\'authentification OAuth sécurisée.',
      popular: 'Populaire',
      marqueeNote: '+ 50 Connecteurs Intégrés et Webhooks Personnalisés',
    },
    features: {
      badge: 'CAPACITÉS CLÉS',
      title: 'Conçu pour la fiabilité entreprise, pensé pour la simplicité',
      subtitle: 'Associez la logique de flux de travail à la puissance de l\'IA dans un panneau de contrôle unique.',
      flowBuilder: {
        badge: 'CRÉATEUR SANS CODE',
        title: 'Créateur Visuel de Flux avec ',
        titleHighlight: 'Raisonnement Autonome',
        desc: 'Créez des parcours support complexes sans programmer. Connectez des APIs, vérifiez des stocks et laissez l\'IA gérer les cas particuliers.',
        bullets: [
          'Écran visuel intéractif avec exécution en temps réel',
          'Webhooks instantanés Shopify, Stripe & APIs REST',
          'Détection automatique du sentiment et escalade humaine'
        ],
      },
      analytics: {
        badge: 'ANALYSES EN TEMPS RÉEL',
        title: 'Transformez les Conversations en ',
        titleHighlight: 'Données Produit Utiles',
        desc: 'AgentPulse analyse chaque conversation client. Détectez automatiquement les problèmes récurrents et suivez les performances de résolution.',
        bullets: [
          'Clustering thématique et détection des anomalies',
          'Logs de réponses vérifiées avec citations de sources',
          'Enquêtes de satisfaction (CSAT) automatiques après résolution'
        ],
        resRate: 'Taux de Résolution Autonome',
        avgTime: 'Temps Moyen de Réponse',
        sentimentTitle: 'Distribution du Sentiment Client',
        pos: 'Positif / Résolu',
        neu: 'Demandes Générales',
        esc: 'Escaladé à un Humain',
      },
      omnichannel: {
        badge: 'DÉPLOIEMENT OMNICANAL',
        title: 'Configurez Une Fois, Déployez sur ',
        titleHighlight: 'Web, WhatsApp & Slack',
        desc: 'Votre agent conserve tout l\'historique d\'un canal à un autre. Un client qui démarre sur votre site peut poursuivre sur WhatsApp sans interruption.',
        bullets: [
          'Widget web ultra-léger de 18kb avec thèmes personnalisables',
          'Intégration officielle WhatsApp Business Cloud API',
          'Assistant Slack interne pour co-piloter vos équipes'
        ],
        webTab: 'Widget Web',
        waTab: 'WhatsApp API',
        slackTab: 'Slack Bot',
      },
    },
    calculator: {
      badge: 'CALCULATEUR ROI',
      title: 'Estimez vos économies mensuelles en temps et en coûts',
      subtitle: 'Découvrez combien de temps et de budget AgentPulse fait économiser à vos équipes support chaque mois.',
      labelChats: 'Conversations Support Mensuelles',
      labelCost: 'Coût Moyen par Ticket Humain',
      labelAuto: 'Taux d\'Automatisation Cible',
      estimatedSavings: 'ÉCONOMIES NETTES ESTIMÉES',
      perMonth: '/ mois',
      annualSavings: 'économies nettes annuelles',
      chatsAutomated: 'Conversations Automatisées :',
      hoursSaved: 'Heures Support Économisées :',
      paybackPeriod: 'Période de Retour :',
      cta: 'Obtenir Ces Économies Maintenant',
    },
    testimonials: {
      badge: 'RÉSULTATS CLIENTS',
      title: 'Adopté par plus de 2 400 équipes support modernes',
      subtitle: 'Découvrez comment les marques e-commerce et SaaS réduisent les temps de réponse à quelques secondes.',
    },
    pricing: {
      badge: 'TARIFICATION TRANSPARENTE',
      title: 'Des forfaits clairs et prévisibles qui évoluent avec vous',
      subtitle: 'Aucun frais caché. Payez uniquement pour les résolutions automatisées réussies.',
      monthly: 'Facturation Mensuelle',
      annual: 'Facturation Annuelle',
      saveBadge: 'ÉCONOMISEZ 20%',
      billedAnnually: 'Facturé annuellement',
      whatsIncluded: 'Ce qui est inclus :',
      riskFree: 'Essai de 14 jours sans engagement',
      noCard: 'Aucune carte de crédit requise',
      cancelAnytime: 'Annulez à tout moment en 1 clic',
    },
    faq: {
      badge: 'QUESTIONS FRÉQUENTES',
      title: 'Tout ce que vous devez savoir sur AgentPulse',
      subtitle: 'Une question n\'est pas listée ici ? Notre équipe technique vous répond 24h/24.',
    },
    cta: {
      badge: 'PRÊT EN 3 MINUTES',
      title: 'Commencez à automatiser vos chats support dès aujourd\'hui',
      subtitle: 'Rejoignez plus de 2 400 entreprises qui automatisent plus de 80% de leurs demandes récurrentes.',
      btnPrimary: 'Démarrer l\'Essai Gratuit de 14 Jours',
      btnSecondary: 'Démo Interactive en Direct',
    },
    footer: {
      tagline: 'La plateforme de support autonome pour les entreprises modernes. Résolvez plus de 80% des demandes avec précision.',
      newsletterTitle: 'S\'abonner à notre newsletter technique',
      newsletterSuccess: 'Inscrit ! Vérifiez votre boîte de réception.',
      subscribeBtn: 'S\'abonner',
      placeholderEmail: 'Votre e-mail professionnel...',
      status: 'Tous les systèmes sont opérationnels (99,99% Uptime)',
      rights: 'AgentPulse AI Inc. Tous droits réservés.',
    },
    modal: {
      title: 'Bac à Sable Interactif AgentPulse IA',
      subtitle: 'Testez les réponses du support autonome en temps réel',
      tabSandbox: 'Bac à Sable IA en Direct',
      tabTour: 'Visite Guidée de 2 Minutes',
      personaLabel: 'Sélectionner le Profil de Démo :',
      closeBtn: 'Fermer le Bac à Sable',
    },
  },
};
