export interface HolinessResource {
  title: string;
  author?: string;
  url: string;
  ctaLabel: string;
  description: string;
  imageKey?: string;
  imageKind?: 'book' | 'avatar' | 'logo';
  scripture?: {
    reference: string;
    url: string;
  };
}

export interface MemoryPassage {
  reference: string;
  url: string;
  text: string;
}

export interface AccountabilityTool {
  name: string;
  url: string;
  strength: string;
  logoKey?: string;
}

export interface ActionStep {
  number: number;
  title: string;
  description: string;
}

export const memoryPassages: MemoryPassage[] = [
  {
    reference: 'Psalm 119:9–11',
    url: 'https://www.biblegateway.com/passage/?search=Psalm+119:9-11&version=ESVUK',
    text: 'How can a young man keep his way pure? By guarding it according to your word... I have stored up your word in my heart, that I might not sin against you.',
  },
  {
    reference: 'Job 31:1–12',
    url: 'https://www.biblegateway.com/passage/?search=Job+31:1-12&version=ESVUK',
    text: 'I have made a covenant with my eyes; how then could I gaze at a virgin?',
  },
  {
    reference: 'Matthew 5:8',
    url: 'https://www.biblegateway.com/passage/?search=Matthew+5:8&version=ESVUK',
    text: 'Blessed are the pure in heart, for they shall see God.',
  },
  {
    reference: 'Matthew 5:27–29',
    url: 'https://www.biblegateway.com/passage/?search=Matthew+5:27-29&version=ESVUK',
    text: 'Everyone who looks at a woman with lustful intent has already committed adultery with her in his heart... If your right eye causes you to sin, tear it out...',
  },
  {
    reference: 'Romans 6:12–14',
    url: 'https://www.biblegateway.com/passage/?search=Romans+6:12-14&version=ESVUK',
    text: 'Let not sin therefore reign in your mortal body... For sin will have no dominion over you, since you are not under law but under grace.',
  },
  {
    reference: 'Romans 13:14',
    url: 'https://www.biblegateway.com/passage/?search=Romans+13:14&version=ESVUK',
    text: 'But put on the Lord Jesus Christ, and make no provision for the flesh, to gratify its desires.',
  },
  {
    reference: '1 Corinthians 6:18–20',
    url: 'https://www.biblegateway.com/passage/?search=1+Corinthians+6:18-20&version=ESVUK',
    text: 'Flee from sexual immorality... You are not your own, for you were bought with a price. So glorify God in your body.',
  },
  {
    reference: '1 Corinthians 10:13',
    url: 'https://www.biblegateway.com/passage/?search=1+Corinthians+10:13&version=ESVUK',
    text: 'God is faithful, and he will not let you be tempted beyond your ability, but with the temptation he will also provide the way of escape...',
  },
  {
    reference: '2 Corinthians 10:5',
    url: 'https://www.biblegateway.com/passage/?search=2+Corinthians+10:5&version=ESVUK',
    text: 'We destroy arguments... and take every thought captive to obey Christ.',
  },
  {
    reference: 'Galatians 5:16',
    url: 'https://www.biblegateway.com/passage/?search=Galatians+5:16&version=ESVUK',
    text: 'But I say, walk by the Spirit, and you will not gratify the desires of the flesh.',
  },
  {
    reference: 'Ephesians 5:3–4',
    url: 'https://www.biblegateway.com/passage/?search=Ephesians+5:3-4&version=ESVUK',
    text: 'But sexual immorality and all impurity or covetousness must not even be named among you, as is proper among saints.',
  },
  {
    reference: '1 Thessalonians 4:3–5',
    url: 'https://www.biblegateway.com/passage/?search=1+Thessalonians+4:3-5&version=ESVUK',
    text: 'For this is the will of God, your sanctification: that you abstain from sexual immorality...',
  },
  {
    reference: '2 Timothy 2:22',
    url: 'https://www.biblegateway.com/passage/?search=2+Timothy+2:22&version=ESVUK',
    text: 'So flee youthful passions and pursue righteousness, faith, love, and peace, along with those who call on the Lord from a pure heart.',
  },
  {
    reference: 'Titus 2:11–12',
    url: 'https://www.biblegateway.com/passage/?search=Titus+2:11-12&version=ESVUK',
    text: 'For the grace of God has appeared... training us to renounce ungodliness and worldly passions, and to live self-controlled, upright, and godly lives...',
  },
  {
    reference: '1 Peter 2:11',
    url: 'https://www.biblegateway.com/passage/?search=1+Peter+2:11&version=ESVUK',
    text: 'Beloved, I urge you as sojourners and exiles to abstain from the passions of the flesh, which wage war against your soul.',
  },
  {
    reference: 'Psalm 16:11',
    url: 'https://www.biblegateway.com/passage/?search=Psalm+16:11&version=ESVUK',
    text: 'You make known to me the path of life; in your presence there is fullness of joy; at your right hand are pleasures forevermore.',
  },
  {
    reference: 'Psalm 63:3',
    url: 'https://www.biblegateway.com/passage/?search=Psalm+63:3&version=ESVUK',
    text: 'Because your steadfast love is better than life, my lips will praise you.',
  },
  {
    reference: 'Psalm 73:25–26',
    url: 'https://www.biblegateway.com/passage/?search=Psalm+73:25-26&version=ESVUK',
    text: 'Whom have I in heaven but you? And there is nothing on earth that I desire besides you... God is the strength of my heart and my portion forever.',
  },
  {
    reference: 'Romans 8:18',
    url: 'https://www.biblegateway.com/passage/?search=Romans+8:18&version=ESVUK',
    text: 'For I consider that the sufferings of this present time are not worth comparing with the glory that is to be revealed to us.',
  },
  {
    reference: 'Revelation 21:3–4',
    url: 'https://www.biblegateway.com/passage/?search=Revelation+21:3-4&version=ESVUK',
    text: 'He will wipe away every tear from their eyes, and death shall be no more, neither shall there be mourning, nor crying, nor pain anymore...',
  },
];

export const topBooks: HolinessResource[] = [
  {
    title: 'Passions of the Heart',
    author: 'John Street',
    url: 'https://www.google.com/search?tbm=shop&q=Passions+of+the+Heart+John+Street',
    ctaLabel: 'Find Book',
    imageKey: 'holiness/books/passions-of-the-heart',
    imageKind: 'book',
    description:
      'Unpacks deeply rooted idolatry and the supreme authority of Scripture for true remedy.',
  },
  {
    title: 'Finally Free',
    author: 'Heath Lambert',
    url: 'https://www.google.com/search?tbm=shop&q=Finally+Free+Heath+Lambert',
    ctaLabel: 'Find Book',
    imageKey: 'holiness/books/finally-free',
    imageKind: 'book',
    description:
      'Roots the battle entirely in the grace of Jesus Christ rather than mere behavioural modification.',
  },
  {
    title: 'Sexual Detox',
    author: 'Tim Challies',
    url: 'https://www.google.com/search?tbm=shop&q=Sexual+Detox+Tim+Challies',
    ctaLabel: 'Find Book',
    imageKey: 'holiness/books/sexual-detox',
    imageKind: 'book',
    description:
      'A punchy, highly practical guide on the true nature of the sin and renewing the mind.',
  },
  {
    title: 'Closing the Window',
    author: 'Tim Chester',
    url: 'https://www.google.com/search?tbm=shop&q=Closing+the+Window+Tim+Chester',
    ctaLabel: 'Find Book',
    imageKey: 'holiness/books/closing-the-window',
    imageKind: 'book',
    description:
      "Focuses on identifying and replacing the underlying idols of the heart with God's promises.",
  },
  {
    title: 'Making All Things New',
    author: 'David Powlison',
    url: 'https://www.google.com/search?tbm=shop&q=Making+All+Things+New+David+Powlison',
    ctaLabel: 'Find Book',
    imageKey: 'holiness/books/making-all-things-new',
    imageKind: 'book',
    description:
      "A pastoral reminder of Christ's redemption for the sexually broken.",
  },
];

export const youtubeSermons: HolinessResource[] = [
  {
    title: 'WHY LUST Kills Everyone',
    author: 'Paul Washer',
    url: 'https://www.youtube.com/results?search_query=WHY+LUST+Kills+Everyone+Paul+Washer',
    ctaLabel: 'Watch on YouTube',
    imageKey: 'preachers/paul-washer',
    imageKind: 'avatar',
    description: 'A sobering, unvarnished look at the deadly nature of lust.',
  },
  {
    title: 'How Do I Fight Pornography?',
    author: 'John Piper',
    url: 'https://www.youtube.com/results?search_query=How+Do+I+Fight+Pornography+John+Piper',
    ctaLabel: 'Watch on YouTube',
    imageKey: 'preachers/john-piper',
    imageKind: 'avatar',
    description: 'Outlines the practical "ANTHEM" battle plan for guarding the eyes and heart.',
  },
  {
    title: 'Biblical Advice on Masturbation and Pornography',
    author: 'Mike Winger',
    url: 'https://www.youtube.com/results?search_query=Biblical+Advice+on+Masturbation+and+Pornography+Mike+Winger',
    ctaLabel: 'Watch on YouTube',
    imageKey: 'apologists/mike-winger',
    imageKind: 'avatar',
    description: 'Strips away legalism whilst upholding high scriptural standards.',
  },
  {
    title: 'The Perversion of Love',
    author: 'John MacArthur',
    url: 'https://www.youtube.com/results?search_query=The+Perversion+of+Love+John+MacArthur',
    ctaLabel: 'Watch on YouTube',
    imageKey: 'preachers/john-macarthur',
    imageKind: 'avatar',
    description: "Contrasts God's self-sacrificing love with the counterfeit of pornography.",
  },
  {
    title: 'The Gospel and Sex',
    author: 'Tim Keller',
    url: 'https://www.youtube.com/results?search_query=The+Gospel+and+Sex+Tim+Keller',
    ctaLabel: 'Watch on YouTube',
    imageKey: 'preachers/tim-keller',
    imageKind: 'avatar',
    description: 'Explains how the gospel transforms our understanding of intimacy.',
  },
];

export const topArticles: HolinessResource[] = [
  {
    title: 'Never Harmless, Never Private, Never Safe',
    author: 'John Piper',
    url: 'https://www.desiringgod.org/articles/never-harmless-never-private-never-safe',
    ctaLabel: 'Read Article',
    imageKey: 'tools/desiring-god',
    imageKind: 'logo',
    description: 'Dismantles the lie that pornography is a victimless crime.',
  },
  {
    title: 'Seven Reasons You Should Not Indulge in Pornography',
    author: 'Andy Naselli',
    url: 'https://www.thegospelcoalition.org/article/7-reasons-you-should-not-indulge-in-pornography/',
    ctaLabel: 'Read Article',
    imageKey: 'tools/the-gospel-coalition',
    imageKind: 'logo',
    description: 'Meticulously lists the theological realities of its soul-destroying nature.',
  },
  {
    title: 'The Pornographic Seduction',
    author: 'Albert Mohler',
    url: 'https://albertmohler.com/2012/03/13/the-pornographic-seduction',
    ctaLabel: 'Read Article',
    imageKey: 'holiness/logos/albert-mohler',
    imageKind: 'logo',
    description: 'A cultural critique calling for bold Christian resistance.',
  },
  {
    title: 'Why Do We Give In to Porn?',
    author: 'Garrett Kell',
    url: 'https://www.desiringgod.org/articles/why-do-even-godly-men-fall-to-porn',
    ctaLabel: 'Read Article',
    imageKey: 'tools/desiring-god',
    imageKind: 'logo',
    description: 'Explores the root idols of the heart that drive us back to sin.',
  },
  {
    title: 'This Pornographic Life',
    author: 'Chris Donato',
    url: 'https://tabletalkmagazine.com/article/2012/06/this-pornographic-life/',
    ctaLabel: 'Read Article',
    imageKey: 'tools/ligonier-ministries',
    imageKind: 'logo',
    description:
      'A firm call to repentance, emphasising that isolated struggles require community confession.',
  },
];

export const topSermons: HolinessResource[] = [
  {
    title: 'The Will of God: Your Sanctification',
    author: 'Paul Washer',
    url: 'https://www.youtube.com/results?search_query=The+Will+of+God+Your+Sanctification+Paul+Washer',
    ctaLabel: 'Listen / Watch',
    imageKey: 'preachers/paul-washer',
    imageKind: 'avatar',
    description: 'Preaching from 1 Thessalonians 4, framing purity as primary spiritual growth.',
    scripture: {
      reference: '1 Thessalonians 4',
      url: 'https://www.biblegateway.com/passage/?search=1+Thessalonians+4&version=ESVUK',
    },
  },
  {
    title: 'The Pleasure That Defeats Pornography',
    author: 'John Piper',
    url: 'https://www.desiringgod.org/messages/the-pleasure-that-defeats-pornography',
    ctaLabel: 'Listen / Read',
    imageKey: 'preachers/john-piper',
    imageKind: 'avatar',
    description: 'Breaking deceitful pleasure through the superior pleasure of God.',
  },
  {
    title: 'How to Overcome Hidden Sins',
    author: 'John MacArthur',
    url: 'https://www.gty.org/library/sermons-library/80-410/how-to-overcome-hidden-sins',
    ctaLabel: 'Listen / Read',
    imageKey: 'preachers/john-macarthur',
    imageKind: 'avatar',
    description: 'How secret sins corrode the soul and how to walk in the light.',
  },
  {
    title: 'The Seventh Commandment',
    author: 'R.C. Sproul',
    url: 'https://www.ligonier.org/learn/series/ten-commandments/the-seventh-commandment',
    ctaLabel: 'Listen / Watch',
    imageKey: 'preachers/rc-sproul',
    imageKind: 'avatar',
    description: "Explains Jesus' teaching in Matthew 5:28 and God's demand for purity.",
    scripture: {
      reference: 'Matthew 5:28',
      url: 'https://www.biblegateway.com/passage/?search=Matthew+5:28&version=ESVUK',
    },
  },
  {
    title: 'Lust and the Heart',
    author: 'Tim Keller',
    url: 'https://gospelinlife.com/sermon/lust-and-the-heart/',
    ctaLabel: 'Listen to Sermon',
    imageKey: 'preachers/tim-keller',
    imageKind: 'avatar',
    description:
      'Shows how lust is misdirected worship that must be restructured by the gospel.',
  },
];

export const courses: HolinessResource[] = [
  {
    title: 'Sexual Sanity for Men',
    author: 'David White (CCEF)',
    url: 'https://www.ccef.org/shop/product/sexual-sanity-for-men/',
    ctaLabel: 'View Course',
    imageKey: 'holiness/logos/ccef',
    imageKind: 'logo',
    description:
      'Helps men understand deep heart issues and apply the gospel for lasting transformation.',
  },
  {
    title: 'The Freedom Fight',
    url: 'https://thefreedomfight.org/',
    ctaLabel: 'Visit Programme',
    imageKey: 'holiness/logos/the-freedom-fight',
    imageKind: 'logo',
    description:
      'A holistic approach moving beyond behaviour modification to deal with identity in Christ.',
  },
  {
    title: 'Purity Boot Camp (Setting Captives Free)',
    url: 'https://settingcaptivesfree.com/course/purity-boot-camp',
    ctaLabel: 'View Course',
    imageKey: 'holiness/logos/setting-captives-free',
    imageKind: 'logo',
    description: 'A 60-day gospel-centred daily devotional course.',
  },
  {
    title: 'The Conquer Series',
    url: 'https://conquerseries.com/',
    ctaLabel: 'View Series',
    imageKey: 'holiness/logos/conquer-series',
    imageKind: 'logo',
    description:
      'A cinematic small-group study grounded in biblical principles of repentance and community.',
  },
  {
    title: 'Covenant Eyes “Forty Days of Prayer”',
    url: 'https://www.covenanteyes.com/resources/',
    ctaLabel: 'Open Guide',
    imageKey: 'holiness/logos/covenant-eyes',
    imageKind: 'logo',
    description:
      'A structured guide to building new spiritual habits through the Holy Spirit.',
  },
];

export const classicResources: HolinessResource[] = [
  {
    title: 'Confessions',
    author: 'St. Augustine',
    url: 'https://www.google.com/search?tbm=shop&q=Augustine+Confessions+Oxford+World+Classics',
    ctaLabel: 'Find Book',
    imageKey: 'holiness/books/confessions',
    imageKind: 'book',
    description:
      'A classic autobiography of a man who wrestled with unrestrained lust for years before finding total rest in the beauty of God.',
  },
  {
    title: 'Pure Eyes',
    author: 'Craig Gross',
    url: 'https://www.google.com/search?tbm=shop&q=Pure+Eyes+Craig+Gross',
    ctaLabel: 'Find Book',
    imageKey: 'holiness/books/pure-eyes',
    imageKind: 'book',
    description:
      'Though not strictly "Reformed," it is a direct and helpful primer for men who are just starting out in the battle against sexual slavery.',
  },
  {
    title: 'Wild at Heart',
    author: 'John Eldredge',
    url: 'https://www.google.com/search?tbm=shop&q=Wild+at+Heart+John+Eldredge',
    ctaLabel: 'Find Book',
    imageKey: 'holiness/books/wild-at-heart',
    imageKind: 'book',
    description:
      'Useful for exploring the "father-wound" and the validation men seek in pornography.',
  },
  {
    title: 'The 5-Day Porn Challenge (Fortify)',
    url: 'https://www.joinfortify.com/',
    ctaLabel: 'Visit Fortify',
    imageKey: 'holiness/logos/fortify',
    imageKind: 'logo',
    description:
      'A science-based look at what pornography does to the dopamine receptors in the brain.',
  },
  {
    title: 'The Mortification of Sin',
    author: 'John Owen',
    url: 'https://www.google.com/search?tbm=shop&q=Mortification+of+Sin+John+Owen',
    ctaLabel: 'Find Book',
    imageKey: 'holiness/books/mortification-of-sin',
    imageKind: 'book',
    description: 'The definitive Puritan work on killing sin before it kills you.',
  },
];

export const accountabilityTools: AccountabilityTool[] = [
  {
    name: 'Accountable2You',
    url: 'https://accountable2you.com/',
    logoKey: 'holiness/logos/accountable2you',
    strength:
      'Customisable instant text alerts. Tracks text (URLs and apps), allowing a brother to receive an alert and call you within minutes of a sinful search.',
  },
  {
    name: 'Covenant Eyes',
    url: 'https://www.covenanteyes.com/',
    logoKey: 'holiness/logos/covenant-eyes',
    strength:
      'AI-driven Screen Accountability. Periodically scans and blurs explicit images in reports, protecting the accountability partner from stumbling.',
  },
  {
    name: 'Ever Accountable',
    url: 'https://everaccountable.com/',
    logoKey: 'holiness/logos/ever-accountable',
    strength:
      'Deep in-app monitoring. Excels at reading the screen inside third-party apps like Instagram or YouTube where other blockers often fail.',
  },
];

export const thingsToDoNow: ActionStep[] = [
  {
    number: 1,
    title: 'Switch to a dumb phone for a time',
    description:
      'If you cannot control yourself, then when you are in your right mind and the fever of sinful desire is not on yourself, consider getting a dumb-phone with no screen for a time. This will involve inconvenience, and getting a physical alarm to wake you up, and a physical GPS navigator for your car, etc, but victory in this area is worth much more than the cost or inconvenience.',
  },
  {
    number: 2,
    title: 'Move (or remove) your home computer',
    description:
      'If you cannot control yourself, then when you are in your right mind and the fever of sinful desire is not on yourself, move your computer into the lounge room of your house, or, if you live alone, get rid of your computer until you are able to have one without sinning.',
  },
  {
    number: 3,
    title: 'Remove privacy at work',
    description:
      'If you must use a computer at work but that results in sexual sin, ensure that it is facing the door of your office and that the door is always kept open, and if that is not possible, get a new job.',
  },
  {
    number: 4,
    title: 'Permanently delete tempting accounts & apps',
    description:
      'If you cannot control yourself, then when you are in your right mind and the fever of sinful desire is not on yourself, permanently delete all of your pornography accounts/subscriptions, including OnlyFans and Pornhub and Reddit and Instagram and Facebook and any other site that leads you into sexual sin.',
  },
  {
    number: 5,
    title: 'Replace sensual music with gospel-centred music',
    description:
      'Stop listening to sensual and sexual music that arouses your lust. Intentionally swap it for music that rejoices in the Lord and his goodness towards you.',
  },
];
