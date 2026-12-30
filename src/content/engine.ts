export const engineCopy = {
  title: 'OUTGROW ENGINE',
  tagline: 'Engineering Growth Through Strategy, Creativity & Performance.',
  welcome: 'WELCOME TO THE OUTGROW ENGINE.',
  description: 'Explore the systems behind intelligent business growth.',
  example: 'Illustrative campaign · fictional consultation service',
  systems: [
    { id: 'strategy', name: 'Strategy', heading: 'Growth Begins With Understanding.', description: 'Choose an audience need. Research turns that need into a brief the creative team can test.' },
    { id: 'creativity', name: 'Creativity', heading: 'Attention Is Designed.', description: 'Compare two original concepts responding to the same brief. Choose the message to carry into distribution.' },
    { id: 'distribution', name: 'Distribution', heading: 'Put Strategy Into Motion.', description: 'Connect your selected concept with an audience, placement and an illustrative budget allocation.' },
    { id: 'optimization', name: 'Optimization', heading: 'Performance Is Never Static.', description: 'Read simulated observations, then choose the next question. These examples cannot establish real outcomes.' },
  ],
  needs: {
    time: { label: 'Save time', question: 'Which recurring decisions consume the most time?', brief: 'Offer a focused consultation that identifies one task to simplify.', hooks: ['Make room for the work that matters.', 'One conversation. A clearer working week.'] },
    clarity: { label: 'Gain clarity', question: 'What uncertainty keeps the next decision on hold?', brief: 'Offer a focused consultation that maps the next practical decision.', hooks: ['See your next step clearly.', 'Turn a difficult decision into a practical plan.'] },
  },
  channels: {
    search: { label: 'Google Search', rationale: 'Reach people actively searching for help. Match the consultation message to a specific question.', allocation: 'Illustrative allocation: 70% search / 30% creative testing', audience: 'People expressing relevant intent through a search', deployment: 'A focused search ad leading to a consultation page' },
    social: { label: 'Meta', rationale: 'Introduce the need through a visual story. Test whether the message earns attention before expanding reach.', allocation: 'Illustrative allocation: 60% discovery / 40% creative testing', audience: 'A relevant audience that may not be actively searching', deployment: 'Two feed concepts tested with a consistent consultation page' },
  },
  assumptions: 'Hypothetical projections, not a forecast. Fractional customers represent expected averages. Revenue excludes costs and does not measure profit. Conversion rate and lead cost are assumed constant.',
} as const;
export type System = typeof engineCopy.systems[number]['id'];
export type EngineView = 'intro' | 'overview' | System | 'simulator';
export type Campaign = { need: 'time' | 'clarity'; concept: 0 | 1; channel: 'search' | 'social' };
