export type IntegrationState = 'implemented' | 'partial' | 'planned';

export interface Integration {
  id: string;
  name: string;
  category: string;
  state: IntegrationState;
  description: string;
}

// States verified against the Brain vault's development-reference
// Architecture/Integration-Architecture.md and Development-Index.md
// (2026-10-06). Keep the order implemented → partial → planned.
export const integrations: Integration[] = [
  {
    id: 'online-payments',
    name: 'Online card payments',
    category: 'Payments',
    state: 'implemented',
    description: 'Card payments at online checkout through a connected payment provider, recorded against the order they settle. Online orders confirm after payment.',
  },
  {
    id: 'booking-widget',
    name: 'Booking widget embed',
    category: 'Website & calendars',
    state: 'implemented',
    description: 'Embed the booking checkout on your own site, with an allow-list of the domains permitted to show it.',
  },
  {
    id: 'ai-providers',
    name: 'Anthropic, OpenAI, Ollama',
    category: 'AI',
    state: 'implemented',
    description: 'The AI Copilot runs on Anthropic. On the Scale plan you can choose the provider, with your own API key or a self-hosted Ollama model.',
  },
  {
    id: 'mcp',
    name: 'Claude & ChatGPT (MCP)',
    category: 'AI',
    state: 'implemented',
    description: 'Connect an outside AI assistant to your account with a revocable access token that carries a staff role.',
  },
  {
    id: 'stormglass',
    name: 'Stormglass',
    category: 'Weather & email',
    state: 'implemented',
    description: 'Hourly wind, wave, swell, water-temperature, and tide data for each of your spots, shown beside the schedule.',
  },
  {
    id: 'email',
    name: 'Email delivery',
    category: 'Weather & email',
    state: 'implemented',
    description: 'Booking confirmations, cancellations, and messages to a session’s or trip’s participants, sent from RidgeHQ.',
  },
  {
    id: 'ical',
    name: 'Calendar feed (iCal)',
    category: 'Website & calendars',
    state: 'implemented',
    description: 'A private, read-only subscription feed of your sessions for Google, Apple, or Outlook calendars, with no customer data in it.',
  },
  {
    id: 'more-payment-providers',
    name: 'More payment providers',
    category: 'Payments',
    state: 'partial',
    description: 'Further payment providers are partly built and not ready to rely on. Ask us which one is live for your country and currency.',
  },
  {
    id: 'agency-certifications',
    name: 'PADI / SSI',
    category: 'Records & accounting',
    state: 'planned',
    description: 'Agency-system integration is on the roadmap. Today, certifications are recorded and verified by your staff in RidgeHQ.',
  },
  {
    id: 'accounting-export',
    name: 'Accounting export',
    category: 'Records & accounting',
    state: 'planned',
    description: 'An export to accounting software is planned. Today, reports and fee statements are available in RidgeHQ and as CSV.',
  },
];
