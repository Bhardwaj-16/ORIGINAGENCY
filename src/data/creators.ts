export interface Creator {
  id: number;
  title: string;
  handle: string;
  channel_url: string;
  instagram_handle: string;
  instagram_url: string;
  category: string;
  youtube_subs: number;
  youtube_label: string;
  instagram_followers: number;
  instagram_label: string;
  total_reach: number;
  total_reach_label: string;
  top_platform: "Instagram" | "YouTube";
  status: "Accepted" | "Onboarded";
  badge: string;
  description: string;
  collabPitches: string[];
  avgViews: string;
}

export const VERIFIED_CREATORS: Creator[] = [
  {
    id: 12,
    title: "Mohomoddin Khan",
    handle: "@MohomoddinKhan",
    channel_url: "https://www.youtube.com/@MohomoddinKhan",
    instagram_handle: "@i.am.mdk",
    instagram_url: "https://www.instagram.com/i.am.mdk/",
    category: "Entertainment & Podcast",
    youtube_subs: 2000000,
    youtube_label: "2.0M",
    instagram_followers: 18000,
    instagram_label: "18K",
    total_reach: 2018000,
    total_reach_label: "2.01M+",
    top_platform: "YouTube",
    status: "Accepted",
    badge: "#1 Top Reach Creator",
    description:
      "Massive roasting, entertainment, and comedy podcast creator with over 2 Million+ YouTube subscribers and high-retention audio/video clips.",
    collabPitches: [
      "Dedicated YouTube Integrations",
      "Podcast Segment Sponsorship",
      "Consumer Tech, Apps & Gaming",
    ],
    avgViews: "150K - 800K+",
  },
  {
    id: 301,
    title: "Tech Counsel",
    handle: "@TechCounsel",
    channel_url: "https://www.youtube.com/@TechCounsel",
    instagram_handle: "",
    instagram_url: "",
    category: "Tech & Gadgets",
    youtube_subs: 464000,
    youtube_label: "464K",
    instagram_followers: 0,
    instagram_label: "—",
    total_reach: 464000,
    total_reach_label: "464K+",
    top_platform: "YouTube",
    status: "Accepted",
    badge: "#1 Tech Reach",
    description:
      "High-authority technology, AI tools, and gadget review creator with 464K+ YouTube subscribers and strong buyer intent.",
    collabPitches: [
      "Dedicated Tech & AI Reviews",
      "SaaS & Software Walkthroughs",
      "Consumer Electronics Launches",
    ],
    avgViews: "35K - 180K+",
  },
  {
    id: 187,
    title: "Geet Singh Vlogs",
    handle: "@geetsinghvlogs",
    channel_url: "https://www.youtube.com/@geetsinghvlogs",
    instagram_handle: "@geetsingh00",
    instagram_url: "https://www.instagram.com/geetsingh00/",
    category: "Travel & Lifestyle",
    youtube_subs: 6020,
    youtube_label: "6.02K",
    instagram_followers: 312000,
    instagram_label: "312K",
    total_reach: 318020,
    total_reach_label: "318K+",
    top_platform: "Instagram",
    status: "Accepted",
    badge: "#1 Instagram Reach",
    description:
      "High-reach travel & lifestyle creator with a massive 312K+ Instagram community alongside active YouTube vlogging.",
    collabPitches: [
      "Instagram Reels & Stories",
      "Travel & Lifestyle Brands",
      "Destination & Gear Campaigns",
    ],
    avgViews: "15K - 80K+",
  },
  {
    id: 202,
    title: "Gayatridas lifestyle",
    handle: "@gayatridas9433",
    channel_url: "https://www.youtube.com/@gayatridas9433",
    instagram_handle: "@gayataridas_pooja",
    instagram_url: "https://www.instagram.com/gayataridas_pooja/",
    category: "Lifestyle & Wellness",
    youtube_subs: 185000,
    youtube_label: "185K",
    instagram_followers: 5458,
    instagram_label: "5.46K",
    total_reach: 190458,
    total_reach_label: "190.5K+",
    top_platform: "YouTube",
    status: "Accepted",
    badge: "Lifestyle Leader",
    description:
      "Established lifestyle, wellness, and daily routine creator with 185K+ loyal YouTube subscribers and strong family audience trust.",
    collabPitches: [
      "Dedicated YouTube Integrations",
      "Wellness & Lifestyle Products",
      "Daily Routine Placements",
    ],
    avgViews: "45K - 95K",
  },
  {
    id: 302,
    title: "Crypto Lab",
    handle: "@CryptoLabOfficial",
    channel_url: "https://www.youtube.com/@CryptoLabOfficial",
    instagram_handle: "",
    instagram_url: "",
    category: "Finance & Web Tools",
    youtube_subs: 78800,
    youtube_label: "78.8K",
    instagram_followers: 0,
    instagram_label: "—",
    total_reach: 78800,
    total_reach_label: "78.8K+",
    top_platform: "YouTube",
    status: "Accepted",
    badge: "Web3 & AI Network",
    description:
      "Finance, crypto, and AI-focused YouTube network with 78.8K+ subscribers delivering dedicated digital product integrations.",
    collabPitches: [
      "Dedicated YouTube Integrations",
      "FinTech, Web3 & AI Platforms",
      "Multi-Channel Video Packages",
    ],
    avgViews: "10K - 45K",
  },
  {
    id: 303,
    title: "Fighter Nation Fitness",
    handle: "@FighterNationFitness",
    channel_url: "https://www.youtube.com/@FighterNationFitness",
    instagram_handle: "",
    instagram_url: "",
    category: "Fitness & Nutrition",
    youtube_subs: 33500,
    youtube_label: "33.5K",
    instagram_followers: 0,
    instagram_label: "—",
    total_reach: 33500,
    total_reach_label: "33.5K+",
    top_platform: "YouTube",
    status: "Accepted",
    badge: "Fitness & Strength",
    description:
      "Dedicated fitness, combat training, and sports nutrition creator with 33.5K+ engaged YouTube subscribers.",
    collabPitches: [
      "Protein & Nutrition Integrations",
      "Fitness Gear & Supplements",
      "Dedicated Workout Reviews",
    ],
    avgViews: "5K - 25K",
  },
  {
    id: 59,
    title: "Skinsciencewithmuskan",
    handle: "@Skinsciencewith_muskan",
    channel_url: "https://www.youtube.com/@Skinsciencewith_muskan",
    instagram_handle: "@skinsciencewith_muskan",
    instagram_url: "https://www.instagram.com/skinsciencewith_muskan/",
    category: "Skin Care & Beauty",
    youtube_subs: 3810,
    youtube_label: "3.81K",
    instagram_followers: 8135,
    instagram_label: "8.14K",
    total_reach: 11945,
    total_reach_label: "11.9K+",
    top_platform: "Instagram",
    status: "Accepted",
    badge: "Ingredient Specialist",
    description:
      "Science-backed skincare reviews, active ingredient breakdowns, and clean beauty product demos led by an 8.1K+ Instagram audience.",
    collabPitches: [
      "Skincare & Clean Beauty Reels",
      "Ingredient Deep-Dives",
      "Product Launch Reviews",
    ],
    avgViews: "3K - 10K",
  },
  {
    id: 217,
    title: "Annu Rai",
    handle: "@Beautybyannu",
    channel_url: "https://www.youtube.com/@Beautybyannu",
    instagram_handle: "@beautybyannu",
    instagram_url: "https://www.youtube.com/@Beautybyannu",
    category: "Skin Care & Beauty",
    youtube_subs: 4470,
    youtube_label: "4.47K",
    instagram_followers: 0,
    instagram_label: "—",
    total_reach: 4470,
    total_reach_label: "4.47K+",
    top_platform: "YouTube",
    status: "Accepted",
    badge: "Beauty & Skincare",
    description:
      "Beauty, skincare, haircare, and makeup creator focused on authentic product reviews and daily beauty routines.",
    collabPitches: [
      "Skincare & Haircare Integrations",
      "Makeup Product Reviews",
      "YouTube Shorts & Demos",
    ],
    avgViews: "500 - 2.5K",
  },
  {
    id: 102,
    title: "workwithTabish",
    handle: "@workwithtabish",
    channel_url: "https://www.youtube.com/@workwithtabish",
    instagram_handle: "@work_with_tabish",
    instagram_url: "https://www.instagram.com/work_with_tabish/",
    category: "Finance & Web Tools",
    youtube_subs: 3490,
    youtube_label: "3.49K",
    instagram_followers: 319,
    instagram_label: "319",
    total_reach: 3809,
    total_reach_label: "3.8K+",
    top_platform: "YouTube",
    status: "Accepted",
    badge: "FinTech & SaaS",
    description:
      "Personal finance, fintech apps, and online productivity tool reviews tailored for young digital-first audiences.",
    collabPitches: [
      "FinTech & Investment Apps",
      "SaaS & AI Web Tools",
      "Dedicated Tutorials",
    ],
    avgViews: "2.5K - 6K",
  },
  {
    id: 136,
    title: "Tech Counsel",
    handle: "@TechCounsel",
    channel_url: "https://www.youtube.com/@TechCounsel",
    instagram_handle: "@techcounsel",
    instagram_url: "https://www.youtube.com/@TechCounsel",
    category: "Tech & Gadgets",
    youtube_subs: 464000,
    youtube_label: "464K",
    instagram_followers: 0,
    instagram_label: "—",
    total_reach: 464000,
    total_reach_label: "464K+",
    top_platform: "YouTube",
    status: "Accepted",
    badge: "Top Tech Creator",
    description:
      "Established tech & gadget review creator with 464K+ YouTube subscribers covering smartphones, audio gear, and consumer electronics.",
    collabPitches: [
      "Dedicated Tech Reviews",
      "Consumer Electronics & Audio",
      "SaaS & AI Tool Demos",
    ],
    avgViews: "25K - 120K+",
  },
  {
    id: 209,
    title: "Fighter Nation Fitness",
    handle: "@FighterNationFitness",
    channel_url: "https://www.youtube.com/@FighterNationFitness",
    instagram_handle: "@fighternationfitness",
    instagram_url: "https://www.youtube.com/@FighterNationFitness",
    category: "Fitness & Nutrition",
    youtube_subs: 33500,
    youtube_label: "33.5K",
    instagram_followers: 0,
    instagram_label: "—",
    total_reach: 33500,
    total_reach_label: "33.5K+",
    top_platform: "YouTube",
    status: "Accepted",
    badge: "Fitness Creator",
    description:
      "Fitness, workout, and clean nutrition creator with 33.5K+ YouTube subscribers focused on strength training and healthy lifestyle.",
    collabPitches: [
      "Fitness & Supplement Integrations",
      "Healthy Food & Protein Brands",
      "YouTube Shorts & Workout Demos",
    ],
    avgViews: "5K - 25K",
  },
  {
    id: 218,
    title: "Vaishnavi",
    handle: "@graceofawe",
    channel_url: "https://www.instagram.com/graceofawe/",
    instagram_handle: "@graceofawe",
    instagram_url: "https://www.instagram.com/graceofawe/",
    category: "Lifestyle & Fashion",
    youtube_subs: 0,
    youtube_label: "—",
    instagram_followers: 2000,
    instagram_label: "2K+",
    total_reach: 2000,
    total_reach_label: "2K+",
    top_platform: "Instagram",
    status: "Accepted",
    badge: "Reels Creator",
    description:
      "Instagram Reels creator focused on lifestyle, fashion, and aesthetic daily content for young urban audiences.",
    collabPitches: [
      "Instagram Reels & Stories",
      "Fashion & Lifestyle Brands",
      "UGC Product Demos",
    ],
    avgViews: "1K - 5K+",
  },
];

export const BRAND_CAMPAIGNS = [
  {
    name: "Higgsfield AI",
    category: "Creative Generative AI",
    type: "AI Video Platform",
    deliverables: "Tutorials & Creative Video Showcases",
    status: "Active Pipeline",
    matchNiche: "AI, Tech & Video Editing",
    budgetPerCreator: "₹35,000 - ₹1,50,000",
  },
  {
    name: "ElevenLabs",
    category: "Audio AI SaaS",
    type: "Voice AI & Dubbing",
    deliverables: "Product Walkthroughs & Multilingual Voice Demos",
    status: "Active Pipeline",
    matchNiche: "Podcasts, Tech & Entertainment",
    budgetPerCreator: "₹40,000 - ₹1,20,000",
  },
  {
    name: "D2C Consumer Brands",
    category: "Lifestyle, Travel & Skincare",
    type: "Creator-Led Product Campaigns",
    deliverables: "Instagram Reels, YouTube Shorts & Dedicated Integrations",
    status: "Open for Briefs",
    matchNiche: "Lifestyle, Travel & Skincare",
    budgetPerCreator: "₹10,000 - ₹50,000+",
  },
];

export const AGENCY_SERVICES = [
  {
    name: "Brand Deals & Creator Collaborations",
    tag: "Main Focus",
    isPrimary: true,
    description:
      "End-to-end influencer & creator sponsorships connecting brands with pre-vetted YouTube and Instagram creators (>2K+ to 312K+ reach).",
  },
  {
    name: "Website Making",
    tag: "Web Development",
    isPrimary: false,
    description:
      "High-speed, conversion-focused websites, landing pages, and business portals built with modern frameworks like Next.js.",
  },
  {
    name: "SaaS Products",
    tag: "Software & AI",
    isPrimary: false,
    description:
      "Custom SaaS web applications, automation tools, and AI-powered platforms engineered from concept to launch.",
  },
  {
    name: "Website SEO",
    tag: "Search Growth",
    isPrimary: false,
    description:
      "Technical SEO, keyword optimization, and search ranking strategies to drive consistent organic traffic.",
  },
  {
    name: "Video Editing",
    tag: "Post-Production",
    isPrimary: false,
    description:
      "High-retention editing for YouTube videos, Instagram Reels, YouTube Shorts, and commercial brand ads.",
  },
  {
    name: "Video Shooting",
    tag: "Production",
    isPrimary: false,
    description:
      "Professional video production and shoots for brand commercials, product showcases, and creator content.",
  },
];

export const TEAM_FOUNDERS = [
  {
    name: "Dishant Singh",
    role: "Co-Founder — ORIGIN AI, InsightX Research & Origin Agency",
    badge: "Main Founder",
    accent: "orange",
    image: "/dishant-singh.jpg",
    bio: "Indian tech entrepreneur, AI & robotics inventor (DishantSingh-Inventor), and Co-Founder of ORIGIN AI, InsightX Research, and Origin Agency. Leads brand partnerships, creator onboarding, and full-stack product delivery.",
    phone: "+91 8588883189",
    email: "dishantsingh11223@gmail.com",
    linkLabel: "Portfolio",
    linkUrl: "https://portfolio-dishant-singh.vercel.app/",
    linkedinUrl: "https://www.linkedin.com/in/dishant-singh-2b8090397/",
    githubUrl: "https://github.com/DishantSingh-Inventor",
    instagramUrl: "https://www.instagram.com/dishugamersssssssz/",
  },
  {
    name: "Bhardwaj Prasad Sutara",
    role: "Co-Founder & CEO — ORIGIN AI & InsightX Research",
    badge: "Main Founder",
    accent: "blue",
    image: "",
    bio: "Co-Founder of ORIGIN AI, InsightX Research, and Origin Agency. Leads agentic AI systems, multi-agent AGI architecture, and core developer infrastructure.",
    phone: "",
    email: "bhardwaj.14.mit@gmail.com",
    linkLabel: "origin.dino.icu",
    linkUrl: "https://origin.dino.icu",
    linkedinUrl: "",
    githubUrl: "",
    instagramUrl: "",
  },
  {
    name: "Vikas Singh",
    role: "Founder — Legal & Finance Manager",
    badge: "Founder",
    accent: "orange",
    image: "",
    bio: "Oversees commercial creator contracts, legal compliance, brand escrow agreements, and financial management for Origin Agency.",
    phone: "",
    email: "vikas8765singh@gmail.com",
    linkLabel: "",
    linkUrl: "",
    linkedinUrl: "",
    githubUrl: "",
    instagramUrl: "",
  },
];

export const DISHANT_PROJECTS = [
  {
    name: "ORIGIN AI",
    role: "Co-Founder (with Bhardwaj Prasad Sutara)",
    category: "Agentic AI & AGI Systems",
    description:
      "Hybrid online-offline agentic AI system and autonomous digital coworker designed to execute complex coding, research, and automation tasks autonomously.",
    url: "https://origin.dino.icu",
  },
  {
    name: "InsightX Research",
    role: "Co-Founder (with Bhardwaj Prasad Sutara)",
    category: "Open Research Platform",
    description:
      "Verified research publishing initiative empowering students, independent scientists, and young builders to publish and share peer-reviewed technical papers.",
    url: "https://origin.dino.icu",
  },
  {
    name: "Origin Agency",
    role: "Co-Founder & Partnerships Lead",
    category: "Creator Economy & Brand Deals",
    description:
      "Creator discovery marketplace and digital production agency connecting pre-vetted YouTube & Instagram creators (2K to 2M+ reach) with brands.",
    url: "/",
  },
  {
    name: "Iron-Man-Helmet",
    role: "Creator & Hardware Inventor",
    category: "Robotics & Embedded Systems",
    description:
      "ESP32-powered wearable Iron Man helmet engineered with a motorized visor, integrated HUD display, camera feed, and programmable lighting.",
    url: "https://github.com/DishantSingh-Inventor/Iron-Man-Helmet",
  },
  {
    name: "AI-Powered WALL-E",
    role: "Creator & Hardware Inventor",
    category: "AI Robotics",
    description:
      "3D-printed AI-powered autonomous WALL-E companion robot built with embedded intelligence and interactive controls.",
    url: "https://github.com/DishantSingh-Inventor/WALL-E",
  },
  {
    name: "BeastDeck & AIEdge",
    role: "Creator & Hardware Architect",
    category: "EdgeAI & Cyberdeck Hardware",
    description:
      "Custom Raspberry Pi multi-display cyberdeck with rotatable screen and touchscreen keyboard alongside a custom EdgeAI hardware development board.",
    url: "https://github.com/DishantSingh-Inventor/BeastDeck",
  },
  {
    name: "Talk-To-Shifu",
    role: "Creator & Full-Stack Developer",
    category: "Conversational AI Web App",
    description:
      "Interactive web-based AI mentorship application deployed on Vercel.",
    url: "https://talk-to-shifu.vercel.app",
  },
];

export const TEAM_MEMBERS = [
  {
    name: "Avika",
    role: "Video Editor",
    specialty: "Reels, Shorts & YouTube Edits",
    bio: "Crafts high-retention short-form and long-form video edits tailored for creator integrations and brand campaigns.",
  },
  {
    name: "Adarsh Gussain",
    role: "Video Editor",
    specialty: "Post-Production & Pacing",
    bio: "Handles commercial video cuts, motion pacing, and polished deliverables for creators and brand partners.",
  },
  {
    name: "Atul Kumar Mishra",
    role: "Digital Marketer & SEO Specialist",
    specialty: "Website SEO & Growth Marketing",
    bio: "Drives website SEO, search rankings, organic traffic acquisition, and digital marketing performance for clients.",
  },
];

export const ORIGIN_ECOSYSTEM = [
  {
    name: "ORIGIN AI",
    tagline: "Autonomous Agentic AI Systems & Multi-Agent AGI",
    description:
      "Co-founded by Bhardwaj Prasad Sutara & Dishant Singh — building proactive agentic models and multi-model AI collaboration systems.",
    url: "https://origin.dino.icu",
    badge: "Flagship AI Lab",
  },
  {
    name: "InsightX Research",
    tagline: "Team-Verified Scientific & Technical Publishing",
    description:
      "Research publishing venture co-founded by Bhardwaj Prasad Sutara & Dishant Singh enabling open scientific and AI research publication.",
    url: "https://origin.dino.icu",
    badge: "Research Initiative",
  },
  {
    name: "ORIGIN Mini & Origin Agency",
    tagline: "Multi-AI Workspace & Creator Economy Platform",
    description:
      "Combining ORIGIN Mini's multi-AI productivity suite with Origin Agency's verified YouTube & Instagram creator network.",
    url: "#roster",
    badge: "Ecosystem Products",
  },
];
