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
  name: 'Miguel Dela Rosa',
  role: 'Executive Assistant & Executive Partner',
  email: 'migueljavierd@gmail.com',
  location: 'Bulacan, NCR, Philippines',
  education: {
    school: 'Far Eastern University',
    degree: "Bachelor's Degree, Nursing",
  },
  community: 'JCI member',
}

export const navItems: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'experience', label: 'Experience' },
  { id: 'tools', label: 'Tools' },
  { id: 'contact', label: 'Contact' },
]

export const hero = {
  titleBefore: 'Executive support that keeps the ',
  titleAccent: 'details',
  titleAfter: ' moving.',
  intro:
    "I'm Miguel Dela Rosa. For more than six years, I've supported U.S.-based entrepreneurs and executives with the calendars, properties, pipelines, and reports that keep a business running.",
  primaryCta: 'Contact Me',
  secondaryCta: 'Download Résumé',
}

export const heroStats: Stat[] = [
  {
    value: '6+ years',
    label: 'Executive support',
    detail: 'Entrepreneurs and executives across industries',
  },
  {
    value: '5',
    label: 'U.S.-based clients',
    detail: 'Supported throughout my Executive Assistance tenure',
  },
  {
    value: 'End-to-end',
    label: 'Operational support',
    detail: 'Administration, property, research, CRM, and reporting',
  },
]

export const sections: Record<
  'about' | 'services' | 'experience' | 'tools' | 'contact',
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
      'I work across the details that keep a business moving. From the executive calendar to the property schedule, the sales pipeline, and the monthly report.',
  },
  experience: {
    index: '03',
    label: 'Experience',
    title: 'Six years in executive support, built on operational experience.',
    intro:
      'Before moving into executive support, I spent five years in reporting, analysis, and service operations. The foundation for how I organize work today.',
  },
  tools: {
    index: '04',
    label: 'Tools',
    title: 'The systems behind the work.',
    intro:
      'A practical toolkit for executive administration, property operations, business development, and reporting.',
  },
  contact: {
    index: '05',
    label: 'Contact',
    title: 'Let’s talk about how I can support you.',
  },
}

export const about = {
  paragraphs: [
    "I'm an executive assistant and executive partner based in Bulacan, Philippines. I've spent more than six years supporting entrepreneurs and executives across real estate, operations, and business development.",
    "My work covers executive administration, property and rental operations, research, CRM management, and reporting. I'm comfortable moving between an inbox, a rental schedule, a sales pipeline, and a KPI report in the same day keeping the details straight so the people I support can focus on the bigger picture.",
    "Outside of work, I'm an active member of JCI, an international nonprofit focused on leadership and community impact. I also enjoy gaming, graphic design, and entrepreneurship; interests that keep me curious, adaptable, and comfortable taking ownership.",
  ],
  details: [
    { label: 'Based in', value: profile.location },
    {
      label: 'Education',
      value: `${profile.education.school} — ${profile.education.degree}`,
    },
    {
      label: 'Community',
      value: `${profile.community} — leadership and community impact`,
    },
    {
      label: 'Focus',
      value: 'Executive support, property operations, research, CRM, and reporting',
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
      'Cleaning schedules and maintenance follow-through',
      'Vendor relationships and property projects',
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
      'Lead generation with ZoomInfo and LinkedIn Sales Navigator',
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
    ],
  },
]

export const experience: ExperienceItem[] = [
  {
    company: 'Athena',
    role: 'Executive Partner',
    period: 'Jul 2020 – Sep 2026',
    summary:
      'Supported four U.S.-based clients across executive administration, real estate operations, business development, and reporting.',
    highlights: [
      'Managed complex calendars, inboxes, travel, executive correspondence, and stakeholder relationships.',
      'Ran day-to-day operations for a U.S. real estate entrepreneur across short-term rentals and long-term properties, including reservations, guest and tenant communication, cleaning schedules, maintenance, and vendors.',
      'Supported business development and investor relations using Salesforce, HubSpot, ZoomInfo, and LinkedIn Sales Navigator, and prepared KPI reports, executive presentations, and financial analyses.',
    ],
  },
  {
    company: 'RocketStation',
    role: 'Virtual Assistant',
    period: 'Jun 2019 – Jul 2020',
    summary:
      'Supported a U.S. real estate investor with acquisition research, lead management, and outbound marketing.',
    highlights: [
      'Researched acquisition opportunities through property research, comparative market analyses, skip tracing, and seller qualification.',
      'Managed Podio and REI BlackBook pipelines, including prospect records, lead imports and exports, and follow-up processes.',
      'Ran outbound calling, SMS, and email campaigns using Mailchimp, Constant Contact, and EZTexting, and supported property marketing and website management.',
    ],
  },
  {
    company: 'TELUS',
    role: 'Subject Matter Expert | Backup Business Analyst | Sales POC',
    period: 'May 2017 – Jun 2019',
    summary:
      'Combined operational reporting, service analysis, and frontline support for a customer service team.',
    highlights: [
      'Built operational reports and performance trackers in Google Sheets and Microsoft Excel for productivity, customer satisfaction, compliance, escalations, and KPIs.',
      'Analyzed service trends and escalation patterns to recommend process improvements and support management decisions.',
      'Handled complex escalations, coached frontline agents, supported new-hire onboarding, and coordinated special projects and sales initiatives.',
    ],
  },
  {
    company: 'Convergys',
    role: 'Subject Matter Expert | Data Analyst | Employee Rewards POC',
    period: 'Feb 2012 – May 2015',
    summary:
      'Focused on performance reporting, root-cause analysis, and employee recognition in a service operations environment.',
    highlights: [
      'Managed KPI reporting and analysis of repeat-call metrics (R3, R7, R30), average handle time, agent tenure, and productivity trends.',
      'Led root-cause analysis through call listening, performance reviews, and reporting to reduce repeat calls and improve service quality.',
      'Supported escalations, real-time performance monitoring, SharePoint management, and employee recognition programs.',
    ],
  },
]

export const toolGroups: ToolGroup[] = [
  {
    title: 'Executive & Collaboration',
    tools: ['Google Suite', 'Slack', 'Asana', 'AI tools'],
  },
  {
    title: 'CRM & Sales',
    tools: [
      'Salesforce',
      'HubSpot',
      'ZoomInfo',
      'LinkedIn Sales Navigator',
      'Podio',
      'REI BlackBook',
    ],
  },
  {
    title: 'Data & Reporting',
    tools: ['Looker', 'Microsoft Excel', 'Google Sheets'],
  },
  {
    title: 'Outreach & Creative',
    tools: ['Mailchimp', 'Constant Contact', 'EZTexting', 'Adobe Photoshop'],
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
