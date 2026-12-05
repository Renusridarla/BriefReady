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
