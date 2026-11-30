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
// that Hope CCC is an elder-led church where our pastor serves as one of the elders.
export const teamMembers: TeamMember[] = [
  {
    id: 'kobie-taljaard',
    name: 'Kobie Taljaard',
    role: 'Elder',
    initials: 'KT',
    accent: 'brand',
    shortBlurb: 'Shepherding, praying for, and encouraging our church family.',
    fullBio:
      'TODO: Add a warm bio for Kobie — his story, how he serves the congregation, and what he loves about the Hope CCC church family.',
    funFact: 'TODO: Add a favourite Bible verse or fun fact for Kobie.',
  },
  {
    id: 'jesse-gollan',
    name: 'Jesse Gollan',
    role: 'Pastor & Elder',
    initials: 'JG',
    accent: 'sun',
    shortBlurb:
      'Serving full-time in preaching and teaching as one of our elders, sharing the joy of Jesus in St Marys.',
    fullBio:
      'TODO: Add a warm 3–4 sentence bio for Jesse — family, background, what excites him about Hope CCC, and his heart for St Marys and Western Sydney.',
    funFact: 'TODO: Add a favourite Bible verse, coffee order, or fun hobby for Jesse.',
  },
  {
    id: 'philip-kitong',
    name: 'Philip Kitong',
    role: 'Elder',
    initials: 'PK',
    accent: 'terracotta',
    shortBlurb: 'Caring for members and helping our church family grow in Christ.',
    fullBio:
      'TODO: Add a warm bio for Philip — his story, areas of ministry passion, and how he supports the church family.',
    funFact: 'TODO: Add a favourite Bible verse or fun fact for Philip.',
  },
  {
    id: 'rinus-eschler',
    name: 'Rinus Eschler',
    role: 'Elder',
    initials: 'RE',
    accent: 'eucalyptus',
    shortBlurb: 'Walking alongside families and guarding the gospel we love.',
    fullBio:
      'TODO: Add a warm bio for Rinus — his background, involvement at Hope CCC, and encouragement for newcomers.',
    funFact: 'TODO: Add a favourite Bible verse or fun fact for Rinus.',
  },
  {
    id: 'denzil-george',
    name: 'Denzil George',
    role: 'Deacon',
    initials: 'DG',
    accent: 'sun',
    shortBlurb: 'Leading practical care, mercy ministry, and hospitality.',
    fullBio:
      'TODO: Add a warm bio for Denzil — how he serves practical needs in the church and wider St Marys community.',
    funFact: 'TODO: Add a favourite Bible verse or fun fact for Denzil.',
  },
  {
    id: 'lucas-taylor',
    name: 'Lucas Taylor',
    role: 'Deacon',
    initials: 'LT',
    accent: 'brand',
    shortBlurb: 'Supporting generosity, stewardship, and care for those in need.',
    fullBio:
      'TODO: Add a warm bio for Lucas — his heart for practical service, stewardship, and welcoming people into church life.',
    funFact: 'TODO: Add a favourite Bible verse or fun fact for Lucas.',
  },
];
