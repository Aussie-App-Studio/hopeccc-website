export interface MissionPartner {
  name: string;
  region: string;
  description: string;
  url?: string;
}

export const missionPartners: MissionPartner[] = [
  {
    name: 'Daniel & Priscilla Gollan — Mission Work in Ukraine',
    region: 'Rzhyshchiv, Ukraine',
    description:
      'Serving in Rzhyshchiv by the Dnipro River for around 20 years, discipling a local church of 80–100 people alongside a men’s rehabilitation program (having supported over 150 men across 10 years), an after-school ministry for children from crisis homes, and care for war refugees.',
  },
  {
    name: 'Reformed Theological College (RTC)',
    region: 'Melbourne, Australia',
    description:
      'An independent, non-denominational theological college in Melbourne equipping men and women in reformed evangelical theology for gospel ministry.',
  },
  {
    name: 'Middle East Reformed Fellowship (MERF)',
    region: 'Middle East, North & East Africa, Pakistan, Indonesia',
    description:
      'Proclaiming the gospel across Arab and Muslim countries and strengthening the local church through the historic Christian creeds and Reformation confessions.',
  },
  {
    name: 'Crossroads Prison Ministry',
    region: 'Prison Ministry',
    description:
      'Reaching people in prison with the good news of Jesus through Bible teaching, mentoring, pastoral care, and prayer.',
  },
  {
    name: 'SWIM Solomon Islands',
    region: 'Solomon Islands (CRCA Mission)',
    description:
      'Supporting the Christian Reformed Churches of Australia mission in the Solomon Islands, including practical help preparing and shipping containers with medical and educational supplies.',
    url: 'http://swim.crca.org.au/',
  },
  {
    name: 'World Transform',
    region: 'International Aid & Relief (CRCA)',
    description:
      'The denominational aid committee of the CRCA, responding to poverty and disaster around the world. Hope CCC supports World Transform through regular collections and special appeals.',
    url: 'https://worldtransform.org.au/',
  },
  {
    name: 'IndiWay',
    region: 'Gujarat, India (CRCA Mission)',
    description:
      'A CRCA mission committee supporting gospel church planting in and around Gujarat, India, partnered with financially and prayerfully by Hope CCC.',
  },
];
