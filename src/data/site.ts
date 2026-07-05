import {
  BarChart3,
  BookOpenText,
  BriefcaseBusiness,
  ClipboardCheck,
  Compass,
  HeartPulse,
  LineChart,
  MessageSquareText,
  Network,
  ShieldCheck,
  Sparkles,
  UsersRound,
} from 'lucide-react';

export const navItems = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Experience', path: '/experience' },
  { label: 'Case Studies', path: '/case-studies' },
  { label: 'Services', path: '/services' },
  { label: 'Writing / Insights', path: '/writing' },
  { label: 'Contact', path: '/contact' },
];

export const proofStrip = ['Centene', 'Nu Skin', 'Overstock', 'American Express', 'Healthcare', 'Ecommerce', 'Fintech', 'Enterprise', '$55M Impact', '18+ Years', 'ResearchOps', 'AI Workflows'];

export const expertise = [
  { title: 'Research Strategy', text: 'Roadmaps, decision frameworks, and evidence plans aligned to product and business priorities.', icon: Compass },
  { title: 'Research Operations', text: 'Governance, tooling, participant systems, templates, and scalable ways of working.', icon: Network },
  { title: 'Executive Influence', text: 'Clear insight narratives that help leaders choose, prioritize, and act.', icon: LineChart },
  { title: 'Mixed-Methods Research', text: 'Discovery, evaluative, quantitative, qualitative, and longitudinal research programs.', icon: ClipboardCheck },
  { title: 'Healthcare UX', text: 'Human-centered research for complex healthcare, member, provider, and enterprise experiences.', icon: HeartPulse },
  { title: 'Research Leadership', text: 'Team development, mentoring, practice building, and cross-functional research enablement.', icon: UsersRound },
];

export const metrics = [
  { value: '18+', label: 'years across UX research, design strategy, and digital product work' },
  { value: '$55M', label: 'documented revenue impact connected to research-led optimization' },
  { value: '6+', label: 'industries including healthcare, telecom, fintech, SaaS, ecommerce, and enterprise' },
  { value: 'Global', label: 'research programs spanning product teams, markets, and stakeholder groups' },
];

export const experience = [
  {
    company: 'Centene Corporation',
    role: 'UX Research Manager',
    focus: 'Healthcare research leadership, ResearchOps, governance, and enterprise experience strategy.',
    impact: [
      'Built enterprise ResearchOps practices for intake, governance, prioritization, and reusable insight.',
      'Strengthened research visibility across product, design, clinical, compliance, and executive stakeholder groups.',
      'Helped teams make healthcare experience decisions with clearer evidence and lower operational ambiguity.',
    ],
    bullets: [
      'Led UX research programs for complex healthcare digital experiences across member, provider, and enterprise contexts.',
      'Built research operations practices that improved consistency, visibility, intake, prioritization, and insight reuse.',
      'Partnered with product, design, clinical, compliance, and executive stakeholders to shape decisions with evidence.',
    ],
  },
  {
    company: 'Nu Skin Enterprises',
    role: 'Global UX Research Manager',
    focus: 'Global research practice leadership, ecommerce optimization, and measurable business impact.',
    impact: [
      'Connected global research programs to product decisions that contributed to a documented $55M revenue impact.',
      'Improved research planning and insight communication across markets, ecommerce journeys, and leadership teams.',
      'Mentored researchers into stronger strategic partners for product, design, and business stakeholders.',
    ],
    bullets: [
      'Directed mixed-method research across digital commerce, customer experience, and global market needs.',
      'Connected research insights to product opportunities that contributed to a documented $55M revenue impact.',
      'Mentored researchers and strengthened research planning, stakeholder engagement, and insight communication.',
    ],
  },
  {
    company: 'Overstock.com',
    role: 'Senior UX Researcher Lead',
    focus: 'Research leadership for ecommerce experiences, experimentation, and product discovery.',
    impact: [
      'Led ecommerce research that informed conversion, shopping journey, and experimentation decisions.',
      'Combined behavioral evidence, usability findings, and customer feedback to guide high-traffic product improvements.',
      'Helped increase research maturity through stronger methods, synthesis, and cross-functional participation.',
    ],
    bullets: [
      'Led research for high-traffic shopping experiences, journey improvements, and conversion-oriented decisions.',
      'Used usability testing, behavioral data, and customer feedback to prioritize improvements with product teams.',
      'Helped elevate research maturity through stronger methods, reporting, and cross-functional collaboration.',
    ],
  },
  {
    company: 'Philip W. Burgess Consulting',
    role: 'UX Research Principal',
    focus: 'Independent consulting for research strategy, customer experience, and human-centered product work.',
    impact: [
      'Provided senior research strategy and fractional leadership for teams without a full-time research executive.',
      'Created practical research systems for journey mapping, usability testing, customer discovery, and decision support.',
      'Helped clients turn limited research capacity into focused learning plans and clearer product direction.',
    ],
    bullets: [
      'Advised organizations on research planning, journey mapping, usability testing, and evidence-based strategy.',
      'Supported teams that needed senior research leadership without a full-time executive research function.',
      'Created practical research systems that helped clients make confident decisions with limited time and budget.',
    ],
  },
  {
    company: 'American Express',
    role: 'Senior UX Design Researcher',
    focus: 'Fintech and service experience research for complex customer and business workflows.',
    impact: [
      'Translated complex service and financial workflows into actionable customer experience recommendations.',
      'Supported product and design decisions in a regulated environment where evidence quality and clarity mattered.',
      'Connected customer needs, business constraints, and digital product strategy for senior stakeholders.',
    ],
    bullets: [
      'Conducted research that informed digital product, service design, and customer experience improvements.',
      'Translated customer needs and workflow complexity into clear recommendations for product and design teams.',
      'Worked with stakeholders in a highly regulated environment where evidence quality and clarity mattered.',
    ],
  },
];

export const caseStudies = [
  {
    title: 'Enterprise ResearchOps at Centene',
    slug: 'enterprise-researchops-at-centene',
    summary: 'Designed the operating system for research in a complex healthcare environment.',
    role: 'ResearchOps leader, governance designer, stakeholder partner',
    challenge: 'Research work needed more consistent intake, governance, visibility, and reusable evidence across a large healthcare organization.',
    approach: 'Created scalable ResearchOps practices for prioritization, templates, stakeholder alignment, and insight management.',
    impact: 'Improved research quality, operational clarity, and the ability for teams to act on findings across complex product areas.',
    methods: ['ResearchOps assessment', 'Stakeholder interviews', 'Governance design', 'Insight repository strategy'],
    stakeholders: ['Product', 'Design', 'Clinical partners', 'Compliance', 'Executive leadership'],
    outcomes: ['Clearer research intake', 'Reusable insight practices', 'Improved governance', 'Higher stakeholder confidence'],
    constraints: ['Regulated healthcare context', 'Multiple stakeholder groups', 'Need for repeatable operations'],
    whatChanged: ['Research requests became easier to triage', 'Governance became clearer', 'Insight reuse became more practical'],
    nextStep: 'Continue evolving research operations into a strategic insight system tied to portfolio-level decisions.',
  },
  {
    title: '$55M Revenue Impact at Nu Skin',
    slug: '55m-revenue-impact-at-nu-skin',
    summary: 'Connected global customer insight to ecommerce decisions with measurable business value.',
    role: 'Global UX research manager and research strategy lead',
    challenge: 'Global ecommerce experiences needed stronger evidence behind optimization and customer journey decisions.',
    approach: 'Led mixed-method research programs connecting customer behavior, usability issues, and business opportunity.',
    impact: 'Research-informed product changes contributed to a documented $55M revenue impact.',
    methods: ['Mixed-method research', 'Usability testing', 'Behavioral analysis', 'Journey research'],
    stakeholders: ['Global product teams', 'Ecommerce leaders', 'Design', 'Marketing', 'Regional partners'],
    outcomes: ['$55M documented impact', 'Clearer optimization priorities', 'Global customer insight', 'Stronger research maturity'],
    constraints: ['Global markets', 'Commerce complexity', 'Need to connect research to measurable business value'],
    whatChanged: ['Research was connected to revenue opportunity', 'Optimization priorities became clearer', 'Customer evidence gained executive relevance'],
    nextStep: 'Extend the model into a repeatable insight-to-optimization system across markets and journeys.',
  },
  {
    title: 'UX Research Practice Building',
    slug: 'ux-research-practice-building',
    summary: 'Built the rituals, standards, and mentoring practices that make research a strategic function.',
    role: 'Practice builder, mentor, research operations partner',
    challenge: 'Teams needed mature research rituals, reliable methods, and stronger stakeholder confidence.',
    approach: 'Established standards for planning, synthesis, reporting, mentoring, and cross-functional research participation.',
    impact: 'Increased research credibility and helped product teams move from opinions to evidence-based decisions.',
    methods: ['Practice assessment', 'Method standards', 'Mentoring', 'Research playbooks'],
    stakeholders: ['Researchers', 'Design managers', 'Product managers', 'Senior leaders'],
    outcomes: ['Stronger research standards', 'Better stakeholder trust', 'More consistent reporting', 'Team capability growth'],
    constraints: ['Different team maturity levels', 'Inconsistent methods', 'Need for mentoring and stakeholder trust'],
    whatChanged: ['Research rituals became more consistent', 'Researchers had clearer standards', 'Stakeholders received stronger decision support'],
    nextStep: 'Formalize playbooks, coaching, and decision-facing research readouts across the practice.',
  },
  {
    title: 'Healthcare Digital Experience Research',
    slug: 'healthcare-digital-experience-research',
    summary: 'Used research to clarify member, provider, and enterprise experience needs in regulated healthcare contexts.',
    role: 'Healthcare UX research leader and cross-functional advisor',
    challenge: 'Healthcare experiences required clarity across complex user needs, policy constraints, and digital service expectations.',
    approach: 'Applied qualitative and evaluative research with members, providers, and internal stakeholders.',
    impact: 'Revealed friction points and opportunities for more accessible, trustworthy, and effective healthcare journeys.',
    methods: ['User interviews', 'Usability testing', 'Journey mapping', 'Service experience research'],
    stakeholders: ['Healthcare product teams', 'Design', 'Operations', 'Compliance', 'Clinical stakeholders'],
    outcomes: ['Clearer user journeys', 'Reduced ambiguity', 'Improved accessibility focus', 'More evidence-led prioritization'],
    constraints: ['Sensitive journeys', 'Policy and compliance constraints', 'Complex member and provider needs'],
    whatChanged: ['Experience friction became easier to prioritize', 'Teams aligned on user needs', 'Healthcare complexity was translated into action'],
    nextStep: 'Expand journey evidence into service-level improvements across digital and operational touchpoints.',
  },
  {
    title: 'Research Democratization and Governance',
    slug: 'research-democratization-and-governance',
    summary: 'Expanded research participation while protecting rigor, ethics, privacy, and decision quality.',
    role: 'Research governance and enablement lead',
    challenge: 'Organizations wanted more people involved in research without diluting rigor or creating compliance risk.',
    approach: 'Designed guardrails, training, templates, and review practices for responsible research participation.',
    impact: 'Expanded research capacity while protecting quality, ethics, and decision usefulness.',
    methods: ['Governance models', 'Training', 'Templates', 'Review checkpoints'],
    stakeholders: ['Product teams', 'Design teams', 'Legal and privacy partners', 'Research contributors'],
    outcomes: ['Responsible democratization', 'Higher capacity', 'Clearer guardrails', 'Lower research risk'],
    constraints: ['Need for speed', 'Risk of inconsistent quality', 'Privacy and ethical considerations'],
    whatChanged: ['More teams could participate responsibly', 'Guardrails reduced risk', 'Research quality became easier to protect'],
    nextStep: 'Create ongoing coaching, review rituals, and governance metrics for democratized research participation.',
  },
  {
    title: 'AI-Assisted Research Workflows',
    slug: 'ai-assisted-research-workflows',
    summary: 'Defined practical AI-supported research workflows that preserve human judgment and trust.',
    role: 'AI research workflow strategist and responsible adoption partner',
    challenge: 'Teams needed practical ways to use AI in research without losing judgment, context, or participant trust.',
    approach: 'Defined AI-supported workflows for planning, synthesis support, documentation, and insight operations.',
    impact: 'Reduced repetitive work while keeping human interpretation and research ethics at the center.',
    methods: ['Workflow design', 'AI use-case mapping', 'Governance planning', 'Human review checkpoints'],
    stakeholders: ['Research teams', 'Product leaders', 'Operations', 'Privacy and compliance partners'],
    outcomes: ['Faster documentation', 'Clearer AI guardrails', 'Reusable workflows', 'Human-centered AI adoption'],
    constraints: ['Emerging tools', 'Privacy and data concerns', 'Risk of over-trusting generated summaries'],
    whatChanged: ['AI use cases became clearer', 'Human review checkpoints were defined', 'Repetitive research work could be reduced responsibly'],
    nextStep: 'Pilot approved AI workflows with transparent source review, governance, and measurable time savings.',
  },
];

export const services = [
  'UX Research Strategy',
  'Mixed-Methods Research',
  'Research Operations',
  'Customer Experience Research',
  'Healthcare Experience Research',
  'AI Experience Research',
  'Government and Public Sector UX Research',
  'Journey Mapping',
  'Usability Testing',
  'Research Training and Coaching',
  'Fractional UX Research Leadership',
];

export const governmentContractingServices = [
  {
    title: 'Human-Centered Design Support',
    text: 'UX research, discovery, journey mapping, usability testing, and service experience research for public sector and contractor-led digital initiatives.',
  },
  {
    title: 'Prime and Partner Collaboration',
    text: 'Available to support prime contractors, subcontracting teams, and business partners that need senior research leadership or specialized UX research capacity.',
  },
  {
    title: 'Healthcare and Regulated Experience Research',
    text: 'Research support for complex, high-stakes experiences where trust, accessibility, privacy, compliance, and operational context matter.',
  },
  {
    title: 'ResearchOps and Governance',
    text: 'Operating models, intake, templates, standards, training, and responsible AI research workflows for teams that need consistent evidence practices.',
  },
];

export const governmentContractingFit = [
  'Government agencies and public sector teams improving digital services',
  'Prime contractors seeking senior UX research, HCD, or ResearchOps capability',
  'Healthcare, benefits, civic technology, and enterprise modernization programs',
  'Teams that need evidence-based discovery, evaluation, accessibility-aware research, or stakeholder alignment',
];

export const impactDashboard = [
  { value: '$55M', label: 'documented revenue impact from research-led ecommerce optimization' },
  { value: '18+', label: 'years leading UX research, design strategy, and customer insight work' },
  { value: '6+', label: 'industries across healthcare, telecom, fintech, ecommerce, SaaS, and enterprise' },
  { value: 'Global', label: 'research programs across markets, stakeholders, and digital product teams' },
  { value: 'ResearchOps', label: 'governance, intake, insight reuse, training, and scalable operating systems' },
  { value: 'Executive', label: 'decision-ready insight narratives for product, design, and business leaders' },
];

export const leadershipPrinciples = [
  {
    title: 'Evidence That Changes Decisions',
    text: 'Research should clarify the choice leaders need to make, the confidence behind it, and the risk of waiting.',
  },
  {
    title: 'ResearchOps as Infrastructure',
    text: 'Reusable systems for intake, governance, participant management, templates, insight storage, and AI workflows make research scale.',
  },
  {
    title: 'Democratization With Guardrails',
    text: 'More teams can participate in learning when standards, coaching, ethics, privacy, and review practices are clear.',
  },
  {
    title: 'Researchers as Strategic Partners',
    text: 'Mentoring and coaching help researchers move from study execution to product influence and executive communication.',
  },
  {
    title: 'Human-Centered AI',
    text: 'AI can reduce repetitive work, but human judgment must own research design, interpretation, ethics, and recommendations.',
  },
  {
    title: 'Executive Communication',
    text: 'Insight needs a business frame: what changed, what decision it supports, and what measurable outcome it can influence.',
  },
];

export const skillsMatrix = [
  {
    group: 'Research Leadership',
    skills: ['Team mentoring', 'Practice building', 'Research roadmap planning', 'Stakeholder influence', 'Executive storytelling'],
  },
  {
    group: 'ResearchOps',
    skills: ['Intake systems', 'Governance', 'Participant operations', 'Insight repositories', 'Research enablement'],
  },
  {
    group: 'Mixed Methods',
    skills: ['Discovery research', 'Usability testing', 'Journey mapping', 'Survey strategy', 'Behavioral analysis'],
  },
  {
    group: 'Specialized Domains',
    skills: ['Healthcare UX', 'Fintech workflows', 'Ecommerce optimization', 'Enterprise SaaS', 'AI-assisted research'],
  },
];

export const testimonials = [
  {
    quote: 'Philip brings the rare combination of research rigor, operational thinking, and executive-ready communication.',
    attribution: 'Product leader, healthcare organization',
  },
  {
    quote: 'He helps teams move from scattered customer feedback to decisions people can align around.',
    attribution: 'Design leader, enterprise digital product team',
  },
  {
    quote: 'Philip is a strong mentor for researchers who need to become more strategic partners to the business.',
    attribution: 'Research team member and mentee',
  },
];

export const consultingPackages = [
  {
    title: 'ResearchOps Assessment',
    fit: 'For teams that need clearer intake, governance, tooling, templates, and insight reuse.',
    deliverables: ['Current-state assessment', 'ResearchOps roadmap', 'Governance recommendations', 'Priority implementation plan'],
  },
  {
    title: 'Fractional UX Research Leadership',
    fit: 'For organizations that need senior research leadership before hiring a full-time head of research.',
    deliverables: ['Research strategy', 'Team coaching', 'Executive stakeholder support', 'Research roadmap ownership'],
  },
  {
    title: 'Healthcare Experience Research Sprint',
    fit: 'For healthcare teams improving member, provider, internal, or regulated digital experiences.',
    deliverables: ['Research plan', 'Participant strategy', 'Journey findings', 'Actionable product recommendations'],
  },
  {
    title: 'AI Research Workflow Advisory',
    fit: 'For teams adopting AI in research while protecting ethics, privacy, quality, and trust.',
    deliverables: ['AI workflow map', 'Tool-use guardrails', 'Human review model', 'Pilot use cases'],
  },
  {
    title: 'Research Team Coaching',
    fit: 'For researchers who need stronger stakeholder influence, method confidence, and executive communication.',
    deliverables: ['Coaching sessions', 'Study planning review', 'Storytelling guidance', 'Reusable templates'],
  },
];

export const operatingModel = [
  {
    step: 'Business Question',
    text: 'Clarify the decision, risk, audience, constraints, and business outcome before choosing a method.',
  },
  {
    step: 'Research Strategy',
    text: 'Select the right level of rigor, evidence, participants, timing, and stakeholder involvement.',
  },
  {
    step: 'Evidence',
    text: 'Generate trustworthy insight through mixed methods, synthesis, and source-transparent interpretation.',
  },
  {
    step: 'Executive Decision',
    text: 'Translate findings into tradeoffs, confidence levels, recommendations, and next-best actions.',
  },
  {
    step: 'Product Outcome',
    text: 'Connect learning to roadmap decisions, experience improvements, risk reduction, and measurable impact.',
  },
];

export const signatureFramework = [
  {
    title: 'Diagnose the Decision',
    text: 'Start with the business question, the decision owner, the risk of being wrong, and the outcome the organization needs to influence.',
  },
  {
    title: 'Choose the Right Rigor',
    text: 'Match method depth to uncertainty, urgency, compliance needs, product maturity, and confidence required for action.',
  },
  {
    title: 'Build the Evidence System',
    text: 'Use mixed methods, ResearchOps, insight repositories, governance, and AI-supported workflows to make evidence reusable.',
  },
  {
    title: 'Translate for Executives',
    text: 'Frame findings as risk, opportunity, tradeoff, confidence level, recommended action, and measurable next signal.',
  },
  {
    title: 'Measure the Impact',
    text: 'Track what changed: roadmap decisions, launch risk, conversion opportunities, customer trust, efficiency, and research maturity.',
  },
];

export const maturityModel = [
  {
    stage: '01',
    title: 'Ad Hoc Research',
    text: 'Research happens when teams can make room for it. Methods, recruiting, and reporting vary widely.',
  },
  {
    stage: '02',
    title: 'Repeatable Practice',
    text: 'Teams have shared templates, study rituals, and basic standards for planning and communicating findings.',
  },
  {
    stage: '03',
    title: 'Governed Operations',
    text: 'Intake, prioritization, participant operations, privacy, AI use, and insight reuse are managed consistently.',
  },
  {
    stage: '04',
    title: 'Strategic Insight System',
    text: 'Research becomes an organizational decision system that compounds knowledge and shapes product strategy.',
  },
];

export const problemsSolved = [
  'Research is happening, but findings are not changing executive decisions.',
  'Teams want to democratize research but need governance, coaching, and privacy guardrails.',
  'Product leaders need clearer customer evidence before roadmap, investment, or prioritization decisions.',
  'AI tools are entering the research workflow without quality standards or human review checkpoints.',
  'Healthcare and enterprise journeys are too complex for surface-level usability testing alone.',
  'Research knowledge is scattered across decks, recordings, documents, and individual memory.',
];

export const researchOpsBeforeAfter = {
  before: ['Scattered requests', 'Inconsistent methods', 'Duplicated research', 'Low executive visibility', 'Findings trapped in decks'],
  after: ['Clear intake', 'Governed practice', 'Reusable insight', 'Decision-ready evidence', 'Executive confidence'],
};

export const executiveDecisionExamples = [
  'Prioritized roadmap investment using customer evidence and business risk.',
  'Reduced launch risk by identifying usability and comprehension issues before release.',
  'Clarified conversion opportunities across ecommerce journeys.',
  'Revealed healthcare journey friction across digital and service touchpoints.',
  'Created governance for democratized research participation.',
  'Improved stakeholder confidence with clearer recommendations and confidence levels.',
];

export const manifesto = [
  'Research should be designed around decisions, not deliverables.',
  'A finding has not created value until it changes what a team understands, prioritizes, builds, stops, or measures.',
  'ResearchOps is not administration; it is the infrastructure that lets evidence compound.',
  'AI can accelerate research workflows, but human judgment must own rigor, ethics, interpretation, and trust.',
  'Senior research leadership turns customer evidence into executive confidence and product momentum.',
];

export const leadershipScorecards = [
  {
    title: 'ResearchOps Maturity',
    signal: 'Can the organization request, govern, run, reuse, and measure research consistently?',
    path: '/researchops-assessment',
  },
  {
    title: 'Executive Influence',
    signal: 'Do research readouts clarify tradeoffs, confidence, business risk, and recommended action?',
    path: '/for-executives',
  },
  {
    title: 'AI Research Readiness',
    signal: 'Are AI workflows approved, source-transparent, privacy-aware, and reviewed by humans?',
    path: '/solutions/ai-assisted-research-workflows',
  },
  {
    title: 'Healthcare Complexity',
    signal: 'Does research account for emotional stakes, service handoffs, accessibility, privacy, and regulation?',
    path: '/solutions/healthcare-ux-research',
  },
  {
    title: 'Team Strategic Maturity',
    signal: 'Are researchers operating as strategic partners rather than only study executors?',
    path: '/solutions/fractional-ux-research-leadership',
  },
];

export const differentiatedLeadership = [
  { common: 'Not just studies', philip: 'Decision systems' },
  { common: 'Not just findings', philip: 'Business outcomes' },
  { common: 'Not just methods', philip: 'Operating models' },
  { common: 'Not just AI speed', philip: 'Governed AI quality' },
  { common: 'Not just UX research', philip: 'Executive customer intelligence' },
];

export const failureModes = [
  {
    issue: 'Unclear decisions',
    response: 'Start with the decision owner, risk, confidence needed, and measurable outcome.',
  },
  {
    issue: 'Weak stakeholder alignment',
    response: 'Align leaders before the study on what evidence will change and how it will be used.',
  },
  {
    issue: 'Poor insight reuse',
    response: 'Build repositories, tags, rituals, and synthesis patterns that turn research into organizational memory.',
  },
  {
    issue: 'Over-democratization',
    response: 'Create guardrails, training, review checkpoints, and escalation paths for risky research.',
  },
  {
    issue: 'AI without governance',
    response: 'Define approved use cases, data rules, source transparency, and human interpretation standards.',
  },
  {
    issue: 'Reports without action',
    response: 'Convert findings into tradeoffs, recommendations, next signals, and executive-ready decisions.',
  },
];

export const executiveValueProps = [
  {
    title: 'Reduce Product Risk',
    text: 'Use research to identify where customer needs, comprehension, usability, trust, or workflow complexity could derail adoption.',
  },
  {
    title: 'Improve Prioritization',
    text: 'Translate customer evidence into roadmap tradeoffs, investment choices, and clearer opportunity sizing.',
  },
  {
    title: 'Know When Research Is Worth It',
    text: 'Match research rigor to uncertainty, decision cost, time pressure, compliance risk, and confidence needed.',
  },
  {
    title: 'Communicate Confidence',
    text: 'Help executives distinguish proven evidence, directional signals, open questions, and assumptions that still need validation.',
  },
];

export const confidentialPortfolio = [
  'Public pages summarize leadership approach, methods, outcomes, and impact patterns.',
  'Private conversations can include anonymized artifacts, decision narratives, and deeper case-study context.',
  'Sensitive healthcare, enterprise, and revenue examples are discussed with appropriate confidentiality and discretion.',
  'Hiring teams and clients can request examples tailored to ResearchOps, healthcare UX, AI workflows, or executive influence.',
];

export const speakingTopics = [
  {
    title: 'ResearchOps That Scales',
    audience: 'Research, design, product operations, and enterprise leaders',
  },
  {
    title: 'AI and the Future of UX Research',
    audience: 'Research teams adopting AI-supported workflows',
  },
  {
    title: 'Making Research Matter to Executives',
    audience: 'Researchers and design leaders who need stronger influence',
  },
  {
    title: 'Healthcare UX Research in Complex Systems',
    audience: 'Healthcare product, design, clinical, and digital experience teams',
  },
  {
    title: 'Coaching Researchers Into Strategic Partners',
    audience: 'Research managers, senior ICs, and growing UX research teams',
  },
];

export const authoritySignals = [
  'UX Research Blog essays and leadership articles',
  'AI resources for responsible research workflow adoption',
  'Executive-facing research leadership frameworks',
  'Confidential case-study conversations for qualified hiring teams and clients',
];

export const clientFit = [
  'UX research hiring teams looking for senior leadership',
  'Product and design executives who need decision-ready customer evidence',
  'Healthcare organizations improving member, provider, or internal experiences',
  'Government contractors and prime partners who need human-centered research capability',
  'Teams building ResearchOps, governance, and insight reuse systems',
  'Organizations adopting AI-supported research workflows responsibly',
];

export const industryLandingPages = [
  {
    title: 'Healthcare UX Research',
    slug: 'healthcare-ux-research',
    audience: 'Healthcare product, design, clinical, operations, and digital experience teams.',
    problem: 'Healthcare journeys are complex, emotional, regulated, and often fragmented across digital and service touchpoints.',
    offer: 'Research strategy, journey mapping, usability testing, stakeholder research, and ResearchOps practices for healthcare contexts.',
    proof: ['Centene healthcare research leadership', 'Member, provider, and enterprise experience focus', 'Governance-aware research practice'],
  },
  {
    title: 'Enterprise ResearchOps',
    slug: 'enterprise-researchops',
    audience: 'Enterprise research, design, product operations, and digital transformation leaders.',
    problem: 'Research exists, but intake, governance, participant systems, insight reuse, and executive visibility are inconsistent.',
    offer: 'ResearchOps assessment, operating model design, governance, templates, insight systems, and enablement.',
    proof: ['Enterprise ResearchOps at Centene', 'Research democratization and governance', 'Strategic insight system model'],
  },
  {
    title: 'AI-Assisted Research Workflows',
    slug: 'ai-assisted-research-workflows',
    audience: 'Teams adopting AI for research planning, synthesis, documentation, and insight operations.',
    problem: 'AI is entering research workflows faster than standards, governance, privacy practices, and human review models can mature.',
    offer: 'AI workflow advisory, governance guide, use-case mapping, human review checkpoints, and pilot design.',
    proof: ['AI-assisted workflow strategy', 'Human-centered AI principles', 'Governance and review checkpoints'],
  },
  {
    title: 'Fractional UX Research Leadership',
    slug: 'fractional-ux-research-leadership',
    audience: 'Organizations that need senior research leadership before or alongside a full-time research hire.',
    problem: 'Teams need research strategy, stakeholder influence, coaching, and operating discipline without a full-time head of research.',
    offer: 'Fractional leadership, research roadmap planning, team coaching, executive readouts, and practice building.',
    proof: ['18+ years of leadership experience', 'Practice building and mentoring', 'Executive-ready research communication'],
  },
  {
    title: 'UX Research Leadership Hiring',
    slug: 'ux-research-leadership-hiring',
    audience: 'Recruiters, hiring teams, product leaders, and design executives evaluating senior UX research leadership.',
    problem: 'Hiring teams need evidence of leadership impact, stakeholder influence, ResearchOps maturity, and business outcomes.',
    offer: 'Senior UX research leadership across strategy, operations, mixed methods, healthcare, ecommerce, AI, and executive influence.',
    proof: ['$55M documented impact', 'Centene, Nu Skin, Overstock, American Express', 'ResearchOps and global leadership'],
  },
];

export const contactReasons = [
  'Recruit me for a leadership role',
  'Discuss a consulting engagement',
  'Invite me to speak or train',
  'Request confidential case examples',
  'Ask about ResearchOps or AI workflows',
];

export const assessmentQuestions = [
  'Research requests enter through a clear intake and prioritization process.',
  'Research governance covers privacy, compliance, incentives, and participant handling.',
  'Teams can find and reuse prior insight before starting new work.',
  'AI-assisted research workflows have approved uses and human review checkpoints.',
  'Executives regularly act on research recommendations and confidence levels.',
];

export const whyPhilip = [
  'Research leader, not just researcher',
  'Operator, not just strategist',
  'Business outcomes, not just findings',
  'Healthcare and regulated experience',
  'AI-aware and ethics-grounded',
  'Executive communicator and team mentor',
];

export const faqs = [
  {
    question: 'Are you available for full-time UX research leadership roles?',
    answer: 'Yes. Philip is positioned for senior UX research leadership, UX Research Manager, ResearchOps, and strategic research leadership roles.',
  },
  {
    question: 'Do you take consulting engagements?',
    answer: 'Yes. Consulting work can include ResearchOps assessment, fractional research leadership, mixed-method research, healthcare experience research, AI workflow advisory, and team coaching.',
  },
  {
    question: 'Do you work with healthcare or government teams?',
    answer: 'Yes. Philip has experience with complex healthcare environments and can support organizations that need rigorous, governed, human-centered research.',
  },
  {
    question: 'Can you support AI-assisted research workflows?',
    answer: 'Yes. Philip helps teams define practical AI-supported workflows while protecting human judgment, ethics, privacy, evidence quality, and participant trust.',
  },
  {
    question: 'Can you provide confidential work samples?',
    answer: 'Yes. Many examples can be discussed in anonymized or summarized form to protect confidential business, healthcare, and enterprise contexts.',
  },
];

export const articles = [
  {
    title: 'Where UX Research Jobs Went',
    slug: 'where-ux-research-jobs-went',
    description: 'A practical look at how research roles are changing, where the work is moving, and how senior researchers can adapt.',
    category: 'Career Strategy',
    readTime: '7 min read',
    published: 'July 2026',
    updated: 'July 2026',
    relatedService: 'Fractional UX Research Leadership',
    relatedCaseStudy: 'UX Research Practice Building',
    sections: [
      {
        heading: 'The work did not disappear. It moved.',
        paragraphs: [
          'The last few years have been unsettling for UX researchers. Dedicated research roles became harder to find, product teams absorbed more discovery work, and organizations began asking whether research should be a centralized team, an embedded function, a consulting capability, or something leaner. From the outside, it can look like UX research jobs simply vanished.',
          'A better read is that the work moved closer to strategy, operations, and product accountability. Teams still need to understand customers, reduce risk, test assumptions, and make evidence-based decisions. What changed is the way organizations package that need. Some still hire researchers. Others hire product strategists, experience leads, service designers, ResearchOps managers, AI workflow specialists, or senior consultants who can bring research judgment into messy business contexts.',
        ],
      },
      {
        heading: 'Why the market changed',
        paragraphs: [
          'Many organizations over-corrected after years of rapid digital hiring. When budgets tightened, research teams that could not clearly connect their work to business decisions became vulnerable. This does not mean the work lacked value. It means the value was not always framed in the language executives needed: revenue, retention, risk, cost reduction, time-to-decision, compliance, and customer trust.',
          'At the same time, product and design teams learned enough research vocabulary to run lighter discovery on their own. That created a new expectation: senior researchers must do more than run studies. They need to design the system that helps an organization ask better questions, choose the right level of rigor, and know when a quick learning loop is enough versus when a deeper research investment is required.',
        ],
      },
      {
        heading: 'Where senior researchers can go next',
        paragraphs: [
          'For senior researchers, the opportunity is to move upstream. That means shaping research strategy, building governance, coaching teams, improving insight reuse, and becoming the person leaders trust when the organization is facing ambiguity. It also means becoming fluent in product economics and organizational decision-making.',
          'The strongest researchers are increasingly hybrid leaders. They can conduct interviews and usability tests, but they can also build a roadmap, brief executives, improve participant operations, guide AI-assisted synthesis, and help teams avoid expensive mistakes. The title may change. The need for disciplined customer understanding does not.',
        ],
      },
      {
        heading: 'The practical path forward',
        paragraphs: [
          'Researchers should make their impact easier to see. Tie findings to decisions. Name the business risk a study reduced. Show how an insight changed prioritization. Package methods as a means to an outcome, not as the outcome itself.',
          'UX research is not gone. It is being asked to grow up inside organizations that want evidence, speed, and accountability at the same time. That is a hard ask, but it is also where senior research leadership can matter most.',
        ],
      },
    ],
  },
  {
    title: 'AI and the Future of UX Research',
    slug: 'ai-and-the-future-of-ux-research',
    description: 'How AI can support research workflows while preserving human judgment, ethics, and organizational context.',
    category: 'AI Research',
    readTime: '8 min read',
    published: 'July 2026',
    updated: 'July 2026',
    relatedService: 'AI Experience Research',
    relatedCaseStudy: 'AI-Assisted Research Workflows',
    sections: [
      {
        heading: 'AI is useful, but it is not a research leader',
        paragraphs: [
          'AI can help researchers move faster through repetitive work: drafting screeners, organizing notes, summarizing transcripts, clustering themes, creating first-pass reports, and turning raw material into usable documentation. Used carefully, it can reduce friction and free researchers to spend more time on judgment, strategy, and stakeholder influence.',
          'But AI does not understand organizational politics, product tradeoffs, participant vulnerability, healthcare constraints, or the hidden context behind a stakeholder question. It can summarize what is present in the data, but it cannot fully know what is missing, what was poorly sampled, what was biased by the study design, or what decision the organization is actually prepared to make.',
        ],
      },
      {
        heading: 'The future is assisted research, not automated research',
        paragraphs: [
          'The best near-term model is AI-assisted research. Researchers remain accountable for the research question, method choice, participant ethics, interpretation, and recommendation. AI supports the workflow, but it does not own the conclusion.',
          'That distinction matters. When organizations treat AI as a replacement for research judgment, they risk producing confident summaries of weak evidence. When they treat AI as a tool inside a disciplined research practice, they can make research more accessible, searchable, and scalable without lowering standards.',
        ],
      },
      {
        heading: 'What research teams should operationalize',
        paragraphs: [
          'Teams need clear guidelines for what data can be used with AI tools, especially in healthcare, financial services, government, and enterprise environments. They also need review practices that separate generated summaries from validated findings. A useful AI workflow should make source material easier to inspect, not harder.',
          'ResearchOps has an important role here. Good operations can define approved tools, consent language, data handling rules, prompt patterns, synthesis checkpoints, and human review expectations. The goal is not to slow teams down. The goal is to let teams move quickly without losing trust.',
        ],
      },
      {
        heading: 'The leadership opportunity',
        paragraphs: [
          'AI will raise the value of researchers who can connect insight to strategy. If basic documentation becomes faster, the differentiator becomes judgment: knowing which questions matter, which evidence is reliable, which recommendation is responsible, and how to communicate uncertainty to executives.',
          'The future of UX research will belong to teams that combine better tools with stronger standards. Speed is useful. Wisdom is still the scarce resource.',
        ],
      },
    ],
  },
  {
    title: 'Building ResearchOps That Scale',
    slug: 'building-researchops-that-scale',
    description: 'The operating systems, governance, and habits that make research easier to request, run, reuse, and trust.',
    category: 'ResearchOps',
    readTime: '9 min read',
    published: 'July 2026',
    updated: 'July 2026',
    relatedService: 'Research Operations',
    relatedCaseStudy: 'Enterprise ResearchOps at Centene',
    sections: [
      {
        heading: 'ResearchOps is the system behind the work',
        paragraphs: [
          'ResearchOps is often mistaken for templates, repositories, or recruiting logistics. Those things matter, but they are only pieces of a larger system. ResearchOps is how an organization makes research easier to request, easier to run, easier to govern, easier to reuse, and easier to trust.',
          'In small teams, research can survive on individual skill and goodwill. In large organizations, that breaks down quickly. Without operating systems, teams duplicate studies, recruit inconsistently, lose insight history, expose themselves to compliance risk, and struggle to show leaders what research is actually changing.',
        ],
      },
      {
        heading: 'Start with intake and prioritization',
        paragraphs: [
          'A scalable research practice needs a clear path for work to enter the system. Intake should clarify the decision at stake, the audience, the timeline, the risk level, and the expected use of the research. Not every request needs a large study. Some need a quick consult, a review of existing evidence, or a lightweight evaluative test.',
          'Prioritization is where research maturity becomes visible. A healthy system makes tradeoffs explicit. It helps teams invest deeper research effort where uncertainty, risk, and business value are highest.',
        ],
      },
      {
        heading: 'Governance creates confidence',
        paragraphs: [
          'Governance is not bureaucracy when it is designed well. It protects participants, teams, and the organization. It clarifies how studies are approved, how incentives are handled, how sensitive data is managed, how AI tools may be used, and when legal, compliance, or privacy partners need to be involved.',
          'This is especially important in healthcare, finance, government, and enterprise contexts. Research that ignores governance may move quickly in the short term, but it can damage trust when the stakes are high.',
        ],
      },
      {
        heading: 'Insight reuse is a leadership discipline',
        paragraphs: [
          'Many organizations do not suffer from a lack of research. They suffer from a lack of accessible memory. Findings live in slide decks, chat threads, personal folders, and meeting recordings. A good ResearchOps system makes prior evidence easier to find and easier to apply.',
          'The most valuable repositories are not dumping grounds. They are curated knowledge systems connected to decisions, audiences, products, journeys, and recurring customer needs. When research is reusable, it compounds.',
        ],
      },
    ],
  },
  {
    title: 'Research Leadership in Complex Organizations',
    slug: 'research-leadership-in-complex-organizations',
    description: 'How research leaders create influence when decisions involve many teams, constraints, and executive priorities.',
    category: 'Leadership',
    readTime: '8 min read',
    published: 'July 2026',
    updated: 'July 2026',
    relatedService: 'Research Training and Coaching',
    relatedCaseStudy: 'Research Democratization and Governance',
    sections: [
      {
        heading: 'Complex organizations do not reject research. They absorb it slowly.',
        paragraphs: [
          'In complex organizations, research rarely changes decisions through one brilliant report. Decisions move through layers of product priorities, operational constraints, technical dependencies, compliance needs, executive preferences, and budget realities. Research leaders have to understand that system if they want insight to become action.',
          'The work is not only to discover customer needs. It is to make those needs legible inside the organization. That requires timing, translation, patience, and a clear sense of where decisions are actually made.',
        ],
      },
      {
        heading: 'Influence starts before the study',
        paragraphs: [
          'Research influence begins when the question is framed. A strong research leader asks what decision the team is trying to make, what evidence already exists, what risk remains, who needs to believe the findings, and what constraints could prevent action.',
          'This early alignment prevents research from becoming interesting but unused. It also helps stakeholders feel ownership in the learning process. When leaders help shape the question, they are more prepared to act on the answer.',
        ],
      },
      {
        heading: 'Translate evidence into choices',
        paragraphs: [
          'Executives do not need every quote, chart, or method detail. They need to understand what the evidence means for a decision. That does not mean oversimplifying. It means organizing findings around tradeoffs, risks, opportunities, and recommended next moves.',
          'A research leader should be able to say: here is what we learned, here is how confident we are, here is what it means, here is what we should do now, and here is what we still do not know.',
        ],
      },
      {
        heading: 'Leadership is a multiplier',
        paragraphs: [
          'The highest-value research leaders improve the decisions of many teams, not only the studies they personally run. They mentor researchers, coach product partners, build operating systems, and create shared standards for evidence quality.',
          'In complex organizations, the research leader becomes a translator between customers and the business. The role is part strategist, part operator, part teacher, and part trusted advisor.',
        ],
      },
    ],
  },
  {
    title: 'Making Research Matter to Executives',
    slug: 'making-research-matter-to-executives',
    description: 'Moving from findings to decisions through sharper framing, measurable outcomes, and insight narratives.',
    category: 'Executive Influence',
    readTime: '7 min read',
    published: 'July 2026',
    updated: 'July 2026',
    relatedService: 'UX Research Strategy',
    relatedCaseStudy: '$55M Revenue Impact at Nu Skin',
    sections: [
      {
        heading: 'Executives are not the wrong audience. They are a different audience.',
        paragraphs: [
          'Researchers sometimes assume executives do not care about research because they do not engage with long reports or detailed method discussions. More often, executives care about the outcome but need the insight framed in a way that connects to the decisions they own.',
          'Executives are usually managing risk, growth, operational complexity, customer trust, and resource allocation. Research matters when it helps them make those choices with more confidence.',
        ],
      },
      {
        heading: 'Lead with the decision, not the method',
        paragraphs: [
          'Methods establish credibility, but they should rarely be the headline. The headline should be the decision implication. What should the organization start, stop, change, prioritize, fund, or investigate further because of the research?',
          'This shift does not diminish rigor. It makes rigor useful. The method becomes the support for a recommendation, not the center of the story.',
        ],
      },
      {
        heading: 'Use business language without losing customer truth',
        paragraphs: [
          'Strong executive communication connects customer evidence to measurable outcomes: conversion, adoption, retention, trust, cost to serve, task success, risk reduction, or speed to market. The customer story gives the evidence meaning. The business framing gives it urgency.',
          'The best insight narratives hold both. They make the human experience vivid while showing why action matters to the organization.',
        ],
      },
      {
        heading: 'Make uncertainty visible',
        paragraphs: [
          'Executives do not need false certainty. They need clear confidence levels. A good research leader distinguishes between strong evidence, directional signals, open questions, and assumptions that still need validation.',
          'When researchers communicate uncertainty well, they become more trusted, not less. They show leaders where to act now and where to keep learning.',
        ],
      },
    ],
  },
];

export const featuredExperience = [
  { label: 'Healthcare', detail: 'Research leadership for complex member, provider, and enterprise experiences.', icon: HeartPulse },
  { label: 'Ecommerce', detail: 'Conversion, journey, and customer behavior research tied to measurable outcomes.', icon: BarChart3 },
  { label: 'Consulting', detail: 'Fractional leadership, research strategy, training, and CX research engagements.', icon: BriefcaseBusiness },
  { label: 'Responsible AI', detail: 'AI-assisted research workflows grounded in rigor, ethics, and practical adoption.', icon: Sparkles },
];

export const contactLinks = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/philipburgess/' },
  { label: 'philipburgess.net', href: 'https://philipburgess.net' },
  { label: 'uxresearchblog.com', href: 'https://uxresearchblog.com' },
];

export const trustSignals = [
  { text: 'Healthcare and regulated environments', icon: ShieldCheck },
  { text: 'Executive-ready research narratives', icon: MessageSquareText },
  { text: 'Writing, training, and thought leadership', icon: BookOpenText },
];
