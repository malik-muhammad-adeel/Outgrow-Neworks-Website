export const explorationCopy = {
  title: 'Make the next decision clearer.',
  intro: 'Five practical ways to prepare a brief, explore service fit, and inspect the work behind a conversation. Your choices stay in this page and are not submitted.',
  tools: ['Growth Blueprint', 'Service Fit Finder', 'Creative Decision Lab', 'Work in Context', 'Proof and Methods'] as const,
  goals: { leads: 'Generate qualified leads', website: 'Improve the website journey', brand: 'Clarify the brand' },
  stages: { starting: 'Starting a new initiative', improving: 'Improving an existing system' },
  constraints: { time: 'Limited team capacity', clarity: 'Unclear priorities', measurement: 'Unreliable measurement' },
  agenda: { leads: 'Define a qualified lead and the offer that earns a conversation.', website: 'Map the key visitor task and where the current journey breaks down.', brand: 'Identify the audience, promise and points of confusion in the current message.' },
  constraintAdvice: { time: 'Agree on who supplies content and who owns each decision.', clarity: 'Choose one priority and list the assumptions that need evidence.', measurement: 'Review tracking and agree on a useful baseline before changing spend.' },
  challenges: { demand: 'Reach potential customers', experience: 'Improve the digital experience', visibility: 'Build search visibility' },
  intent: { discovery: { label: 'Discovering the topic', a: 'Make space for a new skill.', b: 'A practical workshop, one useful idea at a time.', rationale: 'An unfamiliar audience needs a clear reason to care. Lead with the practical benefit before explaining the format.' }, evaluation: { label: 'Evaluating an option', a: 'See what the workshop includes.', b: 'Compare the format. Choose your next step.', rationale: 'An evaluating audience needs specifics. Give the format and decision criteria more prominence than broad inspiration.' } },
} as const;
