// Shared mock data + route types for the wired app.
// Hardcoded on purpose — every screen pulls from here so cross-screen
// navigation (dashboard → agent → call → lead) refers to the same records.

export type Outcome = 'hot' | 'warm' | 'qualified' | 'cold' | 'dnc';
export type AgentStatus = 'live' | 'paused' | 'draft';

export interface Agent {
  id: string;
  name: string;
  tone: string;
  language: string;
  status: AgentStatus;
  phone: string;
  calls7d: number;
  hot7d: number;
  hotRate: string;
  lastEdit: string;
  color: string;
  seed: number;
  systemPrompt: string;
  /** Which of the 4 TOONHUB figurine slots this agent shows in carousels. */
  figurine: 0 | 1 | 2 | 3;
}

export interface Lead {
  id: string;
  name: string;
  company: string;
  title: string;
  phone: string;
  status: Outcome;
  score: number;
  lastTouch: string;
  agentId: string;
  initials: string;
  // detail fields
  pain?: string;
  spend?: string;
  locations?: string;
  nextStep?: string;
  source?: string;
}

export interface CallRecord {
  id: string;
  time: string;
  leadId: string;
  agentId: string;
  outcome: Outcome;
  duration: string;
  score: number;
  preview: string;
  transcript: TranscriptLine[];
  summary?: string;
  highlights?: string[];
}

export interface TranscriptLine {
  time: string;
  speaker: 'Pipe' | string;
  line: string;
  highlight?: boolean;
}

export interface InboxItem {
  id: string;
  leadId: string;
  callId?: string;
  type: string;
  preview: string;
  when: string;
  kind: Outcome;
  unread: boolean;
  reason?: string;
}

// ---------------------------------------------------------------------------
// AGENTS
// ---------------------------------------------------------------------------

export const AGENTS: Agent[] = [
  {
    id: 'lead-qualifier',
    name: 'Outbound Lead Qualifier',
    tone: 'Professional · English (US)',
    language: 'English (US)',
    status: 'live',
    phone: '+1 (415) 555-0142',
    calls7d: 847,
    hot7d: 34,
    hotRate: '4.0%',
    lastEdit: '2h ago',
    color: 'var(--teal)',
    seed: 1,
    figurine: 0,
    systemPrompt:
      "# Role\nYou are Pipe, an SDR for VoiceWire. You're calling cold leads from a B2B SaaS list to qualify them and book a demo if they fit.\n\n# Tone\nProfessional. Confident but not pushy. Match their pace. Use their name once, sparingly.\n\n# Qualification (BANT)\n- Budget: do they have $500+/mo for outbound tools\n- Authority: are they VP+ or director with sign-off\n- Need: 2+ SDRs OR cold calling pain",
  },
  {
    id: 'demo-booker',
    name: 'SaaS Demo Booker',
    tone: 'Friendly · English (US)',
    language: 'English (US)',
    status: 'live',
    phone: '+1 (415) 555-0188',
    calls7d: 1247,
    hot7d: 41,
    hotRate: '3.3%',
    lastEdit: 'yesterday',
    color: 'var(--brass)',
    seed: 2,
    figurine: 1,
    systemPrompt:
      "# Role\nYou book demos for VoiceWire prospects already shown interest in the pricing page.\n\n# Tone\nFriendly, helpful, low-pressure.\n\n# Goal\nFind a 20-minute window that works. Confirm timezone. Send the calendar invite during the call.",
  },
  {
    id: 'renewal-reminder',
    name: 'Renewal Reminder',
    tone: 'Direct · Spanish (MX)',
    language: 'Spanish (MX)',
    status: 'live',
    phone: '+52 55 1234 9999',
    calls7d: 324,
    hot7d: 8,
    hotRate: '2.5%',
    lastEdit: '3d ago',
    color: 'var(--status-qualified)',
    seed: 3,
    figurine: 2,
    systemPrompt:
      "# Role\nYou call customers 14 days before renewal to confirm continuation and surface any blockers.\n\n# Tone\nDirect. Respectful of their time.",
  },
  {
    id: 'nps-bot',
    name: 'NPS Survey Bot',
    tone: 'Casual · English (US)',
    language: 'English (US)',
    status: 'paused',
    phone: '—',
    calls7d: 0,
    hot7d: 0,
    hotRate: '—',
    lastEdit: '2w ago',
    color: 'var(--fg-muted)',
    seed: 4,
    figurine: 3,
    systemPrompt:
      "# Role\nYou run a 3-question NPS survey post-deploy.\n\n# Tone\nCasual, quick, no upsell.",
  },
  {
    id: 'winback',
    name: 'Win-Back Closer',
    tone: 'Consultative · English (US)',
    language: 'English (US)',
    status: 'draft',
    phone: '—',
    calls7d: 0,
    hot7d: 0,
    hotRate: '—',
    lastEdit: 'just now',
    color: 'var(--fg-muted)',
    seed: 5,
    figurine: 0,
    systemPrompt: '# Role\nDraft — not yet deployed.',
  },
];

export const getAgent = (id: string) => AGENTS.find((a) => a.id === id);

// ---------------------------------------------------------------------------
// LEADS
// ---------------------------------------------------------------------------

export const LEADS: Lead[] = [
  {
    id: 'marcus-reilly',
    name: 'Marcus Reilly',
    company: 'Northwind Auto',
    title: 'CEO',
    phone: '+1 415 555 0142',
    status: 'hot',
    score: 92,
    lastTouch: 'Today 2:47p',
    agentId: 'lead-qualifier',
    initials: 'MR',
    pain: 'SDR turnover',
    spend: '$4,000 / mo',
    locations: '4',
    nextStep: 'Demo · Tue 1pm',
    source: 'Imported · q4-outbound-saas.csv',
  },
  {
    id: 'priya-sharma',
    name: 'Priya Sharma',
    company: 'Lattice HR',
    title: 'VP Product',
    phone: '+1 415 555 0203',
    status: 'hot',
    score: 87,
    lastTouch: 'Today 2:09p',
    agentId: 'lead-qualifier',
    initials: 'PS',
    pain: 'Onboarding flows manual',
    nextStep: 'Patch to product lead',
  },
  {
    id: 'erin-kim',
    name: 'Erin Kim',
    company: 'Linear',
    title: 'Head of RevOps',
    phone: '+1 415 555 0277',
    status: 'qualified',
    score: 88,
    lastTouch: 'Today 2:21p',
    agentId: 'demo-booker',
    initials: 'EK',
    nextStep: 'Demo · Fri 2pm',
  },
  {
    id: 'aarav-singh',
    name: 'Aarav Singh',
    company: 'ZipRecruiter',
    title: 'COO',
    phone: '+1 415 555 0099',
    status: 'hot',
    score: 89,
    lastTouch: 'Today 1:54p',
    agentId: 'lead-qualifier',
    initials: 'AS',
    pain: 'SDR cost killing margins',
    nextStep: 'Patched to Alex',
  },
  {
    id: 'sam-patel',
    name: 'Sam Patel',
    company: 'Garage Inc',
    title: 'Founder',
    phone: '+1 415 555 0188',
    status: 'warm',
    score: 64,
    lastTouch: 'Today 2:38p',
    agentId: 'lead-qualifier',
    initials: 'SP',
  },
  {
    id: 'renata-volkov',
    name: 'Renata Volkov',
    company: 'Hex Labs',
    title: 'Director Sales',
    phone: '+1 415 555 0561',
    status: 'qualified',
    score: 76,
    lastTouch: 'Today 1:31p',
    agentId: 'demo-booker',
    initials: 'RV',
    nextStep: 'Pricing PDF sent',
  },
  {
    id: 'casey-holloway',
    name: 'Casey Holloway',
    company: 'Mod Op',
    title: 'CMO',
    phone: '+1 415 555 0623',
    status: 'warm',
    score: 58,
    lastTouch: 'Today 1:14p',
    agentId: 'lead-qualifier',
    initials: 'CH',
    nextStep: 'Callback Thu 10am',
  },
  {
    id: 'tomas-iglesias',
    name: 'Tomás Iglesias',
    company: 'Cuesta Bay',
    title: 'CEO',
    phone: '+1 415 555 0817',
    status: 'hot',
    score: 94,
    lastTouch: 'Today 12:51p',
    agentId: 'demo-booker',
    initials: 'TI',
    locations: '5',
    nextStep: 'Volume pricing requested',
  },
  {
    id: 'jordan-park',
    name: 'Jordan Park',
    company: 'Notion',
    title: 'Sales Manager',
    phone: '+1 415 555 0738',
    status: 'cold',
    score: 22,
    lastTouch: 'Today 1:02p',
    agentId: 'lead-qualifier',
    initials: 'JP',
  },
  {
    id: 'diego-vargas',
    name: 'Diego Vargas',
    company: 'Hex',
    title: 'Eng Lead',
    phone: '+1 415 555 0427',
    status: 'dnc',
    score: 0,
    lastTouch: 'Today 1:42p',
    agentId: 'demo-booker',
    initials: 'DV',
  },
  {
    id: 'beth-oconnell',
    name: "Beth O'Connell",
    company: '—',
    title: '—',
    phone: '+1 415 555 0341',
    status: 'cold',
    score: 12,
    lastTouch: 'Today 2:08p',
    agentId: 'lead-qualifier',
    initials: 'BO',
  },
  {
    id: 'hana-mori',
    name: 'Hana Mori',
    company: 'Plaid',
    title: 'AE Manager',
    phone: '+1 415 555 0900',
    status: 'warm',
    score: 52,
    lastTouch: 'Yesterday',
    agentId: 'lead-qualifier',
    initials: 'HM',
  },
];

export const getLead = (id: string) => LEADS.find((l) => l.id === id);

// ---------------------------------------------------------------------------
// CALLS
// ---------------------------------------------------------------------------

const marcusTranscript: TranscriptLine[] = [
  { time: '0:00', speaker: 'Pipe', line: 'Hey Marcus, this is Pipe from VoiceWire. Caught you at an OK time?' },
  { time: '0:04', speaker: 'Marcus', line: "Uh, sure, what's this about?" },
  { time: '0:08', speaker: 'Pipe', line: "Quick one. We help dealerships book service appointments automatically. Northwind's running 4 locations — what are you using today for follow-up calls?" },
  { time: '0:18', speaker: 'Marcus', line: "Yeah, we're spending about $4k a month on cold calling, two SDRs. They're decent but the turnover is brutal.", highlight: true },
  { time: '0:31', speaker: 'Pipe', line: 'That tracks. Most of our customers cut SDR cost by 60-80% in the first quarter. Worth a 15-minute look on Friday?' },
  { time: '0:42', speaker: 'Marcus', line: "Friday's tight. How about Tuesday after lunch?" },
  { time: '0:48', speaker: 'Pipe', line: 'Tuesday 1 PM Pacific — done. I just sent a calendar hold to your address on file.' },
  { time: '0:54', speaker: 'Marcus', line: 'Sounds good. Talk Tuesday.' },
];

const erinTranscript: TranscriptLine[] = [
  { time: '0:00', speaker: 'Pipe', line: "Hi Erin — Pipe from VoiceWire, you booked a demo through the site, calling to confirm." },
  { time: '0:06', speaker: 'Erin', line: 'Yes, hi. I want to talk about how it handles our outbound qualification.' },
  { time: '0:12', speaker: 'Pipe', line: "Perfect. I'll lock 30 minutes — does Friday at 2 PM work for the team?" },
  { time: '0:18', speaker: 'Erin', line: 'Sure, I can do Friday at 2pm if that works.', highlight: true },
];

export const CALLS: CallRecord[] = [
  {
    id: 'c_19f3',
    time: '2:47p',
    leadId: 'marcus-reilly',
    agentId: 'lead-qualifier',
    outcome: 'hot',
    duration: '3:21',
    score: 92,
    preview: "Yeah, we're spending about $4k/month on cold calling…",
    transcript: marcusTranscript,
    summary:
      'Marcus is the CEO of Northwind Auto (4 locations). Spending $4k/mo on cold-call SDRs with high turnover. Open to a 15-min demo. Suggested **Tuesday after lunch**.',
    highlights: ['budget confirmed', 'decision-maker', 'timeline · soft'],
  },
  {
    id: 'c_19f2',
    time: '2:38p',
    leadId: 'sam-patel',
    agentId: 'lead-qualifier',
    outcome: 'warm',
    duration: '2:04',
    score: 64,
    preview: "Right, but I don't have budget for another tool—",
    transcript: [
      { time: '0:00', speaker: 'Pipe', line: 'Hi Sam, Pipe from VoiceWire. Caught you OK?' },
      { time: '0:04', speaker: 'Sam', line: 'Yeah, what is it?' },
      { time: '0:08', speaker: 'Pipe', line: 'We help small teams book demos without burning out SDRs.' },
      { time: '0:14', speaker: 'Sam', line: "Right, but I don't have budget for another tool right now." },
      { time: '0:20', speaker: 'Pipe', line: 'Got it — can I follow up in a quarter?' },
      { time: '0:24', speaker: 'Sam', line: 'Yeah, ping me in January.' },
    ],
  },
  {
    id: 'c_19f1',
    time: '2:21p',
    leadId: 'erin-kim',
    agentId: 'demo-booker',
    outcome: 'qualified',
    duration: '4:32',
    score: 88,
    preview: 'Sure, I can do Friday at 2pm if that works.',
    transcript: erinTranscript,
    summary: 'Erin booked Friday 2pm. Confirmed she runs RevOps and wants demo for outbound qualification.',
    highlights: ['demo booked', 'decision-maker'],
  },
  {
    id: 'c_19f0',
    time: '2:08p',
    leadId: 'beth-oconnell',
    agentId: 'lead-qualifier',
    outcome: 'cold',
    duration: '0:18',
    score: 12,
    preview: 'Voicemail · 18s',
    transcript: [
      { time: '0:00', speaker: 'Pipe', line: '[voicemail tone]' },
      { time: '0:03', speaker: 'Pipe', line: 'Hi, this is Pipe from VoiceWire trying to reach Beth. I can be reached at the number on this caller ID. Thanks.' },
    ],
  },
  {
    id: 'c_19ef',
    time: '1:54p',
    leadId: 'aarav-singh',
    agentId: 'lead-qualifier',
    outcome: 'hot',
    duration: '3:47',
    score: 89,
    preview: 'Honestly, the SDR cost has been killing us…',
    transcript: [
      { time: '0:00', speaker: 'Pipe', line: 'Hi Aarav, this is Pipe from VoiceWire.' },
      { time: '0:05', speaker: 'Aarav', line: "Hey — yeah, what's going on?" },
      { time: '0:09', speaker: 'Pipe', line: 'We replace cold-calling SDRs with an AI voice. How are you running outbound today?' },
      { time: '0:18', speaker: 'Aarav', line: "Honestly, the SDR cost has been killing us. I'd love to look at this.", highlight: true },
      { time: '0:28', speaker: 'Pipe', line: "I'll patch you to Alex right now — hold one sec." },
    ],
    summary: 'COO, budget pain. Patched to Alex live.',
    highlights: ['decision-maker', 'budget pain', 'patched live'],
  },
  {
    id: 'c_19ee',
    time: '1:42p',
    leadId: 'diego-vargas',
    agentId: 'demo-booker',
    outcome: 'dnc',
    duration: '0:09',
    score: 0,
    preview: 'Take me off the list please.',
    transcript: [
      { time: '0:00', speaker: 'Pipe', line: 'Hi Diego, this is Pipe from—' },
      { time: '0:04', speaker: 'Diego', line: 'Take me off the list please.' },
      { time: '0:06', speaker: 'Pipe', line: "Of course. You're now on the do-not-call list. Thanks." },
    ],
  },
  {
    id: 'c_19ed',
    time: '1:31p',
    leadId: 'renata-volkov',
    agentId: 'demo-booker',
    outcome: 'qualified',
    duration: '2:48',
    score: 76,
    preview: 'Send me an email with the pricing.',
    transcript: [
      { time: '0:00', speaker: 'Pipe', line: "Hi Renata, Pipe from VoiceWire, you asked about pricing." },
      { time: '0:08', speaker: 'Renata', line: 'Send me an email with the pricing.' },
      { time: '0:12', speaker: 'Pipe', line: 'On it. Anything specific you want broken out?' },
      { time: '0:18', speaker: 'Renata', line: 'Volume tiers above 5,000 minutes.' },
    ],
  },
  {
    id: 'c_19ec',
    time: '1:14p',
    leadId: 'casey-holloway',
    agentId: 'lead-qualifier',
    outcome: 'warm',
    duration: '1:51',
    score: 58,
    preview: 'Tell me more about how it works—',
    transcript: [
      { time: '0:00', speaker: 'Pipe', line: 'Hi Casey, Pipe from VoiceWire calling for a quick intro.' },
      { time: '0:05', speaker: 'Casey', line: 'Tell me more about how it works.' },
      { time: '0:10', speaker: 'Pipe', line: 'Think of it as a voice operator that does discovery on your cold list.' },
    ],
  },
];

export const getCall = (id: string) => CALLS.find((c) => c.id === id);
export const callsForLead = (leadId: string) => CALLS.filter((c) => c.leadId === leadId);
export const callsForAgent = (agentId: string) => CALLS.filter((c) => c.agentId === agentId);

// ---------------------------------------------------------------------------
// INBOX
// ---------------------------------------------------------------------------

export const INBOX: InboxItem[] = [
  { id: 'i1', leadId: 'marcus-reilly', callId: 'c_19f3', type: 'Hot lead · patch', preview: 'Asked for Tuesday demo. Budget confirmed at ~$4k/mo.', when: '2 min', kind: 'hot', unread: true, reason: 'CEO, budget confirmed ($4k/mo SDR spend), asked for Tuesday demo.' },
  { id: 'i2', leadId: 'priya-sharma', type: 'Hot lead · patch', preview: 'Wants to talk to whoever owns onboarding flows.', when: '38 min', kind: 'hot', unread: true, reason: 'VP Product who owns onboarding — high-fit ICP.' },
  { id: 'i3', leadId: 'erin-kim', callId: 'c_19f1', type: 'Demo booked', preview: 'Friday 2pm · Calendar invite sent.', when: '1h', kind: 'qualified', unread: false },
  { id: 'i4', leadId: 'aarav-singh', callId: 'c_19ef', type: 'Hot lead · patch', preview: 'SDR cost is killing them. Decision-maker.', when: '1h', kind: 'hot', unread: true, reason: 'COO, explicit budget pain. Already patched once — follow up.' },
  { id: 'i5', leadId: 'renata-volkov', callId: 'c_19ed', type: 'Follow-up · email', preview: 'Asked to be emailed pricing. Send within 24h.', when: '2h', kind: 'qualified', unread: false },
  { id: 'i6', leadId: 'casey-holloway', callId: 'c_19ec', type: 'Callback · Thu 10am', preview: 'Was in a meeting. Reschedule confirmed.', when: '3h', kind: 'warm', unread: false },
  { id: 'i7', leadId: 'tomas-iglesias', type: 'Hot lead · patch', preview: '5 locations. Asked about volume pricing.', when: '4h', kind: 'hot', unread: false, reason: '5-location CEO asking volume pricing — multi-seat opportunity.' },
  { id: 'i8', leadId: 'beth-oconnell', callId: 'c_19f0', type: 'Voicemail · 18s', preview: "Couldn't catch the company. Left callback number.", when: '5h', kind: 'cold', unread: false },
];

export const getInboxItem = (id: string) => INBOX.find((i) => i.id === id);

// ---------------------------------------------------------------------------
// ACTIVITY (dashboard feed)
// ---------------------------------------------------------------------------

export interface ActivityEvent {
  tone: 'hot' | 'qual' | 'cold';
  who: string;
  agentId?: string;
  what: string;
  when: string;
  leadId?: string;
  inboxId?: string;
}

export const ACTIVITY: ActivityEvent[] = [
  { tone: 'hot', who: 'Outbound Lead Qualifier', agentId: 'lead-qualifier', what: 'patched a hot lead — Marcus from Northwind', when: '2 min ago', leadId: 'marcus-reilly', inboxId: 'i1' },
  { tone: 'qual', who: 'SaaS Demo Booker', agentId: 'demo-booker', what: 'booked a demo for Friday 2pm', when: '14 min ago', leadId: 'erin-kim', inboxId: 'i3' },
  { tone: 'hot', who: 'Outbound Lead Qualifier', agentId: 'lead-qualifier', what: 'patched a hot lead — Priya at Lattice', when: '38 min ago', leadId: 'priya-sharma', inboxId: 'i2' },
  { tone: 'cold', who: 'Renewal Reminder', agentId: 'renewal-reminder', what: 'left voicemail · 14 leads remaining', when: '1h ago' },
  { tone: 'qual', who: 'SaaS Demo Booker', agentId: 'demo-booker', what: 'qualified Erin from Linear', when: '2h ago', leadId: 'erin-kim' },
];
