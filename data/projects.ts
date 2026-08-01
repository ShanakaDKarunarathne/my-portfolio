export type Project = {
  title: string;
  cat: 'editing' | 'videography' | 'promo' | 'events' | 'social' | 'freelance';
  catLabel: string;
  desc: string;
  client: string;
  tools: string;
  process: string;
  outcome: string;
  image?: string;
  projectUrl?: string;
};

export const projects: Project[] = [
  {
    title: 'Mama — Short Film',
    cat: 'editing',
    catLabel: 'Video Editing',
    desc: "A polished promotional edit built to communicate a company's services with pace and clarity.",
    client: 'Corporate client — introduce services to a new audience',
    tools: 'Adobe Premiere Pro, After Effects',
    process: 'Story-first assembly, motion graphics, sound design and colour pass.',
    outcome: 'Released through the Ceylon Signs YouTube channel.',
    image: '/mama short films.jpeg',
    projectUrl: process.env.NEXT_PUBLIC_YOUTUBE_URL ?? 'https://youtube.com/@ceylonsigns',
  },
  {
    title: 'Healthcare Awareness Campaign',
    cat: 'promo',
    catLabel: 'Promotional Videos',
    desc: 'A sensitive, informative campaign film raising awareness on a healthcare topic.',
    client: 'Healthcare organization — public awareness campaign',
    tools: 'Premiere Pro, DaVinci Resolve',
    process: 'Interview edit, narrative structuring, subtitle and colour grading.',
    outcome: "Distributed across the organization's social and internal channels.",
    image: '/project2.png',
    projectUrl: process.env.NEXT_PUBLIC_YOUTUBE_URL ?? 'https://youtube.com/@ceylonsigns',
  },
  {
    title: 'Event Highlight Film',
    cat: 'events',
    catLabel: 'Events',
    desc: 'A cinematic highlight reel capturing the energy and key moments of a live event.',
    client: 'Event organizer — capture and recap the full-day event',
    tools: 'Premiere Pro, multi-cam footage',
    process: 'Multi-camera sync, pacing edit, licensed-style music sync.',
    outcome: 'A shareable 2-minute recap used for post-event marketing.',
    image: '/project3.png',
    projectUrl: process.env.NEXT_PUBLIC_YOUTUBE_URL ?? 'https://youtube.com/@ceylonsigns',
  },
  {
    title: 'Social Media Advertisement',
    cat: 'social',
    catLabel: 'Social Media',
    desc: 'A punchy short-form ad edit optimised for feed and reels placements.',
    client: 'Brand client — drive engagement on social platforms',
    tools: 'Premiere Pro, Photoshop',
    process: 'Hook-first structuring, captions, platform-specific aspect ratios.',
    outcome: 'Improved watch-through and engagement across platforms.',
    image: '/project4.png',
    projectUrl: process.env.NEXT_PUBLIC_YOUTUBE_URL ?? 'https://youtube.com/@ceylonsigns',
  },
  {
    title: 'Cinematic Travel Video',
    cat: 'videography',
    catLabel: 'Videography',
    desc: 'A visually rich travel piece shot and edited with cinematic pacing.',
    client: 'Personal / creative project — showcase location storytelling',
    tools: 'DSLR/Mirrorless capture, Premiere Pro, colour grading',
    process: 'On-location filming, b-roll capture, cinematic colour grade.',
    outcome: 'A festival-style short used to demonstrate visual range.',
    image: '/project5.png',
    projectUrl: process.env.NEXT_PUBLIC_YOUTUBE_URL ?? 'https://youtube.com/@ceylonsigns',
  },
  {
    title: 'Freelance Brand Promotion',
    cat: 'freelance',
    catLabel: 'Freelance Projects',
    desc: "An independent freelance project promoting a client's brand identity.",
    client: 'Freelance client — strengthen brand presence',
    tools: 'Premiere Pro, After Effects, Photoshop',
    process: 'Concept development, edit, motion graphics, final delivery.',
    outcome: 'Delivered on schedule with client-ready final assets.',
    image: '/project6.png',
    projectUrl: process.env.NEXT_PUBLIC_YOUTUBE_URL ?? 'https://youtube.com/@ceylonsigns',
  },
  {
    title: 'Interview and Documentary Edit',
    cat: 'editing',
    catLabel: 'Video Editing',
    desc: 'A documentary-style interview edit balancing narrative and pacing.',
    client: 'Organizational client — tell a personal/organizational story',
    tools: 'Premiere Pro, audio cleanup tools',
    process: 'Transcript-based selects, story arc build, audio mastering.',
    outcome: 'A compelling short documentary ready for public release.',
    image: '/project7.png',
    projectUrl: process.env.NEXT_PUBLIC_YOUTUBE_URL ?? 'https://youtube.com/@ceylonsigns',
  },
  {
    title: 'Short-Form Reel Collection',
    cat: 'social',
    catLabel: 'Social Media',
    desc: 'A series of fast-paced short-form reels designed for maximum reach.',
    client: 'Brand client — grow short-form social presence',
    tools: 'Premiere Pro, CapCut, Photoshop',
    process: 'Trend-aware editing, captioning, batch production workflow.',
    outcome: 'A consistent content series published across platforms.',
    image: '/pro3.jpeg',
    projectUrl: process.env.NEXT_PUBLIC_YOUTUBE_URL ?? 'https://youtube.com/@ceylonsigns',
    },
];

export const filters: { key: string; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'editing', label: 'Video Editing' },
  { key: 'videography', label: 'Videography' },
  { key: 'promo', label: 'Promotional Videos' },
  { key: 'events', label: 'Events' },
  { key: 'social', label: 'Social Media' },
  { key: 'freelance', label: 'Freelance Projects' },
];
