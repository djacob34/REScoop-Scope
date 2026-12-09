// Sanitised, client-facing proposal content.
// Never import anything from the private/internal workbook into this project.

export const meta = {
  title: 'A digital home for Europe’s growing community energy movement',
  author: 'Danielle Jacobson',
  client: 'REScoop.eu',
  date: 'December 2026',
  version: 'First-stage offer · draft for approval',
  // Contact details are intentionally empty until Danielle confirms them.
  // When empty, the site says details are provided in the covering email.
  contact: {
    email: '',
    phone: '',
    location: 'The Netherlands',
  },
};

export const nav = [
  { href: '/', label: 'The vision', n: '01' },
  { href: '/approach/', label: 'The approach', n: '02' },
  { href: '/partnership/', label: 'The partnership', n: '03' },
];

/** Facts quoted from the REScoop.eu call for tenders. */
export const rfpFacts = {
  communities: '2,500',
  citizens: '2 million',
  launched: '2020',
  budget: '€25,000–€40,000 excl. VAT',
  live: 'End of April 2027',
};

export const goals = [
  { n: '1', title: 'The reference network', text: 'Present REScoop.eu, clearly and confidently, as the reference network for energy communities in Europe.' },
  { n: '2', title: 'Policy work, easy to find', text: 'Serve the policy work: positions, evidence, the Policy Tracker and publications reachable in a few steps.' },
  { n: '3', title: 'A reason to join', text: 'Offer prospective members a clear value proposition, with eligibility and next steps stated plainly.' },
  { n: '4', title: 'Understood in minutes', text: 'Help visitors quickly understand what energy communities are, before they go deeper.' },
  { n: '5', title: 'Accessible and lawful', text: 'Meet current GDPR expectations and target WCAG 2.2 Level AA, as the call for tenders requires.' },
];

export const audiences = [
  {
    name: 'EU policymakers and advisers',
    need: 'REScoop.eu’s position on a file, and the evidence behind it',
    first: 'Policy landing, Policy Tracker, recent publications',
    next: 'Download a position or contact the policy team',
  },
  {
    name: 'Existing members',
    need: 'Quick access to member resources, working groups and news',
    first: 'Persistent member entry in the header',
    next: 'Log in to the members’ space',
  },
  {
    name: 'Prospective members',
    need: 'What membership offers, who can join and what it costs to engage',
    first: 'Membership page, the REScoop Model, the network',
    next: 'Start an application or ask a question',
  },
  {
    name: 'Journalists',
    need: 'A concise explanation, recent developments and a press contact',
    first: 'About, news, press releases',
    next: 'Contact the communications team',
  },
  {
    name: 'The general public',
    need: 'What an energy community is, and whether there is one nearby',
    first: 'Homepage explainer, network map, Starters',
    next: 'Find a local community or the Energy Community Platform',
  },
  {
    name: 'Funders and partners',
    need: 'The federation’s reach, track record and current EU projects',
    first: 'About, EU projects, publications',
    next: 'Contact the right person for a partnership',
  },
];

export const education = [
  { degree: 'MSc Energy and Environmental Science', where: 'University of Groningen' },
  { degree: 'BSc Environmental Engineering, minor in mathematics', where: 'Johns Hopkins University' },
];

export const cases = [
  {
    name: 'NESSIE',
    sector: 'Local island energy transitions · knowledge exchange',
    context: 'A European project helping island communities learn from one another’s local energy transitions.',
    role: 'Communications and knowledge-exchange work through New Energy Coalition: turning partners’ technical results into material other communities can reuse.',
    relevance: 'The same task as much of REScoop.eu’s content: making local, citizen-led experience legible to peers and policymakers.',
  },
  {
    name: 'InCUBE',
    sector: 'Building renovation innovation · multi-country consortium',
    context: 'A multi-country European project on innovation in building renovation.',
    role: 'Project communications for a consortium spread across countries and disciplines, keeping messages consistent across partners.',
    relevance: 'Writing for a federation means writing on behalf of many members at once, without flattening their differences.',
  },
  {
    name: 'Hy2Market',
    sector: 'Regional hydrogen · technical communication',
    context: 'A European project on bringing regional hydrogen value chains to market.',
    role: 'Case studies and communication materials that explain complex technical and regulatory subjects to non-specialists.',
    relevance: 'Policy pages and publication introductions need the same discipline: accurate, plain and short.',
  },
  {
    name: 'BX Studio',
    sector: 'Digital agency · web scoping and delivery',
    context: 'A digital design and development agency.',
    role: 'As Technical Design Director I built and led a design department of around 15 people, responsible for creative direction, operations, scoping, resourcing and cross-functional delivery.',
    relevance: 'The delivery practices on the partnership page, from separate kickoffs to batch approvals and launch checklists, come from running this kind of work day to day.',
    // VERIFY before publication: title, team size, and two concrete project examples.
    verify: true,
  },
];

/** The 17 provisional template families, grouped by treatment. */
export type Treatment = 'Custom composition' | 'Shared template, individual pages' | 'Shared template' | 'Template variant' | 'Functional view' | 'Utility';

export interface TemplateFamily {
  n: number;
  name: string;
  treatment: Treatment;
  batch: 'B1' | 'B2' | 'B3' | 'B4';
  covers: string;
  ux: string;
  copy: string;
  evidence: string;
}

export const templates: TemplateFamily[] = [
  { n: 1, name: 'Homepage', treatment: 'Custom composition', batch: 'B1', covers: 'Homepage', ux: 'Bespoke page-level UX; two hero direction rounds; full approval is the creative gate', copy: 'New English copy, written in full', evidence: 'Unique homepage structure observed' },
  { n: 2, name: 'Editorial flex page', treatment: 'Shared template, individual pages', batch: 'B2', covers: 'About, Services, Starters, The REScoop Model, Working groups, Model Assessment Tool, Model Assessment checklist', ux: 'Each page receives its own hierarchy, wireframe and responsive composition, assembled from the flexible module set', copy: 'New or substantially revised English copy per page', evidence: 'One modular content shell observed across 12 pages, with varied block types' },
  { n: 3, name: 'Membership', treatment: 'Custom composition', batch: 'B2', covers: 'Become a member', ux: 'Distinct composition around benefits, eligibility and next steps; shares backend modules', copy: 'New English copy', evidence: 'Same modular shell as editorial pages' },
  { n: 4, name: 'Policy', treatment: 'Custom composition', batch: 'B2', covers: 'Policy landing', ux: 'Distinct composition routing to positions, the Policy Tracker and publications', copy: 'New English copy', evidence: 'Same modular shell as editorial pages' },
  { n: 5, name: 'News and events listing', treatment: 'Shared template', batch: 'B3', covers: 'News, events, stories, press and category views', ux: 'Listing UX with category variants', copy: 'Introduction and labels', evidence: 'Listing with six category and pagination variants' },
  { n: 6, name: 'Editorial detail', treatment: 'Shared template', batch: 'B3', covers: 'News, stories, press, newsletters, vacancies (439 observed URLs)', ux: 'Template UX for ordered content blocks and metadata', copy: 'Existing copy carried forward', evidence: 'Shared article shell with varied ordered blocks' },
  { n: 7, name: 'Event detail', treatment: 'Template variant', batch: 'B3', covers: 'Events (95 observed URLs)', ux: 'Editorial detail variant with date, place and action header', copy: 'Existing copy carried forward', evidence: 'Distinct event header with action buttons' },
  { n: 8, name: 'Publications listing', treatment: 'Shared template', batch: 'B3', covers: 'Toolbox / publications', ux: 'Listing UX with the four existing filters retained', copy: 'Introduction and labels', evidence: 'Custom Craft filter endpoint' },
  { n: 9, name: 'Publication detail', treatment: 'Shared template', batch: 'B3', covers: 'Publication records (244 observed URLs, plus 25 found during listing review)', ux: 'Metadata, multiple and multilingual downloads', copy: 'Existing copy carried forward', evidence: 'Download list structure; variable blocks' },
  { n: 10, name: 'EU projects listing', treatment: 'Shared template', batch: 'B3', covers: 'EU projects', ux: 'Listing UX with the existing status filter', copy: 'Introduction and labels', evidence: 'Custom Craft filter endpoint' },
  { n: 11, name: 'Network directory', treatment: 'Functional view', batch: 'B4', covers: 'Network listing', ux: 'Country and activity filters, organisation cards, map entry', copy: 'Introduction and labels', evidence: 'Custom Craft filter endpoint; 64 listing pages' },
  { n: 12, name: 'Network map', treatment: 'Functional view', batch: 'B4', covers: 'Network map', ux: 'Map shell, popups and mobile behaviour; existing map engine retained', copy: 'Labels and empty states', evidence: 'Dedicated map view; Mapbox per the original agency case study' },
  { n: 13, name: 'Search and results', treatment: 'Utility', batch: 'B4', covers: 'Site search', ux: 'Search entry, results, pagination and empty states', copy: 'Labels and messages', evidence: 'Search and results routes observed' },
  { n: 14, name: 'Forms', treatment: 'Shared template', batch: 'B4', covers: 'Project submission, working-group registration', ux: 'Field, error, consent and success states', copy: 'Labels, help text and messages', evidence: 'Formie forms observed, including file upload and consent' },
  { n: 15, name: 'Login and member entry', treatment: 'Utility', batch: 'B4', covers: 'Public entry to the members’ space', ux: 'Public entry journey; Odoo application screens excluded', copy: 'Page-level copy', evidence: 'Login workflow observed' },
  { n: 16, name: 'Policy Tracker', treatment: 'Functional view', batch: 'B4', covers: 'Country and topic assessments', ux: 'Overview and record states; existing logic retained', copy: 'Labels; specialist records carried forward', evidence: 'Not inspected: excluded by robots.txt. Access needed in discovery' },
  { n: 17, name: 'Legal and 404', treatment: 'Utility', batch: 'B4', covers: 'Privacy, legal notices, error page', ux: 'Shared utility layout', copy: 'Legal text carried forward; new 404 microcopy', evidence: 'Privacy uses the modular shell' },
];

export const priorityPages = [
  'Homepage',
  'About',
  'Membership',
  'Services',
  'Policy',
  'Starters',
  'The REScoop Model',
  'Working groups',
  'Model Assessment Tool',
  'Model Assessment checklist',
];
export const listingIntros = ['News and events', 'Publications', 'EU projects', 'Network'];

export const tools = [
  { name: 'Network directory filters', evidence: 'Custom Craft module endpoint seen in public HTML', plan: 'Retain the query logic and records; redesign filters and cards; test results and pagination', caveat: 'Controller code not yet inspected' },
  { name: 'Network map', evidence: 'Dedicated map view in public HTML; the original agency’s case study says the maps were built with Mapbox', plan: 'Retain the existing map engine; redesign the shell, popups and mobile interaction', caveat: 'Data endpoint, licence and API keys to confirm' },
  { name: 'Project submission', evidence: 'Formie form with file upload, address, activities and consent; submissions are moderated before they appear (agency case study)', plan: 'Retain Formie and the approval flow; restyle all states', caveat: 'Notifications, spam protection and storage to confirm' },
  { name: 'Working-group registration', evidence: 'Formie form observed', plan: 'Retain, or move into the members’ space if agreed', caveat: 'Recipient and data retention to confirm' },
  { name: 'Publications (Toolbox)', evidence: 'Four filters on a custom Craft endpoint; multiple and multilingual downloads; some downloads can be restricted to logged-in members (agency case study)', plan: 'Retain filters, taxonomy and downloads; agree how member-only downloads work once login moves to Odoo', caveat: 'Member-only download behaviour is an Odoo dependency' },
  { name: 'EU projects filter', evidence: 'Status filter on a custom Craft endpoint', plan: 'Retain records and filter logic', caveat: '—' },
  { name: 'Site search', evidence: 'Search and results routes observed', plan: 'Retain and test indexing, relevance and empty states', caveat: 'Backend not yet inspected' },
  { name: 'Newsletter sign-up', evidence: 'Mailchimp form action on archived pages', plan: 'Retain the audience; redesign the form; verify consent wording', caveat: 'List fields to confirm; test submission with permission' },
  { name: 'Analytics and consent', evidence: 'A consent-default marker for Google tags is present', plan: 'Audit tags and the consent mechanism; reconfigure for GDPR-conscious defaults', caveat: 'Active tags not verified without access' },
  { name: 'Policy Tracker', evidence: '197 record URLs listed; not inspected because robots.txt excludes the section', plan: 'Retain the feature and its logic; redesign overview and record states', caveat: 'Schema, code and current behaviour must be reviewed with access' },
  { name: 'Shared Craft installation', evidence: 'The agency case study says the same CMS manages the brand guide and sub-project websites', plan: 'Scope the redesign to the main site; protect the other sites during upgrades and deployment', caveat: 'Multi-site set-up and plugin versions to confirm' },
];

export const discovery = [
  { title: 'Stakeholder interviews', text: 'Up to five conversations across communications, policy, membership, capacity building and technical delivery, to agree goals, source material and who approves what.' },
  { title: 'UX and site assessment', text: 'A structured review of navigation, mobile behaviour, resource findability and key journeys, including an accessibility baseline on representative templates.' },
  { title: 'Analytics and consent assessment', text: 'What visitors use and where they arrive, which tags run, and how consent is collected today. Defines what to measure after launch.' },
  { title: 'SEO baseline', text: 'Indexability, metadata, canonical rules, high-value pages and downloads, and the redirect rules needed to protect them.' },
  { title: 'Audience mapping', text: 'Tasks, entry points and next steps for each audience, tested against interviews and analytics rather than assumed.' },
  { title: 'Content and technical assessment', text: 'Craft version, plugins, custom modules, multi-site set-up and codebase health, alongside a reconciled content inventory with keep, combine and remove decisions.' },
];

export const governance = [
  { title: 'Two kickoffs, not one', text: 'A functional kickoff for access, roles, cadence and dependencies; a separate creative kickoff for ambitions, references and tone. Each gets the right people in the room.' },
  { title: 'Sitemap and scope sign-off', text: 'The sitemap, page list and template inventory are approved before design production, so everyone builds the same thing.' },
  { title: 'Homepage first', text: 'Batch 1 is the homepage alone: two rounds of hero direction, then the complete page. Its approval sets the direction for everything after it.' },
  { title: 'Internal review before you see it', text: 'Every presentation is reviewed internally two working days beforehand, so your time is spent on decisions, not on errors.' },
  { title: 'A weekly progress meeting', text: 'A short standing meeting with Sara and Óscar: progress, decisions needed, risks. Written notes afterwards.' },
  { title: 'Consolidated feedback in Figma', text: 'One consolidated round of comments per batch, within an agreed turnaround, instead of parallel email threads.' },
  { title: 'Formal batch approvals', text: 'Each batch is approved in writing. Approved work is not reopened by default.' },
  { title: 'Change control', text: 'New templates, features or rewrite pages are described in writing with their cost and date impact before work starts.' },
  { title: 'Structured developer handoff', text: 'Designs reach the developer with responsive, CMS and interaction specifications, and are checked for fidelity once built.' },
  { title: 'Parallel, gated development', text: 'Development starts on approved batches while later designs are finished. If a gate slips, downstream dates are rebaselined rather than the gate bypassed.' },
  { title: 'QA, UAT and a launch checklist', text: 'Internal QA and a design fidelity review precede your acceptance testing. Launch follows a written checklist with rollback arranged.' },
];

export const team = [
  { role: 'Lead, strategy, creative direction and content', who: 'Danielle Jacobson', status: 'Lead contractor', does: 'Your single point of contact. Discovery and stakeholder work, creative direction, low-fidelity wireframes, English copy, and client and design-phase project management. Accountable for the whole engagement.' },
  { role: 'UX and information architecture specialist', who: 'Proposed appointment', status: 'To be confirmed', does: 'Information architecture, user flows and synthesis of the research, working alongside Danielle’s wireframes.' },
  { role: 'UI designer', who: 'Proposed appointment', status: 'To be confirmed', does: 'High-fidelity responsive design within the existing identity, component specifications and developer handoff.' },
  { role: 'Senior Craft CMS developer', who: 'Proposed appointment', status: 'To be confirmed', does: 'Codebase audit and staging, front-end templates, adaptation of existing tools, redirects and consent, deployment.' },
  { role: 'Development project manager', who: 'Proposed appointment', status: 'To be confirmed', does: 'Manages the Craft build only: development planning, blockers, QA handoffs and UAT logistics. Reports to Danielle.' },
  { role: 'QA and accessibility tester', who: 'Proposed appointment', status: 'To be confirmed', does: 'Content validation, functional and accessibility testing, regression checks.' },
  { role: 'SEO specialist', who: 'Proposed appointment', status: 'To be confirmed', does: 'SEO baseline and review of redirect rules before launch.' },
];

export const dependencies = [
  'Access to the Craft codebase, a database copy, assets and hosting details in the first week.',
  'Analytics and Search Console access (or exports covering twelve months) for discovery.',
  'Named approvers, with Sara Tachelet’s decision authority agreed at kickoff for Óscar Güell’s leave.',
  'Consolidated client feedback within the agreed turnaround (proposed: three working days).',
  'Odoo contractor availability in January for IA collaboration, and a working test environment before acceptance testing.',
  'Existing source material and approval of policy statements, institutional claims and legal wording by REScoop.eu.',
];

export const boundaries = {
  included: [
    'Discovery, IA, journeys, wireframes and English copy for the agreed priority pages and listing introductions',
    'Design evolution within the current identity: layout, components, typography and page templates',
    'Front-end redesign on the existing Craft installation, with content model adaptations',
    'Retention and testing of existing tools: filters, map, forms, search, newsletter, Policy Tracker',
    'GDPR-conscious consent and analytics update; SEO and redirects',
    'Members’ space IA and English copy, early collaboration and handoff to the Odoo contractor',
    'QA, accessibility testing, acceptance support, launch, training and handover',
  ],
  excluded: [
    'New visual identity or branding (out of scope in the call for tenders)',
    'Illustrations, infographics and icons (REScoop.eu’s graphic designer)',
    'Building, configuring or managing the Odoo members’ application, or designing its screens',
    'Rewriting archived records: news, events, publications, Policy Tracker entries',
    'Conventional migration to another platform, or new application engines',
    'Hosting and maintenance (optional support can be quoted separately on request)',
  ],
};
