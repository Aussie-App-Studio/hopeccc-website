export type TeamRole = 'Pastor & Elder' | 'Elder' | 'Deacon';

export interface TeamMember {
  id: string;
  name: string;
  role: TeamRole;
  initials: string;
  accent: 'sun' | 'brand' | 'terracotta' | 'eucalyptus';
  shortBlurb: string;
  fullBio: string;
  funFact: string;
  // TODO: Replace with a real photo path (e.g. '/images/team/jesse-gollan.jpg') when ready
  photo?: string;
}

// Ordered intentionally with our pastor after the first elder to reflect
// that Hope Church is an elder-led church where our pastor serves as one of the elders.
export const teamMembers: TeamMember[] = [
  {
    id: 'kobie-taljaard',
    name: 'Kobie Taljaard',
    role: 'Elder',
    initials: 'KT',
    accent: 'brand',
    shortBlurb: 'TODO: Add a short 1-sentence personal intro for Kobie.',
    fullBio:
      'TODO: Add a warm bio for Kobie — his story, family, and what he loves about the Hope Church church family.',
    funFact: 'TODO: Add a favourite Bible verse or fun fact for Kobie.',
  },
  {
    id: 'jesse-gollan',
    name: 'Jesse Gollan',
    role: 'Pastor & Elder',
    initials: 'JG',
    accent: 'sun',
    shortBlurb: 'Serving full-time in preaching and teaching as one of our elders.',
    fullBio:
      'TODO: Add a warm 3–4 sentence bio for Jesse — family, background, what excites him about Hope Church, and his heart for St Marys and Western Sydney.',
    funFact: 'TODO: Add a favourite Bible verse, coffee order, or fun hobby for Jesse.',
  },
  {
    id: 'philip-kitong',
    name: 'Philip Kitong',
    role: 'Elder',
    initials: 'PK',
    accent: 'terracotta',
    shortBlurb: 'TODO: Add a short 1-sentence personal intro for Philip.',
    fullBio:
      'TODO: Add a warm bio for Philip — his story, family, and what he loves about the Hope Church church family.',
    funFact: 'TODO: Add a favourite Bible verse or fun fact for Philip.',
  },
  {
    id: 'rinus-eschler',
    name: 'Rinus Eschler',
    role: 'Elder',
    initials: 'RE',
    accent: 'eucalyptus',
    shortBlurb: 'TODO: Add a short 1-sentence personal intro for Rinus.',
    fullBio:
      'TODO: Add a warm bio for Rinus — his background, involvement at Hope Church, and encouragement for newcomers.',
    funFact: 'TODO: Add a favourite Bible verse or fun fact for Rinus.',
  },
  {
    id: 'denzil-george',
    name: 'Denzil George',
    role: 'Deacon',
    initials: 'DG',
    accent: 'sun',
    shortBlurb: 'TODO: Add a short 1-sentence personal intro for Denzil.',
    fullBio:
      'TODO: Add a warm bio for Denzil — his story, family, and heart for serving the church and St Marys community.',
    funFact: 'TODO: Add a favourite Bible verse or fun fact for Denzil.',
  },
  {
    id: 'lucas-taylor',
    name: 'Lucas Taylor',
    role: 'Deacon',
    initials: 'LT',
    accent: 'brand',
    shortBlurb: 'TODO: Add a short 1-sentence personal intro for Lucas.',
    fullBio:
      'TODO: Add a warm bio for Lucas — his story, family, and heart for serving the church and St Marys community.',
    funFact: 'TODO: Add a favourite Bible verse or fun fact for Lucas.',
  },
];
