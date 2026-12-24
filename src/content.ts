/** All of the copy on the site. */
import tenPlay from './assets/10play-1100.webp';
import audiomixer from './assets/audiomixer-960.webp';
import ghostRetail from './assets/ghostretail-1100.webp';
import spotifyEvent from './assets/spotify-event-1300.webp';
import spotifyEventSmall from './assets/spotify-event-650.webp';
import spotifyHome from './assets/spotify-home-1300.webp';
import spotifyHomeSmall from './assets/spotify-home-650.webp';
import vowloc from './assets/vowloc-1200.webp';
import teamworkAr from './assets/teamworkar-1000.webp';
import watrfall from './assets/watrfall-1568.webp';
import watrfallSmall from './assets/watrfall-784.webp';

export const links = {
  linkedin: 'https://www.linkedin.com/in/javan-poirier',
  github: 'https://github.com/JavanPoirier',
  email: 'mailto:Me@JavanPoirier.com',
};

export const contacts = [
  { icon: 'linkedin', name: 'LinkedIn', handle: 'javan-poirier', href: links.linkedin },
  { icon: 'github', name: 'GitHub', handle: 'JavanPoirier', href: links.github },
  { icon: 'email', name: 'Email', handle: 'Me@JavanPoirier.com', href: links.email },
] as const;

export const facts = [
  ['Occupation', 'Lead app developer at Watrfall, founder of Vowloc'],
  ['Specialty', 'One product on web, mobile and TV'],
  ['Range', 'Interface, backend, release pipeline, and firmware when needed'],
  ['Leads', 'Architecture, teams and client demos'],
  ['Based in', 'Toronto, Ontario'],
  ['Speaks', 'English, French'],
  ['Education', 'Programmer-Analyst, NBCC'],
] as const;

export interface Job {
  company: string;
  role: string;
  /** YYYY-MM. Leave `end` out for a current job. */
  start: string;
  end?: string;
  points: string[];
  /** Shown under the points. */
  link?: { label: string; href: string };
}

/** The id of a job in the experience list. A link to it also opens the job. */
export const jobId = (company: string) => `job-${company.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

/** Newest first. The career ring is drawn from these dates. */
export const jobs: Job[] = [
  {
    company: 'Watrfall',
    role: 'Lead App Developer',
    start: '2025-10',
    points: [
      'Architected and shipped a streaming service on web, iOS and Android from one codebase, with three TV platforms in pre-release.',
      'Authored about 90% of all commits, covering playback, profiles, sign-in, search and watch progress.',
      'Built the TV experience for remotes, with its own focus and navigation rules.',
      'Created the pipeline that tests every surface and releases to stores, web and over the air.',
    ],
  },
  {
    company: 'Vowloc',
    link: { label: 'Visit vowloc.com', href: 'https://vowloc.com' },
    role: 'Founder',
    start: '2024-06',
    points: [
      'Took a health-connected lock box from idea to working prototypes.',
      'Designed the circuit board, the enclosure and the firmware.',
      'Built the companion app for iOS and Android. It works offline over Bluetooth and through the cloud when online.',
    ],
  },
  {
    company: 'Spotify',
    role: 'Senior full stack developer',
    start: '2022-07',
    end: '2023-12',
    points: [
      'Launched and maintained the platform that sells concert tickets directly to fans, and the CMS behind it.',
      'Architected parts of ticket scanning, sale windows and event management.',
      'Set team-wide standards for testing, dates and formatting.',
    ],
  },
  {
    company: 'GhostRetail',
    link: { label: 'Read the launch announcement', href: 'https://www.newswire.ca/news-releases/ghostretail-emerges-to-unveil-transformative-live-video-shopping-platform-with-top-retailers-on-board-820951564.html' },
    role: 'Lead web developer',
    start: '2020-12',
    end: '2022-01',
    points: [
      'Led development of live one-to-one video shopping that passed a million in sales within three months of launch.',
      'Launched Canada Goose, American Eagle, LCBO and Hearts on Fire on tight timelines.',
      'Grew and led the development team, and ran client demos.',
    ],
  },
  {
    company: 'You.i TV',
    link: { label: 'Read about 10 Play in B&T', href: 'https://www.bandt.com.au/bts-digital-without-the-dodgy-bits-series-why-10-play-is-a-digital-savvy-advertisers-dream/' },
    role: 'App developer, then lead',
    start: '2019-09',
    end: '2020-12',
    points: [
      'Helped deliver streaming apps for Crunchyroll, Redbox and Network 10’s 10 Play.',
      'Moved quickly into application architect and lead developer work.',
      'Built developer tools and presented to clients. Go-to expert for the Roku platform.',
    ],
  },
  {
    company: 'CGS',
    link: { label: 'See TeamworkAR', href: 'https://cgsimmersive.com/products/teamworkar' },
    role: 'Full stack developer',
    start: '2018-04',
    end: '2019-07',
    points: [
      'Led and launched an AR pilot on web, mobile and wearables that connects field technicians with experts in real time.',
      'Demoed it on site to major organizations, raising interest and project funding.',
    ],
  },
];

export const deliverables = [
  { title: 'Apps', items: ['iOS and Android', 'Web', 'TV', 'Connected devices'] },
  { title: 'Full stack', items: ['Product architecture', 'APIs and data', 'CMS and commerce', 'Cloud and IoT'] },
  { title: 'Release', items: ['CI and store builds', 'Automated testing', 'Live updates', 'Performance'] },
  { title: 'Leadership', items: ['Leading teams', 'Client demos', 'AI pipelines and orchestration', 'Setting standards'] },
];

export interface Shot {
  src: string;
  small: string;
  width: number;
  height: number;
  alt: string;
  /** How far the image drifts while scrolling. */
  depth: number;
}

export interface Feature {
  title: string;
  role: string;
  summary: string;
  points: string[];
  links: { label: string; href: string }[];
  shots: Shot[];
  credit?: string;
  stats?: { value: number; suffix?: string; label: string }[];
}

export const features: Feature[] = [
  {
    title: 'Watrfall',
    role: 'Lead App Developer, 2025 to now',
    summary: 'A streaming service for web, mobile and TV. I designed, built and run the app, from video playback to store release.',
    points: [
      'Shipped web, iPhone, iPad and Android from one codebase. Apple TV, Android TV and Fire TV are in pre-release.',
      'Built protected video playback, casting, profiles with PIN lock, and sign-in by TV code.',
      'Automated the path to release: tests, previews, store builds and over-the-air updates.',
      'Designed for privacy law and app store payment rules from the start.',
    ],
    links: [{ label: 'Open Watrfall', href: 'https://watch.watrfall.com' }],
    shots: [
      {
        src: watrfall,
        small: watrfallSmall,
        width: 1568,
        height: 764,
        alt: 'Watrfall home screen with a Caillou spotlight and a row of shows',
        depth: 0.05,
      },
    ],
    stats: [
      { value: 90, suffix: '%', label: 'of all commits are mine' },
      { value: 44, label: 'screens in the app' },
      { value: 139, label: 'end-to-end test scripts across web, phone, tablet and TV' },
      { value: 4, label: 'languages supported' },
    ],
  },
  {
    title: 'Spotify Live Events',
    role: 'Senior full stack developer, 2022 to 2023',
    summary:
      'Spotify’s site for selling concert tickets directly to fans. I worked on every page, and on the systems behind the door.',
    points: [
      'Built across the whole site, from the home page to the event page where fans buy.',
      'Launched and maintained ticket purchasing and the CMS that runs it.',
      'Architected parts of ticket scanning, sale windows and event management.',
      'Set shared standards for testing, dates and formatting.',
    ],
    links: [
      {
        label: 'Read TechCrunch',
        href: 'https://techcrunch.com/2022/08/10/spotify-starts-selling-live-music-tickets-to-fans-directly/',
      },
      {
        label: 'Read The Verge',
        href: 'https://www.theverge.com/2022/8/10/23299732/spotify-concert-tickets-test-selling-fans',
      },
    ],
    shots: [
      {
        src: spotifyHome,
        small: spotifyHomeSmall,
        width: 1300,
        height: 740,
        alt: 'Spotify Live Events home page listing upcoming concerts',
        depth: 0.04,
      },
      {
        src: spotifyEvent,
        small: spotifyEventSmall,
        width: 1300,
        height: 668,
        alt: 'Spotify event page for a Four Year Strong concert with a Buy tickets button',
        depth: 0.12,
      },
    ],
    credit: 'Live Events home and event pages. Images: Spotify, via TechCrunch',
  },
];

export interface Work {
  title: string;
  text: string;
  /** A job in the experience list (`#${jobId(company)}`) if the work was part of one, otherwise an outside page. */
  href: string;
  image: string;
}

export const moreWork: Work[] = [
  {
    title: 'Vowloc',
    text: 'My own product: a lock box that opens when you hit your health goals. I made the board, the enclosure, the firmware and the app.',
    href: `#${jobId('Vowloc')}`,
    image: vowloc,
  },
  {
    title: 'Stream Deck Audio Mixer',
    text: 'Every app’s volume on a physical key. 5,100+ downloads.',
    href: 'https://github.com/JavanPoirier/AudioMixer',
    image: audiomixer,
  },
  {
    title: 'Live shopping',
    text: 'Live video sales at GhostRetail. Over a million sold in three months.',
    href: `#${jobId('GhostRetail')}`,
    image: ghostRetail,
  },
  {
    title: 'Streaming apps',
    text: 'Crunchyroll, Redbox and 10 Play, delivered at You.i TV.',
    href: `#${jobId('You.i TV')}`,
    image: tenPlay,
  },
  {
    title: 'AR for field technicians',
    text: 'TeamworkAR: a web, mobile and wearable pilot, led and launched at CGS.',
    href: `#${jobId('CGS')}`,
    image: teamworkAr,
  },
];

export const moreWorkCredit = 'Images: GhostRetail, via CNW Group. Network 10, via B&T. CGS Immersive.';

/** Merged pull requests to other people's repositories, counted December 2026. */
export const mergedPulls = {
  total: 56,
  repositories: 15,
  byProject: [
    ['amux', 34],
    ['Music Assistant', 8],
    ['Tamagui', 2],
    ['Solid Primitives', 2],
    ['RN tvOS config', 2],
    ['Expo', 1],
    ['Storybook', 1],
    ['Mongoose', 1],
    ['RN Firebase', 1],
    ['Four more', 4],
  ] as [string, number][],
};
