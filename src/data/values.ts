export interface CoreValue {
  title: string;
  summary: string;
  scriptures: string;
  accent: 'sun' | 'brand' | 'terracotta' | 'eucalyptus';
}

export const coreValues: CoreValue[] = [
  {
    title: 'Contemporary Reformed',
    summary:
      'We are confessional and contextual — grounded in the historic Reformed confessions while engaging our western Sydney neighbours clearly and warmly.',
    scriptures: 'Eph. 4:3–6; 1 Cor. 11:2; 2 Thess. 2:15; 1 Cor. 9:19–23; Acts 14:8–18; 17:16–31',
    accent: 'brand',
  },
  {
    title: 'Word-Based',
    summary:
      'We are committed to clear, expository preaching through books of the Bible, alongside biblical teaching, training, and equipping.',
    scriptures: 'Rom. 10:14–17; 2 Tim. 2:1–2; 3:16–17; Deut. 4:9–14; Col. 3:16; Eph. 4:11–16',
    accent: 'sun',
  },
  {
    title: 'Gospel-Focussed',
    summary:
      'We are on mission in word and deed, both locally and globally: kingdom-oriented, outward-looking, evangelistic, disciple-making, and community-hearted.',
    scriptures:
      'Micah 6:8; Isa. 1:17; 61:1–11; Luke 4:18–19; Matt. 5:13–16; 6:33; 25:31–46; 28:18–20; Phil. 1:14; Acts 1:6–8; 4:31; Col. 4:5–6; 1 Pet. 2:9–12; 3:15–16; Rev. 5:9–10',
    accent: 'terracotta',
  },
  {
    title: 'Local Church Empowering',
    summary:
      'We are light on structures and hierarchy, and high on support, partnership, mutual accountability, and encouragement.',
    scriptures:
      'Matt. 20:24–28; 25:14–30; Heb. 13:17; 1 Thess. 5:11; 2 Cor. 1:24; 8:23; Phil. 1:5; 4:15; 3 John 1:5–8; 1 Pet. 5:3',
    accent: 'eucalyptus',
  },
  {
    title: 'Prayerful Urgency',
    summary:
      'We are humbly dependent upon God and filled with prayerful, sacrificial compassion for the lost in St Marys and all the world.',
    scriptures: 'Isa. 62:6; Acts 2:42; Matt. 6:5–13; Rom. 10:1; Eph. 6:10–20; 1 Tim. 2:1–4; 1 Thess. 5:17; Jude 20',
    accent: 'sun',
  },
  {
    title: 'Historic Orthodoxy',
    summary:
      'We are complementarian, Scripture-regulated in worship, and unashamedly anchored in unchanging truth rather than cultural trends.',
    scriptures:
      'Gen. 1:27–28; 2:24; Deut. 12:32; Ps. 139:13–16; Matt. 19:4–6; Luke 24:27; Eph. 5:19–33; 1 Tim. 2:11–3:7; 2 Tim. 4:2; Heb. 12:28',
    accent: 'brand',
  },
];
