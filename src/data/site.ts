export interface NavLink {
  label: string;
  href: string;
}

export const SITE_CONFIG = {
  name: 'Should I Bunk?',
  tagline: 'Zero-Failure Attendance Intelligence & Home Screen Widget for College Students',
  version: 'v2.0',
  domain: 'https://shouldibunk.nikunjmaheshwari.in',
  githubRepo: 'markstone111/Should_I_Bunk',
  githubUrl: 'https://github.com/markstone111/Should_I_Bunk',
  githubReleasesUrl: 'https://github.com/markstone111/Should_I_Bunk/releases',
  githubIssuesUrl: 'https://github.com/markstone111/Should_I_Bunk/issues',
  githubNewBugUrl: 'https://github.com/markstone111/Should_I_Bunk/issues/new?template=bug_report.md',
  githubNewFeatureUrl:
    'https://github.com/markstone111/Should_I_Bunk/issues/new?template=feature_request.md',
  creator: {
    name: 'Nikunj Maheshwari',
    handle: '@markstone111',
    githubUrl: 'https://github.com/markstone111',
    websiteUrl: 'https://nikunjmaheshwari.in',
    pomniterUrl: 'https://pomniter.nikunjmaheshwari.in/',
    email: 'nikunjnehu@gmail.com',
  },
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Features', href: '/features' },
  { label: 'Docs', href: '/docs' },
  { label: 'Blogs', href: '/blogs' },
  { label: 'About', href: '/about' },
  { label: 'Open Source', href: '/open-source' },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Product',
    links: [
      { label: 'Features & Widget', href: '/features' },
      { label: 'Download APK', href: '/download' },
      { label: 'Release Changelog', href: '/download#changelog' },
      { label: 'Privacy & Security', href: '/privacy' },
    ],
  },
  {
    title: 'Documentation',
    links: [
      { label: 'New User Guide', href: '/docs#users' },
      { label: 'Math Engine Proofs', href: '/docs#math' },
      { label: 'Contributor Handbook', href: '/docs#contributors' },
      { label: 'Engineering Blogs', href: '/blogs' },
    ],
  },
  {
    title: 'Open Source',
    links: [
      { label: 'Star on GitHub', href: '/open-source' },
      { label: 'About & Creator', href: '/about' },
      { label: 'Report a Bug', href: SITE_CONFIG.githubNewBugUrl, external: true },
      { label: 'Request a Feature', href: SITE_CONFIG.githubNewFeatureUrl, external: true },
    ],
  },
];
