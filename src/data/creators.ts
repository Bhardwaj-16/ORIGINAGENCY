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
    role: "Founder & Creator Partnerships",
    badge: "Main Founder",
    accent: "orange",
    bio: "Handles all brand inquiries, creator onboarding, rate card negotiations, and end-to-end campaign coordination.",
    phone: "+91 8588883189",
    email: "dishantsingh11223@gmail.com",
    linkLabel: "",
    linkUrl: "",
  },
  {
    name: "Bhardwaj Prasad Sutara",
    role: "Founder & CEO, ORIGIN AI",
    badge: "Main Founder",
    accent: "blue",
    bio: "Leads ORIGIN AI systems, multi-agent automation, and creator discovery infrastructure.",
    phone: "",
    email: "bhardwaj.14.mit@gmail.com",
    linkLabel: "origin.dino.icu",
    linkUrl: "https://origin.dino.icu",
  },
  {
    name: "Vikas Singh",
    role: "Founder & Legal & Finance Manager",
    badge: "Founder",
    accent: "orange",
    bio: "Oversees commercial creator contracts, legal compliance, brand escrow agreements, and financial management for Origin Agency.",
    phone: "",
    email: "dishantsingh11223@gmail.com",
    linkLabel: "",
    linkUrl: "",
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
      "Building next-generation agentic models and multi-model collaboration systems that execute complex goals autonomously.",
    url: "https://origin.dino.icu",
    badge: "Flagship AI Lab",
  },
  {
    name: "ORIGIN Mini",
    tagline: "Multi-AI Collaborative Workspace",
    description:
      "Aggregating multiple state-of-the-art AI chatbots into one frictionless, high-speed workspace.",
    url: "https://origin.dino.icu",
    badge: "Web Platform",
  },
  {
    name: "Origin Agency",
    tagline: "Creator Discovery & Sponsorship Management",
    description:
      "Bridging brands with verified, high-engagement YouTube and Instagram creators across specialized verticals.",
    url: "#roster",
    badge: "Creator Network",
  },
];
