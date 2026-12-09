// Client-facing PROPOSED fee allocation, EUR excluding VAT.
// Fees only: no hours, rates, costs or margins. Subject to Danielle's approval.

export interface Line { label: string; amount: number; rfpPrep?: boolean; detail?: string }
export interface Phase { id: string; title: string; lines: Line[] }

export const phases: Phase[] = [
  {
    id: 'p1',
    title: 'Discovery and strategy',
    lines: [
      { label: 'Functional and creative kickoffs', amount: 450 },
      { label: 'Existing website analysis', amount: 600, rfpPrep: true, detail: 'Structure, page types, content volume and user paths' },
      { label: 'UX and accessibility assessment', amount: 600, rfpPrep: true, detail: 'Including an accessibility baseline' },
      { label: 'Analytics assessment', amount: 250, rfpPrep: true, detail: 'Including consent and tracking review' },
      { label: 'SEO assessment', amount: 300, rfpPrep: true },
      { label: 'Audience mapping', amount: 550, rfpPrep: true },
      { label: 'Content assessment', amount: 450, rfpPrep: true },
      { label: 'Technical assessment', amount: 650, rfpPrep: true, detail: 'Craft codebase, plugins and integrations, checked against the wireframes' },
    ],
  },
  {
    id: 'p2',
    title: 'Architecture, UX and content',
    lines: [
      { label: 'Information architecture and user journeys', amount: 2000 },
      { label: 'Individual page UX and wireframing', amount: 2500 },
      { label: 'Copywriting and editorial development', amount: 1900 },
      { label: 'Members’ space UX and Odoo handoff', amount: 550 },
    ],
  },
  {
    id: 'p3',
    title: 'Creative direction and design',
    lines: [{ label: 'Creative direction and visual design', amount: 7400, detail: 'Two visual design directions, homepage, three further batches, handoff' }],
  },
  {
    id: 'p4',
    title: 'Craft CMS development',
    lines: [
      { label: 'Craft CMS development', amount: 7300, detail: 'Staging, front end, templates, flexible editorial template' },
      { label: 'Existing functionality adaptation', amount: 2150, detail: 'Map, directory, filters, forms, search, newsletter, Policy Tracker' },
      { label: 'CMS adaptation and content validation', amount: 3250 },
    ],
  },
  {
    id: 'p5',
    title: 'Quality, launch and handover',
    lines: [
      { label: 'Accessibility, SEO and quality assurance', amount: 3200, detail: 'Including redirects, consent and acceptance support' },
      { label: 'Launch and handover', amount: 900, detail: 'Deployment, editor guidance, stabilisation' },
    ],
  },
  {
    id: 'p6',
    title: 'Project management',
    lines: [{ label: 'Project management', amount: 3500, detail: 'Client lead throughout; development PM during the build' }],
  },
];

export const subtotal = (p: Phase) => p.lines.reduce((s, l) => s + l.amount, 0);
export const total = phases.reduce((s, p) => s + subtotal(p), 0);
export const FEE = 38500;

if (total !== FEE) throw new Error(`Budget total ${total} does not equal the proposed fee ${FEE}`);

export const eur = (n: number) => '€' + n.toLocaleString('en-GB');
export const pct = (n: number) => Math.round((n / total) * 1000) / 10 + '%';
