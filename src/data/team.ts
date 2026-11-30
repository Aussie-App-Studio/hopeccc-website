export type TeamRole = 'Pastor' | 'Elder' | 'Deacon';

export interface TeamMember {
  id: string;
  name: string;
  role: TeamRole;
  initials: string;
  accent: 'sun' | 'brand' | 'terracotta' | 'eucalyptus';
  shortBlurb: string;
  fullBio: string;
  funFact: string;
  // TODO: Replace with a real photo path (e.g. '/images/team/pastor.jpg') when ready
  photo?: string;
}

export const teamMembers: TeamMember[] = [
  {
    id: 'pastor',
    name: 'Pastor (TODO: Name)',
    role: 'Pastor',
    initials: 'P',
    accent: 'sun',
    shortBlurb: 'Teaching God’s word, caring for our church family, and sharing Jesus in St Marys.',
    fullBio:
      'TODO: Add a warm 3–4 sentence bio about our pastor — family, background, what excites them about Hope CCC, and their heart for St Marys and Western Sydney.',
    funFact: 'TODO: Add a favourite Bible verse, coffee order, or fun hobby.',
  },
  {
    id: 'elder-1',
    name: 'Elder 1 (TODO: Name)',
    role: 'Elder',
    initials: 'E1',
    accent: 'brand',
    shortBlurb: 'Shepherding, praying for, and encouraging our church family.',
    fullBio:
      'TODO: Add a warm bio for Elder 1 — how long they have been part of Hope CCC, how they serve the congregation, and what they love about this church family.',
    funFact: 'TODO: Add a favourite Bible verse or fun fact.',
  },
  {
    id: 'elder-2',
    name: 'Elder 2 (TODO: Name)',
    role: 'Elder',
    initials: 'E2',
    accent: 'terracotta',
    shortBlurb: 'Caring for members and helping our church grow in Christ.',
    fullBio:
      'TODO: Add a warm bio for Elder 2 — their story, areas of ministry passion, and how they support the church family.',
    funFact: 'TODO: Add a favourite Bible verse or fun fact.',
  },
  {
    id: 'elder-3',
    name: 'Elder 3 (TODO: Name)',
    role: 'Elder',
    initials: 'E3',
    accent: 'eucalyptus',
    shortBlurb: 'Walking alongside families and guarding the gospel we love.',
    fullBio:
      'TODO: Add a warm bio for Elder 3 — their background, involvement at Hope CCC, and encouragement for newcomers.',
    funFact: 'TODO: Add a favourite Bible verse or fun fact.',
  },
  {
    id: 'deacon-1',
    name: 'Deacon 1 (TODO: Name)',
    role: 'Deacon',
    initials: 'D1',
    accent: 'sun',
    shortBlurb: 'Leading practical care, mercy ministry, and hospitality.',
    fullBio:
      'TODO: Add a warm bio for Deacon 1 — how they serve practical needs in the church and wider St Marys community.',
    funFact: 'TODO: Add a favourite Bible verse or fun fact.',
  },
  {
    id: 'deacon-2',
    name: 'Deacon 2 (TODO: Name)',
    role: 'Deacon',
    initials: 'D2',
    accent: 'brand',
    shortBlurb: 'Supporting generosity, stewardship, and care for those in need.',
    fullBio:
      'TODO: Add a warm bio for Deacon 2 — their heart for practical service, stewardship, and welcoming people into church life.',
    funFact: 'TODO: Add a favourite Bible verse or fun fact.',
  },
];
