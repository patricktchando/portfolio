// Site texts in English. The same keys exist in fr.ts.
import type { Messages } from './fr';

export const en: Messages = {
  meta: {
    title: 'Senior Dev iTech – Portfolio',
    description: 'DevOps & IoT developer and trainer, based in Douala (Cameroon).',
  },
  nav: {
    services: 'Services',
    projects: 'Projects',
    method: 'Method',
    contact: 'Contact',
  },
  hero: {
    label: 'DEVOPS & IOT DEVELOPER · TRAINER',
    title: 'From sensor to deployment.',
    sub: 'I design connected systems, automate their deployment and teach digital skills. Based in Douala, Cameroon.',
    cta1: 'See my projects',
    cta2: 'Contact me',
    panelTitle: 'FLAGSHIP PROJECT',
    panelStatus: 'PLANNED',
    nodes: ['DHT11 sensor', 'ESP32 · C / C++', 'Python API · Docker', 'Web dashboard', 'Mobile alert · Flutter'],
  },
  services: {
    label: '// SERVICES',
    title: 'What I can do for you.',
    rate: 'Rate: on request',
    items: [
      {
        title: 'School tutoring',
        desc: 'Maths, physics, chemistry and French, for students from primary school up to Terminale (Grade 12).',
        details: [
          { label: 'Format', value: 'At home (anywhere in Douala, transport covered by the client), online or, soon, at my centre; one-to-one or in groups of 6' },
          { label: 'Sessions', value: '2 to 3 hours depending on the subject' },
          { label: 'Availability', value: 'Days set according to my schedule: weekdays from 6 pm (flexible); weekends from 4 pm to 8:30 pm' },
        ],
      },
      {
        title: 'Computing for everyone',
        desc: 'Office tools, programming basics and digital literacy, from beginner to advanced.',
        details: [
          { label: 'Who for', value: 'Everyone, no prior level required' },
          { label: 'Format', value: 'At home (anywhere in Douala, transport covered by the client), online or, soon, at my centre; one-to-one or in groups' },
        ],
      },
      {
        title: 'DevOps & IoT training',
        desc: 'Docker, Git, CI/CD, ESP32 and Arduino, with hands-on projects.',
        details: [
          { label: 'Who for', value: 'Everyone' },
          { label: 'Requirements', value: 'Probatoire or GCE at least, and a personal computer' },
          { label: 'Format', value: 'At home, online or, soon, at my centre; one-to-one or in groups' },
        ],
      },
      {
        title: 'Custom IoT solutions',
        desc: 'Monitoring, alerts and automation for small businesses.',
        details: [
          { label: 'Who for', value: 'Small businesses, mainly shops' },
          { label: 'Format', value: 'Tailor-made, based on your needs' },
        ],
      },
      {
        title: 'IT solutions development',
        desc: 'Websites, Odoo Community, custom modules and other IT solutions.',
        details: [
          { label: 'Examples', value: 'Websites, Odoo Community, custom Odoo modules' },
          { label: 'Format', value: 'Tailor-made, based on your needs' },
        ],
      },
      {
        title: 'Computers and supplies',
        desc: 'Computers and IT supplies, supplied to order.',
        details: [
          { label: 'Lead time', value: '6 to 8 weeks minimum, as the order is placed abroad' },
        ],
      },
      {
        title: 'Security cameras',
        desc: 'Supply and installation of security cameras.',
        details: [
          { label: 'Lead time', value: '6 to 8 weeks minimum, as the order is placed abroad' },
        ],
      },
    ],
  },
  projects: {
    label: '// PROJECTS',
    title: 'Projects, documented step by step.',
    more: 'See details',
    items: [
      { status: 'PLANNED', title: 'IoT monitoring for shops', desc: 'ESP32 sensors, Python API, dashboard, Flutter app and an Odoo module.', stack: 'ESP32 · Python · Docker · Flutter · Odoo' },
      { status: 'IN PROGRESS', title: 'This portfolio', desc: 'Bilingual site deployed automatically with Docker and GitHub Actions.', stack: 'Docker · GitHub Actions · GitHub Pages' },
      { status: 'SOON', title: 'WordPress demo on Docker', desc: 'Template site for a small business, built on a containerized WordPress stack.', stack: 'WordPress · Docker' },
    ],
  },
  projectIot: {
    path: 'projects/en-iot',
    label: '// PROJECT',
    title: 'IoT monitoring for shops',
    status: 'PLANNED',
    intro: 'A shopkeeper cannot watch the temperature of a freezer or a stockroom around the clock. This project plans a small connected device that measures, records and warns when something goes wrong.',
    chainTitle: 'The technical chain',
    steps: [
      { title: 'DHT11 sensor', desc: 'Measures temperature and humidity.' },
      { title: 'ESP32 (C / C++)', desc: 'Reads the sensor and sends the readings over Wi-Fi.' },
      { title: 'Python API in Docker', desc: 'Receives, stores and checks the readings.' },
      { title: 'Web dashboard', desc: 'Shows the readings and their history.' },
      { title: 'Mobile alert (Flutter)', desc: 'Warns when a threshold is exceeded.' },
      { title: 'Odoo module', desc: "Links the alerts to the shop's management." },
    ],
    progressTitle: 'Where does the project stand?',
    progress: 'The project is at the planning stage: its backlog is prepared in Jira. Nothing has been published yet; this page will be updated at each stage.',
    stages: ['Planning and Jira backlog', 'Prototype: sensor and ESP32', 'API and dashboard', 'Mobile alert', 'Odoo module and documentation'],
    back: 'Back to projects',
  },
  method: {
    label: '// METHOD',
    title: 'A personal project, run like a team.',
    sub: 'Jira backlog, Scrum sprints, branches and pull requests on GitHub, continuous integration and deployment.',
    backlogLink: 'See the backlog',
    steps: ['Jira backlog', 'Scrum sprint', 'Commit & Pull Request', 'GitHub Actions CI', 'Deployment'],
  },
  backlog: {
    path: 'backlog',
    label: '// BACKLOG',
    title: "This site's backlog, in full transparency.",
    intro: 'This is the real Jira backlog of this portfolio: epics, stories and sub-tasks, with their sprint, estimated duration and status.',
    owner: 'Owner',
    ownerName: 'Patrick Tchando',
    updated: 'Snapshot of',
    sprintsTitle: 'The sprints',
    sprint: 'Sprint',
    progress: 'sub-tasks done',
    epic: 'Epic',
    story: 'Story',
    task: 'Task',
    status: { todo: 'To do', doing: 'In progress', done: 'Done' },
    back: 'Back to the method',
  },
  contact: {
    label: '// CONTACT',
    title: "Let's talk about your project.",
    sub: 'Tutoring, training or an IoT solution: get in touch.',
    whatsapp: 'Message on WhatsApp',
    newTab: 'opens in a new tab',
    hours: 'Reply within 24 hours, Monday to Saturday.',
    area: 'Based in Douala, home tutoring across the whole city.',
    soon: 'WhatsApp contact will be available soon.',
    github: 'View GitHub',
  },
  footer: '© 2026 Senior Dev iTech · Tchando Patrick Junior · Douala, Cameroon',
  common: {
    soon: 'Site under construction',
    switchTo: 'Français',
  },
};