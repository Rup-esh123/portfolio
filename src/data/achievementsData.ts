export type AchievementCategory = 'HACKATHON' | 'CERTIFICATION';

export interface AchievementEntry {
  number: string;
  subtitle: string;
  title: string;
  achievement: string;
  description?: string;
  category: AchievementCategory;
  issuer?: string;
  score?: string;
  highlight: string;
  iconType: 'trophy' | 'award' | 'sparkles' | 'medal';
  /**
   * Optional supporting URL (certificate PDF/link or hackathon proof).
   * Leave undefined until an actual URL is ready — the link button stays hidden when unset.
   */
  linkUrl?: string;
  linkLabel: 'View Achievement' | 'View Certificate';
}

export const ACHIEVEMENT_ITEMS: AchievementEntry[] = [
  {
    number: '001',
    subtitle: 'SIH 2026 | Internal Hackathon Selection',
    title: 'Smart India Hackathon 2026',
    achievement:
      'Selected among the Top 20 teams at the college-level internal hackathon for SIH 2026 with Team DHRUVA.',
    description:
      'Recognized for developing DHRUVA, a Polar Science Outreach, Knowledge Repository and Media Dissemination Portal.',
    category: 'HACKATHON',
    highlight: 'Top 20 Teams',
    iconType: 'trophy',
    linkUrl: undefined,
    linkLabel: 'View Achievement',
  },
  {
    number: '002',
    subtitle: 'NPTEL Gold Certificate',
    title: 'The Joy of Computing Using Python',
    achievement:
      'Achieved a Gold Certificate in the NPTEL course "The Joy of Computing Using Python".',
    category: 'CERTIFICATION',
    issuer: 'NPTEL',
    score: '91%',
    highlight: 'Gold',
    iconType: 'award',
    linkUrl: undefined,
    linkLabel: 'View Certificate',
  },
  {
    number: '003',
    subtitle: 'NASSCOM Gold Certificate',
    title: 'Generative AI Tools',
    achievement:
      'Earned a Gold Certificate from NASSCOM for successfully completing the Generative AI Tools certification.',
    category: 'CERTIFICATION',
    issuer: 'NASSCOM',
    highlight: 'Gold',
    iconType: 'sparkles',
    linkUrl: undefined,
    linkLabel: 'View Certificate',
  },
  {
    number: '004',
    subtitle: 'NPTEL Silver Certificate',
    title: 'Programming in Java',
    achievement:
      'Achieved a Silver Certificate in the NPTEL course "Programming in Java".',
    category: 'CERTIFICATION',
    issuer: 'NPTEL',
    score: '82%',
    highlight: 'Silver',
    iconType: 'medal',
    linkUrl: undefined,
    linkLabel: 'View Certificate',
  },
];
