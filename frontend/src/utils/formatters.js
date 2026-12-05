export const SAMPLE_REQUEST =
  'Build a simple shopping website with login, product pages and payment options.';

export const SAMPLE_PRESETS = [
  {
    id: 'shopping',
    label: 'Shopping Website',
    tag: 'E-Commerce',
    catches: 'Flags "simple" & missing gateway/deadline',
    text: 'Build a simple shopping website with login, product pages and payment options.',
  },
  {
    id: 'saas-crm',
    label: 'SaaS Client Portal',
    tag: 'B2B SaaS',
    catches: 'Flags "modern" & "quickly" + missing auth scope',
    text: 'We need a modern web portal in React where our agency clients can log in, view project analytics, download invoices, and chat with our team. Need this done quickly.',
  },
  {
    id: 'booking-app',
    label: 'Clinic Booking App',
    tag: 'Healthcare / Mobile',
    catches: 'Detects Stripe constraint + missing HIPAA/platform',
    text: 'Create a user-friendly mobile app for booking doctor appointments with email reminders, patient profiles, and online payment via Stripe.',
  },
  {
    id: 'redesign',
    label: 'Startup Website Redesign',
    tag: 'Marketing',
    catches: 'Flags "super clean" & unstated CRM name',
    text: 'Looking to refresh our company website to look super clean and high-converting. Should include a pricing page, blog, and lead capture form connected to our CRM.',
  },
];

/**
 * Format an editable project brief into clean Markdown / plain text for clipboard copy.
 */
export function formatBriefForCopy(projectTitle, brief) {
  const formatList = (items, emptyFallback = 'None specified') =>
    items && items.length > 0
      ? items.map((item) => `- ${item}`).join('\n')
      : `- ${emptyFallback}`;

  return [
    `# ${projectTitle || 'Untitled Project Brief'}`,
    '',
    '## Project Overview',
    brief.overview || 'To Be Confirmed',
    '',
    '## Project Objectives',
    formatList(brief.objectives, 'To Be Confirmed'),
    '',
    '## Confirmed Deliverables',
    formatList(brief.deliverables, 'To Be Confirmed'),
    '',
    '## Confirmed Features',
    formatList(brief.features, 'To Be Confirmed'),
    '',
    '## Technical Constraints',
    formatList(brief.technicalConstraints, 'None explicitly stated'),
    '',
    '## Project Timeline',
    brief.timeline || 'To Be Confirmed',
    '',
    '## Additional Requirements',
    brief.additionalRequirements || 'To Be Confirmed',
    '',
    '---',
    'Generated with BriefReady (Review and confirm all open items with the client before sign-off.)',
  ].join('\n');
}

/**
 * Format clarification questions into a numbered checklist for sending to a client.
 */
export function formatQuestionsForCopy(questions, projectTitle) {
  if (!questions || questions.length === 0) {
    return 'No clarification questions.';
  }

  const lines = questions.map(
    (q, idx) => `${idx + 1}. [${q.priority} Priority] ${q.question}`
  );

  return [
    `Clarification Questions${projectTitle ? ` — ${projectTitle}` : ''}`,
    '',
    ...lines,
  ].join('\n');
}

/**
 * Format clarification questions into a polite, ready-to-send client email draft.
 */
export function formatQuestionsAsEmail(questions, projectTitle, user = null) {
  const title = projectTitle || 'your project';
  const lines =
    questions && questions.length > 0
      ? questions.map((q, idx) => `${idx + 1}. ${q.question}`)
      : ['1. Could you share any additional scope or timeline details?'];

  const signOff =
    user && !user.isGuest && user.name
      ? `${user.name}${user.role ? ` — ${user.role}` : ''}`
      : '';

  return [
    `Subject: Quick Clarification Questions — ${title}`,
    '',
    'Hi,',
    '',
    `Thanks for sharing the initial details for ${title}. To ensure we scope everything accurately and avoid surprises, could you please clarify the following points?`,
    '',
    ...lines,
    '',
    'Once we confirm these details, I will finalize the project brief and timeline.',
    '',
    'Best regards,',
    ...(signOff ? [signOff] : []),
  ].join('\n');
}
