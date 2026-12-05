import { verifySourcePhrase } from '../utils/validation.js';

const CANONICAL_SAMPLE =
  'Build a simple shopping website with login, product pages and payment options.';

function buildCanonicalSampleAnalysis() {
  return {
    projectTitle: 'Shopping Website',
    requirements: [
      {
        name: 'Shopping website',
        description:
          'Build an e-commerce/shopping website where customers can browse and buy items.',
        status: 'Confirmed',
        sourcePhrase: 'shopping website',
        reason:
          'Explicitly requested as the core product type in the client message.',
      },
      {
        name: 'Login functionality',
        description: 'Users should be able to log in to accounts.',
        status: 'Confirmed',
        sourcePhrase: 'login',
        reason: 'Explicitly mentioned as a required feature in the request.',
      },
      {
        name: 'Product pages',
        description:
          'Dedicated pages to display products to visitors and shoppers.',
        status: 'Confirmed',
        sourcePhrase: 'product pages',
        reason: 'Explicitly listed as a core website component.',
      },
      {
        name: 'Payment options',
        description:
          'Support payment functionality so users can pay for purchases.',
        status: 'Confirmed',
        sourcePhrase: 'payment options',
        reason:
          'Explicitly requested in the original text (though specific gateways are not named).',
      },
      {
        name: 'Simple design',
        description:
          'The visual aesthetic is described as "simple", without branding, layout, or UI guidelines.',
        status: 'Unclear',
        sourcePhrase: 'simple',
        reason:
          '"Simple" is subjective—design expectations, colour palette, responsiveness, and reference styles are not defined.',
      },
      {
        name: 'Number of product pages',
        description:
          'Total catalog size, product categories, and whether product pages use a dynamic template or fixed static pages.',
        status: 'Missing',
        sourcePhrase: null,
        reason:
          'The request mentions product pages but does not specify product count or catalog structure.',
      },
      {
        name: 'Preferred payment gateway',
        description:
          'Specific payment providers or methods required (e.g., Stripe, PayPal, Razorpay, UPI, cards).',
        status: 'Missing',
        sourcePhrase: null,
        reason:
          'Payment options are requested, but no specific payment gateway or currency is named.',
      },
      {
        name: 'Exact project deadline',
        description: 'Target launch date, milestones, or delivery timeframe.',
        status: 'Missing',
        sourcePhrase: null,
        reason:
          'No timeline, deadline, or launch window is stated in the request.',
      },
      {
        name: 'Admin dashboard requirement',
        description:
          'Whether an internal admin panel is needed to manage products, orders, and users.',
        status: 'Missing',
        sourcePhrase: null,
        reason:
          'The request does not state how products and orders will be managed after launch.',
      },
    ],
    brief: {
      overview:
        'Develop a shopping website featuring user login, product pages, and payment support. Visual design expectations ("simple"), specific payment providers, catalog size, admin tooling, and project timeline require client confirmation before final scoping.',
      objectives: [
        'Deliver a functional shopping website matching confirmed core capabilities.',
        'Enable user login, product browsing via product pages, and checkout payment options.',
        'Resolve unclear design expectations and missing operational details prior to development.',
      ],
      deliverables: [
        'Shopping website application',
        'User login module',
        'Product pages',
        'Payment integration (provider To Be Confirmed)',
      ],
      features: [
        'User login functionality',
        'Product listing and product detail pages',
        'Payment options at checkout',
      ],
      technicalConstraints: [],
      timeline: 'To Be Confirmed',
      additionalRequirements: 'To Be Confirmed',
    },
    clarificationQuestions: [
      {
        question: 'What is the expected project completion date or target launch timeline?',
        priority: 'High',
      },
      {
        question: 'Which payment gateway(s) and currencies would you prefer to support (e.g., Stripe, PayPal, Razorpay)?',
        priority: 'High',
      },
      {
        question: 'Approximately how many products or product pages are required, and will they share a dynamic catalog template?',
        priority: 'High',
      },
      {
        question: 'Do you need an admin dashboard to add/edit products, track inventory, and manage orders?',
        priority: 'High',
      },
      {
        question: 'What does "simple design" mean for your brand—do you have reference websites, logos, or brand colours?',
        priority: 'Medium',
      },
      {
        question: 'Should users also be able to register, reset passwords, or check out as guests?',
        priority: 'Medium',
      },
    ],
  };
}

const CONFIRMED_PATTERNS = [
  { regex: /\b(e-?commerce|shopping website|online store|web app|website|mobile app|landing page|dashboard|portal|saas|marketplace|blog)\b/i, name: 'Core application type', desc: (m) => `Build a ${m} as the primary deliverable.` },
  { regex: /\b(login|sign in|authentication|auth|user accounts?|registration|signup)\b/i, name: 'User authentication', desc: () => 'Support user login/account access.' },
  { regex: /\b(product pages?|catalog|listings?|inventory)\b/i, name: 'Product pages / catalog', desc: () => 'Provide dedicated pages to display items or offerings.' },
  { regex: /\b(payment options?|checkout|billing|subscriptions?|invoicing)\b/i, name: 'Payment support', desc: () => 'Include payment capability for user transactions.' },
  { regex: /\b(booking|appointments?|scheduling|calendar)\b/i, name: 'Booking & scheduling', desc: () => 'Allow users to schedule or book appointments.' },
  { regex: /\b(search|filtering|filters)\b/i, name: 'Search & filtering', desc: () => 'Provide search or filtering functionality for users.' },
  { regex: /\b(notifications?|email alerts?|reminders?)\b/i, name: 'Notifications', desc: () => 'Send notifications or alerts to users.' },
  { regex: /\b(analytics|reports?|reporting|charts?)\b/i, name: 'Analytics & reporting', desc: () => 'Display analytics or reporting views.' },
  { regex: /\b(chat|messaging|support chat)\b/i, name: 'Messaging / chat', desc: () => 'Include user messaging or chat functionality.' },
  { regex: /\b(contact form|lead form|feedback form)\b/i, name: 'Contact / lead form', desc: () => 'Include a form for visitor submissions.' },
];

const TECH_CONSTRAINT_PATTERNS = [
  /\b(react|next\.?js|vue|angular|node\.?js|express|python|django|flask|mongodb|postgres(?:ql)?|mysql|firebase|aws|vercel|tailwind|wordpress|shopify|stripe|paypal|razorpay|ios|android)\b/gi,
];

const UNCLEAR_PATTERNS = [
  { regex: /\b(simple|minimal|clean|modern|nice|good|cool|sleek|professional|user-friendly|intuitive)\b/i, name: 'Unspecified design expectations', reason: 'Subjective visual/UX adjective without brand guidelines, wireframes, or reference examples.' },
  { regex: /\b(quickly|fast|asap|soon|urgent|urgently)\b/i, name: 'Vague timeline expectation', reason: 'Urgency is expressed informally without a concrete delivery date or milestone schedule.' },
  { regex: /\b(affordable|cheap|reasonable|low cost|budget-friendly)\b/i, name: 'Unspecified budget expectation', reason: 'Cost sensitivity is hinted at without a defined budget range.' },
  { regex: /\b(scalable|secure|high performance|fast loading)\b/i, name: 'Undefined non-functional targets', reason: 'Quality attributes are mentioned without measurable metrics or scale targets.' },
  { regex: /\b(some features|etc\.?|and more|similar things|basic features)\b/i, name: 'Open-ended scope phrasing', reason: 'Phrase leaves exact feature boundaries ambiguous and open to interpretation.' },
];

/**
 * Generates deterministic demo analysis when GEMINI_API_KEY is not configured.
 * Explicitly labelled as Demo Mode so it never impersonates live AI output.
 */
export function runDemoAnalysis(requestText) {
  const normalizedInput = requestText.trim().replace(/\s+/g, ' ');
  if (normalizedInput.toLowerCase() === CANONICAL_SAMPLE.toLowerCase()) {
    return buildCanonicalSampleAnalysis();
  }

  const requirements = [];
  const deliverables = [];
  const features = [];

  for (const pattern of CONFIRMED_PATTERNS) {
    const match = requestText.match(pattern.regex);
    if (match) {
      const phrase = verifySourcePhrase(match[0], requestText);
      if (phrase) {
        requirements.push({
          name: pattern.name,
          description: pattern.desc(phrase),
          status: 'Confirmed',
          sourcePhrase: phrase,
          reason: 'Explicitly stated in the client request.',
        });
        deliverables.push(pattern.name);
        features.push(`${pattern.name} (based on "${phrase}")`);
      }
    }
  }

  for (const pattern of UNCLEAR_PATTERNS) {
    const match = requestText.match(pattern.regex);
    if (match) {
      const phrase = verifySourcePhrase(match[0], requestText);
      if (phrase) {
        requirements.push({
          name: pattern.name,
          description: `The request uses "${phrase}", which needs concrete criteria.`,
          status: 'Unclear',
          sourcePhrase: phrase,
          reason: pattern.reason,
        });
      }
    }
  }

  const techConstraints = [];
  for (const regex of TECH_CONSTRAINT_PATTERNS) {
    const matches = requestText.match(regex) || [];
    for (const m of matches) {
      const verified = verifySourcePhrase(m, requestText);
      if (verified && !techConstraints.includes(verified)) {
        techConstraints.push(verified);
      }
    }
  }

  const hasTimeline = /\b(\d+\s*(days?|weeks?|months?)|by\s+(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)|deadline|launch date|q[1-4])\b/i.test(
    requestText
  );
  const hasAdmin = /\b(admin|backoffice|cms|staff panel|moderator)\b/i.test(
    requestText
  );
  const hasGateway = /\b(stripe|paypal|razorpay|square|braintree|upi)\b/i.test(
    requestText
  );
  const mentionsPayment = /\b(payment|checkout|billing|pay)\b/i.test(requestText);
  const hasDesignAssets = /\b(figma|brand guide|design system|mockup|wireframe|logo)\b/i.test(
    requestText
  );

  const missingItems = [];
  const questions = [];

  if (!hasTimeline) {
    missingItems.push({
      name: 'Exact project deadline',
      description: 'Target completion date, launch milestones, and review cycles.',
      status: 'Missing',
      sourcePhrase: null,
      reason: 'No specific delivery date or timeline is provided in the request.',
    });
    questions.push({
      question: 'What is your target launch date or expected project timeline?',
      priority: 'High',
    });
  }

  if (mentionsPayment && !hasGateway) {
    missingItems.push({
      name: 'Preferred payment gateway',
      description: 'Specific payment provider, supported currencies, and payout rules.',
      status: 'Missing',
      sourcePhrase: null,
      reason: 'Payments are mentioned, but no payment provider is named.',
    });
    questions.push({
      question: 'Which payment gateway(s) and currencies do you want to integrate?',
      priority: 'High',
    });
  }

  if (!hasAdmin) {
    missingItems.push({
      name: 'Admin & content management scope',
      description: 'Whether an admin dashboard is needed to manage users, content, or operations.',
      status: 'Missing',
      sourcePhrase: null,
      reason: 'The request does not clarify how data or content will be managed by your team.',
    });
    questions.push({
      question: 'Do you require an admin dashboard to manage content, users, or orders?',
      priority: 'High',
    });
  }

  if (!hasDesignAssets) {
    missingItems.push({
      name: 'Design assets & brand guidelines',
      description: 'Availability of Figma designs, logos, typography, and brand colours.',
      status: 'Missing',
      sourcePhrase: null,
      reason: 'No existing design files, brand assets, or UI guidelines are mentioned.',
    });
    questions.push({
      question: 'Do you already have brand guidelines, logos, or UI mockups, or should design be included?',
      priority: 'Medium',
    });
  }

  missingItems.push({
    name: 'Hosting, deployment & maintenance expectations',
    description: 'Preferred hosting platform, domain ownership, and post-launch support.',
    status: 'Missing',
    sourcePhrase: null,
    reason: 'Infrastructure ownership and post-launch maintenance are not specified.',
  });
  questions.push({
    question: 'Do you have a preferred hosting provider or domain setup, and will you need ongoing maintenance?',
    priority: 'Low',
  });

  if (requirements.length === 0) {
    requirements.push({
      name: 'General project request',
      description: 'Client submitted a high-level request without concrete feature specifications.',
      status: 'Unclear',
      sourcePhrase: verifySourcePhrase(normalizedInput.slice(0, 60), requestText),
      reason: 'Demo parser did not detect specific feature keywords; clarify core features with the client.',
    });
  }

  const allRequirements = [...requirements, ...missingItems];
  const coreItem = requirements.find((r) => r.status === 'Confirmed');
  const titleBase = coreItem ? coreItem.name : 'Client Software Project';

  return {
    projectTitle: `${titleBase} Brief`,
    requirements: allRequirements,
    brief: {
      overview:
        deliverables.length > 0
          ? `Project brief derived from confirmed items in the client request (${deliverables.join(', ')}). Unresolved items remain marked To Be Confirmed until client clarification.`
          : 'Initial project brief based on the client request. Specific scope, features, and schedule require clarification before implementation.',
      objectives:
        deliverables.length > 0
          ? [
              `Deliver confirmed scope items: ${deliverables.join(', ')}.`,
              'Confirm unclear expectations and missing project specifications with the client.',
            ]
          : ['Confirm core functional requirements, design expectations, and timeline with the client.'],
      deliverables,
      features,
      technicalConstraints: techConstraints,
      timeline: 'To Be Confirmed',
      additionalRequirements: 'To Be Confirmed',
    },
    clarificationQuestions: questions,
  };
}
