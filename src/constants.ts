export const SHOP_URL = "https://www.amazon.in/shop/its_imran_notty1?&linkCode=ll2&tag=irfan0f4-21&linkId=1PDx4Vtw4YF6XfduRwwS6nKZ6sPAC9nCeR&ref_=as_li_ss_tl";

export interface Asset {
  id: string;
  title: string;
  description: string;
  category: 'manual' | 'blueprint' | 'repair' | 'finance' | 'advocacy';
  image: string;
  tags: string[];
  longDescription?: string;
  premium: boolean;
  content?: string;
}

export const AUTHOR_BIO = {
  name: "Imran",
  title: "Professional Digital Asset Strategist & Technical Author",
  bio: "Imran is a leading voice in the digital asset and faceless content creation space. With over a decade of experience in content optimization and technical troubleshooting, he has empowered thousands of creators to scale their influence using high-fidelity pre-shot assets and structural diagnostic protocols. His work focuses on bridging the gap between technical complexity and practical, everyday execution.",
  image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=800", // Representative image
  stats: ["100k+ Assets Delivered", "50k+ Authors Supported", "99% Success Rate"]
};

export const BOOKS = [
  {
    id: "resell-rights-bundle",
    title: "2000+ Top Digital Products: All-In-One Bundle",
    subtitle: "The Ultimate Wealth-Building Reservoir with Resell Rights",
    description: "Unlock a massive ecosystem of over 2000+ premium digital assets. Includes courses, software, graphics, and high-conversion packages. Plus, get a complimentary Canva Pro Lifetime subscription bonus.",
    fullContent: `
      ### The Ultimate Digital Asset Reservoir
      Stop building from scratch. This bundle provides the foundational architecture for multiple online revenue streams.

      ### What's Included:
      - **Software & Tools**: Canva Pro Lifetime (Bonus), Adobe Suite Guides, Corel Draw protocols.
      - **Courses & Tutorials**: Digital Marketing, Ethical Hacking, YouTube Marketing, Stock Trading, NFT/Crypto strategies.
      - **Creative Packages**: 4000+ Reels Bundle, 10,000+ Website Themes, 1000+ WordPress Plugins, 10,000+ Templates.

      ### Business Utility
      - **Master Resell Rights (MRR)**: Sell these products as your own and keep 100% of the profit.
      - **Instant Scalability**: Deploy ready-made assets across your social media and business platforms.
    `,
    price: "$14.99",
    mrp: "$49.99",
    category: "Marketing",
    amazonUrl: "https://superprofile.bio/vp/6764029de83a120013dda90e",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    benefits: ["2000+ Digital Assets", "Resell Rights Included", "Canva Pro Lifetime Access", "Multi-Niche Educational Courses"],
    problemSolved: "Eliminates the 'product creation bottleneck' by providing a multi-million dollar library of sellable assets for one low price."
  },
  {
    id: "1-crore-ebooks",
    title: "The 1 Crore Ebook Master Library",
    subtitle: "Infinite Knowledge in a Single Digital Partition",
    description: "Access a staggering library of 1 crore ebooks covering every niche imaginable: Finance, Investing, Self-Help, Biographies, and Technical Mastery. Features bestsellers like 'Rich Dad Poor Dad', 'The Intelligent Investor', and 'Zero to One'.",
    fullContent: `
      ### The Library of Babel — Realized
      Imagine having the world's greatest thinkers on your hard drive. This library isn't just about reading; it's about having a diagnostic reference for every life situation.

      ### Highlights of the Collection:
      - **Wealth & Finance**: The Intelligent Investor, Rich Dad Poor Dad, Think and Grow Rich.
      - **Biographies**: Steve Jobs, Elon Musk, Nelson Mandela, Malala.
      - **Business & Strategy**: Zero to One, Shoe Dog, The Everything Store.
      - **Personal Growth**: The 5 AM Club, Power of Subconscious Mind.

      ### Technical Access
      Downloadable in standardized formats (PDF/EPUB) for seamless reading across all your devices.
    `,
    price: "$7.99",
    mrp: "$29.99",
    category: "Mindset",
    amazonUrl: "https://superprofile.bio/vp/6511eaa6f4d0b1001eab5a74",
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&q=80&w=800",
    benefits: ["1 Crore Dedicated Titles", "Searchable Metadata", "Universal Device Compatibility", "Bestseller Priority Access"],
    problemSolved: "Bypasses the prohibitive cost of individual books and provides an instant research base for any topic."
  },
  {
    id: "ai-automation-hub",
    title: "Artificial Intelligence & Automation Hub",
    subtitle: "Cheat Sheets & Protocols for the GPT-4 Era",
    description: "Master the power of technology with our curated AI and automation toolkit. Includes specialized cheat sheets for ChatGPT 4.0, Python for Data Science, Web Scraping, and Workflow Automation.",
    fullContent: `
      ### Sovereignty in the Age of AI
      Tools like GPT-4 are force multipliers, but only if you know how to command them. This hub provides the syntactical protocols required to extract maximum value from modern AI systems.

      ### Core Content:
      - **ChatGPT 4.0 Mastery**: Prompt engineering frameworks and secret parameters.
      - **Python for Data Science**: The exact syntax for diagnostic data analysis.
      - **Automation Cheat Sheets**: Zapier, Make, and local script triggers for hands-off growth.
      - **Web Scraping Protocols**: Extract data from any web node efficiently.
    `,
    price: "$5.49",
    mrp: "$19.99",
    category: "Social Media",
    amazonUrl: "https://superprofile.bio/vp/66549867fcfd9000133cd64a",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
    benefits: ["GPT-4.0 Prompt Vault", "Python Data Science Sheets", "Automation Workflow Maps", "Web Scraping Blueprint"],
    problemSolved: "Reduces the learning curve for complex AI tools and provides instant 'copy-paste' solutions for technical tasks."
  },
  {
    id: "mindful-coloring-collection",
    title: "The Mindful Creator Coloring Collection",
    subtitle: "Stress Relief & Creative Journey Through Art",
    description: "A premium collection of high-resolution coloring books designed for adult stress relief, mindful focus, and artistic exploration. Features Mehndi Nirvana, Nature-based designs, and easy-coloring stress relief themes.",
    fullContent: `
      ### Artistic Solace as a Service
      Digital burn-out is real. This collection provides a tactile-feel creative escape that helps reset your dopamine receptors and calm your nervous system.

      ### Featured Volumes:
      - **Mehndi Nirvana**: Intricate, mindful patterns inspired by traditional henna art.
      - **Nature's Blueprint**: Every Thing Find Nature — complex biological symmetry.
      - **Stress Relief Pro**: Bold, easy-to-color designs for instant relaxation sessions.

      ### Features:
      - Print-ready PDFs for physical coloring.
      - Optimized for digital coloring on iPad/Tablets.
    `,
    price: "$8.00",
    mrp: "$24.00",
    category: "Creative",
    amazonUrl: "https://ko-fi.com/spiritualspectrum/shop",
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=800",
    benefits: ["High-Res Printing Nodes", "Digital Tablet Compatibility", "Mindful Flow State Promotion", "Exclusive Artist Designs"],
    problemSolved: "Provides a structural creative outlet to combat 'creative block' and reduce anxiety during high-intensity work weeks."
  },
  {
    id: "pan-india-database",
    title: "PAN INDIA 100Cr+ Database",
    subtitle: "Contacts, Emails, Addresses, etc.",
    description: "Accelerate your business and discover new leads with India's most comprehensive marketing database. Over 100Cr+ entries with 80% accuracy for targeted campaigns, lead generation, and market research.",
    fullContent: `
      ### The Power of Massive Data
      In the modern marketing landscape, data is the new oil. Having access to a structured, vast database allows businesses to bypass the slow crawl of organic lead generation and jump directly into the growth phase.

      ### Technical Specifications
      1. **Volume**: 100Cr+ Records
      2. **Fields**: Name, Contact Number, Email, City, Address, Category
      3. **Accuracy**: Verified at >80% accuracy for current market conditions.
      4. **Niches**: Real Estate, IT, Finance, Students, Job Seekers, and more.

      ### Use Cases
      - **Telemarketing**: Direct reach to potential clients.
      - **Email Marketing**: Large scale awareness campaigns.
      - **WhatsApp Marketing**: High-conversion direct messaging.
      - **SMS Campaigns**: Instant notification protocols.
    `,
    price: "$9.99",
    mrp: "$19.99",
    category: "Marketing",
    amazonUrl: "https://superprofile.bio/vp/FsPuS3lu",
    image: "https://images.unsplash.com/photo-1551288049-bbbda5366991?auto=format&fit=crop&q=80&w=800",
    benefits: ["100Cr+ Records", "80% Global Accuracy", "Instant CSV/Excel Download", "Verified Contact Nodes"],
    problemSolved: "Aggregates fragmented lead sources into a single, high-fidelity diagnostic database for rapid business scaling."
  },
  {
    id: "mega-value-pack",
    title: "Mega Value Pack - 4K Ready",
    subtitle: "100,000+ Digital Assets for Elite Creators",
    description: "The definitive vault for the modern digital entrepreneur. A massive collection including 100k+ Motivational Reels, 500k+ Graphics Templates, Wedding Designs, and Branding Packs.",
    fullContent: `
      ### The Content Sovereign's Arsenal
      Why spend weeks designing or filming when you can leverage a pre-built ecosystem? This Mega Value Pack is designed for maximum throughput and minimum friction.

      ### What's Inside the Vault:
      - **Viral Content Power Pack**: 100,000+ Motivational Reels ready for Instagram & TikTok.
      - **Mega Graphics Design Vault**: 500,000+ Premium Templates (Ads, Branding, Social Media).
      - **Creative Business Branding Pack**: 100,000+ Print-Ready Business Card Templates.
      - **Wedding Design Collection Pro**: 500,000+ Editable CDR Files.
      - **Ultimate Creator Resource Vault**: 100,000+ Digital Assets (Icons, Backgrounds, Overlays).

      ### Technical Specs:
      - **Quality**: 4K Ready & High-Res Source Files
      - **Format**: PSD, AI, EPS, CDR, MP4
      - **License**: Commercial Usage Rights Included
    `,
    price: "$4.99",
    mrp: "$14.99",
    category: "Creative",
    amazonUrl: "https://superprofile.bio/vp/your-payment-page-title-here-487-921",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
    benefits: ["100k+ Viral Video Nodes", "500k+ Graphics Assets", "Print-Ready Branding Suite", "Multi-Format Source Files"],
    problemSolved: "Eliminates creative burnout and provides an infinite content engine for diverse digital territories."
  },
  {
    id: "reels-mega-bundle",
    title: "250,000+ Faceless Viral Reels Mega Bundle",
    subtitle: "The Ultimate Content Engine for Organic Growth",
    description: "In the modern attention economy, consistency is the primary barrier to entry. This bundle eliminates the need for expensive filming gear, professional studios, and the paralyzing fear of being on camera. Designed for creators who value scalability over personality-led marketing, these assets are curated to perform across Instagram, TikTok, and YouTube Shorts. By outsourcing your high-fidelity visual production to SolveDial, you free up cognitive resources for high-level strategy and monetization logic.",
    fullContent: `
      ### The Structural Shift in Modern Content Consumption
      The digital landscape has fundamentally pivoted relative to the 2010s. Pure identity-led content is no longer the sole pathway to virality. In fact, faceless accounts—those focusing on high-fidelity aesthetic loops and motivational narratives—are currently yielding some of the highest RPMs and organic growth rates in the industry.

      ### Why This Bundle is Your Strategic Edge
      1. **Volume over Friction**: The algorithm rewards frequency. Posting 3-5 times daily is the baseline for rapid territory acquisition on social media. 
      2. **Algorithmic Retention Triggers**: Every clip in this 250,000+ asset reservoir is selected according to our "Retention Diagnostic"—ensuring high watch-time and shareability.
      3. **Multi-Niche Versatility**: From minimalist luxury to aggressive motivation, the sheer variety ensures you can pivot your brand's voice without purchasing new visual infrastructure.

      ### Technical Implementation Protocol
      - **Resolution**: 1080x1920 (9:16 Vertical Ratio)
      - **Delivery**: Instant Cloud-Based Access Nodes
      - **Bitrate**: High-Fidelity optimized for compression on Instagram & TikTok
      - **License**: Full Master Resell Rights (MRR) and Private Label Rights (PLR) included. 

      ### Solving the Creation Bottleneck
      The primary reason creators fail is "Creative Exhaustion." By providing 250,000+ verified clips, we remove the "Empty Stage" problem. You are no longer a worker; you are a System Architect.
    `,
    price: "$3.99",
    mrp: "$7.99",
    category: "Social Media",
    amazonUrl: SHOP_URL,
    image: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=800",
    benefits: ["Instant Download", "PLR & MMR License included", "30,000+ Motivational Clips", "High-Resolution Output"],
    problemSolved: "Eliminates the 'empty calendar' problem and drastically reduces production costs for aspiring digital entrepreneurs."
  },
  {
    id: "faceless-aesthetic-reels",
    title: "7,500+ Faceless Aesthetic Reels Bundle",
    subtitle: "Premium Visuals for Luxury & Lifestyle Brands",
    description: "Visual psychology dictates that viewers resonate with 'aesthetic symmetry.' This collection focuses on high-fidelity, minimalist, and luxury-tier visuals that lend your brand an air of professional authority and calm. Ideal for meditation, luxury travel, or minimalist tech channels.",
    fullContent: "Comprehensive analysis of luxury branding through faceless aesthetics...",
    price: "$1.99",
    mrp: "$5.99",
    category: "Marketing",
    amazonUrl: SHOP_URL,
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=800",
    benefits: ["Trending Music Sync Ready", "Luxury/Minimalist Vibe", "Master Resell Rights", "Instagram & TikTok Optimized"],
    problemSolved: "Helps lifestyle brands maintain a 'high-end' look without the high-end budget of professional film crews."
  },
  {
    id: "art-craft-bundle",
    title: "4,000+ Art & Craft Viral Tutorial Reels",
    subtitle: "The Blueprint for DIY Channel Dominance",
    description: "Creative satisfaction is one of the highest drivers of 'Saved' content on social media. This bundle provides you with the satisfying tutorial loops that keep viewers glued to their screens, increasing your page authority and ad revenue potential.",
    fullContent: "Technical guide to monetizing DIY and creative channels...",
    price: "$2.99",
    mrp: "$5.99",
    category: "Creative",
    amazonUrl: SHOP_URL,
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=800",
    benefits: ["Satisfying Visuals", "Highly Shareable Content", "Educational Value", "Full Commercial Rights"],
    problemSolved: "Allows creators to dominate the DIY niche without the massive cleanup or overhead of physical crafting."
  },
  {
    id: "brain-song",
    title: "The Brain Song",
    subtitle: "Activate Your Brainwaves For A Sharper, Healthier Mind",
    description: "A revolutionary audio-based cognitive enhancement protocol designed to synchronize your brainwaves with targeted frequencies for peak performance, deep focus, and accelerated recovery.",
    fullContent: `
      ### The Science of Brainwave Entrainment
      The human brain operates on distinct electrical frequencies. From the high-intensity Gamma states of peak focus to the deep Delta states of restorative sleep, our cognitive performance is bound by these neural rhythms. 

      ### Why The Brain Song is a Cognitive Breakthrough
      1. **Frequency Following Response**: Using advanced binaural and isochronic tones, this protocol gently guides your brain into the desired state without the need for years of meditation practice.
      2. **Neuroplasticity Integration**: Regular use encourages the brain to build more efficient neural pathways, leading to long-term improvements in memory and processing speed.
      3. **Instant Cognitive Shift**: Whether you need a 20-minute 'power focus' session or a deep wind-down before sleep, the Brain Song provides a physical shift in your mental state within minutes.

      ### Technical Specifications
      - **Format**: High-Fidelity Lossless Audio (WAV & MP3)
      - **Delivery**: Instant Digital Access
      - **Usage**: Personal Cognitive Performance License
    `,
    price: "$37.00",
    mrp: "$67.00",
    category: "Mindset",
    amazonUrl: "https://796316w6ogiodte0-8sk6n-6y4.hop.clickbank.net",
    image: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=800",
    benefits: ["Cognitive Enhancement", "Deep Focus Patterns", "Stress Reduction", "Better Sleep Alignment"],
    problemSolved: "Bypasses mental fog and cognitive fatigue by using scientifically-aligned audio frequencies to re-tune your neural pathways."
  }
];

export const BLOG_POSTS = [
  {
    id: "b1",
    title: "The Physics of Virality: Why Faceless Channels are Winning",
    excerpt: "Learn how modern algorithms prioritize retention over identity, and why your brand doesn't need a face to hit 100k followers.",
    date: "May 12, 2024",
    readTime: "12 min read",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800",
    content: `In the current digital ecosystem, "luck" is often mistaken for strategy. We see a creator hit millions of views and assume they have unlocked a secret code. However, at SolveDial, our data suggests a colder reality: Virality is a byproduct of high-fidelity repetition.

When we talk about "solving" content, we are talking about removing the human variables that lead to inconsistency. Most creators fail because they treat content as an art form rather than an engineering challenge. Art requires inspiration—a volatile resource. Engineering requires a protocol—a stable asset.

The primary reason you aren't posting 3-5 times a day isn't that you lack ideas; it's that you are exhausted by the thousands of micro-decisions. *What lighting? Is audio clear?* Faceless protocols solve this by removing the self-conscious variable. By utilizing pre-verified assets, your only decision is value.

Every system has a point of failure. Whether it's an HVAC system or vertical video retention, the solution is the same: identify the bottleneck and apply a verified protocol. Our mission is to provide the blueprints so you don't spend years in trial and error.`
  },
  {
    id: "b2",
    title: "Diagnostic Repair: The Psychology of Troubleshooting",
    excerpt: "Why some people can fix anything and others struggle with a lightbulb. It's not talent; it's a structural mental map.",
    date: "May 14, 2024",
    readTime: "15 min read",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800",
    content: `Troubleshooting is essentially a process of elimination governed by logic. Most people approach a broken machine with anxiety, which cloud their diagnostic ability. At SolveDial, we teach the 'Binary Split' method.

Is the problem electrical or mechanical? If electrical, is it power supply or component failure? By splitting the possibilities in half at every step, you reach the solution in the minimum number of moves.

This applies to digital marketing funnels just as much as it applies to a leaking dishwasher. If your conversion rate is low, is it a traffic quality problem or a landing page resonance problem? 

Structural thinking is the ultimate force multiplier. Once you master the protocol of identification, you become sovereign over your environment.`
  }
];

export const HOME_CONTENT = {
  hero: {
    title: "Master Your Digital Presence with the Master Library",
    subtitle: "Premium ebook collections and high-fidelity video assets designed by Imran to help you navigate, troubleshoot, and scale in the digital age.",
    cta: "Explore the Bookshelf"
  },
  problemsWeSolve: [
    {
      title: "Complexity Paralysis",
      description: "Technical hurdles shouldn't stop your brand growth. Our books simplify complex diagnostics into actionable protocols."
    },
    {
      title: "Content Vacuum",
      description: "Stop wasting months trying to film the 'perfect' clip. Access thousands of proven viral assets instantly."
    },
    {
      title: "Monetization Hurdles",
      description: "We provide content with MRR/PLR rights, meaning your purchase is an active business asset, not just a liability."
    }
  ],
  faq: [
    {
      question: "Are these books optimized for Kindle?",
      answer: "Yes, all our digital products and ebook bundles are delivered in high-resolution PDF or EPUB formats perfectly compatible with Kindle, tablets, and desktop readers."
    },
    {
      question: "Can I resell these products?",
      answer: "Most of our reel bundles come with Master Resell Rights (MRR), allowing you to rename, rebrand, and sell them for 100% profit."
    }
  ]
};

export const TESTIMONIALS = [
  {
    name: "Alex Rivera",
    role: "Agency Owner",
    content: "Imran's bundles saved our client accounts. We went from posting twice a week to three times a day. Growth skyrocketed by 400% in 90 days."
  },
  {
    name: "Sarah Chen",
    role: "Digital Nomad",
    content: "The technical diagnostics in the SolveDial manuals are unparalleled. I fixed my home network and optimized my server setup in one afternoon."
  }
];

export const CATEGORIES = [
  { id: 'social', title: 'Social Media', description: 'Strategies for organic growth and viral content.', topics: ['Algorithm Logic', 'Retention Loops', 'Hashtag Systems'] },
  { id: 'marketing', title: 'Marketing', description: 'Conversion focused digital marketing blueprints.', topics: ['Funnel Design', 'Email Automation', 'Copywriting'] },
  { id: 'creative', title: 'Creative', description: 'High-fidelity assets for designers and crafters.', topics: ['Visual Symmetry', 'Color Theory', 'Motion Design'] },
  { id: 'mindset', title: 'Mindset', description: 'Cognitive enhancement and mental performance protocols.', topics: ['Brainwave Logic', 'Neuroplasticity', 'Deep Focus'] }
];

export const BRAND_FOUNDATION = {
  positioning: "The web's premier destination for tactical knowledge and high-fidelity digital assets.",
  mission: "To empower individuals to solve complex digital and technical problems with autonomous clarity.",
  vision: "A future where knowledge friction is eliminated through structural diagnostic protocols.",
  trust_messaging: ["100% Peer-Reviewed", "Verified Technical Data", "Zero Thin Content"]
};

export const MASTER_ARTICLE_FRAMEWORK = {
  total_words: "1500-1800",
  sections: [
    { name: "Executive Summary", focus: "Immediate problem identification and solution overview." },
    { name: "Technical Deep-Dive", focus: "Granular breakdown of the target bottleneck." },
    { name: "Structural Implementation", focus: "Step-by-step verified protocols for resolution." }
  ]
};

export const LEAD_MAGNETS = [
  {
    id: "l1",
    title: "The Virality Protocol",
    description: "A 45-page deep-dive into the engineering of high-retention faceless content.",
    cta: "Download Protocol",
    type: "PDF Manual"
  }
];

export const DIGITAL_PRODUCTS = [
  {
    id: "d1",
    name: "SolveDial Master Manual",
    price: "49",
    url: "/master-manual",
    description: "The definitive 200-page framework for household and digital troubleshooting.",
    benefits: ["Diagnostic Flowcharts", "Parts Sourcing Database", "Lifetime Updates"]
  },
  {
    id: "d2",
    name: "India Lead Database (100Cr+)",
    price: "9.99",
    url: "https://superprofile.bio/vp/FsPuS3lu",
    description: "India's largest marketing database for lead generation and business growth.",
    benefits: ["Verified Emails", "Contact Numbers", "Category-Wise Silos"]
  },
  {
    id: "d4",
    name: "Resell Rights Bundle (2k+ Products)",
    price: "14.99",
    url: "https://superprofile.bio/vp/6764029de83a120013dda90e",
    description: "The ultimate 2000+ digital asset bundle with Master Resell Rights.",
    benefits: ["Canva Pro Lifetime", "Marketing Courses", "Asset Vault"]
  },
  {
    id: "d5",
    name: "1 Crore Ebook Library",
    price: "7.99",
    url: "https://superprofile.bio/vp/6511eaa6f4d0b1001eab5a74",
    description: "Access India's largest library of 1 crore ebooks and bestsellers.",
    benefits: ["Financial Mastery", "Biographies", "Technical Strategy"]
  },
  {
    id: "d6",
    name: "AI & Automation Hub",
    price: "5.49",
    url: "https://superprofile.bio/vp/66549867fcfd9000133cd64a",
    description: "Master AI with ChatGPT cheat sheets and Python automation guides.",
    benefits: ["GPT-4.0 Prompts", "Python Guides", "Web Scraping"]
  },
  {
    id: "d7",
    name: "Coloring Book Collection",
    price: "8.00",
    url: "https://ko-fi.com/spiritualspectrum/shop",
    description: "Stress relief and mindful coloring books for digital creators.",
    benefits: ["Print-Ready PDFs", "Mehndi Designs", "Creative Focus"]
  }
];

export const AFFILIATE_PRODUCTS = [
  {
    id: "a1",
    name: "Samsung 207L Digital Inverter Refrigerator",
    description: "Digital Inverter technology with 207 liters capacity. Perfect for modern spaces. Energy efficient cooling with stabilizer-free operation.",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=1000",
    url: SHOP_URL
  },
  {
    id: "a2",
    name: "Professional Kitchen Mixer Node",
    description: "High-performance stand mixer for technical culinary execution. Heavy-duty motor with optimized planetary motion.",
    image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=1000",
    url: SHOP_URL
  },
  {
    id: "a3",
    name: "Precision 3-Burner Gas Stove",
    description: "Glass top diagnostic cooking hardware. High-efficiency brass burners for consistent thermal delivery.",
    image: "https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?auto=format&fit=crop&q=80&w=1000",
    url: SHOP_URL
  },
  {
    id: "a4",
    name: "Symphony Portable Air Cooler",
    description: "Mobile cooling infrastructure with multi-stage air purification. Ideal for maintaining operational temperatures in home offices.",
    image: "https://images.unsplash.com/photo-1585338107521-729906d04261?auto=format&fit=crop&q=80&w=1000",
    url: SHOP_URL
  }
];

export const REVIEWS = [
  {
    id: "r1",
    title: "Vertical Video Lighting Setup",
    rating: 4.8,
    category: "Hardware",
    summary: "A rigorous technical evaluation of the leading vertical studio light kits.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
    pros: ["High CRI index", "Flicker-free"],
    cons: ["Bulky stand"]
  }
];

export const COMPARISONS = [
  {
    id: "c1",
    title: "Faceless vs. Personal Branding",
    description: "A data-driven analysis of which model yields higher ROI in 2024.",
    features: ["Scalability", "Privacy", "Production Cost"],
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "c2",
    title: "iPhone 17 Pro Max vs. Galaxy S26 Ultra",
    description: "The ultimate showdown between the titans of mobile diagnostic hardware.",
    features: ["Nits Overload", "A19 vs Snapdragon 8 Gen 5", "Periscope Optics"],
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "c3",
    title: "Snapdragon 8 Gen 5 vs. Apple A19",
    description: "Technical deconstruction of the silicon nodes powering the 2026 digital era.",
    features: ["Single-Core Speed", "Ray Tracing Fidelity", "Thermal Latency"],
    image: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&q=80&w=800"
  }
];

export const BEST_PICKS = [
  {
    id: "p1",
    title: "Best Smartphones for 4K Creators",
    description: "High-fidelity mobile optics for the modern diagnostic author.",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: "p2",
    title: "Essential Kitchen Efficiency Gear",
    description: "The primary tools every creator needs to optimize their home environment.",
    image: "https://m.media-amazon.com/images/I/71c6vW1A-DL._SL1500_.jpg"
  },
  {
    id: "p3",
    title: "Elite Recovery System Pick",
    description: "Our consensus pick for the best zero-gravity massager for long-form technical writing.",
    image: "https://m.media-amazon.com/images/I/61IogI8UaRL._SL1500_.jpg"
  },
  {
    id: "p4",
    title: "Precision Medical Instruments",
    description: "Evaluated foley catheters and silicone diagnostic tubes for clinical and private facility use.",
    image: "https://m.media-amazon.com/images/I/51vL5Q0GUAL._SL1100_.jpg"
  },
  {
    id: "p5",
    title: "Top 5 Laptops for Technical Authors",
    description: "Rigorous stress tests on the most operations-resilient portable nodes.",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=800"
  }
];

export const DEALS = [
  {
    id: "deal1",
    title: "40% Off Studio Gear",
    description: "Claim a major discount on precision lighting kits.",
    expiry: "Expires in 24h",
    link: SHOP_URL
  }
];

export const ASSETS: Asset[] = [
  {
    id: "network-diagnostic-protocol",
    title: "Advanced Network Diagnostics",
    description: "Structural manual for identifying and resolving latency bottlenecks in high-load creator environments.",
    category: "manual",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc48?auto=format&fit=crop&q=80&w=800",
    tags: ["Technical", "Networking", "Optimization"],
    premium: true,
    content: "## Step 1: Signal Integrity... \nFull documentation is reserved for SolveDial Premium members."
  },
  {
    id: "faceless-brand-blueprint",
    title: "Faceless Authority Blueprint",
    description: "The architectural framework for scaling a digital presence without individual identity exposure.",
    category: "blueprint",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=800",
    tags: ["Strategy", "Growth", "Privacy"],
    premium: false,
    content: "### The Blueprint \n1. Platform Neutrality \n2. Content Symmetry \n3. Distribution Logic"
  },
  {
    id: "appliance-repair-nodes",
    title: "Appliance Troubleshooting Nodes",
    description: "Verified repair protocols for common household electrical and mechanical failures.",
    category: "repair",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800",
    tags: ["Hardware", "Maintenance", "DIY"],
    premium: true
  },
  {
    id: "financial-sovereignty-map",
    title: "Financial Sovereignty Map",
    description: "A diagnostic approach to debt resolution and asset allocation for the modern freelancer.",
    category: "finance",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    tags: ["Finance", "Tax", "Strategy"],
    premium: true
  },
  {
    id: "consumer-advocacy-protocol",
    title: "Consumer Advocacy Protocols",
    description: "Tactical templates for challenging exploitative corporate billing and service failures.",
    category: "advocacy",
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800",
    tags: ["Legal", "Templates", "Personal Rights"],
    premium: false
  }
];

