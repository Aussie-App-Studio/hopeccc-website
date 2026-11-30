export interface MissionPartner {
  name: string;
  region: string;
  description: string;
  url?: string;
  imageKey?: 'ukraine' | 'rtc' | 'merf' | 'crossroads' | 'swim' | 'world-transform';
}

export const missionPartners: MissionPartner[] = [
  {
    name: 'Daniel & Priscilla Gollan — Mission Work in Ukraine',
    region: 'Rzhyshchiv, Ukraine',
    description:
      'Serving in Rzhyshchiv by the Dnipro River for around 20 years, discipling a local church of 80–100 people alongside a men’s rehabilitation program (having supported over 150 men across 10 years), an after-school ministry for children from crisis homes, and care for war refugees.',
    imageKey: 'ukraine',
  },
  {
    name: 'Reformed Theological College (RTC)',
    region: 'Melbourne, Australia',
    description:
      'An independent, non-denominational theological college in Melbourne equipping men and women in reformed evangelical theology for gospel ministry.',
    imageKey: 'rtc',
  },
  {
    name: 'Middle East Reformed Fellowship (MERF)',
    region: 'Middle East, North & East Africa, Pakistan, Indonesia',
    description:
      'Proclaiming the gospel across Arab and Muslim countries and strengthening the local church through the historic Christian creeds and Reformation confessions.',
    imageKey: 'merf',
  },
  {
    name: 'Crossroads Prison Ministry',
    region: 'Prison Ministry',
    description:
      'Reaching people in prison with the good news of Jesus through Bible teaching, mentoring, pastoral care, and prayer.',
    imageKey: 'crossroads',
  },
  {
    name: 'SWIM Solomon Islands',
    region: 'Solomon Islands (CRCA Mission)',
    description:
      'Supporting the Christian Reformed Churches of Australia mission in the Solomon Islands, including practical help preparing and shipping containers with medical and educational supplies.',
    url: 'http://swim.crca.org.au/',
    imageKey: 'swim',
  },
  {
    name: 'World Transform',
    region: 'International Aid & Relief (CRCA)',
    description:
      'The denominational aid committee of the CRCA, responding to poverty and disaster around the world. Hope Church supports World Transform through regular collections and special appeals.',
    url: 'https://worldtransform.org.au/',
    imageKey: 'world-transform',
  },
  {
    name: 'Overseas Gospel Partnership',
    region: 'Restricted-Access Region (CRCA Mission)',
    description:
      'Hope Church prayerfully and financially supports a CRCA gospel church-planting mission in a restricted country, where hundreds of people are coming to faith in Christ each year. For the safety of local believers and workers, we keep the location and details confidential, though we’re more than happy to talk about this work in person.',
  },
];
