// Indicative 2027 delivery plan. Source: current decisions of 9 December 2026.
// Dates are ISO (YYYY-MM-DD). All dates are proposals, subject to award,
// access and team availability. Changing a gate rebaselines downstream dates.

export const CHART_START = '2027-01-04';
export const CHART_END = '2027-04-30';

export type Kind = 'phase' | 'batch' | 'design' | 'odoo' | 'contact' | 'review';

export interface Bar {
  label: string;
  start: string;
  end: string;
  kind: Kind;
  note?: string;
  /** Label drawn inside the chart bar ('' = none; the lane title names it). */
  short?: string;
}

export interface Milestone {
  label: string;
  date: string;
  short: string;
  /** Client approval gate (true) or working milestone (false). */
  gate?: boolean;
  /** Internal review date two working days before a client presentation. */
  internalReview?: string;
  note?: string;
}

export interface Lane {
  id: string;
  title: string;
  bars: Bar[];
  milestones: Milestone[];
  /** Draw bars on separate sub-rows (for overlapping bars). */
  stacked?: boolean;
}

export const lanes: Lane[] = [
  {
    id: 'kickoff',
    title: 'Kickoffs and discovery',
    bars: [{ label: 'Discovery', start: '2027-01-04', end: '2027-01-15', kind: 'phase', short: '' }],
    milestones: [
      { label: 'Functional and project management kickoff', short: 'Functional kickoff', date: '2027-01-04', note: 'Access, roles, cadence and dependencies' },
      { label: 'Creative kickoff', short: 'Creative kickoff', date: '2027-01-06', note: 'Suggested date, to confirm' },
      { label: 'Discovery outputs approved', short: 'Discovery approved', date: '2027-01-15', gate: true, internalReview: '2027-01-13' },
    ],
  },
  {
    id: 'ia',
    title: 'Information architecture and journeys',
    bars: [{ label: 'IA and user journeys', start: '2027-01-11', end: '2027-01-22', kind: 'phase', short: 'IA, journeys' }],
    milestones: [
      { label: 'Sitemap, IA and scope approved', short: 'IA approved', date: '2027-01-22', gate: true, internalReview: '2027-01-20' },
    ],
  },
  {
    id: 'wire',
    title: 'Wireframes and English copy (four rolling batches)',
    bars: [
      { label: 'B1 Homepage', start: '2027-01-25', end: '2027-01-26', kind: 'batch' },
      { label: 'B2 Priority pages', start: '2027-01-27', end: '2027-01-29', kind: 'batch' },
      { label: 'B3 Collections', start: '2027-02-01', end: '2027-02-02', kind: 'batch' },
      { label: 'B4 Functional', start: '2027-02-03', end: '2027-02-05', kind: 'batch' },
    ],
    milestones: [
      { label: 'Integrated wireframes and copy approval target', short: 'Wireframes and copy', date: '2027-02-05', gate: true, internalReview: '2027-02-03', note: 'Or early the following week if feedback requires' },
    ],
  },
  {
    id: 'home',
    title: 'Homepage design (creative gate)',
    bars: [{ label: 'Homepage visual design', start: '2027-01-25', end: '2027-02-05', kind: 'design', short: '' }],
    milestones: [
      { label: 'Hero direction review, round 1', short: 'Hero round 1', date: '2027-01-29', internalReview: '2027-01-27' },
      { label: 'Hero direction round 2 and full homepage approval', short: 'Hero round 2 + homepage approval', date: '2027-02-05', gate: true, internalReview: '2027-02-03', note: 'No production high-fidelity design for other batches before this approval' },
    ],
  },
  {
    id: 'ui',
    title: 'High-fidelity design (following the approved homepage)',
    stacked: true,
    bars: [
      { label: 'B2 Priority pages', start: '2027-02-08', end: '2027-02-12', kind: 'design', short: 'B2' },
      { label: 'B3 Collections', start: '2027-02-11', end: '2027-02-16', kind: 'design', short: 'B3' },
      { label: 'B4 Functional', start: '2027-02-15', end: '2027-02-19', kind: 'design', short: 'B4' },
    ],
    milestones: [
      { label: 'UI design approved', short: 'UI approved', date: '2027-02-19', gate: true, internalReview: '2027-02-17' },
    ],
  },
  {
    id: 'build',
    title: 'Craft implementation (rolling handoff)',
    bars: [{ label: 'Craft build on staging', start: '2027-02-15', end: '2027-03-26', kind: 'phase', note: 'Approved foundations first, then batches as they are approved' }],
    milestones: [
      { label: 'Development feature complete', short: 'Feature complete', date: '2027-03-26', gate: true },
    ],
  },
  {
    id: 'qa',
    title: 'Content validation, QA and acceptance',
    bars: [
      { label: 'Content validation and QA', start: '2027-03-22', end: '2027-04-09', kind: 'phase' },
      { label: 'Client acceptance', start: '2027-04-12', end: '2027-04-16', kind: 'review', short: '' },
    ],
    milestones: [
      { label: 'Staging acceptance', short: 'Staging accepted', date: '2027-04-16', gate: true },
    ],
  },
  {
    id: 'launch',
    title: 'Launch, handover and stabilisation',
    bars: [
      { label: 'Launch and handover', start: '2027-04-19', end: '2027-04-23', kind: 'phase', short: '' },
      { label: 'Stabilisation', start: '2027-04-26', end: '2027-04-30', kind: 'review', short: '' },
    ],
    milestones: [{ label: 'Launch', short: 'Launch', date: '2027-04-23', gate: true }],
  },
  {
    id: 'odoo',
    title: "Members' space (Odoo) collaboration",
    bars: [{ label: 'Early IA and journey collaboration', start: '2027-01-11', end: '2027-01-22', kind: 'odoo', short: 'Early IA work' }],
    milestones: [
      { label: "Members' space IA, journeys and English copy handoff", short: 'Odoo handoff', date: '2027-02-05' },
      { label: 'Public website connection acceptance', short: 'Odoo connection check', date: '2027-04-14', note: 'Within client acceptance; date to agree with the Odoo contractor' },
    ],
  },
  {
    id: 'contact',
    title: 'Client contact',
    bars: [
      { label: 'Sara Tachelet main contact', start: '2027-01-04', end: '2027-02-12', kind: 'contact', note: "During Óscar Güell's leave, January to mid-February" },
    ],
    milestones: [
      { label: 'Alignment review on Óscar’s return', short: 'Alignment with Óscar', date: '2027-02-17', note: 'Suggested; reviews approved work without reopening it by default' },
    ],
  },
];

/** Batches: rolling draft handoffs, distinct from client approval dates. */
export const batches = [
  {
    id: 'B1',
    name: 'Homepage only',
    draft: '25–26 Jan',
    design: '25 Jan – 5 Feb',
    approval: '5 Feb',
    pages: ['Homepage'],
    note: 'Two rounds of hero direction, then the complete homepage. This is the creative gate.',
  },
  {
    id: 'B2',
    name: 'Priority editorial pages',
    draft: '27–29 Jan',
    design: '8–12 Feb',
    approval: 'by 19 Feb',
    pages: ['About', 'Membership', 'Policy', 'Services', 'Starters', 'The REScoop Model', 'Working groups', 'Model Assessment Tool and checklist'],
    note: 'Flexible template modules are identified from these individual page designs.',
  },
  {
    id: 'B3',
    name: 'Content collections',
    draft: '1–2 Feb',
    design: '11–16 Feb',
    approval: 'by 19 Feb',
    pages: ['News and events listing and detail variants', 'Publications listing and detail', 'EU projects listing'],
  },
  {
    id: 'B4',
    name: 'Functional and utility pages',
    draft: '3–5 Feb',
    design: '15–19 Feb',
    approval: '19 Feb',
    pages: ['Network directory and map', 'Policy Tracker', 'Search and results', 'Forms', 'Login and member entry', 'Legal and 404'],
  },
];

// ---- date helpers (UTC, no locale dependency) ----
const DAY = 86_400_000;
export const toDate = (iso: string) => new Date(iso + 'T00:00:00Z');
export const dayIndex = (iso: string) => Math.round((toDate(iso).getTime() - toDate(CHART_START).getTime()) / DAY);
export const totalDays = dayIndex(CHART_END) + 1;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export const fmt = (iso: string) => {
  const d = toDate(iso);
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;
};
export const fmtLong = (iso: string) => {
  const d = toDate(iso);
  return `${WEEKDAYS[d.getUTCDay()]} ${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} 2027`;
};
export const fmtRange = (a: string, b: string) => (a === b ? fmt(a) : `${fmt(a)} – ${fmt(b)}`);

/** Monday of every week in the chart. */
export const weeks = (() => {
  const out: { iso: string; index: number; label: string }[] = [];
  for (let i = 0; i < totalDays; i += 7) {
    const d = new Date(toDate(CHART_START).getTime() + i * DAY);
    const iso = d.toISOString().slice(0, 10);
    out.push({ iso, index: i, label: String(d.getUTCDate()) });
  }
  return out;
})();

export const months = (() => {
  const out: { name: string; start: number; days: number }[] = [];
  let cur = -1;
  for (let i = 0; i < totalDays; i++) {
    const d = new Date(toDate(CHART_START).getTime() + i * DAY);
    if (d.getUTCMonth() !== cur) {
      cur = d.getUTCMonth();
      out.push({ name: ['January', 'February', 'March', 'April'][cur] ?? MONTHS[cur], start: i, days: 0 });
    }
    out[out.length - 1].days++;
  }
  return out;
})();
