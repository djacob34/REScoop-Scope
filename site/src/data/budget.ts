// Client-facing PROPOSED fee allocation, EUR excluding VAT.
// Fees only: no hours, rates, costs or margins. Subject to Danielle's approval.

export interface Line { label: string; amount: number; rfpPrep?: boolean; detail?: string }
export interface Phase { id: string; title: string; lines: Line[] }

export const phases: Phase[] = [
  {
    id: 'p1',
    title: 'Discovery and preparatory assessment',
    lines: [
      { label: 'Kickoffs, access and technical alignment', amount: 500, rfpPrep: true, detail: 'Functional and creative kickoffs' },
      { label: 'Stakeholder interviews', amount: 600, rfpPrep: true, detail: 'Up to five interviews' },
      { label: 'UX and site assessment', amount: 650, rfpPrep: true, detail: 'Including accessibility baseline' },
      { label: 'Analytics and GDPR consent assessment', amount: 300, rfpPrep: true },
      { label: 'SEO baseline', amount: 300, rfpPrep: true },
      { label: 'Audience mapping', amount: 600, rfpPrep: true },
      { label: 'Content and technical (Craft) assessment', amount: 950, rfpPrep: true },
    ],
  },
  {
    id: 'p2',
    title: 'Architecture and content',
    lines: [
      { label: 'Information architecture and user journeys', amount: 1550 },
      { label: 'Page UX wireframes and English copy', amount: 4100, detail: '10 priority pages, 4 listing introductions, template labels' },
      { label: 'Members’ space IA, copy and Odoo handoff', amount: 600 },
    ],
  },
  {
    id: 'p3',
    title: 'Design',
    lines: [{ label: 'Responsive UI design and developer handoff', amount: 7700, detail: 'Homepage with two hero rounds, then three batches' }],
  },
  {
    id: 'p4',
    title: 'Craft implementation',
    lines: [
      { label: 'Craft front end and template implementation', amount: 8700 },
      { label: 'Adaptation of existing functionality', amount: 2250, detail: 'Filters, map, forms, search, newsletter, Policy Tracker' },
      { label: 'Content carry-forward and validation', amount: 3450, detail: 'Model adaptations, priority-page population, record checks' },
    ],
  },
  {
    id: 'p5',
    title: 'Quality and launch',
    lines: [
      { label: 'QA, accessibility testing, SEO redirects and consent', amount: 3400 },
      { label: 'Launch, editor training and handover', amount: 950 },
    ],
  },
  {
    id: 'p6',
    title: 'Project management',
    lines: [{ label: 'Project management across all phases', amount: 3400, detail: 'Client lead plus development PM for the build' }],
  },
];

export const subtotal = (p: Phase) => p.lines.reduce((s, l) => s + l.amount, 0);
export const total = phases.reduce((s, p) => s + subtotal(p), 0);
export const CEILING = 40000;

if (total !== CEILING) {
  throw new Error(`Budget total ${total} does not equal the proposed fee ${CEILING}`);
}

export const eur = (n: number) => '€' + n.toLocaleString('en-GB');
export const pct = (n: number) => Math.round((n / total) * 1000) / 10 + '%';
