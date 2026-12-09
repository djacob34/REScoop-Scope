// Indicative 2027 delivery plan (planning assumptions, not contractual dates).
// Internal review = two working days before each client presentation.
// If a gate slips, downstream dates are rebaselined; the gate is never bypassed.

export const CHART_START = '2027-01-04';
export const CHART_END = '2027-04-30';

export type Kind = 'phase' | 'batch' | 'design' | 'odoo' | 'contact' | 'review';

export interface Bar { label: string; start: string; end: string; kind: Kind; note?: string; short?: string }
export interface Milestone {
  label: string;
  date: string;
  gate?: boolean;
  /** Shown in the key-dates summary. */
  key?: boolean;
  internalReview?: string;
  note?: string;
}
export interface Lane { id: string; title: string; bars: Bar[]; milestones: Milestone[]; stacked?: boolean }

export const lanes: Lane[] = [
  {
    id: 'discovery',
    title: 'Discovery and kickoffs',
    bars: [{ label: 'Discovery', start: '2027-01-04', end: '2027-01-15', kind: 'phase', short: '' }],
    milestones: [
      { label: 'Functional project management kickoff', date: '2027-01-04', key: true, note: 'Roles, access, schedule, dependencies, approvals' },
      { label: 'Creative kickoff', date: '2027-01-06', key: true, note: 'Suggested date, to confirm' },
      { label: 'Discovery findings and strategic direction approved', date: '2027-01-15', gate: true, key: true, internalReview: '2027-01-13' },
    ],
  },
  {
    id: 'ia',
    title: 'IA and user journeys',
    bars: [{ label: 'IA and user journeys', start: '2027-01-11', end: '2027-01-22', kind: 'phase', short: 'IA, journeys' }],
    milestones: [
      { label: 'Sitemap and template scope approved', date: '2027-01-22', gate: true, key: true, internalReview: '2027-01-20' },
    ],
  },
  {
    id: 'wire',
    title: 'Wireframes and copy',
    stacked: true,
    bars: [
      { label: 'B1 Homepage', start: '2027-01-25', end: '2027-01-26', kind: 'batch' },
      { label: 'B2 Priority pages', start: '2027-01-27', end: '2027-01-29', kind: 'batch' },
      { label: 'B3 Collections', start: '2027-02-01', end: '2027-02-02', kind: 'batch' },
      { label: 'B4 Functional', start: '2027-02-03', end: '2027-02-05', kind: 'batch' },
    ],
    milestones: [
      { label: 'Batch 1 wireframe and copy approved', date: '2027-02-01', internalReview: '2027-01-26', note: 'Presented 28 Jan' },
      { label: 'Batch 2 wireframes and copy approved', date: '2027-02-04', internalReview: '2027-01-29', note: 'Presented 2 Feb' },
      { label: 'Batch 3 wireframes and copy approved', date: '2027-02-08', internalReview: '2027-02-02', note: 'Presented 4 Feb' },
      { label: 'All wireframes and copy approved', date: '2027-02-11', gate: true, key: true, internalReview: '2027-02-05', note: 'Batch 4 presented 9 Feb' },
    ],
  },
  {
    id: 'home',
    title: 'Homepage: visual design directions and design',
    bars: [{ label: 'Visual design directions and full homepage', start: '2027-01-25', end: '2027-02-08', kind: 'design', short: '' }],
    milestones: [
      { label: 'Visual design directions, round 1', date: '2027-01-29', key: true, internalReview: '2027-01-27' },
      { label: 'Visual design directions, round 2', date: '2027-02-03', key: true, internalReview: '2027-02-01' },
      { label: 'Full homepage presented', date: '2027-02-08', internalReview: '2027-02-04' },
      { label: 'Homepage creative approval', date: '2027-02-10', gate: true, key: true, note: 'The other batches follow its design' },
    ],
  },
  {
    id: 'ui',
    title: 'High-fidelity design batches',
    stacked: true,
    bars: [
      { label: 'B2 Priority pages', start: '2027-02-10', end: '2027-02-17', kind: 'design', short: 'B2' },
      { label: 'B3 Collections', start: '2027-02-15', end: '2027-02-24', kind: 'design', short: 'B3' },
      { label: 'B4 Functional', start: '2027-02-18', end: '2027-02-24', kind: 'design', short: 'B4' },
    ],
    milestones: [
      { label: 'Batch 2 design approved', date: '2027-02-23', internalReview: '2027-02-17', note: 'Presented 19 Feb' },
      { label: 'Batch 3 design approved', date: '2027-02-26', internalReview: '2027-02-22', note: 'Presented 24 Feb' },
      { label: 'Final design approval and handoff', date: '2027-03-02', gate: true, key: true, internalReview: '2027-02-24', note: 'Batch 4 presented 26 Feb' },
    ],
  },
  {
    id: 'build',
    title: 'Craft development',
    bars: [
      { label: 'Technical assessment, validating wireframes against Craft', start: '2027-01-25', end: '2027-02-11', kind: 'review', short: '' },
      { label: 'Craft development on staging', start: '2027-02-15', end: '2027-03-26', kind: 'phase', short: 'Craft development on staging', note: 'Approved homepage foundations first; later batches as they are approved' },
    ],
    milestones: [{ label: 'Development feature complete', date: '2027-03-26', key: true }],
  },
  {
    id: 'qa',
    title: 'Content validation, QA and acceptance',
    bars: [
      { label: 'CMS adaptation, content validation and QA', start: '2027-03-22', end: '2027-04-09', kind: 'phase', short: 'Validation and QA' },
      { label: 'Client user acceptance testing', start: '2027-04-12', end: '2027-04-16', kind: 'review', short: '' },
    ],
    milestones: [
      { label: 'Staging ready for client user acceptance testing', date: '2027-04-09', key: true },
      { label: 'Client user acceptance testing complete', date: '2027-04-16', gate: true, key: true },
    ],
  },
  {
    id: 'launch',
    title: 'Launch, handover, stabilisation',
    bars: [
      { label: 'Launch and handover', start: '2027-04-19', end: '2027-04-23', kind: 'phase', short: '' },
      { label: 'Stabilisation', start: '2027-04-26', end: '2027-04-30', kind: 'review', short: '' },
    ],
    milestones: [
      { label: 'Website launch', date: '2027-04-23', gate: true, key: true },
      { label: 'Handover and stabilisation complete', date: '2027-04-30', key: true },
    ],
  },
  {
    id: 'odoo',
    title: 'Members’ space (Odoo)',
    bars: [{ label: 'Members’ space UX and key copy, with the Odoo contractor', start: '2027-03-08', end: '2027-03-26', kind: 'odoo', short: 'UX and copy' }],
    milestones: [
      { label: 'Members’ space UX and key copy handoff', date: '2027-03-26', key: true },
      { label: 'Public website connection verified', date: '2027-04-14', note: 'During client user acceptance testing; date to agree with the Odoo contractor' },
    ],
  },
  {
    id: 'contact',
    title: 'Client contact',
    bars: [{ label: 'Sara Tachelet main contact', start: '2027-01-04', end: '2027-02-12', kind: 'contact', short: 'Sara Tachelet, main contact', note: 'During Óscar Güell’s leave, January to mid-February' }],
    milestones: [],
  },
];

export const batches = [
  {
    id: 'B1', name: 'Homepage', gate: true,
    wire: 'Week 4', design: 'Weeks 4–6', approval: 'Week 6',
    scope: ['Homepage'],
    focus: 'The homepage approval. Later batches follow its design.',
  },
  {
    id: 'B2', name: 'Priority editorial pages',
    wire: 'Week 4', design: 'Weeks 6–7', approval: 'Week 8',
    scope: ['About us', 'Membership', 'Policy', 'Services', 'Starters', 'The REScoop Model', 'Working groups', 'Model Assessment Tool and checklist'],
    focus: 'Each page individually designed. The approved designs define the flexible template’s modules.',
  },
  {
    id: 'B3', name: 'Content collections',
    wire: 'Week 5', design: 'Weeks 7–8', approval: 'Week 8',
    scope: ['News and events listing', 'Editorial and event detail', 'Publication listing and detail', 'EU projects listing'],
    focus: 'Discoverability and consistency across hundreds of existing records.',
  },
  {
    id: 'B4', name: 'Functional and utility',
    wire: 'Week 5', design: 'Weeks 7–8', approval: 'Week 9',
    scope: ['Network directory and map', 'Policy Tracker', 'Search', 'Forms', 'Login and members’ entry', 'Legal and 404'],
    focus: 'Interaction states and continuity with existing functionality.',
  },
];

// ---- date helpers (UTC) ----
const DAY = 86_400_000;
export const toDate = (iso: string) => new Date(iso + 'T00:00:00Z');
export const dayIndex = (iso: string) => Math.round((toDate(iso).getTime() - toDate(CHART_START).getTime()) / DAY);
export const totalDays = dayIndex(CHART_END) + 1;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const fmt = (iso: string) => { const d = toDate(iso); return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`; };
export const fmtLong = (iso: string) => { const d = toDate(iso); return `${WEEKDAYS[d.getUTCDay()]} ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`; };
export const fmtRange = (a: string, b: string) => (a === b ? fmt(a) : `${fmt(a)} – ${fmt(b)}`);
/** Project week, counted from the kickoff week (week 1). */
export const wkNo = (iso: string) => Math.floor(dayIndex(iso) / 7) + 1;
export const wk = (iso: string) => `Week ${wkNo(iso)}`;
export const wkRange = (a: string, b: string) => (wkNo(a) === wkNo(b) ? wk(a) : `Weeks ${wkNo(a)}–${wkNo(b)}`);
export const TOTAL_WEEKS = Math.ceil(totalDays / 7);
export const weeks = (() => {
  const out: { iso: string; index: number; label: string }[] = [];
  for (let i = 0; i < totalDays; i += 7) {
    const d = new Date(toDate(CHART_START).getTime() + i * DAY);
    out.push({ iso: d.toISOString().slice(0, 10), index: i, label: String(d.getUTCDate()) });
  }
  return out;
})();
export const months = (() => {
  const out: { name: string; start: number; days: number }[] = [];
  let cur = -1;
  for (let i = 0; i < totalDays; i++) {
    const d = new Date(toDate(CHART_START).getTime() + i * DAY);
    if (d.getUTCMonth() !== cur) { cur = d.getUTCMonth(); out.push({ name: ['January', 'February', 'March', 'April'][cur] ?? MONTHS[cur], start: i, days: 0 }); }
    out[out.length - 1].days++;
  }
  return out;
})();

// Guard: every bar and milestone sits inside the chart, on a weekday, after its internal review.
for (const l of lanes) {
  for (const b of l.bars) if (dayIndex(b.start) < 0 || dayIndex(b.end) >= totalDays || b.end < b.start) throw new Error('Bad bar ' + b.label);
  for (const m of l.milestones) {
    if (dayIndex(m.date) < 0 || dayIndex(m.date) >= totalDays) throw new Error('Bad milestone ' + m.label);
    if (m.internalReview && m.internalReview >= m.date) throw new Error('Internal review after milestone ' + m.label);
    const wd = toDate(m.date).getUTCDay();
    if (wd === 0 || wd === 6) throw new Error('Weekend milestone ' + m.label);
  }
}

// ---- Phase plans for the editorial plan graphic (D1) ----
// Colour encodes phase, in brand order: navy, blue, sky, green, yellow.
export const PHASE = { discovery: '#164384', structure: '#086ea0', design: '#189bb9', build: '#7ebb47', launch: '#fbb81d' } as const;
export interface PlanSeg { start: string; end: string; color: string; style?: 'solid' | 'outline' | 'thin'; label?: string }
export interface PlanRow { label: string; segs: PlanSeg[]; role?: string }
/** A milestone, drawn as a numbered node on the row it belongs to. */
export interface PlanGate { date: string; label: string; row: number; strong?: boolean }

/** The whole programme in five phases (proposal cover). */
export const coverPlan: { rows: PlanRow[]; gates: PlanGate[] } = {
  rows: [
    { label: 'Discovery', segs: [{ start: '2027-01-04', end: '2027-01-15', color: PHASE.discovery }] },
    { label: 'Structure, wireframes and copy', segs: [{ start: '2027-01-11', end: '2027-02-11', color: PHASE.structure }] },
    { label: 'Visual design', segs: [{ start: '2027-01-25', end: '2027-03-02', color: PHASE.design }] },
    { label: 'Craft assessment and development', segs: [{ start: '2027-01-25', end: '2027-02-11', color: PHASE.build, style: 'outline' }, { start: '2027-02-15', end: '2027-03-26', color: PHASE.build }] },
    { label: 'Testing, launch and handover', segs: [{ start: '2027-03-22', end: '2027-04-23', color: PHASE.launch }, { start: '2027-04-26', end: '2027-04-30', color: PHASE.launch, style: 'outline' }] },
  ],
  gates: [
    { date: '2027-01-22', label: 'Sitemap and templates approved', row: 1 },
    { date: '2027-02-10', label: 'Homepage design approved', row: 2 },
    { date: '2027-02-11', label: 'All wireframes and copy approved', row: 1 },
    { date: '2027-03-02', label: 'All designs approved', row: 2 },
    { date: '2027-04-16', label: 'Client user acceptance testing complete', row: 4 },
    { date: '2027-04-23', label: 'Launch', row: 4, strong: true },
  ],
};

/** The full plan for the delivery timeline. */
export const fullPlan: { rows: PlanRow[]; gates: PlanGate[] } = {
  rows: [
    { label: 'Discovery and kickoffs', role: 'Danielle, UX specialist', segs: [{ start: '2027-01-04', end: '2027-01-15', color: PHASE.discovery }] },
    { label: 'Information architecture and journeys', role: 'UX specialist, Danielle', segs: [{ start: '2027-01-11', end: '2027-01-22', color: PHASE.structure }] },
    { label: 'Wireframes and copy, four batches', role: 'Danielle', segs: [{ start: '2027-01-25', end: '2027-02-11', color: PHASE.structure }] },
    { label: 'Homepage: two visual design directions, then the full page', role: 'UI designer', segs: [{ start: '2027-01-25', end: '2027-02-10', color: PHASE.design }] },
    { label: 'Visual design, batches 2 to 4', role: 'UI designer', segs: [{ start: '2027-02-10', end: '2027-03-02', color: PHASE.design }] },
    { label: 'Craft technical assessment', role: 'Craft developer', segs: [{ start: '2027-01-25', end: '2027-02-11', color: PHASE.build, style: 'outline' }] },
    { label: 'Craft development', role: 'Craft developer, development PM', segs: [{ start: '2027-02-15', end: '2027-03-26', color: PHASE.build }] },
    { label: 'Members’ space UX and key copy, with the Odoo contractor', role: 'UX specialist, Danielle', segs: [{ start: '2027-03-08', end: '2027-03-26', color: PHASE.structure, style: 'thin' }] },
    { label: 'Testing and user acceptance', role: 'Whole team', segs: [{ start: '2027-03-22', end: '2027-04-16', color: PHASE.launch }] },
    { label: 'Launch and stabilisation', role: 'Whole team', segs: [{ start: '2027-04-19', end: '2027-04-23', color: PHASE.launch }, { start: '2027-04-26', end: '2027-04-30', color: PHASE.launch, style: 'outline' }] },
  ],
  gates: [
    { date: '2027-01-15', label: 'Discovery findings approved', row: 0 },
    { date: '2027-01-22', label: 'Sitemap and templates approved', row: 1 },
    { date: '2027-02-10', label: 'Homepage design approved', row: 3 },
    { date: '2027-02-11', label: 'All wireframes and copy approved', row: 2 },
    { date: '2027-03-02', label: 'All designs approved', row: 4 },
    { date: '2027-03-26', label: 'Members’ space handoff', row: 7 },
    { date: '2027-04-16', label: 'Client user acceptance testing complete', row: 8 },
    { date: '2027-04-23', label: 'Launch', row: 9, strong: true },
  ],
};
