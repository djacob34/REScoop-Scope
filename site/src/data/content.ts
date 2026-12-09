// Sanitised, client-facing proposal content.
// Nothing here is imported from the private workbook. The URL inventory
// (inventory.json) is a sanitised extract with public fields only.

export const meta = {
  title: 'A thoughtful evolution of REScoop.eu',
  author: 'Danielle Jacobson',
  client: 'REScoop.eu',
  date: '9 December 2026',
  version: 'Website revamp proposal',
  // Contact details stay empty until Danielle confirms them.
  contact: { email: '', phone: '', location: 'The Netherlands' },
};

export const nav = [
  { href: '/', label: 'The proposal', n: '01' },
  { href: '/delivery/', label: 'Project delivery', n: '02' },
  { href: '/partner/', label: 'Your project partner', n: '03' },
];

export const pillars = [
  {
    title: 'Clarity of structure',
    text: 'An audience-led architecture and navigation, so members, policymakers, journalists, citizens and funders each find their route quickly.',
  },
  {
    title: 'Complex work, easier to grasp',
    text: 'Concise writing, diagrams, data storytelling and suitable interactive modules to explain community energy models, policy frameworks and membership value.',
  },
  {
    title: 'Visual evolution',
    text: 'Better typography, hierarchy and composition within the identity you already have. Recognisably REScoop, more coherent and accessible.',
  },
  {
    title: 'Technical continuity',
    text: 'Keep Craft, its content models, tools and integrations. Invest in the experience, not in replacing infrastructure that works.',
  },
];

export const workstreams = [
  { id: 'discovery', title: 'Discovery and strategy', items: ['Functional and creative kickoffs', 'Stakeholder interviews', 'Website and UX assessment', 'Analytics and SEO assessment', 'Audience mapping', 'Content and technical assessment', 'Strategic recommendations'] },
  { id: 'ia', title: 'Information architecture and journeys', items: ['Research synthesis', 'Audience journeys and user flows', 'Revised sitemap and navigation', 'Confirmed page and template inventory', 'How REScoop’s platforms connect'] },
  { id: 'ux', title: 'Page UX and editorial development', items: ['Page-specific hierarchy', 'Low-fidelity wireframes', 'English copywriting', 'Diagram and interactive content concepts', 'Content and asset requirements'], note: 'Wireframes and copy are written and reviewed together.' },
  { id: 'design', title: 'Creative direction and visual design', items: ['Two rounds of homepage hero directions', 'Homepage-first creative approval', 'Individually designed priority pages', 'Responsive templates and shared patterns', 'Developer-ready handoff'] },
  { id: 'craft', title: 'Craft CMS development', items: ['Technical discovery and staging', 'Responsive front end and templates', 'Flexible editorial template', 'Adaptation of existing functionality', 'CMS adaptation and content validation'] },
  { id: 'members', title: 'Members’ space UX and handoff', items: ['Information architecture and flows', 'Agreed English copy', 'Public entry points', 'Early collaboration and handoff to the Odoo contractor'], note: 'Odoo product development stays with your contractor.' },
  { id: 'launch', title: 'Testing, launch and handover', items: ['Accessibility and responsive QA', 'Regression and content validation', 'SEO, redirects, consent and analytics', 'Client acceptance testing', 'Editorial guidance, launch and stabilisation'] },
];

export const retainEvolveValidate = {
  retain: ['Craft CMS', 'Structured content and relationships', 'Editorial workflows', 'Existing tools and integrations', 'Brand identity'],
  evolve: ['Information architecture', 'User journeys', 'Priority page UX', 'Editorial and visual communication', 'Responsive front end', 'Templates and flexible modules'],
  validate: ['Content and assets', 'Functional integrations', 'Accessibility', 'SEO and redirects', 'Performance', 'Permissions and public connections'],
};

/** Template families in the scope explorer (proposed future treatments). */
export const families: Record<number, { name: string; group: 'Priority pages' | 'Content collections' | 'Functional and utility'; batch: string; treatment: string }> = {
  1: { name: 'Homepage', group: 'Priority pages', batch: 'B1', treatment: 'Individual UX, copy and design; two hero rounds; creative gate' },
  2: { name: 'Editorial flex page', group: 'Priority pages', batch: 'B2', treatment: 'Each page individually designed and written, built on the flexible template' },
  3: { name: 'Membership', group: 'Priority pages', batch: 'B2', treatment: 'Individual composition around benefits, eligibility and joining' },
  4: { name: 'Policy', group: 'Priority pages', batch: 'B2', treatment: 'Individual composition routing to positions, Policy Tracker and publications' },
  5: { name: 'News and events listing', group: 'Content collections', batch: 'B3', treatment: 'Listing UX, category variants, new introduction' },
  6: { name: 'Editorial detail', group: 'Content collections', batch: 'B3', treatment: 'Shared detail template; existing copy carried forward' },
  7: { name: 'Event detail', group: 'Content collections', batch: 'B3', treatment: 'Editorial detail variant with date and action header' },
  8: { name: 'Publication listing', group: 'Content collections', batch: 'B3', treatment: 'Listing UX with existing filters; new introduction' },
  9: { name: 'Publication detail', group: 'Content collections', batch: 'B3', treatment: 'Shared template; downloads and languages preserved' },
  10: { name: 'EU project listing', group: 'Content collections', batch: 'B3', treatment: 'Listing UX with existing status filter; new introduction' },
  11: { name: 'Network directory', group: 'Functional and utility', batch: 'B4', treatment: 'Existing filters and records retained; interface redesigned' },
  12: { name: 'Network map', group: 'Functional and utility', batch: 'B4', treatment: 'Existing map retained; shell, popups and mobile redesigned' },
  13: { name: 'Search and results', group: 'Functional and utility', batch: 'B4', treatment: 'Existing search retained; results and empty states redesigned' },
  14: { name: 'Forms', group: 'Functional and utility', batch: 'B4', treatment: 'Formie retained; fields, errors, consent and success states redesigned' },
  15: { name: 'Login and members’ entry', group: 'Functional and utility', batch: 'B4', treatment: 'Public entry to the Odoo members’ space' },
  16: { name: 'Policy Tracker', group: 'Functional and utility', batch: 'B4', treatment: 'Retained subject to technical discovery; overview and record states redesigned' },
  17: { name: 'Legal and 404', group: 'Functional and utility', batch: 'B4', treatment: 'Utility layout; legal text carried forward; new 404' },
};

export const treatmentLabels: Record<string, string> = {
  P: 'Individual page design',
  L: 'Listing UX and introduction',
  I: 'Inherits shared template',
  F: 'Existing functionality, redesigned',
  U: 'Utility treatment',
  D: 'Carried forward, client decision',
};

export const moduleExamples = ['Editorial hero', 'Rich text', 'Image and text', 'Call to action', 'Resource links', 'Statistics', 'Diagram', 'Process visual', 'Data presentation', 'Interactive information module', 'Accordion and tabs', 'Related content', 'Downloads'];

export const tools = [
  { name: 'Network map (Mapbox)', plan: 'Retain, adapt and restyle', basis: 'Dedicated map view in public HTML; Mapbox named in the original agency’s case study' },
  { name: 'Network directory', plan: 'Retain filtering and structured records', basis: 'Country and activity filters on a custom Craft endpoint' },
  { name: 'Publications (Toolbox)', plan: 'Retain filtering and associated downloads', basis: 'Four filters; multiple and multilingual downloads' },
  { name: 'EU projects', plan: 'Retain collection and filtering', basis: 'Status filter on a custom Craft endpoint' },
  { name: 'Policy Tracker', plan: 'Retain, subject to technical discovery', basis: 'Not inspected: excluded by robots.txt' },
  { name: 'Formie workflows', plan: 'Retain and adapt', basis: 'Project submission and working-group registration forms' },
  { name: 'Mailchimp', plan: 'Preserve the newsletter connection', basis: 'Mailchimp form action in page HTML' },
  { name: 'Site search', plan: 'Retain or adapt existing search', basis: 'Search and results routes' },
];

export const techSteps = [
  'Review the repository, Craft version, plugins and environments',
  'Establish staging from a copy of the live installation',
  'Adapt the CMS structures and front end',
  'Implement the approved responsive templates',
  'Introduce the flexible editorial template',
  'Retain and restyle established functionality',
  'Apply necessary schema and content transformations',
  'Validate content, assets, permissions and functionality',
  'Prepare and run a deployment that never overwrites live content',
];

export const discoveryOutputs = ['Findings and prioritised recommendations', 'Validated audiences and priority journeys', 'Reconciled content inventory', 'Technical assessment of Craft and integrations', 'Measurement, consent and SEO protection plan', 'Agreed strategic direction'];

export const pmPractices = [
  'Separate functional and creative kickoffs',
  'Formal sitemap and template scope approval',
  'Homepage-first creative approval, after two hero rounds',
  'Rolling wireframe and copy handoffs',
  'Batched design presentations',
  'Internal review two working days before every presentation',
  'Weekly progress meetings',
  'Feedback centralised and consolidated in one place',
  'Agreed feedback turnaround',
  'Written approvals and change control',
  'Structured developer handoff',
  'Parallel design and development',
  'Internal QA and design fidelity review',
  'Client acceptance testing and launch readiness check',
];

export const pmBenefits = ['Less duplicated work', 'Clear accountability', 'Risks surface early', 'Progress you can see', 'Fewer approval cycles', 'A smoother design-to-build transition'];

export const qaSteps = ['Internal functional testing', 'Responsive and cross-browser testing', 'Design fidelity review', 'Accessibility testing against WCAG 2.2 AA', 'Regression testing of existing tools', 'Content and asset validation', 'SEO and redirect checks', 'Consent and analytics checks', 'Client acceptance testing', 'Editorial guide for the CMS', 'Launch readiness checklist', 'Deployment and stabilisation'];

export const assumptions = [
  'Access to the Craft repository, database, assets and environments in week one',
  'Technical discovery confirms codebase and plugin compatibility',
  'Timely, consolidated feedback within the agreed turnaround',
  'Priority pages and template inventory confirmed at sitemap approval',
  'English copy for the agreed priority pages and listing introductions; the archive keeps its existing text',
  'New bespoke illustrations come from REScoop’s own graphic designer',
  'Odoo application development and its product management stay with the external contractor; detailed Odoo screen design to be clarified',
  'Diagrams and standard interactive content modules are part of page design; new standalone applications are not',
  'Additional templates or substantial new functionality follow change control',
  'Hosting and maintenance are outside this fee; post-launch support can be quoted on request',
];

export const education = [
  { degree: 'MSc Energy and Environmental Science', where: 'University of Groningen' },
  { degree: 'BSc Environmental Engineering', where: 'Johns Hopkins University' },
];

export const expertise = [
  {
    title: 'Energy and environmental science',
    points: ['MSc Energy and Environmental Science, University of Groningen', 'BSc Environmental Engineering, Johns Hopkins University'],
    why: 'I can read a policy brief or technical report and engage with its substance, not just its layout.',
  },
  {
    title: 'European energy communication',
    points: ['Communications with New Energy Coalition', 'European research and innovation partnerships', 'Technical work translated for wider audiences'],
    why: 'Less briefing for your team: I already know the vocabulary, the institutions and the sensitivities.',
  },
  {
    title: 'Digital strategy and agency leadership',
    points: ['Technical Design Director, BX Studio', 'Built and led a design department', 'Creative direction, scoping, resourcing, cross-functional delivery'],
    why: 'The delivery practices in this proposal come from running website projects day to day.',
    verify: true,
  },
];

export const cases = [
  {
    name: 'NESSIE',
    title: 'Local energy transitions',
    context: 'A European partnership on place-based energy transitions, connecting regions to exchange knowledge.',
    challenge: 'Making local experience useful to other communities and regions.',
    role: 'Communications and knowledge exchange through New Energy Coalition.',
    relevance: 'Community-led energy told for peers and policymakers: the core of REScoop’s content.',
  },
  {
    name: 'InCUBE',
    title: 'Making complex innovation accessible',
    context: 'A multi-country project on energy-efficient building renovation and innovation.',
    challenge: 'Consistent messages across many partners, countries and disciplines.',
    role: 'Project communications: turning technical developments into clear narratives.',
    relevance: 'A federation speaks for many members at once, without flattening their differences.',
  },
  {
    name: 'Hy2Market',
    title: 'Connecting research, infrastructure and policy',
    context: 'A European project on regional hydrogen value chains.',
    challenge: 'Explaining energy-system, infrastructure and regulatory topics to non-specialists.',
    role: 'Technical case studies and communication materials.',
    relevance: 'Policy pages and publication introductions need the same discipline: accurate, plain, short.',
  },
];

export const team = [
  { role: 'Project and creative lead', who: 'Danielle Jacobson', status: 'Lead contractor', does: ['Strategic direction and client relationship', 'Design-phase project management', 'Creative direction', 'Page UX and wireframes', 'English copywriting', 'Overall delivery oversight'] },
  { role: 'UX specialist', who: 'Proposed appointment', status: 'To be confirmed', does: ['Research synthesis', 'Information architecture', 'Audience journeys and user flows'] },
  { role: 'UI designer', who: 'Proposed appointment', status: 'To be confirmed', does: ['High-fidelity responsive design', 'Visual storytelling and information design', 'Shared patterns and developer handoff'] },
  { role: 'Senior Craft CMS developer', who: 'Proposed appointment', status: 'To be confirmed', does: ['Technical discovery', 'CMS adaptation', 'Front-end and template build', 'Existing functionality', 'Deployment'] },
  { role: 'Development project manager', who: 'Proposed appointment', status: 'To be confirmed', does: ['Development scheduling and coordination', 'Dependency tracking', 'Progress reporting during the build'] },
  { role: 'Supporting specialists', who: 'Proposed appointments', status: 'To be confirmed', does: ['Content validation', 'SEO review', 'Accessibility and QA testing'] },
];

export const whyModel = [
  { title: 'Direct senior involvement', text: 'The person who shapes the strategy stays involved through design and build.' },
  { title: 'Sector understanding', text: 'I can work with your specialist content directly, with less briefing.' },
  { title: 'Established delivery practices', text: 'Agency processes, adapted to the size of your team.' },
  { title: 'Specialist depth', text: 'Dedicated UX, UI, Craft and development management where it matters.' },
  { title: 'Clear accountability', text: 'One partner to work with. You never coordinate subcontractors.' },
];
