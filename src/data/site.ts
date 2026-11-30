export const siteConfig = {
  name: 'Hope Christian Community Church',
  shortName: 'Hope CCC',
  tagline: 'Joyfully following Jesus and sharing his love in St Marys and Western Sydney.',
  denomination: {
    name: 'Christian Reformed Churches of Australia',
    shortName: 'CRCA',
    url: 'https://crca.org.au',
  },
  address: {
    street: '74 Marsden Road',
    suburb: 'St Marys',
    state: 'NSW',
    postcode: '2760',
    country: 'Australia',
    full: '74 Marsden Road, St Marys NSW 2760, Australia',
    lat: -33.7754292,
    lng: 150.7857756,
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=-33.7754292,150.7857756',
    appleMapsUrl: 'https://maps.apple.com/?ll=-33.7754292,150.7857756&q=Hope%20Christian%20Community%20Church',
  },
  contact: {
    phoneDisplay: '(02) 9623 3151',
    phoneHref: 'tel:+61296233151',
    email: 'Jesse@hopeccc.org.au',
  },
  analytics: {
    // Sign up free at https://cloud.umami.is, add your site, and paste your Website ID below.
    // Cookieless & privacy-first — no cookie popup required.
    umamiScriptUrl: 'https://cloud.umami.is/script.js',
    umamiWebsiteId: '',
  },
  services: {
    sundayTime: '9:30 AM',
    sundaySummary: 'Every Sunday at 9:30 AM',
    specialServices: 'Good Friday & Christmas Day at 9:30 AM',
    sundaySchool: 'Sunday School for children aged 5–12 runs during our morning service.',
    morningTea: 'Stay after the service for coffee, tea, and a bite to eat — a great chance to chat and say hello.',
  },
  giving: {
    accountName: 'St Marys Reformed Church',
    bsb: '112 879',
    accountNumber: '041 345 321',
    note: 'Hope Christian Community Church was originally established as St Marys Reformed Church, and our bank account remains under that name.',
  },
  social: {
    youtube: 'https://www.youtube.com/@hopecccstmarys',
    youtubeStreams: 'https://www.youtube.com/@hopecccstmarys/streams',
    spotify: 'https://open.spotify.com/show/1qWiRxpToqvq1dlaLibHgA',
    facebook: 'https://www.facebook.com/hopecccstmarys',
    instagram: 'https://www.instagram.com/hopecccstmarys/',
  },
  safeSpaces: {
    label: 'Creating Safe Spaces — NSW Office of the Children’s Guardian',
    url: 'https://ocg.nsw.gov.au/resources?combine=&field_published_date_value=&field_topic_target_id%5B35%5D=35&page=0',
  },
  mission: [
    {
      word: 'WIN',
      description: 'Win people to a living faith in our Lord Jesus Christ.',
    },
    {
      word: 'BUILD',
      description: 'Build a committed, loving community of believers for Christ.',
    },
    {
      word: 'SEND',
      description: 'Send well-equipped followers of Christ to serve him with the gospel.',
    },
  ],
  nav: [
    { label: 'New Here', href: '/new-here' },
    { label: 'About', href: '/about' },
    { label: 'Ministries', href: '/ministries' },
    { label: 'Sermons', href: '/sermons' },
    { label: 'Missions', href: '/missions' },
    { label: 'Giving', href: '/giving' },
    { label: 'Contact', href: '/contact' },
  ],
} as const;
