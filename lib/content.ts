export const profile = {
  name: 'Wenhao Tan',
  email: 'wenhaotan123@gmail.com',
  linkedin: 'https://www.linkedin.com/in/wenhaotan/',
};

export const plate = [
  { label: 'In service', value: 'Driftclip, a live SaaS' },
  { label: 'Location', value: 'San Jose, California' },
  // The word joiner (\u2060) keeps "e-commerce" on one line.
  { label: 'Previously', value: 'eHealth, e-\u2060commerce team' },
  { label: 'Training', value: 'MS, Software Engineering' },
];

export const driftclip = {
  name: 'Driftclip',
  url: 'https://driftclip.app/',
  source: 'https://gitfront.io/r/wenhaotan1996/nPPiT4RxBkux/driftclip/',
  image: '/projects/driftclip.webp',
  alt: 'Driftclip home page: the headline Stop emailing yourself stuff, surrounded by floating notes, photos and files',
  summary:
    'A freemium SaaS for sharing text, images and files between devices in real time. I built it, launched it and run it. Next.js, TypeScript, Tailwind CSS and Firebase.',
  spec: [
    { label: 'Sync', value: 'Server-sent events with automatic reconnection' },
    {
      label: 'Load',
      value:
        'One set of Firestore listeners serves every viewer of a channel, which cuts reads and cost',
    },
    {
      label: 'Access',
      value: 'Private channels checked on the server, with resettable tokens',
    },
    {
      label: 'Billing',
      value: 'Stripe subscriptions, self-service, with limits for each plan',
    },
    { label: 'Limits', value: 'Token-bucket rate limiting and upload quotas' },
    { label: 'Hosting', value: 'Self-hosted with Docker, Nginx and Cloudflare' },
  ],
};

export const projects = [
  {
    name: 'Scalion',
    url: 'https://recipe.wenhaotan.com/',
    source: 'https://github.com/wenhaotan1996/scalion',
    image: '/projects/scalion.webp',
    alt: 'Scalion scaling a fried rice recipe to twice the amount',
    imagePosition: '50% 60%',
    summary:
      'Scales recipes, in English and Chinese. Reads text from photos on the device and shares by link with no backend. Next.js and TypeScript.',
  },
  {
    name: 'Request Lab',
    url: 'https://request.wenhaotan.com/',
    source: 'https://github.com/wenhaotan1996/request-lab',
    image: '/projects/request-lab.webp',
    alt: 'Request Lab landing page: Put your API on the bench, above a request ready to send',
    imagePosition: '50% 20%',
    summary:
      'Tests APIs in the browser. Collections, environment variables, history, response assertions and chained request runs.',
  },
];

export type TimelineEntry = {
  label: string;
  /** First month, as [year, month 1-12]. */
  from: [number, number];
  /** Last month, inclusive. Leave out while it is ongoing. */
  to?: [number, number];
  tone: 'study' | 'work' | 'current';
};

export const timeline: TimelineEntry[] = [
  {
    label: 'BS, Computer Engineering',
    from: [2015, 9],
    to: [2019, 12],
    tone: 'study',
  },
  { label: 'MS, Software Eng.', from: [2020, 1], to: [2021, 12], tone: 'study' },
  { label: 'eHealth', from: [2022, 1], to: [2023, 1], tone: 'work' },
  { label: 'Tutor, to present', from: [2023, 10], tone: 'current' },
];

export const skills = [
  { group: 'Languages', items: ['JavaScript, TypeScript, SQL', 'HTML5, CSS3'] },
  { group: 'Frontend', items: ['React, Next.js, Vue.js', 'Redux, Tailwind CSS'] },
  { group: 'Backend', items: ['Node.js, Express.js', 'GraphQL, RESTful APIs'] },
  { group: 'Databases', items: ['MySQL, MongoDB', 'NoSQL'] },
  {
    group: 'Tools and DevOps',
    items: ['Docker, Kubernetes, AWS EC2', 'Git, CI/CD, GitHub Actions'],
  },
  { group: 'Testing', items: ['Jest, Storybook', 'ESLint, Vite'] },
];
