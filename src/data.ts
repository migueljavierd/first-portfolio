import portraitImage from './assets/miguel-portrait.webp'
import resumePdf from './assets/miguel-dela-rosa-resume.pdf'

export type NavItem = {
  id: string
  label: string
}

export type Stat = {
  value: string
  label: string
  detail: string
}

export type Service = {
  title: string
  summary: string
  examples: string[]
}

export type Project = {
  title: string
  period: string
  summary: string
  highlights: string[]
}

export type ExperienceItem = {
  company: string
  role: string
  period: string
  summary: string
  highlights: string[]
}

export type ToolGroup = {
  title: string
  tools: string[]
}

export type SectionContent = {
  index: string
  label: string
  title: string
  intro?: string
}

export const assets = {
  portrait: portraitImage,
  resume: resumePdf,
  resumeFileName: 'Miguel-Dela-Rosa-Resume.pdf',
}

export const profile = {
  name: 'Miguel Javier Dela Rosa',
  role: 'Executive Assistant | Business Operations',
  email: 'migueljavierd@gmail.com',
  location: 'Baliwag, Bulacan, Philippines',
  education: {
    school: 'Far Eastern University',
    degree: "Bachelor's Degree, Nursing",
    period: '2007 – 2011',
  },
  community: 'Junior Chamber International (JCI) member',
}

export const navItems: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'tools', label: 'Tools' },
  { id: 'contact', label: 'Contact' },
]

export const hero = {
  titleBefore: 'Executive support and business operations that stay ',
  titleAccent: 'organized',
  titleAfter: ' and reliable.',
  intro:
    "I'm Miguel Javier Dela Rosa. For more than six years at Athena, I've supported U.S.-based executives and entrepreneurs across real estate, venture capital, and business services — combining executive administration, research, reporting, and stakeholder coordination. I'm also self-learning AI and building small projects to automate workflows and improve reporting.",
  primaryCta: 'Contact Me',
  secondaryCta: 'Download Résumé',
}

export const heroStats: Stat[] = [
  {
    value: '6+ years',
    label: 'Executive support',
    detail: 'At Athena, across real estate, venture capital, and business services',
  },
  {
    value: '4',
    label: 'Properties managed',
    detail: 'P&L reporting, payments, vendors, and tax calculations',
  },
  {
    value: '20+',
    label: 'Monthly bookings',
    detail: 'Per short-term rental property, with minimal supervision',
  },
]

export const sections: Record<
  'about' | 'services' | 'projects' | 'experience' | 'tools' | 'contact',
  SectionContent
> = {
  about: {
    index: '01',
    label: 'About',
    title: 'A steady pair of hands behind the scenes.',
  },
  services: {
    index: '02',
    label: 'Services',
    title: 'Support built around what executives actually need.',
    intro:
      'I work across the details that keep a business moving — from the executive calendar to the property schedule, the sales pipeline, and the monthly report.',
  },
  projects: {
    index: '03',
    label: 'Projects',
    title: 'AI-assisted software, built with human oversight.',
    intro:
      'Independent projects I am building while self-learning AI, focused on practical business use and human oversight.',
  },
  experience: {
    index: '04',
    label: 'Experience',
    title: 'Six years in executive support, built on operational experience.',
    intro:
      'Before moving into executive support, I spent five years in reporting, analysis, and service operations — the foundation for how I organize work today.',
  },
  tools: {
    index: '05',
    label: 'Tools',
    title: 'The systems behind the work.',
    intro:
      'A practical toolkit for executive administration, property operations, business development, reporting, and AI-assisted development.',
  },
  contact: {
    index: '06',
    label: 'Contact',
    title: 'Let’s talk about how I can support you.',
  },
}

export const about = {
  paragraphs: [
    "I'm an executive assistant and business operations professional based in Baliwag, Bulacan, Philippines. For more than six years at Athena, I've supported U.S.-based executives and entrepreneurs across real estate, venture capital, and business services.",
    "My work spans executive administration, property and rental operations, research, CRM management, business reporting, and stakeholder coordination. I'm comfortable moving between an inbox, a rental schedule, a sales pipeline, and a KPI report in the same day.",
    "I'm also self-learning AI and building small projects to automate workflows and improve reporting, with a focus on practical, human-in-the-loop use. Outside of work, I'm a member of Junior Chamber International (JCI), an international nonprofit focused on leadership and community impact.",
  ],
  details: [
    { label: 'Based in', value: profile.location },
    {
      label: 'Education',
      value: `${profile.education.school} — ${profile.education.degree} (${profile.education.period})`,
    },
    {
      label: 'Community',
      value: `${profile.community} — leadership and community impact`,
    },
    {
      label: 'Focus',
      value:
        'Executive support, property operations, research, CRM, reporting, and exploring AI automation',
    },
  ],
}

export const services: Service[] = [
  {
    title: 'Executive & Administrative Support',
    summary:
      'Reliable day-to-day support that protects your time and keeps decisions moving.',
    examples: [
      'Complex calendar and inbox management',
      'Travel arrangements and executive correspondence',
      'Stakeholder communication and follow-through',
      'Support across multiple executives and workstreams',
    ],
  },
  {
    title: 'Property & Rental Operations',
    summary:
      'Operational support for short-term rentals and long-term property portfolios.',
    examples: [
      'Reservation and booking coordination',
      'Guest and tenant communication',
      'Cleaning schedules, maintenance, and vendor coordination',
      'P&L reporting, payments, and tax calculations',
    ],
  },
  {
    title: 'Research, CRM & Business Development',
    summary:
      'Research and pipeline support that turns information into clear next steps.',
    examples: [
      'Property research and comparative market analyses',
      'Skip tracing, outbound prospecting, and seller qualification',
      'CRM management across Salesforce, HubSpot, Podio, and REI BlackBook',
      'Lead generation with ZoomInfo, LinkedIn Sales Navigator, PropStream, and NNRMLS',
      'Investor relations and investment opportunity tracking',
    ],
  },
  {
    title: 'Reporting & Process Improvement',
    summary:
      'Clear reporting and practical process improvements that make the business easier to run.',
    examples: [
      'KPI reports, performance trackers, and executive presentations',
      'Financial analysis and operational reporting',
      'Root-cause analysis of recurring service issues',
      'Workflow improvements, documentation, and team coaching',
      'Exploring AI-assisted workflow automation',
    ],
  },
]

export const projects: Project[] = [
  {
    title: 'Point-of-Sale & Business Management App',
    period: '2026 – Present',
    summary:
      'Desktop and mobile POS system for sales, inventory, ingredient consumption, food waste, and business reporting.',
    highlights: [
      'Overseeing system requirements, feature development, testing, and integration',
      'Using AI-assisted development tools with human oversight',
    ],
  },
  {
    title: 'Agents Lobby | Multi-Agent AI Workspace',
    period: '2026 – Present',
    summary:
      'Workspace where AI agents collaborate on project planning, software development, code review, and quality assurance.',
    highlights: [
      'Multi-agent orchestration and coordination',
      'Structured implementation and regression testing',
    ],
  },
  {
    title: 'AI Executive Assistant Dashboard',
    period: '2026 – Present',
    summary:
      'AI-powered dashboard for email management, calendar coordination, follow-ups, and daily executive briefings.',
    highlights: [
      'Human-in-the-loop oversight',
      'Email, calendar, and follow-up automation',
    ],
  },
]

export const experience: ExperienceItem[] = [
  {
    company: 'Athena',
    role: 'Executive Assistant',
    period: 'Jul 2020 – Sep 2026',
    summary:
      'Supported U.S.-based executives and entrepreneurs across real estate, venture capital, and business services.',
    highlights: [
      'Managed 2 short-term and 2 long-term rentals plus 2 additional short-term rentals across California, Nevada, and Ohio; handled 20+ monthly bookings per property with minimal supervision.',
      'Managed P&L reporting for 4 properties, tracking rental revenue, operating expenses, mortgage payments, and client business expenses for tax preparation.',
      'Oversaw property payments, procurement, utility bills, and quarterly property tax calculations and payments; coordinated cleaning, maintenance, pest control, and vendors.',
      'Recovered vendor refunds and identified historical payment discrepancies to avoid unnecessary costs and potential penalties.',
      'Assisted in hiring 3 executive assistants for rental operations in Bali, Taiwan, and Japan.',
      'Executive Business & Data Assistant: Prepared weekly and monthly performance reports and client-facing KPI presentations; maintained HubSpot and Salesforce records; conducted prospect research and lead generation with ZoomInfo and LinkedIn Sales Navigator.',
      'Executive Assistant | Venture Capital Partner: Managed complex calendars, inbox communications, meetings, and travel across time zones; drafted executive correspondence and professional bios; maintained CRM contacts and supported investor relations, deal flow, and financial analysis.',
    ],
  },
  {
    company: 'RocketStation',
    role: 'Virtual Assistant',
    period: 'Jun 2019 – Jul 2020',
    summary:
      'Supported a U.S. real estate investor with acquisition research, lead management, and outbound marketing.',
    highlights: [
      'Researched U.S. real estate acquisitions through comparative market analysis, skip tracing, outbound prospecting, and seller qualification.',
      'Sourced leads using PropStream and NNRMLS; maintained Podio and REI BlackBook pipelines and workflows.',
      'Supported property management, listing promotion, multichannel lead nurturing, investor-facing websites, and domain administration.',
    ],
  },
  {
    company: 'TELUS',
    role: 'Subject Matter Expert / Backup Business Analyst / Sales POC',
    period: 'May 2017 – Jun 2019',
    summary:
      'Combined operational reporting, service analysis, and frontline support for a customer service team.',
    highlights: [
      'Led operational reporting in Google Sheets and Excel, tracking customer satisfaction, productivity, compliance, escalations, and KPIs.',
      'Developed monitoring reports, streamlined call-listening requests, and delivered goodwill credit versus system error analysis that informed a policy change aimed at improving ROI.',
      'Managed SharePoint resources, supported onboarding and training, handled complex escalations, and served as point of contact for sales initiatives.',
    ],
  },
  {
    company: 'Convergys',
    role: 'Subject Matter Expert / Data Analyst / Employee Rewards POC',
    period: 'Feb 2012 – May 2015',
    summary:
      'Focused on performance reporting, root-cause analysis, and employee recognition in a service operations environment.',
    highlights: [
      'Reported to the Senior Operations Manager; tracked repeat-call KPIs and analyzed average handle time, agent tenure, projections, and performance trends.',
      'Conducted root-cause reviews, coordinated call deep dives, and managed SharePoint resources, monthly employee recognition, and supervisory escalations.',
    ],
  },
]

export const toolGroups: ToolGroup[] = [
  {
    title: 'AI & Learning',
    tools: [
      'Google Antigravity',
      'OpenCode Desktop',
      'Claude Desktop',
      'ChatGPT Desktop',
      'OpenAI GPT',
      'Anthropic Claude',
      'GLM',
      'Xiaomi MiMo',
      'Prompt and context management',
      'Multi-agent orchestration',
    ],
  },
  {
    title: 'Reporting & Operations',
    tools: [
      'Excel',
      'Google Sheets',
      'Looker',
      'Google Slides',
      'Google Workspace',
      'SharePoint',
      'Slack',
      'Asana',
    ],
  },
  {
    title: 'CRM & Digital',
    tools: [
      'Salesforce',
      'HubSpot',
      'ZoomInfo',
      'LinkedIn Sales Navigator',
      'Podio',
      'REI BlackBook',
      'PropStream',
      'Adobe Photoshop',
      'Carrot',
      'Mailchimp',
    ],
  },
  {
    title: 'Automation & Engineering',
    tools: [
      'Python',
      'Playwright',
      'Workflow design',
      'Code review and regression testing',
      'Git / GitHub',
      'Node.js',
      'PostgreSQL',
      'SQLite',
      'Supabase',
      'Render',
      'Cloudflare Pages',
    ],
  },
]

export const contact = {
  body:
    'Have a role or a workload that needs steady support? Email me and we can talk about where I can help.',
  emailLabel: 'Email',
  locationLabel: 'Based in',
  resumeLabel: 'Résumé',
  resumeNote: 'PDF download',
}
