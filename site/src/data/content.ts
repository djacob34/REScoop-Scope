// Sanitised, client-facing proposal content.
// Nothing here is imported from the private workbook. The URL inventory
// (inventory.json) is a sanitised extract with public fields only.

export const meta = {
  title: 'Every audience finds its way into rescoop.eu, without rebuilding what already works',
  author: 'Danielle Jacobson',
  client: 'REScoop.eu',
  date: '9 December 2026',
  version: 'Website revamp proposal',
  // Contact details stay empty until Danielle confirms them.
  contact: { email: '', phone: '', location: 'The Netherlands' },
};

export const nav = [
  { href: '/', label: 'The proposal', short: 'Proposal', n: '01' },
  { href: '/delivery/', label: 'Project delivery', short: 'Delivery', n: '02' },
  { href: '/partner/', label: 'Your project partner', short: 'Partner', n: '03' },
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
  { id: 'discovery', title: 'Discovery and strategy', items: ['Functional and creative kickoffs', 'Existing website analysis', 'UX and accessibility assessment', 'Analytics and SEO assessment', 'Audience mapping', 'Content and technical assessment', 'Strategic recommendations'] },
  { id: 'ia', title: 'Information architecture and journeys', items: ['Research synthesis', 'Audience journeys and user flows', 'Revised sitemap and navigation', 'Confirmed page and template inventory', 'How REScoop’s platforms connect'] },
  { id: 'ux', title: 'Page UX and editorial development', items: ['Page-specific hierarchy', 'Low-fidelity wireframes', 'English copywriting', 'Diagram and interactive content concepts', 'Content and asset requirements'], note: 'Wireframes and copy are written and reviewed together.' },
  { id: 'design', title: 'Creative direction and visual design', items: ['Two visual design directions for the homepage', 'Homepage-first creative approval', 'Individually designed priority pages', 'Responsive templates and shared patterns', 'Developer-ready handoff'] },
  { id: 'craft', title: 'Craft CMS development', items: ['Technical discovery and staging', 'Responsive front end and templates', 'Flexible editorial template', 'Adaptation of existing functionality', 'CMS adaptation and content validation'] },
  { id: 'members', title: 'Members’ space UX and handoff', items: ['Information architecture and flows', 'Copy for entry points and key screens', 'Public entry points', 'Early collaboration and handoff to the Odoo contractor'], note: 'Odoo product development stays with your contractor.' },
  { id: 'launch', title: 'Testing, launch and handover', items: ['Accessibility and responsive QA', 'Regression and content validation', 'SEO, redirects, consent and analytics', 'Client acceptance testing', 'Editorial guidance, launch and stabilisation'] },
];

export const retainEvolveValidate = {
  retain: ['Craft CMS', 'Structured content and relationships', 'Editorial workflows', 'Existing tools and integrations', 'Brand identity'],
  evolve: ['Information architecture', 'User journeys', 'Priority page UX', 'Editorial and visual communication', 'Responsive front end', 'Templates and flexible modules'],
  validate: ['Content and assets', 'Functional integrations', 'Accessibility', 'SEO and redirects', 'Performance', 'Permissions and public connections'],
};

/** Template families in the scope explorer (proposed future treatments). */
export const families: Record<number, { name: string; group: 'Priority pages' | 'Content collections' | 'Functional and utility'; batch: string; treatment: string }> = {
  1: { name: 'Homepage', group: 'Priority pages', batch: 'B1', treatment: 'Custom UX, copy and design; two visual design directions, then approval' },
  2: { name: 'Editorial flex page', group: 'Priority pages', batch: 'B2', treatment: 'Custom UX and copy for each page, built from a library of about 20 components shared by the priority pages' },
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
  16: { name: 'Policy Tracker', group: 'Functional and utility', batch: 'B4', treatment: 'Overview page with interactive map; country and topic child pages with traffic-light ratings. Content and functionality kept, refreshed in the new identity' },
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
  { name: 'Network map (Mapbox)', plan: 'Retain, adapt and restyle', basis: 'Full-screen map of the network’s members, with a popup for each' },
  { name: 'Network directory', plan: 'Retain filtering and structured records', basis: 'List of members, filterable by country and activity' },
  { name: 'Publications (Toolbox)', plan: 'Retain filtering and associated downloads', basis: 'Library with four filters; publications can have several downloads and languages' },
  { name: 'EU projects', plan: 'Retain collection and filtering', basis: 'Project list, filterable by status (ongoing or completed)' },
  { name: 'Policy Tracker', plan: 'Retain content and functionality; restyle', basis: 'Interactive country map, topic tabs and country selector, with a traffic-light rating per country and topic' },
  { name: 'Formie workflows', plan: 'Retain and adapt', basis: 'Project submission and working-group registration forms' },
  { name: 'Mailchimp', plan: 'Preserve the newsletter connection', basis: 'Newsletter sign-up in the footer' },
  { name: 'Site search', plan: 'Retain or adapt existing search', basis: 'Search across the site with a results page' },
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
  'Homepage approved first, after two visual design directions',
  'Rolling wireframe and copy handoffs',
  'Batched design presentations',
  'Internal review two working days before every presentation',
  'Weekly progress meetings',
  'Feedback centralised and consolidated in one place',
  'Feedback within 24 hours of each presentation',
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
  'Consolidated feedback within 24 hours of each presentation; any delay moves the schedule day for day',
  'REScoop shares its brand guidelines before kickoff',
  'REScoop completes the project intake form before kickoff',
  'Danielle writes the homepage copy to set the voice; other priority page copy is drafted with AI in that voice and edited by Danielle',
  'Priority pages and template inventory confirmed at sitemap approval',
  'English copy for the agreed priority pages and listing introductions; the archive keeps its existing text',
  'New bespoke illustrations come from REScoop’s own graphic designer',
  'Odoo application development and its product management stay with the external contractor; detailed Odoo screen design to be clarified',
  'Diagrams and standard interactive content modules are part of page design; new standalone applications are not',
  'Additional templates or substantial new functionality follow change control',
  'Hosting and maintenance are outside this fee; post-launch support can be quoted on request',
];

export const links = {
  cv: '/danielle-jacobson-cv.pdf',
  portfolio: 'https://www.figma.com/proto/A9T3UBGtPhyOzikLcKwIGo/DJ-Space?node-id=24-344&viewport=479%2C2%2C0.06&t=fZBy2EU6IUveBWZE-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=24%3A344&show-proto-sidebar=1&page-id=0%3A1',
};

export const education = [
  { degree: 'MSc Energy and Environmental Sciences, cum laude', where: 'University of Groningen' },
  { degree: 'BSc Environmental Engineering, minor in Mathematics, cum laude', where: 'Johns Hopkins University' },
];

export const expertise = [
  {
    title: 'Energy and environmental science',
    points: ['MSc Energy and Environmental Sciences, University of Groningen, cum laude', 'BSc Environmental Engineering, Johns Hopkins University, cum laude'],
    why: 'I can read a policy brief or technical report and engage with its substance, not just its layout.',
  },
  {
    title: 'European energy communication',
    points: ['Science Communication Officer, New Energy Coalition, since 2024', 'Communication lead for three EU energy projects with more than 75 partners', 'Technical work translated for wider audiences'],
    why: 'Less briefing for your team: I already know the vocabulary, the institutions and the sensitivities.',
  },
  {
    title: 'Digital strategy and agency leadership',
    points: ['Technical Design Director, BX Studio, 2022–2026', 'Grew the design department to 15 people', 'Associate Creative Director, Diamond Hook'],
    why: 'The delivery practices in this proposal come from running website projects day to day.',
  },
];

export const cases = [
  {
    name: 'NESSIE',
    title: 'Green skills for the energy transition',
    context: 'An Interreg North Sea project on green skills for the energy transition, with 15 partners (2024–27).',
    challenge: 'Turning workforce and skills findings into something partners and regions can act on.',
    role: 'I lead consortium communication and replication (WP4). I designed General Assembly workshops, including the game “Journey Through the E-Campus”, and ran a live workforce simulation at the New Energy Forum.',
    relevance: 'Making a shared challenge tangible for many organisations is what REScoop.eu does for its members.',
  },
  {
    name: 'InCUBE',
    title: 'Making complex innovation accessible',
    context: 'A Horizon Europe project on deep renovation of buildings (2022–27).',
    challenge: 'Consistent messages across many partners, countries and disciplines.',
    role: 'I lead communication, dissemination and exploitation (WP9): project films, tool demos and a webinar series with four sister projects.',
    relevance: 'A federation speaks for many members at once, without flattening their differences.',
  },
  {
    name: 'Hy2Market',
    title: 'Connecting research, infrastructure and policy',
    context: 'An EU-funded (ERDF I3) project on regional hydrogen value chains, with about 40 partners in 10 regions (2023–27).',
    challenge: 'Explaining energy-system, infrastructure and regulatory topics to non-specialists.',
    role: 'I lead WP7 and sit on the Management Board. I built an interactive case-study site from fieldwork in seven regions and designed Hy2Market Day at European Hydrogen Week.',
    relevance: 'Policy pages and publication introductions need the same discipline: accurate, plain, short.',
  },
];

export const team = [
  { role: 'Project and creative lead', who: 'Danielle Jacobson', status: 'Lead contractor', does: ['Strategic direction and client relationship', 'Design-phase project management', 'Creative direction', 'Page UX and wireframes', 'Copywriting', 'Overall delivery oversight'] },
  { role: 'UX specialist', does: ['Research synthesis', 'Information architecture', 'Audience journeys and user flows'] },
  { role: 'UI designer', does: ['High-fidelity responsive design', 'Visual storytelling and information design', 'Shared patterns and developer handoff'] },
  { role: 'Senior Craft CMS developer', does: ['Technical discovery', 'CMS adaptation', 'Front-end and template build', 'Existing functionality', 'Deployment'] },
  { role: 'Development project manager', does: ['Development scheduling and coordination', 'Dependency tracking', 'Progress reporting during the build'] },
  { role: 'Supporting specialists', does: ['Content validation', 'SEO review', 'Accessibility and QA testing'] },
];

export const whyModel = [
  { title: 'Direct senior involvement', text: 'The person who shapes the strategy stays involved through design and build.' },
  { title: 'Sector understanding', text: 'I can work with your specialist content directly, with less briefing.' },
  { title: 'Established delivery practices', text: 'Agency processes, adapted to the size of your team.' },
  { title: 'Specialist depth', text: 'Dedicated UX, UI, Craft and development management where it matters.' },
  { title: 'Clear accountability', text: 'One partner to work with. You never coordinate subcontractors.' },
];
