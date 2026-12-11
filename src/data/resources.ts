export interface ResourceLink {
  label: string;
  url: string;
}

export interface ResourceItem {
  title: string;
  subtitle?: string;
  description: string;
  url?: string;
  ctaLabel?: string;
  extraLinks?: ResourceLink[];
  inlineLinks?: ResourceLink[];
  tags?: string[];
  startHere?: boolean;
  coverSlug?: string;
  avatarSlug?: string;
}

export interface SermonRecommendation {
  number: number;
  title: string;
  url: string;
  preacher: string;
  scripture?: {
    reference: string;
    url: string;
  };
  reason: string;
  theme: 'gospel' | 'holiness' | 'god' | 'culture';
}

export interface WarningItem {
  title: string;
  description: string;
  scriptureLinks?: ResourceLink[];
  subItems?: {
    title: string;
    description: string;
  }[];
}

export interface AiGuideline {
  number: number;
  title: string;
  description: string;
}

export interface ResourceCategoryMeta {
  slug: string;
  href: string;
  eyebrow: string;
  title: string;
  shortTitle: string;
  summary: string;
  countLabel: string;
  icon:
    | 'mic'
    | 'music'
    | 'book'
    | 'sun'
    | 'headphones'
    | 'video'
    | 'shield'
    | 'compass'
    | 'heart'
    | 'alert';
  accent?: 'default' | 'warning';
}

export const resourceCategories: ResourceCategoryMeta[] = [
  {
    slug: 'preachers',
    href: '/resources/preachers',
    eyebrow: 'Podcasts & YouTube',
    title: 'Recommended Preachers',
    shortTitle: 'Preachers',
    summary: 'Faithful local Australian and international preachers to feed your soul through the week.',
    countLabel: '13 preachers',
    icon: 'mic',
  },
  {
    slug: 'musicians',
    href: '/resources/musicians',
    eyebrow: 'Spotify & YouTube Music',
    title: 'Recommended Musicians',
    shortTitle: 'Musicians',
    summary: 'Gospel-centred hymns, folk, indie, and kids music—plus a pastoral note on discerning lyrics.',
    countLabel: '30 artists',
    icon: 'music',
  },
  {
    slug: 'books',
    href: '/resources/books',
    eyebrow: 'Reading List',
    title: 'Recommended Books',
    shortTitle: 'Books',
    summary: 'Foundational Christian classics and practical reads on the gospel, prayer, holiness, and the church.',
    countLabel: '27 books',
    icon: 'book',
  },
  {
    slug: 'devotionals',
    href: '/resources/devotionals',
    eyebrow: 'Daily & Weekly Habits',
    title: 'Daily & Weekly Devotionals',
    shortTitle: 'Devotionals',
    summary: 'Bite-sized book devotionals, daily emails, reading plans, and prayer guides.',
    countLabel: '14 devotionals',
    icon: 'sun',
  },
  {
    slug: 'sermons',
    href: '/resources/sermons',
    eyebrow: 'For the Car or Housework',
    title: 'Recommended Sermons to Listen To',
    shortTitle: 'Sermons',
    summary: '16 standout sermons with direct YouTube links and key Scripture passages.',
    countLabel: '16 sermons',
    icon: 'headphones',
  },
  {
    slug: 'theology-videos',
    href: '/resources/theology-videos',
    eyebrow: 'Watch & Learn',
    title: 'Top 10 Theology Videos & Playlists',
    shortTitle: 'Theology Videos',
    summary: 'Curated YouTube series covering Reformed theology, cultural questions, Revelation, and worship.',
    countLabel: '12 videos & series',
    icon: 'video',
  },
  {
    slug: 'apologists',
    href: '/resources/apologists',
    eyebrow: 'Defending & Trusting Scripture',
    title: 'Apologists & Bible Reliability',
    shortTitle: 'Apologists & Bible',
    summary: 'Thoughtful defenders of the Christian faith and primers on Bible translations and trustworthiness.',
    countLabel: '10 resources',
    icon: 'shield',
  },
  {
    slug: 'study-tools',
    href: '/resources/study-tools',
    eyebrow: 'Articles, Apps & Study Hubs',
    title: 'Study Tools & Christian News',
    shortTitle: 'Study Tools & News',
    summary: 'Trusted online Christian newspapers, Bible study apps, catechisms, and Q&A podcasts.',
    countLabel: '20 sites & tools',
    icon: 'compass',
  },
  {
    slug: 'pursuing-holiness-and-honour',
    href: '/resources/pursuing-holiness-and-honour',
    eyebrow: 'Grace & Freedom',
    title: 'Finding Freedom from Pornography',
    shortTitle: 'Freedom & Purity',
    summary: 'Pastoral encouragement, 20 Scripture memory passages, books, sermons, accountability tools, and immediate steps.',
    countLabel: 'Full guide',
    icon: 'heart',
  },
  {
    slug: 'warnings',
    href: '/resources/warnings',
    eyebrow: 'Biblical Discernment',
    title: 'Warnings: False Teachers & AI Chatbots',
    shortTitle: 'Warnings & AI',
    summary: 'How to discern unbiblical movements and use AI chatbots wisely as a Christian.',
    countLabel: '2 guides',
    icon: 'alert',
    accent: 'warning',
  },
];

export const preachers: ResourceItem[] = [
  {
    title: 'John Piper',
    url: 'https://www.youtube.com/results?search_query=john+piper+sermon',
    ctaLabel: 'Watch Sermons on YouTube',
    avatarSlug: 'john-piper',
    description:
      'Known for his passionate preaching and the concept of "Christian Hedonism"—the biblical truth that God is most glorified in us when we are most satisfied in Him. He will deeply ignite your joy in the Lord.',
  },
  {
    title: 'R.C. Sproul',
    url: 'https://www.youtube.com/results?search_query=r+c+sproul+sermon',
    ctaLabel: 'Watch Sermons on YouTube',
    avatarSlug: 'rc-sproul',
    description:
      'A master teacher who had a unique gift for making deep theology accessible to everyday Christians.',
  },
  {
    title: 'Paul Washer',
    url: 'https://www.youtube.com/results?search_query=paul+washer+sermon',
    ctaLabel: 'Watch Sermons on YouTube',
    avatarSlug: 'paul-washer',
    description:
      'Known for his incredibly direct and urgent preaching. He powerfully exposes superficial "cultural Christianity" and calls believers to genuine repentance, holiness, and an awe of God\'s shocking grace.',
  },
  {
    title: 'John MacArthur',
    url: 'https://www.youtube.com/results?search_query=john+macarthur+sermon',
    ctaLabel: 'Watch Sermons on YouTube',
    avatarSlug: 'john-macarthur',
    description:
      'Has spent decades preaching verse-by-verse through the entire New Testament. If you want to go deep in particular passages of the Bible, his sermons are a great resource.',
  },
  {
    title: 'Tim Keller',
    url: 'https://www.youtube.com/results?search_query=tim+keller+sermon',
    ctaLabel: 'Watch Sermons on YouTube',
    avatarSlug: 'tim-keller',
    description:
      'Brilliant at connecting the timeless truths of the gospel to modern culture and the deep idols of the human heart. He did ministry in a highly educated and cosmopolitan church in New York, and is known as a very “intellectual” preacher.',
  },
  {
    title: 'Voddie Baucham',
    url: 'https://www.youtube.com/results?search_query=voddie+baucham+sermon',
    ctaLabel: 'Watch Sermons on YouTube',
    avatarSlug: 'voddie-baucham',
    description:
      'A bold and uncompromising biblical preacher. His “African-American” preaching style is highly engaging.',
  },
  {
    title: 'Alistair Begg',
    url: 'https://www.youtube.com/results?search_query=alistair+begg+sermon',
    ctaLabel: 'Watch Sermons on YouTube',
    avatarSlug: 'alistair-begg',
    description:
      'Combines a warm, pastoral Scottish charm with an unwavering commitment to biblical truth. His expository preaching and clarity of thought make passages “simple to understand.”',
  },
  {
    title: 'Adam Schoenmaker',
    url: 'https://www.youtube.com/results?search_query=adam+schoenmaker+sermon',
    ctaLabel: 'Watch Sermons on YouTube',
    avatarSlug: 'adam-schoenmaker',
    description:
      'A faithful local Australian preacher who excels at making big texts simple. Adam’s particular strength is his clarity, and it often feels like his sermons take a murky or difficult text and make it clear.',
  },
  {
    title: 'Ben Fien',
    url: 'https://www.youtube.com/results?search_query=ben+fien+sermon',
    ctaLabel: 'Watch Sermons on YouTube',
    avatarSlug: 'ben-fien',
    description:
      'Another faithful local Australian preacher who is committed to expository (explaining) preaching. His personal warmth and commitment to the Lord shine through brightly, and his sermons are particularly encouraging.',
  },
  {
    title: 'Murray Capill',
    url: 'https://www.youtube.com/results?search_query=murray+capill+sermon',
    ctaLabel: 'Watch Sermons on YouTube',
    avatarSlug: 'murray-capill',
    description:
      'A deeply experienced Australian pastor and professor of preaching. His sermons are wonderfully structured, practical, and focused on allowing the gospel to thoroughly transform the heart.',
  },
  {
    title: 'Gary Millar',
    url: 'https://www.youtube.com/results?search_query=gary+millar+sermon',
    ctaLabel: 'Watch Sermons on YouTube',
    avatarSlug: 'gary-millar',
    description:
      'The Principal of Queensland Theological Seminary, Gary Millar is deeply biblical and knowledgeable of the Scriptures. Also, he grew up in Ireland and has a voice that is remarkably easy on the ear.',
  },
  {
    title: 'Andrew Heard',
    url: 'https://www.youtube.com/results?search_query=andrew+heard+sermon',
    ctaLabel: 'Watch Sermons on YouTube',
    avatarSlug: 'andrew-heard',
    description:
      'Strong Biblical teaching combined with an unwavering zeal to see the God of the universe more glorified in Australia, both through the way that Christians live, and also in the conversion of more souls to become Christ glorifiers.',
  },
  {
    title: 'Don Carson',
    url: 'https://www.youtube.com/results?search_query=don+carson+sermon',
    ctaLabel: 'Watch Sermons on YouTube',
    avatarSlug: 'don-carson',
    description:
      'One of the most brilliant biblical scholars of our generation. His sermons are deeply analytical and rich, unpacking the complex textures of Scripture with rigorous precision and deep reverence.',
  },
];

export const musicians: ResourceItem[] = [
  {
    title: 'Getty Music',
    url: 'https://www.youtube.com/@KeithAndKristynGetty',
    ctaLabel: 'Listen on YouTube',
    avatarSlug: 'getty-music',
    tags: ['hymns'],
    description:
      'Modern hymn writers who excel at combining deep theological truths with beautiful, singable Irish melodies. Their music is perfect for grounding your heart in the truths of the gospel.',
  },
  {
    title: 'Vertical Worship',
    url: 'https://www.youtube.com/@VerticalWorship',
    ctaLabel: 'Listen on YouTube',
    avatarSlug: 'vertical-worship',
    tags: ['upbeat'],
    description:
      'Their songs are deeply orthodox and biblically sound, focusing heavily on God\'s sovereignty, human dependence, and the work of Christ. They offer excellent, truth-filled lyrics set to contemporary music styles.',
  },
  {
    title: 'Rend Collective',
    url: 'https://www.youtube.com/@RendCollective',
    ctaLabel: 'Listen on YouTube',
    avatarSlug: 'rend-collective',
    tags: ['upbeat'],
    description:
      'Hailing from Northern Ireland, they bring a massive amount of foot-stomping joy and celebration to their music. Their folk-worship style is a brilliant reminder that the Christian life, while serious, is also meant to be deeply joyful and exuberant.',
  },
  {
    title: 'Citizens',
    url: 'https://www.youtube.com/channel/UCgYk2jP5phXc_sAEYAMQa6g',
    ctaLabel: 'Listen on YouTube',
    avatarSlug: 'citizens',
    tags: ['upbeat', 'hymns'],
    description:
      'If you prefer more upbeat, energetic music, Citizens takes rich theological truths and classic hymns and sets them to lively, driving indie-rock. They are perfect for turning up loud in the car and rejoicing in the Saviour.',
  },
  {
    title: "King's Kaleidoscope",
    url: 'https://www.youtube.com/@KingsKaleidoscope',
    ctaLabel: 'Listen on YouTube',
    avatarSlug: 'kings-kaleidoscope',
    tags: ['upbeat', 'hymns'],
    description:
      'Known for their vibrant, high-energy arrangements using a massive array of instruments (including brass and strings). Their reimagining of classic hymns feels like a massive, energetic celebration of the gospel.',
  },
  {
    title: 'CityAlight',
    url: 'https://www.youtube.com/@CityAlight',
    ctaLabel: 'Listen on YouTube',
    avatarSlug: 'cityalight',
    tags: ['hymns', 'australian'],
    description:
      'Based right here in Sydney, they write modern hymns with incredibly deep theology and simple, singable melodies. Their music is joyful, congregational, and perfect for letting the truths of Scripture dwell richly in your heart throughout the week.',
  },
  {
    title: 'Emu Music',
    url: 'https://www.youtube.com/@EmuMusic',
    ctaLabel: 'Listen on YouTube',
    avatarSlug: 'emu-music',
    tags: ['australian', 'upbeat'],
    description:
      'Another fantastic Australian group based out of Sydney! They write incredibly joyful, energetic, and theologically rigorous songs that are designed to make you sing out loud with a smile on your face.',
  },
  {
    title: 'Colin Buchanan',
    url: 'https://www.youtube.com/@colinbuchananmusic',
    ctaLabel: 'Listen on YouTube',
    avatarSlug: 'colin-buchanan',
    tags: ['australian', 'kids'],
    description:
      'While well-known in Australia for his children\'s music, his albums for adults are profoundly rich and deeply biblical. His music is pure joy, filled with gospel truth, and fantastic for believers of all ages to sing along to with a smile on their faces. If you are a parent, you should definitely check out his kids music.',
  },
  {
    title: 'Cedarmont Kids',
    url: 'https://www.youtube.com/@cedarmontkids/videos',
    ctaLabel: 'Listen on YouTube',
    avatarSlug: 'cedarmont-kids',
    tags: ['kids'],
    description:
      'Sung by kids for kids, their music is designed to teach and shape young hearts to delight in the Lord. If you are a parent or grandparent to kids under the age of 10, this music is spectacular.',
  },
  {
    title: 'Sovereign Grace Music',
    url: 'https://www.youtube.com/@SovereignGraceMusic',
    ctaLabel: 'Listen on YouTube',
    avatarSlug: 'sovereign-grace-music',
    tags: ['hymns'],
    description:
      'Their songs are thoroughly gospel-centred and designed to draw your focus constantly back to the cross of Christ. They strike a wonderful balance between reverence and immense joy, making them excellent for preparing your heart for Sunday worship.',
  },
  {
    title: 'Matt Boswell & Matt Papa',
    url: 'https://www.youtube.com/watch?v=KYGhnbXtqbU&list=PL0ONU3wVC9D2t3rL7jSLyVbhNSE8GAPRR&index=3',
    ctaLabel: 'Listen on YouTube',
    avatarSlug: 'matt-boswell-matt-papa',
    tags: ['hymns'],
    description:
      'These modern hymn writers craft songs that feel both timeless and fresh. Their music is saturated with biblical truth and will help you sing about the majesty of God with a great sense of triumphant joy.',
  },
  {
    title: 'Shai Linne',
    url: 'https://www.youtube.com/channel/UC2nhpzxan_LZWRAJ9KSjbNw',
    ctaLabel: 'Listen on YouTube',
    avatarSlug: 'shai-linne',
    tags: ['hip-hop'],
    description:
      'If you enjoy hip-hop, Shai Linne is known for "lyrical theology." He packs complex biblical doctrines and gospel truths into upbeat, driving tracks, proving that deep theology can be highly energetic.',
  },
  {
    title: 'Shane & Shane',
    url: 'https://www.youtube.com/channel/UCpv_jtNqFLtkq9KI6hrtGng',
    ctaLabel: 'Listen on YouTube',
    avatarSlug: 'shane-and-shane',
    tags: ['acoustic', 'hymns'],
    description:
      'Excellent musicians who often take the Psalms and classic hymns and set them to modern, acoustic-driven music. Their "Worship Initiative" albums are a fantastic, uplifting way to fill your home with Scripture.',
  },
  {
    title: 'The Gray Havens',
    url: 'https://www.youtube.com/@grayhavensmusic',
    ctaLabel: 'Listen on YouTube',
    avatarSlug: 'the-gray-havens',
    tags: ['upbeat', 'acoustic'],
    description:
      'A husband-and-wife duo who write incredibly joyful, narrative-driven folk-pop. Heavily inspired by the writings of C.S. Lewis and J.R.R. Tolkien, their music captures the wonder, excitement, and deep joy of the Christian story.',
  },
  {
    title: 'Indelible Grace Music',
    url: 'https://www.youtube.com/channel/UCeMkJKTWDuVTLUb4h5Mir0Q',
    ctaLabel: 'Listen on YouTube',
    avatarSlug: 'indelible-grace-music',
    tags: ['hymns', 'acoustic'],
    description:
      'They take rich, historical hymns from centuries past—often with lyrics written by the Puritans—and pair them with new, accessible melodies. It is a wonderful way to connect with the faith of Christians who have gone before us.',
  },
  {
    title: 'Norton Hall Band',
    url: 'https://www.youtube.com/watch?v=w3gsNKpPxLU&list=OLAK5uy_kHHCrQmzgd0VdLMhgl6573JZC84moWYxE',
    ctaLabel: 'Listen on YouTube',
    avatarSlug: 'norton-hall-band',
    tags: ['hymns'],
    description:
      'Coming out of a Reformed theological seminary, this band specialises in recording classic hymns with modern band arrangements without losing the reverence and weight of the original lyrics.',
  },
  {
    title: 'Andrew Peterson',
    url: 'https://www.youtube.com/@AndrewPetersonMusic',
    ctaLabel: 'Listen on YouTube',
    avatarSlug: 'andrew-peterson',
    tags: ['acoustic'],
    description:
      'A masterful singer-songwriter who beautifully captures the longing, sorrow, and ultimate hope of the Christian journey. His music is deeply reflective and perfect for quiet moments of contemplation.',
  },
  {
    title: 'Caroline Cobb',
    url: 'https://www.youtube.com/@carolinecobb',
    ctaLabel: 'Listen on YouTube',
    avatarSlug: 'caroline-cobb',
    tags: ['acoustic'],
    description:
      'She writes songs that tell the grand story of the Bible, from Genesis to Revelation. Listening to her albums is like taking a musical journey through the narrative of Scripture.',
  },
  {
    title: 'Fernando Ortega',
    url: 'https://www.youtube.com/channel/UCYAvnGxkVV0Gkqidc2IhHGA',
    ctaLabel: 'Listen on YouTube',
    avatarSlug: 'fernando-ortega',
    tags: ['acoustic', 'hymns'],
    description:
      'Known for his gentle, acoustic, and piano-driven arrangements of classic hymns and original songs. His music is incredibly peaceful and provides a wonderful backdrop for your personal prayer and Bible reading.',
  },
];

export const expandedMusicians: ResourceItem[] = [
  {
    title: 'The Sing Team',
    url: 'https://www.youtube.com/@thesingteam1599',
    ctaLabel: 'Listen on YouTube',
    avatarSlug: 'the-sing-team',
    tags: ['upbeat', 'hymns'],
    description:
      'This band brings a massive, Motown-inspired, choir-led energy to classic hymns and modern worship songs. Listening to their music feels like being at a giant, exuberant family party celebrating the gospel.',
  },
  {
    title: 'Sojourn Music',
    url: 'https://www.youtube.com/channel/UCF2ChQ66L0BSPalEQTZUq6Q',
    ctaLabel: 'Listen on YouTube',
    avatarSlug: 'sojourn-music',
    tags: ['upbeat', 'hymns'],
    description:
      'Originating from a church in Louisville, this group takes rich, historical hymn lyrics and pairs them with upbeat, joyful indie-rock and folk melodies. It is a fantastic way to enjoy foot-stomping music with deep biblical truths.',
  },
  {
    title: 'Stuart Townend',
    url: 'https://www.youtube.com/@stuarttownend',
    ctaLabel: 'Listen on YouTube',
    avatarSlug: 'stuart-townend',
    tags: ['hymns', 'acoustic'],
    description:
      'A giant in the modern hymn movement, his albums offer profound biblical depth focusing heavily on the grace of God. His music features a wonderful, joyful Celtic and folk sound that makes deep truths incredibly singable.',
  },
  {
    title: 'Beautiful Eulogy',
    url: 'https://www.youtube.com/channel/UClpkXVIJyqXmUJXnFml5SKw',
    ctaLabel: 'Listen on YouTube',
    avatarSlug: 'beautiful-eulogy',
    tags: ['hip-hop'],
    description:
      'This group offers incredibly rich, biblical teaching wrapped in experimental hip-hop and spoken word. Their lyrics are brilliantly crafted to explain deep Christian truths with great, worshipful passion.',
  },
  {
    title: 'Sandra McCracken',
    url: 'https://www.youtube.com/@sandramccracken',
    ctaLabel: 'Listen on YouTube',
    avatarSlug: 'sandra-mccracken',
    tags: ['acoustic'],
    description:
      'A prolific songwriter whose solo work leans into bright indie-folk. She does an exceptional job of setting the Psalms to music, making her albums perfect for daily encouragement and finding comfort in Scripture.',
  },
  {
    title: 'Ghost Ship',
    url: 'https://www.youtube.com/@GhostShipMusic',
    ctaLabel: 'Listen on YouTube',
    avatarSlug: 'ghost-ship',
    tags: ['upbeat'],
    description:
      'Playing a very joyful, driving style of indie folk-rock, their songs focus heavily on the grace of God, our adoption into His family, and the joy of salvation. It is perfect, upbeat music for weekday listening.',
  },
  {
    title: 'Austin Stone Worship',
    url: 'https://www.youtube.com/@AustinStoneWorship',
    ctaLabel: 'Listen on YouTube',
    avatarSlug: 'austin-stone-worship',
    tags: ['upbeat'],
    description:
      'Coming out of a gospel-centred church in Texas, their music is energetic, loud, and incredibly joyful. They write fantastic, triumphant anthems that focus clearly on the finished work of Jesus.',
  },
  {
    title: 'Trip Lee',
    url: 'https://www.youtube.com/@triplee_116',
    ctaLabel: 'Listen on YouTube',
    avatarSlug: 'trip-lee',
    tags: ['hip-hop'],
    description:
      "For fans of hip-hop, this artist offers high-energy, exceptionally joyful tracks loaded with biblical truth. His music provides fantastic encouragement for the Christian walk and is driven by a deep love for God's Word.",
  },
  {
    title: 'Ellie Holcomb',
    url: 'https://www.youtube.com/@ellieholcombmusic',
    ctaLabel: 'Listen on YouTube',
    avatarSlug: 'ellie-holcomb',
    tags: ['acoustic'],
    description:
      'With a bright, acoustic, and incredibly joyful sound, her music focuses heavily on simply singing the text of Scripture and the promises of God. Her albums are a wonderfully uplifting way to meditate on the Bible throughout the week.',
  },
  {
    title: 'Rivers & Robots',
    url: 'https://www.youtube.com/@riversandrobots',
    ctaLabel: 'Listen on YouTube',
    avatarSlug: 'rivers-and-robots',
    tags: ['upbeat'],
    description:
      'An indie-pop worship band from the UK. Their music is highly creative, very upbeat, and strictly tethered to biblical truths. It provides a joyful, synth-driven indie sound that is deeply grounded in the Christian faith.',
  },
  {
    title: 'Hymns of Grace',
    url: 'https://www.youtube.com/@hymnsofgrace',
    ctaLabel: 'Listen on YouTube',
    avatarSlug: 'hymns-of-grace',
    tags: ['hymns'],
    description: '',
  },
];

export const apologists: ResourceItem[] = [
  {
    title: 'Wes Huff',
    url: 'https://www.youtube.com/results?search_query=Wes+Huff',
    ctaLabel: 'Watch on YouTube',
    avatarSlug: 'wes-huff',
    description:
      'Excellent for understanding how we got the Bible and defending the reliability of the New Testament. He is probably the most famous apologist alive today, and has a plethora of appearances on many of the top podcasts. If you only want to engage with a single apologist, we highly recommend him to you.',
  },
  {
    title: 'John Lennox',
    url: 'https://www.youtube.com/results?search_query=John+Lennox',
    ctaLabel: 'Watch on YouTube',
    avatarSlug: 'john-lennox',
    description:
      'A brilliant mathematician and scientist from Oxford University. His talks and debates are essential listening for defending the Christian faith against modern atheism and scientific objections.',
  },
  {
    title: 'Mike Winger',
    url: 'https://www.youtube.com/@MikeWinger',
    ctaLabel: 'Watch on YouTube',
    avatarSlug: 'mike-winger',
    description:
      "The creator of the 'BibleThinker' ministry online. He provides incredibly thorough, long-form video teachings that tackle difficult biblical questions, cultural issues, and apologetics. He also has apologetics videos that are specifically tailored to various religions (Mormonism, Jehovah’s Witnesses, etc).",
  },
  {
    title: 'William Lane Craig',
    url: 'https://www.youtube.com/watch?v=Zr4_X-7hlmo',
    ctaLabel: 'Watch on YouTube',
    avatarSlug: 'william-lane-craig',
    description:
      "One of the foremost Christian philosophers alive today. He is incredibly helpful for understanding the deep philosophical arguments for God's existence and the historical evidence for the resurrection of Jesus.",
  },
  {
    title: 'Greg Koukl',
    url: 'https://www.youtube.com/results?search_query=Greg+Koukl',
    ctaLabel: 'Watch on YouTube',
    avatarSlug: 'greg-koukl',
    extraLinks: [{ label: 'Visit str.org', url: 'https://www.str.org/' }],
    description:
      "The founder of 'Stand to Reason'. He is masterful at teaching everyday Christians how to have gracious, thoughtful, and persuasive conversations with non-believers without getting overly emotional or defensive. His website (str.org) has a ton of useful articles on apologetics as well.",
  },
  {
    title: 'Gavin Ortlund (Truth Unites)',
    url: 'https://www.youtube.com/@TruthUnites',
    ctaLabel: 'Watch on YouTube',
    avatarSlug: 'gavin-ortlund',
    description:
      'He runs an excellent YouTube channel focusing on church history and defending Protestantism (especially against Roman Catholicism and Eastern Orthodoxy). He also literally wrote the book on "theological triage"—helping Christians discern the difference between core gospel essentials, important secondary issues, and minor disagreements.',
  },
  {
    title: 'Glen Scrivener (Speak Life)',
    url: 'https://www.youtube.com/@SpeakLifeMedia',
    ctaLabel: 'Watch on YouTube',
    avatarSlug: 'glen-scrivener',
    description:
      'An Aussie evangelist and apologist who is brilliant at showing how the good things of the "secular" West are actually deeply rooted in Christianity. His book and video series The Air We Breathe is an outstanding resource for showing non-believers that the things they value most (like human rights and equality) are actually gifts from Christianity. Glen regularly makes YouTube videos responding to cultural issues of our time with the goal of defending the reasonableness and desirability of Christianity.',
  },
];

export const books: ResourceItem[] = [
  {
    title: 'Pilgrim’s Progress',
    subtitle: 'John Bunyan (read a modern English translation, the original uses ancient English from the medieval age)',
    url: 'https://www.google.com/search?q=Pilgrims+Progress+John+Bunyan&udm=28',
    ctaLabel: 'Find Book',
    coverSlug: 'pilgrims-progress',
    tags: ['gospel-basics'],
    startHere: true,
    description:
      'An allegorical tale of the Christian life. It brilliantly illustrates the trials, temptations, and joys Christians encounter on our journey toward heaven. It will equip you with a biblical framework to interpret the highs and the lows in your life, as well as recognize some of the most common temptations of the enemy.',
  },
  {
    title: 'What Is the Gospel?',
    subtitle: 'Greg Gilbert',
    url: 'https://www.google.com/search?q=What+Is+the+Gospel+Greg+Gilbert&udm=28',
    ctaLabel: 'Find Book',
    coverSlug: 'what-is-the-gospel',
    tags: ['gospel-basics'],
    startHere: true,
    description:
      'A short, crystal-clear explanation of the good news. This is the perfect starting point if you are a new believer or want a refresher to help you share your faith with others.',
  },
  {
    title: 'Screwtape Letters',
    subtitle: 'C.S. Lewis',
    url: 'https://www.google.com/search?q=Screwtape+Letters+C.S.+Lewis&udm=28',
    ctaLabel: 'Find Book',
    coverSlug: 'screwtape-letters',
    tags: ['gospel-basics'],
    description:
      'A fictional but profoundly insightful look at spiritual warfare from the perspective of a senior demon instructing a junior demon on how to bring about human destruction. It will open your eyes to the subtle ways temptation works.',
  },
  {
    title: 'Gentle and Lowly',
    subtitle: 'Dane Ortlund',
    url: 'https://www.google.com/search?q=Gentle+and+Lowly+Dane+Ortlund&udm=28',
    ctaLabel: 'Find Book',
    coverSlug: 'gentle-and-lowly',
    tags: ['knowing-god'],
    startHere: true,
    description:
      "Explores the heart of Christ for sinners and sufferers. It provides immense comfort if you are struggling with sin or feeling weary in your faith, showing you the Saviour's compassion.",
  },
  {
    title: 'Respectable Sins',
    subtitle: 'Jerry Bridges',
    url: 'https://www.google.com/search?q=Respectable+Sins+Jerry+Bridges&udm=28',
    ctaLabel: 'Find Book',
    coverSlug: 'respectable-sins',
    tags: ['knowing-god'],
    description:
      'A challenging read that confronts the "acceptable" sins we often tolerate, like gossip, pride, and anxiety.',
  },
  {
    title: 'Desiring God',
    subtitle: 'John Piper',
    url: 'https://www.google.com/search?q=Desiring+God+John+Piper&udm=28',
    ctaLabel: 'Find Book',
    coverSlug: 'desiring-god',
    tags: ['knowing-god'],
    description:
      'This book introduces the biblical idea that God is most glorified in us when we are most satisfied in Him. It will profoundly shift how you view your joy in Christ.',
  },
  {
    title: 'Mere Christianity',
    subtitle: 'C.S. Lewis',
    url: 'https://www.google.com/search?q=Mere+Christianity+C.S.+Lewis&udm=28',
    ctaLabel: 'Find Book',
    coverSlug: 'mere-christianity',
    tags: ['gospel-basics', 'theology'],
    startHere: true,
    description:
      'A brilliant defence of the core truths of the Christian faith. It will help you understand the logical foundation of what we believe and why it makes sense.',
  },
  {
    title: 'The Lion, the Witch, and the Wardrobe',
    subtitle: 'C.S. Lewis',
    url: 'https://www.google.com/search?q=The+Lion+the+Witch+and+the+Wardrobe+C.S.+Lewis&udm=28',
    ctaLabel: 'Find Book',
    coverSlug: 'lion-witch-wardrobe',
    tags: ['gospel-basics'],
    description:
      "While technically a children's story, this beautiful allegory of Christ's sacrifice and triumph is designed to make you appreciate what Christ has done for you even more than you already do.",
  },
  {
    title: 'Taking God At His Word',
    subtitle: 'Kevin DeYoung',
    url: 'https://www.google.com/search?q=Taking+God+At+His+Word+Kevin+DeYoung&udm=28',
    ctaLabel: 'Find Book',
    coverSlug: 'taking-god-at-his-word',
    tags: ['theology'],
    description:
      'A short, easily readable book defending the sufficiency, clarity, and authority of the Bible.',
  },
  {
    title: 'Knowing God',
    subtitle: 'J.I. Packer',
    url: 'https://www.google.com/search?q=Knowing+God+J.I.+Packer&udm=28',
    ctaLabel: 'Find Book',
    coverSlug: 'knowing-god',
    tags: ['knowing-god'],
    startHere: true,
    description:
      'Intended to help you move from merely knowing facts about God towards relational “knowing” of the God who calls you his child. It balances deep theology with warmth.',
  },
  {
    title: 'You Can Change: God’s Transforming Power',
    subtitle: 'Tim Chester',
    url: 'https://www.google.com/search?q=You+can+change+by+tim+chester&udm=28&sxsrf=APpeQntpsmCMxytC2xuz2PmotyseHVyfvg%3A1782185168303&shopmd=1',
    ctaLabel: 'Find Book',
    coverSlug: 'you-can-change',
    tags: ['knowing-god'],
    description:
      'It\'s about heart change, not behavior change. That\'s the conviction of Tim Chester as he seeks to help everyday Christians "connect the truth about God with our Monday-morning struggles." This interactive book, laid out in workbook fashion, is for newer Christians struggling with sin and for more mature Christians who have plateaued in their faith as they seek to find victory over sin in their lives.',
  },
  {
    title: 'The Holiness of God',
    subtitle: 'R.C. Sproul',
    url: 'https://www.google.com/search?q=The+Holiness+of+God+R.C.+Sproul&udm=28',
    ctaLabel: 'Find Book',
    coverSlug: 'the-holiness-of-god',
    tags: ['knowing-god'],
    description:
      'An excellent book that explores the absolute purity and awe-inspiring majesty of God. Grasping His holiness will deeply humble you and cause the incredible grace of the cross to shine even more brightly in your life - and it will also help you to understand even more what it means to be made (and reborn) “in the image of God,” and to “be holy like your Heavenly Father is holy.”',
  },
  {
    title: 'Christian Beliefs: Twenty Basics Every Christian Should Know',
    subtitle: 'Wayne Grudem',
    url: 'https://www.google.com/search?q=Christian+Beliefs+Twenty+Basics+Every+Christian+Should+Know+Wayne+Grudem&udm=28',
    ctaLabel: 'Find Book',
    coverSlug: 'christian-beliefs',
    tags: ['theology', 'gospel-basics'],
    description:
      'A highly accessible summary of core biblical doctrines. It is perfect for grounding yourself in the basics of the Christian faith without feeling overwhelmed.',
  },
  {
    title: 'Spiritual Disciplines for the Christian Life',
    subtitle: 'Donald S. Whitney',
    url: 'https://www.google.com/search?q=Spiritual+Disciplines+for+the+Christian+Life+Donald+S.+Whitney&udm=28',
    ctaLabel: 'Find Book',
    coverSlug: 'spiritual-disciplines',
    tags: ['prayer-daily'],
    description:
      'Highly practical guidance on reading the Bible, prayer, fasting, and other disciplines. It provides you with a structured path to grow in godliness.',
  },
  {
    title: 'A Praying Life',
    subtitle: 'Paul E. Miller',
    url: 'https://www.google.com/search?q=A+Praying+Life+Paul+E.+Miller&udm=28',
    ctaLabel: 'Find Book',
    coverSlug: 'a-praying-life',
    tags: ['prayer-daily'],
    description:
      'One of the most helpful books on prayer. It is especially useful if you find it difficult to concentrate or organise your prayer life.',
  },
  {
    title: 'Trusting God',
    subtitle: 'Jerry Bridges',
    url: 'https://www.google.com/search?q=Trusting+God+Jerry+Bridges&udm=28',
    ctaLabel: 'Find Book',
    coverSlug: 'trusting-god',
    tags: ['prayer-daily'],
    description:
      "An exploration of God's sovereignty over the major and minor troubles of life. It will teach you how to trust God's goodness when circumstances are difficult.",
  },
  {
    title: 'Just Do Something',
    subtitle: 'Kevin DeYoung',
    url: 'https://www.google.com/search?q=Just+Do+Something+Kevin+DeYoung&udm=28',
    ctaLabel: 'Find Book',
    coverSlug: 'just-do-something',
    tags: ['prayer-daily'],
    description:
      'A fantastic, liberating book on the will of God. It frees you from the anxiety of making the "wrong" choice in everyday decisions by helping you understand the basis upon which God wants you to make “everyday” decisions.',
  },
  {
    title: 'Church Membership',
    subtitle: 'Jonathan Cruse',
    url: 'https://www.google.com/search?q=Church+Membership+Jonathan+Cruse&udm=28',
    ctaLabel: 'Find Book',
    coverSlug: 'church-membership',
    tags: ['church'],
    description:
      'A helpful guide explaining why (and how) church membership is an important part of God’s plan for his children.',
  },
  {
    title: 'Nine Marks of a Healthy Church',
    subtitle: 'Mark Dever',
    url: 'https://www.google.com/search?q=Nine+Marks+of+a+Healthy+Church+Mark+Dever&udm=28',
    ctaLabel: 'Find Book',
    coverSlug: 'nine-marks',
    tags: ['church'],
    description:
      'This foundational text is ideal for understanding what a biblical church should look like and how you can actively participate in our church family.',
  },
  {
    title: 'Reformed Worship',
    subtitle: 'Jonty Rhodes',
    url: 'https://www.google.com/search?q=Reformed+Worship+Jonty+Rhodes&udm=28',
    ctaLabel: 'Find Book',
    coverSlug: 'reformed-worship',
    tags: ['church'],
    description:
      'A helpful book that explains why we worship the way we do. It will show you how biblical principles shape our Sunday gatherings.',
  },
  {
    title: 'Reformed Theology',
    subtitle: 'Jonathan Master',
    url: 'https://www.google.com/search?q=Reformed+Theology+Jonathan+Master&udm=28',
    ctaLabel: 'Find Book',
    coverSlug: 'reformed-theology',
    tags: ['theology'],
    description:
      "An excellent, short introduction to the Reformed tradition. It will help you grasp the rich, biblical framework of theology that shapes our church's teaching.",
  },
  {
    title: 'Finding the Right Hills to Die On',
    subtitle: 'Gavin Ortlund',
    url: 'https://www.google.com/search?q=Finding+the+Right+Hills+to+Die+On+Gavin+Ortlund&udm=28',
    ctaLabel: 'Find Book',
    coverSlug: 'finding-the-right-hills',
    tags: ['theology'],
    description:
      'An incredibly helpful guide to "theological triage." It will teach you how to carefully discern the difference between core gospel essentials, important secondary issues, and minor disagreements, helping you know when to stand firm and when to show grace.',
  },
  {
    title: 'The Reason for God',
    subtitle: 'Timothy Keller',
    url: 'https://www.google.com/search?q=The+Reason+for+God+Timothy+Keller&udm=28',
    ctaLabel: 'Find Book',
    coverSlug: 'the-reason-for-god',
    tags: ['theology'],
    description:
      'A modern apologetics classic that thoughtfully addresses the most common cultural and intellectual objections to the Christian faith. It will equip you to answer the hard questions your secular neighbours and friends might ask.',
  },
  {
    title: 'Evangelism and the Sovereignty of God',
    subtitle: 'J.I. Packer',
    url: 'https://www.google.com/search?q=Evangelism+and+the+Sovereignty+of+God+J.I.+Packer&udm=28',
    ctaLabel: 'Find Book',
    coverSlug: 'evangelism-sovereignty',
    tags: ['theology'],
    description:
      "This book perfectly resolves the tension between God's absolute control over salvation and our human responsibility to share the gospel with others.",
  },
  {
    title: 'Persistent Prayer',
    subtitle: 'Guy Richard',
    url: 'https://www.google.com/search?q=Persistent+Prayer+Guy+Richard&udm=28',
    ctaLabel: 'Find Book',
    coverSlug: 'persistent-prayer',
    tags: ['prayer-daily'],
    description:
      'A concise and encouraging look at why we should keep praying even when God seems silent. It will bolster your faith to persevere in your prayer life.',
  },
  {
    title: 'Holiness',
    subtitle: 'J.C. Ryle',
    url: 'https://www.google.com/search?q=Holiness+J.C.+Ryle&udm=28',
    ctaLabel: 'Find Book',
    coverSlug: 'holiness',
    tags: ['knowing-god'],
    description:
      'A 19th-century classic that rigorously but warmly calls you to pursue a holy life, relying entirely on the grace of God. It will challenge and deeply enrich your daily walk with Christ.',
  },
  {
    title: 'The Valley of Vision',
    subtitle: 'Edited by Arthur Bennett',
    url: 'https://www.google.com/search?q=The+Valley+of+Vision+Arthur+Bennett&udm=28',
    ctaLabel: 'Find Book',
    coverSlug: 'valley-of-vision',
    tags: ['prayer-daily'],
    description:
      'A beautiful collection of prayers and devotions from some of the most devoted Christians of history. It will help you learn how to pray rich, theologically deep prayers when you struggle to find your own words.',
  },
];

export const bookDevotionals: ResourceItem[] = [
  {
    title: 'New Morning Mercies',
    subtitle: 'Paul David Tripp',
    url: 'https://www.google.com/search?q=New+Morning+Mercies+by+Paul+David+Tripp+book&ie=UTF-8',
    ctaLabel: 'Find Book',
    description:
      'Focused heavily on the gospel of grace. It is particularly useful because it doesn\'t just give you "to-do" lists; it constantly reminds you of what Christ has done for you.',
  },
  {
    title: 'Morning and Evening',
    subtitle: 'Charles Spurgeon',
    url: 'https://www.google.com/search?q=Morning+and+Evening+by+Charles+Spurgeon+book&ie=UTF-8',
    ctaLabel: 'Find Book',
    description:
      'The classic "gold standard." Spurgeon has a unique way of being both deeply convicting and incredibly encouraging. It is perfect for starting and ending your day with your eyes fixed on the Saviour.',
  },
  {
    title: 'The Songs of Jesus',
    subtitle: 'Timothy Keller',
    url: 'https://www.google.com/search?q=The+Songs+of+Jesus+by+Timothy+Keller+book&ie=UTF-8',
    ctaLabel: 'Find Book',
    description:
      'A year-long devotional through the Psalms. Keller’s insights help you understand how to pray through every human emotion—from despair to exuberant joy—in a way that always leads back to Jesus.',
  },
  {
    title: 'In the Lord I Take Refuge',
    subtitle: 'Dane Ortlund',
    url: 'https://www.google.com/search?q=In+the+Lord+I+Take+Refuge+by+Dane+Ortlund+book&ie=UTF-8',
    ctaLabel: 'Find Book',
    description:
      'A devotional through all 150 Psalms. It is deeply pastoral and focuses on the heart of God for His people, providing a daily sense of safety and comfort in the Lord.',
  },
  {
    title: 'God’s Wisdom for Navigating Life',
    subtitle: 'Timothy and Kathy Keller',
    url: "https://www.google.com/search?q=God's+Wisdom+for+Navigating+Life+by+Timothy+and+Kathy+Keller+book&ie=UTF-8",
    ctaLabel: 'Find Book',
    description:
      'A year of daily devotions through the book of Proverbs. It is incredibly practical for understanding how the gospel shapes our work, our relationships, and our speech.',
  },
  {
    title: 'Truth for Life',
    subtitle: 'Alistair Begg',
    url: 'https://www.google.com/search?q=Truth+for+Life+by+Alistair+Begg+book&ie=UTF-8',
    ctaLabel: 'Find Book',
    description:
      'Clear, warm, and thoroughly biblical. Begg’s devotionals feel like a pastoral conversation that helps you see the beauty of the gospel in every passage of Scripture.',
  },
  {
    title: 'Beholding and Becoming',
    subtitle: 'Ruth Chou Simons',
    url: 'https://www.google.com/search?q=Beholding+and+Becoming+by+Ruth+Chou+Simons+book&ie=UTF-8',
    ctaLabel: 'Find Book',
    description:
      'A visually beautiful devotional that focuses on how we are transformed by what we admire. It is particularly useful for those who appreciate the intersection of art and theology.',
  },
  {
    title: 'Daily Readings from the Life of Christ',
    subtitle: 'John MacArthur',
    url: 'https://www.google.com/search?q=Daily+Readings+from+the+Life+of+Christ+by+John+MacArthur+book&ie=UTF-8',
    ctaLabel: 'Find Book',
    description:
      'A rigorous, verse-by-verse look at the Gospels. If you want to spend a year looking intently at the life and teachings of Jesus, this is an excellent choice.',
  },
  {
    title: 'The Valley of Vision (Prayers)',
    subtitle: 'Puritan Prayers',
    url: 'https://www.google.com/search?q=The+Valley+of+Vision+(Prayers)+book&ie=UTF-8',
    ctaLabel: 'Find Book',
    description:
      'While technically a book of prayers, it can be used devotionally. It is invaluable for helping you find the language to talk to God when your own words fail you.',
  },
];

export const digitalDevotionals: ResourceItem[] = [
  {
    title: 'Solid Joys (John Piper / Desiring God)',
    url: 'https://www.desiringgod.org/solid-joys',
    ctaLabel: 'Open Devotional',
    description:
      'Available as a daily email, app, or podcast. It focuses on the glory of God and our joy in Him.',
  },
  {
    title: 'Wednesday’s Word by Paul David Tripp',
    url: 'https://www.paultripp.com/wednesdays-word',
    ctaLabel: 'Open Devotional',
    description:
      'A weekly email devotional. Tripp consistently applies the gospel to the "mundane" areas of life.',
  },
  {
    title: "The M'Cheyne Bible Reading Plan (with commentary)",
    url: 'https://pages.thegospelcoalition.org/subscribe-read-the-bible',
    ctaLabel: 'Open Reading Plan',
    description:
      'Many apps (like YouVersion Bible App) pair this classic plan with devotionals from D.A. Carson. It is useful for ensuring you read through the whole Bible while receiving rigorous theological insight.',
  },
  {
    title: 'YouVersion Bible App Reading Plan / Devotional',
    url: 'https://www.youversion.com/bible-app',
    ctaLabel: 'Get the App',
    description:
      'The YouVersion Bible App has hundreds of short and long devotional resources, and the app will remind you daily to engage with the Scriptures and the chosen resource.',
  },
  {
    title: 'Scotty Smith (TGC)',
    url: 'https://www.thegospelcoalition.org/blogs/scotty-smith/',
    ctaLabel: 'Read Daily Prayers',
    description:
      'Written in the format of a daily prayer, Scotty’s devotionals are deeply emotionally honest and heavily saturated in gospel grace. They are an excellent resource for learning how to pray through your struggles while keeping your eyes fixed on Christ.',
  },
];

export const purityResources: ResourceItem[] = [
  {
    title: 'Finally Free',
    subtitle: 'Heath Lambert',
    url: 'https://www.google.com/search?q=Finally+Free+by+Heath+Lambert+book&ie=UTF-8',
    ctaLabel: 'Find Book',
    description:
      'One of the absolute best books on the subject. It focuses entirely on the power of grace to transform your life, offering practical, gospel-rooted strategies for fighting for purity rather than relying on sheer willpower.',
  },
  {
    title: 'Sexual Detox',
    subtitle: 'Tim Challies',
    url: 'https://www.google.com/search?q=Sexual+Detox+by+Tim+Challies+book&ie=UTF-8',
    ctaLabel: 'Find Book',
    description:
      'A short, prompt, and highly practical guide. It helps you understand a biblical theology of sex and provides a structured path to "detox" your mind and habits.',
  },
  {
    title: 'Closing the Window',
    subtitle: 'Tim Chester',
    url: 'https://www.google.com/search?q=Closing+the+Window+by+Tim+Chester+book&ie=UTF-8',
    ctaLabel: 'Find Book',
    description:
      'This book goes beneath the surface to address the deeper heart desires and idols that drive the addiction, constantly pointing to Christ as the ultimate and most satisfying treasure.',
  },
  {
    title: 'Covenant Eyes / Accountable2You (Software)',
    subtitle: 'Accountability Software',
    description:
      'While the gospel transforms the heart, Jesus also taught us to take radical steps to cut off temptation. These accountability software programmes track your screen activity and send reports to a trusted ally of your choice, who can help you in your fight for holiness.',
    extraLinks: [
      { label: 'Covenant Eyes', url: 'https://www.covenanteyes.com/' },
      { label: 'Accountable2You', url: 'https://accountable2you.com/' },
      {
        label: 'Matthew 5:29',
        url: 'https://www.biblegateway.com/passage/?search=Matthew+5:29&version=ESVUK',
      },
    ],
  },
];

export const theologyVideos: ResourceItem[] = [
  {
    title: 'American Gospel: Christ Alone',
    url: 'https://www.youtube.com/watch?v=bUOLt99JnAk',
    ctaLabel: 'Watch on YouTube',
    description:
      'Essential viewing for learning how to distinguish the true gospel of grace from the "Prosperity Gospel" and "Moralistic Therapeutic Deism" that have crept into many modern churches.',
  },
  {
    title: 'R.C. Sproul: What is Reformed Theology? (TULIP)',
    url: 'https://www.youtube.com/playlist?list=PLttUhxvnS9ZdBn2YYUAAC6XtmVEGuO6iZ',
    ctaLabel: 'Watch Playlist',
    description:
      'This playlist provides the clearest and most accessible explanation of the "Five Points of Calvinism" (TULIP). It will help you understand how God is the author and finisher of our salvation from beginning to end.',
  },
  {
    title: 'Jono Deenick: How Should Christians View Israel?',
    url: 'https://www.youtube.com/watch?v=qYKPRmJXC5s',
    ctaLabel: 'Watch on YouTube',
    description:
      'This is not merely academic. The way that you view Israel will influence the way that you read the Psalms and the Old Testament. It will influence whether you believe certain promises of God are for the ethnic descendants of Abraham, or the spiritual descendants of Abraham. It will colour the whole way that you read the Old Testament.',
  },
  {
    title: 'Christians and Same-Sex Attraction',
    description:
      'This is probably the most obvious divergence between what the world says is “good” and what God says is “good.” You need to think about this.',
    extraLinks: [
      {
        label: 'Jacki Hill Perry (Listen)',
        url: 'https://www.youtube.com/watch?v=HTjxe_sWUGA',
      },
      {
        label: 'John Piper: What does the Bible say?',
        url: 'https://www.youtube.com/watch?v=_n078cvLw8I',
      },
    ],
  },
  {
    title: 'Rob Smith: What Gives Christians the Right to Label Transgender Impulses as Wrong?',
    url: 'https://www.youtube.com/watch?v=O4Qx4MiQyB8',
    ctaLabel: 'Watch on YouTube',
    description:
      'This is culturally explosive, and Christians need to work through this issue so that they don’t believe the lie that God is cruel.',
  },
  {
    title: 'Mike Winger: Women in Ministry Series',
    url: 'https://www.youtube.com/playlist?list=PLZ3iRMLYFlHuBtpJlwi7F5JYw3N5pKyLC',
    ctaLabel: 'Watch Playlist',
    description:
      'An incredibly exhaustive, verse-by-verse study of every passage related to women in the church. While he addresses modern cultural objections, his commitment to handling the text with extreme care is a masterclass in biblical study.',
  },
  {
    title: 'R.C. Sproul: The Holiness of God (Video Series)',
    url: 'https://www.youtube.com/playlist?list=PL30nNVzeP5tVq6N4O-9D1L-IscXstY1p5',
    ctaLabel: 'Watch Playlist',
    description:
      'Watching Sproul teach on the holiness of God should make you understand more fully who he is. As a Christian, you are learning to be like your Heavenly Father, so understanding him better necessarily has effects on the way that you live your life.',
  },
  {
    title: 'John Piper: Will There be a Rapture?',
    url: 'https://www.youtube.com/watch?v=z13RGzCMddc&list=PLAcB0f-21Xj1i23ZE_vDvLNUXVvdSjmod&index=63',
    ctaLabel: 'Watch on YouTube',
    description:
      'The Rapture has captured the public imagination, and profoundly influences the way(s) that certain Christians live. John Piper breaks down the most important “Rapture” passage, and explains what the Bible actually does and doesn’t say.',
  },
  {
    title: 'Oasis Church: How to Read Revelation (Sermon Series)',
    url: 'https://www.youtube.com/watch?v=d4jqOYXM7Mg&list=PL1vofESkhnfg84FgD-AKRL-gjA89k50Zb&index=6',
    ctaLabel: 'Watch Series',
    description:
      'In this series of 10 sermons, the pastors of Oasis Church provide a helpful framework through which to read and understand Revelation. Our understanding of how the world ends influences how we live today, so it is valuable for you to think this through. Both Adam and Ben believe and teach the “Amillenial” view of the end times, which has been the majority viewpoint of reformed people from the time of the Reformation.',
  },
  {
    title: 'Bible Project: Biblical Themes',
    url: 'https://www.youtube.com/@bibleproject/playlists',
    ctaLabel: 'Watch Playlists',
    description:
      'This playlist explores recurring themes like "The Covenants," "Holiness," and "The Image of God" across the whole story of the Bible, helping you see the beautiful unity of the Scriptures. It is one of the easiest and most accessible theology resources in existence today. The Bible Project is generally safe and orthodox, but are known to have certain non-disqualifying weaknesses. Chat with your pastor so that he can equip you to get value from them “with your eyes wide open.”',
  },
  {
    title: 'Why do Our Services Look the Way that they do? (Regulative Principle of Worship)',
    url: 'https://www.youtube.com/watch?v=g31_iP0hXUI',
    ctaLabel: 'Watch on YouTube',
    description:
      'This video explains why reformed churches are less innovative and “seeker friendly” than many other churches. It provides a framework for the theological thinking that influences when, what, and how we worship him in our church services.',
  },
  {
    title: 'Ligonier Ministries: The Baptism Debate',
    description:
      'A helpful debate between biblical Christians who believe in baptism only for those who can verbally articulate and confess the truths of the faith vs. the belief that baptism is for all disciples of Jesus, including the infant children of believers who will be raised from birth as disciples of Christ.',
    extraLinks: [
      {
        label: 'Credobaptist (John MacArthur)',
        url: 'https://www.youtube.com/watch?v=SyzC0T78w20&t=2s',
      },
      {
        label: 'Paedobaptist (R.C. Sproul)',
        url: 'https://www.youtube.com/watch?v=gLRX1WP2wg4&t=80s',
      },
    ],
  },
];

export const newspapers: ResourceItem[] = [
  {
    title: 'Desiring God',
    subtitle: 'desiringgod.org',
    url: 'https://www.desiringgod.org/',
    ctaLabel: 'Visit Website',
    avatarSlug: 'desiring-god',
    description:
      "Founded by John Piper, this site is packed with thousands of free articles, sermons, and podcasts (and every book that John Piper has written available for free). It is entirely focused on helping you find deep, lasting joy in God through all of life's circumstances.",
  },
  {
    title: 'Ligonier Ministries',
    subtitle: 'learn.ligonier.org',
    url: 'https://learn.ligonier.org/',
    ctaLabel: 'Visit Website',
    avatarSlug: 'ligonier-ministries',
    description:
      'This is an absolute goldmine for trustworthy, Reformed theology. It provides accessible articles, video series, and devotionals to help you deeply understand the character and holiness of God.',
  },
  {
    title: 'The Gospel Coalition',
    subtitle: 'thegospelcoalition.org',
    url: 'https://www.thegospelcoalition.org/',
    ctaLabel: 'Visit Website',
    avatarSlug: 'the-gospel-coalition',
    description:
      'A vast network of Reformed churches and pastors that provides excellent articles on how the gospel intersects with everyday life, current events, and modern culture. It is a great place to find biblical perspectives on contemporary issues.',
  },
  {
    title: '9Marks',
    subtitle: '9marks.org',
    url: 'https://www.9marks.org/about/',
    ctaLabel: 'Visit Website',
    avatarSlug: '9marks',
    description:
      'This ministry is dedicated to helping Christians understand what makes a healthy, biblical local church. It is an invaluable resource for learning about why things like church membership, leadership, and discipline matter.',
  },
  {
    title: 'Challies.com',
    subtitle: 'challies.com',
    url: 'https://www.challies.com/',
    ctaLabel: 'Visit Website',
    avatarSlug: 'challies',
    description:
      "Tim Challies' blog. He is a Reformed pastor from Canada who posts excellent daily articles, book reviews, and a daily roundup of (in his opinion) the best Christian links on the internet.",
  },
  {
    title: 'Crossway Articles',
    subtitle: 'crossway.org/articles',
    url: 'https://www.crossway.org/articles/',
    ctaLabel: 'Visit Website',
    avatarSlug: 'crossway',
    description:
      'The publisher of the ESV Bible regularly posts fantastic, thoroughly biblical articles and devotions from trusted Reformed authors.',
  },
];

export const studyTools: ResourceItem[] = [
  {
    title: 'Bible Project (YouTube and Website)',
    url: 'https://bibleproject.com/',
    ctaLabel: 'Open Resource',
    avatarSlug: 'bible-project',
    description:
      'Brilliant, highly visual summaries of every book of the Bible and major biblical themes. It helps you see the overarching narrative of Scripture and how the whole Bible points to Jesus. Again — speak with your pastor about how to use this resource wisely.',
  },
  {
    title: 'BibleHub.com',
    url: 'https://biblehub.com/',
    ctaLabel: 'Open Resource',
    avatarSlug: 'biblehub',
    description:
      'An incredibly helpful, free online tool that lets you compare dozens of different Bible translations, read trusted historical commentaries, and easily look up the original Greek and Hebrew meanings of words as a layperson.',
  },
  {
    title: 'The Reformed Companion App',
    url: 'https://reformedcompanion.com/',
    ctaLabel: 'Open Resource',
    avatarSlug: 'reformed-companion',
    description:
      'A fantastic app that puts historic creeds, confessions, and catechisms (such as the Westminster Standards and the Three Forms of Unity) directly into your pocket. It is an invaluable tool for studying the rich heritage of our faith on the go. If you have never engaged with these historic documents, you are abandoning the treasury of the church to history. The Creeds, Confessions, and Catechisms are the most valuable things handed down to us from the previous generations of Christians, and are generally very accessible and readable.',
  },
  {
    title: 'New City Catechism App',
    url: 'https://newcitycatechism.com/mobile-apps/',
    ctaLabel: 'Open Resource',
    avatarSlug: 'new-city-catechism',
    description:
      'A modern-day resource designed to help children and adults alike learn the core doctrines of the Christian faith through 52 questions and answers. The app includes songs for children, Scripture readings, and short devotionals for every question.',
  },
  {
    title: 'Look at the Book',
    url: 'https://www.youtube.com/results?search_query=Look+at+the+Book',
    ctaLabel: 'Watch on YouTube',
    avatarSlug: 'look-at-the-book',
    description:
      'Many short video series where John Piper puts a Bible passage on the screen and marks it up with a digital pen, showing you exactly how to study the Bible and draw out its profound meaning for yourself. He has gone through many of the books of the New Testament passage by passage.',
  },
  {
    title: 'Ask Pastor John',
    url: 'https://www.desiringgod.org/ask-pastor-john',
    ctaLabel: 'Listen / Read',
    avatarSlug: 'ask-pastor-john',
    description:
      'A daily podcast where John Piper answers tough theological, ethical, and practical questions submitted by everyday Christians. It is a fantastic resource for applying deep theology to real-life situations.',
  },
  {
    title: 'Mike Winger (BibleThinker)',
    url: 'https://www.youtube.com/@MikeWinger',
    ctaLabel: 'Watch on YouTube',
    avatarSlug: 'mike-winger',
    description:
      'An outstanding YouTube resource for learning to "think biblically about everything." He provides incredibly thorough, long-form video teachings that tackle difficult biblical questions, cultural issues, and apologetics.',
  },
  {
    title: 'Paul David Tripp',
    url: 'https://www.youtube.com/results?search_query=Paul+David+Tripp',
    ctaLabel: 'Watch on YouTube',
    avatarSlug: 'paul-david-tripp',
    description:
      'Known for expressing the idea that every person is a “worshipper,” we just choose whether we worship destructive things or the God who is worthy of our worship. His YouTube podcast is highly recommended.',
  },
  {
    title: 'Matthew Everhard',
    url: 'https://www.youtube.com/@MatthewEverhard',
    ctaLabel: 'Watch on YouTube',
    avatarSlug: 'matthew-everhard',
    description:
      'A faithful Reformed pastor whose YouTube channel is a treasure trove for practical theology, Bible study methods, and biblical perspectives on various issues.',
  },
  {
    title: 'GotQuestions.org',
    url: 'https://www.gotquestions.org/',
    ctaLabel: 'Visit Website',
    avatarSlug: 'gotquestions',
    description:
      'Brilliant for quick, orthodox, and thoroughly biblical answers to almost any question about the Bible, theology, or Christian living.',
  },
  {
    title: 'Monergism.com',
    url: 'https://www.monergism.com/',
    ctaLabel: 'Visit Website',
    avatarSlug: 'monergism',
    description:
      'A massive, free directory of Reformed theology resources, articles, and historical documents. It is an absolute treasure trove for deep study.',
  },
  {
    title: 'Stand to Reason (STR.org)',
    url: 'https://www.str.org/',
    ctaLabel: 'Visit Website',
    avatarSlug: 'stand-to-reason',
    description:
      "Greg Koukl's apologetics hub. It provides brilliant articles and podcasts on how to engage in thoughtful, gracious conversations with non-believers.",
  },
  {
    title: '90 Second Seminary',
    url: 'https://www.youtube.com/playlist?list=PL8oIOkAqgPGcDfS3N51TLcqTNTKc7w8L-',
    ctaLabel: 'Watch Playlist',
    avatarSlug: '90-second-seminary',
    description:
      'Designed as micro-theology lessons in Shorts/Reels/TikTok format, they will help you go deeper in your faith without feeling overwhelmed.',
  },
  {
    title: 'Ligonier Q&A Panels (YouTube)',
    url: 'https://www.youtube.com/playlist?list=PL16SEjAfo4x2dyDrALQdHsYfGLyDcgIst',
    ctaLabel: 'Watch Playlist',
    avatarSlug: 'ligonier-qa',
    description:
      'A legendary treasure trove of theological and pastoral wisdom. R.C. Sproul, John MacArthur, and other biblical pastors would sit on panels and answer spontaneous questions from the audience.',
  },
];

export const bibleReliability: ResourceItem[] = [
  {
    title: 'Types of Bibles and Translations by Wes Huff',
    url: 'https://www.youtube.com/watch?v=uaYC47iR8hc',
    ctaLabel: 'Watch on YouTube',
    description:
      'This video acts like a primer for the types of Bibles as well as some of the different translations that exist. It’s aimed at people who “know the landscape” pretty well, but is totally accessible to new believers and will give you a good idea of some of the variety that exists.',
  },
  {
    title: 'Bible Translations, the Bad, the Good, and the Ugly',
    url: 'https://www.youtube.com/watch?v=O9DUWXorbI4',
    ctaLabel: 'Watch on YouTube',
    description:
      'This video is intended to equip a new Christian to walk away feeling confident in their understanding of different Bible translations, which is important because if you are going to read or listen to the Bible, you will be engaging with a translation of the original language.',
  },
  {
    title: 'Can I Trust the Bible Playlist by Wes Huff',
    url: 'https://www.youtube.com/playlist?list=PLNOXJdb0gACFBB43j4YwG9fYGE-YtRzhG',
    ctaLabel: 'Watch Playlist',
    description:
      'This playlist directly deals with the question of whether the foundation for our faith is built on shaky ground. If the Bible is true, then it should change our lives, and if the Bible is unreliable, then the Christian is wasting their life. It will also equip you to engage apologetically with friends or family wondering about the trustworthiness of the Bible.',
  },
];

export const recommendedSermons: SermonRecommendation[] = [
  {
    number: 1,
    title: 'The "Seashells" Sermon (Don’t Waste Your Life)',
    theme: 'gospel',
    url: 'https://www.youtube.com/watch?v=OJuvUGXb4Cg',
    preacher: 'John Piper',
    scripture: {
      reference: 'Galatians 6:14',
      url: 'https://www.biblegateway.com/passage/?search=Galatians+6%3A14&version=ESVUK',
    },
    reason:
      'It provides a necessary corrective to the modern "Western Dream." Piper reframes the purpose of life around the glory of God, helping you to see that a life spent on earthly comfort is a life wasted compared to the joy of living for Christ.',
  },
  {
    number: 2,
    title: 'The Shocking Youth Message (not just for youth)',
    theme: 'holiness',
    url: 'https://www.youtube.com/watch?v=HkPFv7v9CkY',
    preacher: 'Paul Washer',
    scripture: {
      reference: 'Matthew 7:21-23',
      url: 'https://www.biblegateway.com/passage/?search=Matthew+7%3A21-23&version=ESVUK',
    },
    reason:
      'This sermon is an urgent call to examine your own heart. It strips away the comfort of "cultural Christianity" and challenges you to seek a genuine, fruit-bearing relationship with Jesus Christ rather than mere religious profession.',
  },
  {
    number: 3,
    title: 'A Christian Manifesto',
    theme: 'culture',
    url: 'https://www.youtube.com/watch?v=8F8j4Vg5cyg',
    preacher: 'Francis Schaeffer',
    scripture: {
      reference: 'Romans 13:1-7',
      url: 'https://www.biblegateway.com/passage/?search=Romans+13%3A1-7&version=ESVUK',
    },
    reason:
      "Schaeffer masterfully explains the Lordship of Christ over all spheres of life, including law and government. It provides a vital biblical framework for understanding the Christian's relationship to the state and our primary duty to God.",
  },
  {
    number: 4,
    title: 'Brokenness',
    theme: 'holiness',
    url: 'https://www.youtube.com/watch?v=GVow8rSQwiA',
    preacher: 'Voddie Baucham',
    scripture: {
      reference: 'Psalm 51:17',
      url: 'https://www.biblegateway.com/passage/?search=Psalm+51%3A17&version=ESVUK',
    },
    reason:
      'A powerful and humbling look at the necessity of true repentance. Baucham shows that God is not looking for our strength or religious performance, but for a heart that is truly broken and contrite over its sin.',
  },
  {
    number: 5,
    title: 'The Holiness of God: The Trauma of Holiness',
    theme: 'god',
    url: 'https://www.youtube.com/watch?v=vLhykZY3v3U&t=1207s',
    preacher: 'R.C. Sproul',
    scripture: {
      reference: 'Isaiah 6:1-5',
      url: 'https://www.biblegateway.com/passage/?search=Isaiah+6%3A1-5&version=ESVUK',
    },
    reason:
      "Understanding God's holiness is the foundation for understanding everything else. This message helps you grasp the awe-inspiring purity of God, which in turn makes the grace of the gospel even more staggering and beautiful.",
  },
  {
    number: 6,
    title: 'That’s My King! (Do You Know Him?)',
    theme: 'god',
    url: 'https://www.youtube.com/watch?v=yzqTFNfeDnE',
    preacher: 'S.M. Lockridge',
    reason:
      'This is a powerful meditation on the character and majesty of Christ. It is incredibly useful for stirring your affections for the Lord and reminding you of the infinite worth and power of the King we serve. This link is only to a short extract from one of S.M. Lockridge’s sermons, but it is a spectacular extract, and the beautiful African-American accent of Lockridge strongly stirs the heart.',
  },
  {
    number: 7,
    title: 'The Power and Message of the Cross',
    theme: 'gospel',
    url: 'https://www.youtube.com/watch?v=SL8mJQ39zjw',
    preacher: 'Alistair Begg',
    scripture: {
      reference: 'Luke 23:42-43',
      url: 'https://www.biblegateway.com/passage/?search=Luke+23%3A42-43&version=ESVUK',
    },
    reason:
      'This message provides a crystal-clear explanation of the gospel. Begg reminds us that we are saved purely by the finished work of Christ, which is a massive comfort for anyone struggling with feelings of inadequacy.',
  },
  {
    number: 8,
    title: 'The Rope Sermon (Eternity)',
    theme: 'gospel',
    url: 'https://www.youtube.com/watch?v=bfvbH4Ugj7M',
    preacher: 'Francis Chan',
    scripture: {
      reference: 'James 4:14',
      url: 'https://www.biblegateway.com/passage/?search=James+4%3A14&version=ESVUK',
    },
    reason:
      'It helps you gain an eternal perspective. By visually demonstrating the brevity of life compared to eternity, it encourages you to invest your time, energy, and resources into things that have lasting value for the kingdom of God.',
  },
  {
    number: 9,
    title: 'Why You Can Believe the Bible',
    theme: 'culture',
    url: 'https://www.youtube.com/watch?v=G1XJ7DeR5fc',
    preacher: 'Voddie Baucham',
    scripture: {
      reference: '2 Peter 1:16',
      url: 'https://www.biblegateway.com/passage/?search=2+Peter+1%3A16&version=ESVUK',
    },
    reason:
      "It equips you with a logical and historical foundation for your faith. This message will bolster your confidence in the reliability of the Scriptures, helping you to stand firm when the Bible's authority is questioned.",
  },
  {
    number: 10,
    title: 'Hell’s Best Kept Secret',
    theme: 'culture',
    url: 'https://www.youtube.com/watch?v=I5PvF9B4geY',
    preacher: 'Ray Comfort',
    scripture: {
      reference: 'Galatians 3:24',
      url: 'https://www.biblegateway.com/passage/?search=Galatians+3%3A24&version=ESVUK',
    },
    reason:
      'It teaches you how to effectively share the gospel. By showing how the Law acts as a schoolmaster to lead people to Christ, it provides a biblical framework for evangelism that avoids superficial methods.',
  },
  {
    number: 11,
    title: 'Ten Indictments against the Modern Church',
    theme: 'holiness',
    url: 'https://www.youtube.com/watch?v=Oul-9fbp1Ak',
    preacher: 'Paul Washer',
    scripture: {
      reference: '1 Timothy 4:1',
      url: 'https://www.biblegateway.com/passage/?search=1%20Timothy%204%3A1&version=ESVUK',
    },
    reason:
      'This is a vital call for church reform and personal holiness. It helps you to identify where the modern church (and your own heart) might be drifting away from biblical foundations toward man-centred pragmatism.',
  },
  {
    number: 12,
    title: 'God Is For God',
    theme: 'god',
    url: 'https://www.youtube.com/watch?v=9yqQuTT1S40',
    preacher: 'Matt Chandler',
    scripture: {
      reference: 'Romans 3:21-26',
      url: 'https://www.biblegateway.com/passage/?search=Romans+3%3A21-26&version=ESVUK',
    },
    reason:
      'It corrects the common error of making Christianity all about us. Chandler explains that God’s primary goal is His own glory, which actually provides the most secure and joyful foundation for our salvation.',
  },
  {
    number: 13,
    title: 'The Sovereignty of God in Salvation',
    theme: 'god',
    url: 'https://www.youtube.com/watch?v=JuCliDs7uZ8',
    preacher: 'John MacArthur',
    scripture: {
      reference: 'Romans 9:14-24',
      url: 'https://www.biblegateway.com/passage/?search=Romans+9%3A14-24&version=ESVUK',
    },
    reason:
      "It provides a biblically rigorous explanation of God's sovereign choice in election. This message will help you find deep comfort and security in the fact that your salvation is held firmly in God's hands from beginning to end.",
  },
  {
    number: 14,
    title: 'The Prodigal God (The Elder Brother)',
    theme: 'gospel',
    url: 'https://www.youtube.com/watch?v=OasF7lWlX_M',
    preacher: 'Tim Keller',
    scripture: {
      reference: 'Luke 15:11-32',
      url: 'https://www.biblegateway.com/passage/?search=Luke+15%3A11-32&version=ESVUK',
    },
    reason:
      'It exposes the subtle "legalism" that can creep into a believer\'s life. By focusing on the elder brother, Keller helps you see that trying to control God through your good works is just as dangerous as running away through bad ones.',
  },
  {
    number: 15,
    title: 'The Wrath of God',
    theme: 'god',
    url: 'https://www.youtube.com/watch?v=10Tqmajjep8&t=565s',
    preacher: 'Martyn Lloyd-Jones (Audio Recording)',
    scripture: {
      reference: 'Romans 1:18',
      url: 'https://www.biblegateway.com/passage/?search=Romans+1%3A18&version=ESVUK',
    },
    reason:
      "It provides a necessary and sobering reminder of the holiness and justice of God. Understanding God's righteous wrath against sin is essential for truly appreciating the rescue provided for us in the gospel.",
  },
  {
    number: 16,
    title: 'The Immutability of God',
    theme: 'god',
    url: 'https://www.youtube.com/watch?v=urU7cKz6600&t=800s',
    preacher: 'Charles Spurgeon (Recorded Reading)',
    scripture: {
      reference: 'Malachi 3:6',
      url: 'https://www.biblegateway.com/passage/?search=Malachi+3%3A6&version=ESVUK',
    },
    reason:
      'It provides immense stability in an ever-changing world. This classic message on God’s unchanging nature will give you peace and confidence, knowing that the God who saves you is the same yesterday, today, and forever.',
  },
];

export const falseTeacherWarnings: WarningItem[] = [
  {
    title: 'The New Apostolic Reformation (NAR) & Bethel Church (Bill Johnson / Kris Vallotton)',
    description:
      'This movement often prioritises subjective spiritual "experiences," "encounters," and "new revelations" over the clear, finished teaching of the Bible. They often teach a "little gods" theology that elevates man and diminishes the unique glory of Christ.',
  },
  {
    title: 'The Prosperity Gospel (Joel Osteen / Steven Furtick)',
    description:
      'Often called "Moralistic Therapeutic Deism," these teachers treat God as a means to an end rather than the End Himself. They focus on earthly health, wealth, and self-esteem, often ignoring the reality of sin, the necessity of repentance, and the central message of the cross. If a "gospel" does not work for a Christian suffering in a war-torn and famine-stricken country, it is not the true Gospel of Jesus Christ.',
  },
  {
    title: 'Progressive Christianity',
    description:
      'This is not a specific denomination but a theological shift that denies core biblical doctrines. Progressive teachers often reject the substitutionary atonement of Christ, the exclusivity of Jesus for salvation, and the inerrancy and authority of the Scriptures. They also tend to re-fashion God in the image of modern secular culture rather than accepting that he is who he says he is in the Bible.',
  },
  {
    title: 'Word of Faith (Kenneth Copeland / Benny Hinn)',
    description:
      'This movement teaches that faith is a "force" and that our words have the power to create reality. It is a form of fake spiritual "magic" that treats the Sovereign Lord of the universe as a servant to our own desires.',
  },
  {
    title: 'Corrupt and Unreliable Bible Translations',
    description:
      'Not every book with "Bible" on the cover is a faithful translation. Be extremely wary of "translations" that are actually highly biased paraphrases, such as The Passion Translation or The Message. These often insert the personal theology of the author directly into the text, obscuring God\'s actual words. Always prioritise Bible translations which are committed to faithfully translating the original text into the English language (ESV, NIV, NASB, NLT, and CSB are highly recommended and are attempting to accurately and faithfully translate the Bible into English at various levels of reader competency).',
  },
  {
    title: 'The "Christian" Industry and Marketed Personalities',
    description:
      'There are many individuals who brand themselves as Christians primarily as a marketing strategy to sell books, promote podcasts, or increase social media followers. While their content may sound positive, their primary goal is financial gain or personal fame rather than the glory of Christ. Discernment is required to distinguish between a faithful servant of the Gospel and a commercial "influencer" using the cross as a brand. Not everything branded as “Christian” will be genuinely helpful for your faith, and much of it will lead you astray.',
    scriptureLinks: [
      {
        label: '1 Timothy 6:5',
        url: 'https://www.biblegateway.com/passage/?search=1+Timothy+6:5&version=ESVUK',
      },
    ],
  },
  {
    title: 'Politicians',
    description:
      'Christians must be very careful of politicians who claim to be Christians without evidencing a transformed and regenerate life. Our ultimate citizenship is in heaven, and we must never put our primary hope in earthly leaders to bring about "heaven on earth." Even (rare) genuine Christian leaders will fall short and fail us, just as King David did. Trust in the Lord, not in princes. It must also be remembered that even genuine Christians can be mistaken when it comes to tax policy, foreign policy, or other policies.',
    scriptureLinks: [
      {
        label: 'Philippians 3:20',
        url: 'https://www.biblegateway.com/passage/?search=Philippians+3:20&version=ESVUK',
      },
      {
        label: '2 Samuel 11',
        url: 'https://www.biblegateway.com/passage/?search=2+Samuel+11&version=ESVUK',
      },
    ],
  },
  {
    title: 'Roman Catholic and Eastern Orthodox Influencers',
    description:
      'These voices can often be helpful allies on moral, social, and cultural issues because their worldviews are heavily shaped by the Bible. Some individuals within these movements may indeed be regenerate, saved believers despite belonging to churches which deny essential truths of the gospel. However, great caution is required because neither tradition recognises the Bible as sole infallible authority for faith and practice, instead elevating human tradition and church hierarchy to the same level as the Word of God, and they have as a matter of official church position denied the gospel of salvation by grace alone through faith alone through Christ alone (as well as added many other practices and beliefs which are contrary to the clear teaching of the Scriptures).',
    subItems: [
      {
        title: 'The Roman Catholic Church',
        description:
          'Officially denied the Gospel of Faith Alone at the Council of Trent in the 16th century. Trent issued several "anathemas" (basically formal curses claiming that a person is destined for Hell), specifically stating: "If any one saith, that by faith alone the sinner is justified... let him be anathema." Because the Scriptures clearly teach that we are justified by faith apart from works (Romans 3:28), Reformed believers consider this a formal denial of the Gospel, and it is worth noting that according to the official (and unrescinded) decision of the Catholic Church, they proclaim that reformed Christians such as ourselves are “accursed,” meaning that we are destined for Hell.',
      },
      {
        title: 'The Eastern Orthodox Church',
        description:
          'They reject the biblical teaching that we are saved and made right with God by faith alone. Instead, they believe salvation requires a cooperation or "teamwork" between human effort and God\'s grace. Because they make human works a necessary part of being saved, they depart from the Gospel of free grace found in the Bible. Furthermore, at a historic church council called Nicaea 2, they formally declared that anyone who refuses to physically honour religious paintings or statues (such as by bowing to or kissing icons) is anathematized. Because we reject this practice as being unbiblical, their official teaching declares that Protestant believers like ourselves are bound for Hell.',
      },
    ],
  },
];

export const aiGuidelines: AiGuideline[] = [
  {
    number: 1,
    title: 'Set Your Theological Priors',
    description:
      'Most AI models default to "cultural Christianity". To get useful results, you should explicitly define your perspective. Use a prompt like: "I am a Reformed Evangelical Christian committed to the supremacy and truthfulness of the Bible for all of life. Answer my questions accordingly." This forces the AI to draw from trusted theological streams and writings rather than secular or “cultural Christianity” ones (a version of this can often be inputted in the settings as a “constant prompt” so that you don’t need to re-type it every time).',
  },
  {
    number: 2,
    title: 'Skill is not Truth',
    description:
      'AI is designed to be belief-neutral and is often better at arguing than most humans. It can craft a highly persuasive, Scripture-backed argument for a wicked or untrue position if prompted. Never mistake verbal fluency for biblical authority, and always remember that the devil famously twisted Scripture when he tempted both Eve and Jesus.',
  },
  {
    number: 3,
    title: 'Beware the Echo Chamber',
    description:
      'AI is designed to be an obedient assistant. If you ask it to justify a specific position—even a biblically unsound one—it will often comply with sophisticated and persuasive reasoning. Be wary of using it to simply confirm your own biases or "prove" a point you have already decided on. AI can make you prideful and unteachable. Be careful that it is not used by the enemy to “freeze” you into unhelpful or untruthful beliefs.',
  },
  {
    number: 4,
    title: 'Beware of "Strategic Silence"',
    description:
      'Because AI is mostly programmed by secular, sinful, and hyper-modernistic developers, it may omit the central point of a passage or avoid topics that conflict with modern secular values. It is often programmed to view certain biblical truths as harmful to human flourishing, because the programmers themselves are walking in the darkness rather than in the light.',
  },
  {
    number: 5,
    title: 'Exercise Constant Discernment',
    description:
      'Treat AI like a fallible author or preacher. It can be a profitable tool, but you must remain "theologically awake," testing every output against the absolute standard of the Scriptures, and (especially if you are a new believer), against the accumulated biblical wisdom of wise people from your church whom you trust as being mature believers.',
  },
];
