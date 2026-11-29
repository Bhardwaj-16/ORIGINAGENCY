export interface Creator {
  id: number;
  title: string;
  handle: string;
  channel_url: string;
  category: string;
  subscribers: number;
  subscriberLabel: string;
  status: "Accepted" | "Onboarded" | "Exclusive Partner";
  badge: string;
  description: string;
  collabPitches: string[];
  engagementRate: string;
  avgViews: string;
  location: string;
  verified: boolean;
}

export const VERIFIED_CREATORS: Creator[] = [
  {
    id: 202,
    title: "Gayatridas lifestyle🧿",
    handle: "@gayatridas9433",
    channel_url: "https://www.youtube.com/@gayatridas9433",
    category: "Lifestyle & Wellness",
    subscribers: 185000,
    subscriberLabel: "185K+",
    status: "Accepted",
    badge: "Top Tier Talent",
    description: "High-reach aesthetic lifestyle, fitness, daily routines, wellness, and healthy snacking vlogs with an authentic and dedicated family audience.",
    collabPitches: ["Yoga Bar Integration", "Wellness & Healthy Snacking", "Daily Vlog Brand Placements"],
    engagementRate: "6.8%",
    avgViews: "45K - 95K",
    location: "India",
    verified: true,
  },
  {
    id: 12,
    title: "Mohomoddin Khan",
    handle: "@MohomoddinKhan",
    channel_url: "https://www.youtube.com/@MohomoddinKhan",
    category: "Entertainment & Podcast",
    subscribers: 64400,
    subscriberLabel: "64.4K+",
    status: "Accepted",
    badge: "High Retention",
    description: "Conversational podcast creator and entertainer producing comedy podcasts, long-form discussions, and high-retention audio/video clips.",
    collabPitches: ["Studio Microphones & Audio Tech", "Consumer Tech & Apps", "Podcast Segment Sponsorship"],
    engagementRate: "8.2%",
    avgViews: "25K - 60K",
    location: "India",
    verified: true,
  },
  {
    id: 187,
    title: "Geet Singh Vlogs",
    handle: "@geetsinghvlogs",
    channel_url: "https://www.youtube.com/@geetsinghvlogs",
    category: "Travel & Lifestyle",
    subscribers: 6020,
    subscriberLabel: "6.02K",
    status: "Accepted",
    badge: "Direct Contact / Active",
    description: "Travel vlogs, scenic destination exploring, and road trips with hyper-focused travel enthusiast viewership.",
    collabPitches: ["Travel Accessories & Gear", "Destination & Hospitality Brands", "Travel Bags & Action Cams"],
    engagementRate: "9.4%",
    avgViews: "4K - 12K",
    location: "India",
    verified: true,
  },
  {
    id: 59,
    title: "Skinsciencewithmuskan",
    handle: "@Skinsciencewith_muskan",
    channel_url: "https://www.youtube.com/@Skinsciencewith_muskan",
    category: "Skin Care & Beauty",
    subscribers: 3810,
    subscriberLabel: "3.81K",
    status: "Accepted",
    badge: "Ingredient Specialist",
    description: "Science-backed skincare reviews, active ingredient breakdowns, dermat-friendly routines, and clean beauty product tests.",
    collabPitches: ["Clean Beauty & Skincare", "Active Serums & Sunscreens", "Dermatology & Wellness"],
    engagementRate: "11.1%",
    avgViews: "3K - 8K",
    location: "India",
    verified: true,
  },
  {
    id: 102,
    title: "workwithTabish",
    handle: "@workwithtabish",
    channel_url: "https://www.youtube.com/@workwithtabish",
    category: "Finance & Web Tools",
    subscribers: 3490,
    subscriberLabel: "3.49K",
    status: "Accepted",
    badge: "Fast-Paced FinTech",
    description: "Personal finance, website monetization, fintech software, and online earning tool reviews tailored for young entrepreneurs.",
    collabPitches: ["FinTech & Investment Apps", "Productivity & AI Web Tools", "SaaS Platforms"],
    engagementRate: "7.9%",
    avgViews: "2.5K - 6K",
    location: "India",
    verified: true,
  },
];

export const BRAND_CAMPAIGNS = [
  {
    name: "YogaBar",
    category: "Health & Nutrition",
    type: "D2C Clean Nutrition",
    deliverables: "Reels / Shorts & Dedicated Vlog Integrations",
    status: "Active Collaboration Dialogue",
    matchNiche: "Fitness, Wellness & Lifestyle",
    budgetPerCreator: "₹10,000 - ₹35,000+",
  },
  {
    name: "Higgsfield AI",
    category: "Creative Generative AI",
    type: "AI Video Platform",
    deliverables: "Tutorials & Creative Video Showcases",
    status: "Pipeline Partner",
    matchNiche: "AI, Tech & Video Editing",
    budgetPerCreator: "₹35,000 - ₹1,50,000",
  },
  {
    name: "ElevenLabs",
    category: "Audio AI SaaS",
    type: "Voice AI & Dubbing",
    deliverables: "Product Walkthroughs & Multilingual Voice Demos",
    status: "Pipeline Partner",
    matchNiche: "Podcasts, Tech & Entertainment",
    budgetPerCreator: "₹40,000 - ₹1,20,000",
  },
];

export const ORIGIN_ECOSYSTEM = [
  {
    name: "ORIGIN AI",
    tagline: "Autonomous Agentic AI Systems & Multi-Agent AGI",
    description: "Building next-generation agentic models and multi-model collaboration systems that execute complex goals autonomously.",
    url: "https://origin.dino.icu",
    badge: "Flagship AI Lab",
  },
  {
    name: "ORIGIN Mini",
    tagline: "Multi-AI Collaborative Workspace",
    description: "Aggregating multiple state-of-the-art AI chatbots into one frictionless, high-speed workspace.",
    url: "https://origin.dino.icu",
    badge: "Web Platform",
  },
  {
    name: "Origin Agency",
    tagline: "High-Conversion Creator Discovery & Sponsorship Management",
    description: "Bridging Tier-1 brands with verified, high-engagement Indian and global creators across 10 specialized verticals.",
    url: "#",
    badge: "Creator Network (Current)",
  },
];
