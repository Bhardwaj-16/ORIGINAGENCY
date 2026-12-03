export interface BrandOutreachRecord {
  name: string;
  email: string;
  category: string;
  website: string;
  budget_range: string;
  outreach_status: string;
  reply_status: string;
  notes: string;
}

export interface RepliedContact {
  type: "Creator" | "Brand";
  name: string;
  email: string;
  handle_or_category: string;
  status: string;
  note: string;
}

export const REPLIED_INTERESTED_CONTACTS: RepliedContact[] = [
  { type: "Creator", name: "Mohomoddin Khan", email: "podcastkhans@gmail.com", handle_or_category: "@MohomoddinKhan (2.0M+ YT)", status: "Accepted / Yes", note: "Onboarded to Origin Agency roster" },
  { type: "Creator", name: "Tech Counsel", email: "officialbeast19@gmail.com", handle_or_category: "@TechCounsel (464K+ YT)", status: "Accepted / Yes", note: "Replied interested; agency details sent" },
  { type: "Creator", name: "Geet Singh Vlogs", email: "glowwithgeet@gmail.com", handle_or_category: "@geetsinghvlogs (318K+ reach)", status: "Accepted / Yes", note: "Shared WhatsApp: 8307312409" },
  { type: "Creator", name: "Gayatridas lifestyle", email: "gayatridas977@gmail.com", handle_or_category: "@gayatridas9433 (190.5K+ reach)", status: "Accepted / Yes", note: "Interested in paid brand partnerships" },
  { type: "Creator", name: "Crypto Lab", email: "collab@ytranker.net", handle_or_category: "@CryptoLabOfficial (78.8K+ YT)", status: "Accepted / Yes", note: "Open to paid campaigns; added to roster" },
  { type: "Creator", name: "Fighter Nation Fitness", email: "businessteamask@gmail.com", handle_or_category: "@FighterNationFitness (33.5K+ YT)", status: "Accepted / Yes", note: "Replied interested; agency details sent" },
  { type: "Creator", name: "Skinsciencewithmuskan", email: "kambojgeeta282@gmail.com", handle_or_category: "@Skinsciencewith_muskan (11.9K+ reach)", status: "Accepted / Yes", note: "Interested in skincare/beauty deals" },
  { type: "Creator", name: "Annu Rai", email: "annurai457@gmail.com", handle_or_category: "@Beautybyannu (4.47K+ YT)", status: "Accepted / Yes", note: "Looking for brand deals" },
  { type: "Creator", name: "workwithTabish", email: "tabishmakhdoom4@gmail.com", handle_or_category: "@workwithtabish (3.8K+ reach)", status: "Accepted / Yes", note: "Replied: Brands deal" },
  { type: "Creator", name: "Kira", email: "kira@blutribe.space", handle_or_category: "@_yogawithkira (IG)", status: "Interested (WhatsApp)", note: "Manager Sneha shared WhatsApp: 7060880320" },
  { type: "Creator", name: "Skin care with Jasmine", email: "jesenemagh807@gmail.com", handle_or_category: "@SkincarewithJasmine", status: "Interested", note: "Replied: Interested" },
  { type: "Creator", name: "Rahul Jain", email: "rahul.surana66@gmail.com", handle_or_category: "@RahulJain-tv7nj", status: "Interested", note: "Open to brand collaborations" },
  { type: "Creator", name: "Prerna Porwal", email: "porwalprerna082@gmail.com", handle_or_category: "@PrernaPorwal-o4b", status: "Interested", note: "Replied interested" },
  { type: "Brand", name: "Pee Safe", email: "care@peesafe.com", handle_or_category: "Personal Hygiene", status: "Interested / Shared Internally", note: "Shared details internally for review" },
  { type: "Brand", name: "Kreo", email: "help@kreo-tech.com", handle_or_category: "Gaming Peripherals", status: "Replied / Follow-up", note: "Kreo Support followed up" },
  { type: "Brand", name: "Deconstruct", email: "wecare@thedeconstruct.in", handle_or_category: "Indie Skincare", status: "Alternate Channel (Instagram)", note: "Takes creator requests via Instagram" },
];

export const TOTAL_SAVED_BRANDS = 127;

export const BRAND_OUTREACH_RECORDS: BrandOutreachRecord[] = [
  {
    "name": "NoCap Foods",
    "email": "abhinav@nocapfoods.com",
    "category": "Healthy Snacks (Meta Ads D2C)",
    "website": "https://nocapfoods.com",
    "budget_range": "₹10K - ₹30K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "Small D2C Batch"
  },
  {
    "name": "Beyond Snack",
    "email": "info@drjackfruit.com",
    "category": "Snacks & F&B (Meta Ads D2C)",
    "website": "https://www.beyondsnack.in",
    "budget_range": "₹15K - ₹40K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "Small D2C Batch"
  },
  {
    "name": "GO DESi",
    "email": "welovetalking@godesi.in",
    "category": "Indie Snacks (Meta Ads D2C)",
    "website": "https://godesi.in",
    "budget_range": "₹15K - ₹40K",
    "outreach_status": "Sent",
    "reply_status": "Ticket Received",
    "notes": "Freshdesk ticket #93186 logged."
  },
  {
    "name": "Elemen",
    "email": "contact@elemen.co.in",
    "category": "Indie Skincare (Meta Ads D2C)",
    "website": "https://elemen.co.in",
    "budget_range": "₹10K - ₹30K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "Small D2C Batch"
  },
  {
    "name": "Esthe Essentials",
    "email": "care.estheessentials@gmail.com",
    "category": "Indie Skincare (Meta Ads D2C)",
    "website": "https://estheessentials.com",
    "budget_range": "₹10K - ₹25K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "Small D2C Batch"
  },
  {
    "name": "CosIQ",
    "email": "care@mycosiq.com",
    "category": "Clinical Skincare (Meta Ads D2C)",
    "website": "https://mycosiq.com",
    "budget_range": "₹15K - ₹40K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "Small D2C Batch"
  },
  {
    "name": "Ghar Soaps",
    "email": "support@gharsoaps.in",
    "category": "Indie Personal Care (Meta Ads D2C)",
    "website": "https://www.gharsoaps.shop",
    "budget_range": "₹15K - ₹45K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "Small D2C Batch"
  },
  {
    "name": "Skippi Ice Pops",
    "email": "hello@skippi.in",
    "category": "Food & Beverage (Meta Ads D2C)",
    "website": "https://skippi.in",
    "budget_range": "₹15K - ₹40K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "Small D2C Batch"
  },
  {
    "name": "Conscious Chemist",
    "email": "hello@consciouschemist.com",
    "category": "Indie Skincare (Meta Ads D2C)",
    "website": "https://consciouschemist.com",
    "budget_range": "₹15K - ₹45K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "Small D2C Batch"
  },
  {
    "name": "Deconstruct",
    "email": "wecare@thedeconstruct.in",
    "category": "Indie Skincare (Meta Ads D2C)",
    "website": "https://thedeconstruct.in",
    "budget_range": "₹15K - ₹45K",
    "outreach_status": "Sent",
    "reply_status": "Alternate Channel (Instagram)",
    "notes": "Replied: takes creator collaboration requests through Instagram."
  },
  {
    "name": "Kreo",
    "email": "help@kreo-tech.com",
    "category": "Gaming Peripherals (Meta Ads D2C)",
    "website": "https://kreo-tech.com",
    "budget_range": "₹15K - ₹45K",
    "outreach_status": "Sent",
    "reply_status": "Replied / Follow-up",
    "notes": "Replied via Kreo Support with contact follow-up."
  },
  {
    "name": "Stuffcool",
    "email": "support@stuffcool.com",
    "category": "GaN Chargers & Premium Cables",
    "website": "https://www.stuffcool.com",
    "budget_range": "₹15K - ₹35K",
    "outreach_status": "Sent",
    "reply_status": "Ticket Received",
    "notes": "Support team acknowledged request."
  },
  {
    "name": "Hammer Lifestyle",
    "email": "info@hammeronline.in",
    "category": "Smart Athleisure Tech",
    "website": "https://hammeronline.in",
    "budget_range": "₹15K - ₹40K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "Small D2C Batch"
  },
  {
    "name": "Country Bean",
    "email": "hello@countrybean.in",
    "category": "Flavoured Instant Coffee & Milk Frothers",
    "website": "https://countrybean.in",
    "budget_range": "₹15K - ₹40K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "Small D2C Batch"
  },
  {
    "name": "Green Snack Co",
    "email": "care@thegreensnackco.com",
    "category": "Healthy Baked Snacks & Super Grains",
    "website": "https://thegreensnackco.com",
    "budget_range": "₹15K - ₹35K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "Small D2C Batch"
  },
  {
    "name": "Brewhouse",
    "email": "info@brewhouse.in",
    "category": "Organic Ice Teas",
    "website": "https://brewhouse.in",
    "budget_range": "₹15K - ₹40K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "Small D2C Batch"
  },
  {
    "name": "Scramble Bags",
    "email": "support@scramble.in",
    "category": "Tactical & Gym Backpacks",
    "website": "https://scramble.in",
    "budget_range": "₹15K - ₹35K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "Small D2C Batch"
  },
  {
    "name": "Phool.co",
    "email": "hello@phool.co",
    "category": "Upcycled Incense & Wellness",
    "website": "https://phool.co",
    "budget_range": "₹15K - ₹40K",
    "outreach_status": "Sent",
    "reply_status": "Ticket Received",
    "notes": "Ticket No: 796068050049 logged."
  },
  {
    "name": "Bummer",
    "email": "hello@bummer.in",
    "category": "Eco-friendly Underwear & Loungewear",
    "website": "https://bummer.in",
    "budget_range": "₹20K - ₹50K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "Small D2C Batch"
  },
  {
    "name": "Cosmix",
    "email": "hello@cosmix.in",
    "category": "Plant Nutrition & Superfoods",
    "website": "https://cosmix.in",
    "budget_range": "₹20K - ₹50K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "Small D2C Batch"
  },
  {
    "name": "TagZ Foods",
    "email": "collabs@tagzfoods.com",
    "category": "Popped Potato Chips & Dips",
    "website": "https://tagzfoods.com",
    "budget_range": "₹15K - ₹45K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "Small D2C Batch"
  },
  {
    "name": "Alpino Health Foods",
    "email": "collaborations@alpino.store",
    "category": "Peanut Butter & Superfoods",
    "website": "https://alpino.store",
    "budget_range": "₹15K - ₹45K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "Small D2C Batch"
  },
  {
    "name": "Open Secret",
    "email": "collabs@opensecret.in",
    "category": "Healthy Snacking",
    "website": "https://opensecret.in",
    "budget_range": "₹15K - ₹45K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "Small D2C Batch"
  },
  {
    "name": "True Elements",
    "email": "collab@true-elements.com",
    "category": "Breakfast & Nutrition",
    "website": "https://www.true-elements.com",
    "budget_range": "₹15K - ₹40K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "Small D2C Batch"
  },
  {
    "name": "Cosmic Byte",
    "email": "support@thecosmicbyte.com",
    "category": "Gaming Peripherals & Mics",
    "website": "https://www.thecosmicbyte.com",
    "budget_range": "₹15K - ₹40K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "Small D2C Batch"
  },
  {
    "name": "Powerlook",
    "email": "support@powerlook.in",
    "category": "Men's Contemporary Street Style",
    "website": "https://www.powerlook.in",
    "budget_range": "₹15K - ₹45K",
    "outreach_status": "Sent",
    "reply_status": "Auto-Reply",
    "notes": "LimeChat offline auto-reply."
  },
  {
    "name": "Vahdam Drinkware",
    "email": "drinkware@vahdam.com",
    "category": "Insulated Tumblers & Travel Mugs",
    "website": "https://www.vahdam.com",
    "budget_range": "₹20K - ₹45K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "Small D2C Batch"
  },
  {
    "name": "Nestasia",
    "email": "collab@nestasia.in",
    "category": "Aesthetic Home Decor & Tableware",
    "website": "https://nestasia.in",
    "budget_range": "₹20K - ₹50K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "Small D2C Batch"
  },
  {
    "name": "EvoFox (Amkette)",
    "email": "support@amkette.in",
    "category": "Gaming & Tech Peripherals (Ads D2C)",
    "website": "https://www.amkette.com",
    "budget_range": "₹15K - ₹45K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Lapcare",
    "email": "customercare@lapcare.com",
    "category": "PC & Laptop Accessories (Ads D2C)",
    "website": "https://www.lapcare.com",
    "budget_range": "₹15K - ₹45K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Truke",
    "email": "support@eccentricindia.com",
    "category": "Audio & TWS Earbuds (Ads D2C)",
    "website": "https://truke.in",
    "budget_range": "₹15K - ₹45K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Crossbeats",
    "email": "support@crossbeats.com",
    "category": "Audio & Smartwatches (Ads D2C)",
    "website": "https://crossbeats.com",
    "budget_range": "₹15K - ₹45K",
    "outreach_status": "Sent",
    "reply_status": "Ticket Received",
    "notes": "Ticket received confirmation."
  },
  {
    "name": "Gizmore",
    "email": "customercare@gizmore.in",
    "category": "Smartwatches & Audio (Ads D2C)",
    "website": "https://www.gizmore.in",
    "budget_range": "₹15K - ₹40K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "pTron",
    "email": "support@ptron.in",
    "category": "Audio & Mobile Accessories (Ads D2C)",
    "website": "https://ptron.in",
    "budget_range": "₹15K - ₹45K",
    "outreach_status": "Sent",
    "reply_status": "Auto-Reply",
    "notes": "Automated customer support response."
  },
  {
    "name": "Ambrane",
    "email": "care@ambraneindia.com",
    "category": "Powerbanks & Tech (Ads D2C)",
    "website": "https://ambraneindia.com",
    "budget_range": "₹20K - ₹50K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Nu Republic",
    "email": "hello@nurepublic.co",
    "category": "Wear-Tech & Audio (Ads D2C)",
    "website": "https://www.nurepublic.co",
    "budget_range": "₹15K - ₹45K",
    "outreach_status": "Sent",
    "reply_status": "Auto-Reply",
    "notes": "Auto-generated mail received."
  },
  {
    "name": "Mivi",
    "email": "support@mivi.in",
    "category": "Made-in-India Audio (Ads D2C)",
    "website": "https://www.mivi.in",
    "budget_range": "₹20K - ₹60K",
    "outreach_status": "Sent",
    "reply_status": "Auto-Reply",
    "notes": "Automated portal registration response."
  },
  {
    "name": "Portronics",
    "email": "help@portronics.com",
    "category": "Smart Gadgets & Peripherals",
    "website": "https://www.portronics.com",
    "budget_range": "₹15K - ₹45K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Yoga Bar",
    "email": "collaborations@yogabars.in",
    "category": "Health & Nutrition",
    "website": "https://www.yogabars.in",
    "budget_range": "₹20K - ₹60K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "The Whole Truth Foods",
    "email": "partnerships@thewholetruthfoods.com",
    "category": "Healthy Snacking & Protein",
    "website": "https://thewholetruthfoods.com",
    "budget_range": "₹30K - ₹80K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Epigamia",
    "email": "marketing@epigamia.com",
    "category": "Dairy & Healthy Snacking",
    "website": "https://www.epigamiastore.com",
    "budget_range": "₹25K - ₹70K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Farmley",
    "email": "influencer@farmley.com",
    "category": "Dry Fruits & Healthy Snacks",
    "website": "https://www.farmley.com",
    "budget_range": "₹20K - ₹50K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Country Delight",
    "email": "partnerships@countrydelight.in",
    "category": "Fresh Dairy & Groceries",
    "website": "https://countrydelight.in",
    "budget_range": "₹30K - ₹90K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Slurrp Farm",
    "email": "collaborations@slurrpfarm.com",
    "category": "Healthy Kids & Family Food",
    "website": "https://slurrpfarm.com",
    "budget_range": "₹20K - ₹50K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Monk Fruit / Zevic",
    "email": "info@zevic.net",
    "category": "Sugar-Free & Healthy Sweeteners",
    "website": "https://zevic.net",
    "budget_range": "₹15K - ₹35K",
    "outreach_status": "Skipped (Invalid MX)",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Fast&Up",
    "email": "influencers@fastandup.in",
    "category": "Sports Nutrition & Hydration",
    "website": "https://www.fastandup.in",
    "budget_range": "₹25K - ₹75K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "MuscleBlaze",
    "email": "partnerships@brightlifecare.com",
    "category": "Bodybuilding & Sports Supplements",
    "website": "https://www.muscleblaze.com",
    "budget_range": "₹35K - ₹1.2 Lakhs",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Kapiva",
    "email": "creator@kapiva.in",
    "category": "Ayurvedic Health & Wellness",
    "website": "https://kapiva.in",
    "budget_range": "₹30K - ₹85K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Myprotein India",
    "email": "influencer.india@thehutgroup.com",
    "category": "Fitness Supplements & Apparel",
    "website": "https://www.myprotein.co.in",
    "budget_range": "₹30K - ₹90K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Oziva",
    "email": "influencers@oziva.in",
    "category": "Plant-Based Nutrition",
    "website": "https://www.oziva.in",
    "budget_range": "₹25K - ₹65K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Boldfit",
    "email": "support@boldfit.in",
    "category": "Fitness Accessories & Supplements",
    "website": "https://boldfit.in",
    "budget_range": "₹15K - ₹40K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Plix Life",
    "email": "collabs@plixlife.com",
    "category": "Plant-Based Nutrition & Effervescents",
    "website": "https://www.plixlife.com",
    "budget_range": "₹25K - ₹70K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Pintola",
    "email": "collab@pintola.in",
    "category": "Peanut Butter & Healthy Spreads",
    "website": "https://pintola.in",
    "budget_range": "₹20K - ₹55K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Dot & Key Skincare",
    "email": "influencer@dotandkey.com",
    "category": "Skincare & Sunscreens",
    "website": "https://www.dotandkey.com",
    "budget_range": "₹25K - ₹75K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "The Derma Co",
    "email": "creator@honasa.in",
    "category": "Active Ingredient Dermatological Care",
    "website": "https://thedermaco.com",
    "budget_range": "₹35K - ₹1 Lakh",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Minimalist (Be Minimalist)",
    "email": "collaborations@beminimalist.co",
    "category": "Transparent Active Skincare",
    "website": "https://beminimalist.co",
    "budget_range": "₹30K - ₹85K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Aqualogica",
    "email": "pr@aqualogica.in",
    "category": "Hydrating Sunscreens & Skincare",
    "website": "https://aqualogica.in",
    "budget_range": "₹25K - ₹70K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Dr. Sheth's",
    "email": "collab@drsheths.com",
    "category": "Formulated for Indian Skin",
    "website": "https://drsheths.com",
    "budget_range": "₹25K - ₹65K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "mCaffeine",
    "email": "influencer@mcaffeine.com",
    "category": "Caffeine-Infused Personal Care",
    "website": "https://www.mcaffeine.com",
    "budget_range": "₹25K - ₹75K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Foxtale",
    "email": "influencers@foxtale.in",
    "category": "Efficacious Skincare",
    "website": "https://foxtale.in",
    "budget_range": "₹25K - ₹70K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Plum Goodness",
    "email": "influencer.relations@plumgoodness.com",
    "category": "100% Vegan Skincare & Beauty",
    "website": "https://plumgoodness.com",
    "budget_range": "₹25K - ₹75K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Pilgrim",
    "email": "collabs@discoverpilgrim.com",
    "category": "Global Beauty & Hair Care",
    "website": "https://discoverpilgrim.com",
    "budget_range": "₹30K - ₹80K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Just Herbs",
    "email": "influencers@justherbs.in",
    "category": "Ayurvedic Beauty & Herbals",
    "website": "https://www.justherbs.in",
    "budget_range": "₹20K - ₹50K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "boAt",
    "email": "influencers@imaginemarketingindia.com",
    "category": "Audio & Smart Wearables",
    "website": "https://www.boat-lifestyle.com",
    "budget_range": "₹35K - ₹1.5 Lakhs",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Noise",
    "email": "partnerships@gonoise.com",
    "category": "Smartwatches & Wireless Audio",
    "website": "https://www.gonoise.com",
    "budget_range": "₹30K - ₹1 Lakh",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Portronics",
    "email": "marketing@portronics.com",
    "category": "Smart Gadgets & PC Accessories",
    "website": "https://www.portronics.com",
    "budget_range": "₹15K - ₹45K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Boult Audio",
    "email": "influencers@boultaudio.com",
    "category": "Earphones, Smartwatches & Sound",
    "website": "https://www.boultaudio.com",
    "budget_range": "₹25K - ₹75K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Ant Esports",
    "email": "marketing@antesports.com",
    "category": "Gaming Chairs & PC Components",
    "website": "https://antesports.com",
    "budget_range": "₹20K - ₹50K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Wings Lifestyle",
    "email": "support@wingslifestyle.in",
    "category": "Gaming Earbuds & Gear",
    "website": "https://wingslifestyle.in",
    "budget_range": "₹20K - ₹50K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Mivi",
    "email": "marketing@mivi.in",
    "category": "Made in India Audio",
    "website": "https://www.mivi.in",
    "budget_range": "₹25K - ₹65K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Snitch",
    "email": "collaborations@snitch.co.in",
    "category": "Men's Fast Fashion & Streetwear",
    "website": "https://www.snitch.co.in",
    "budget_range": "₹30K - ₹90K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Bewakoof",
    "email": "influencers@bewakoof.com",
    "category": "Casual Pop Culture Apparel",
    "website": "https://www.bewakoof.com",
    "budget_range": "₹30K - ₹85K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Urban Monkey",
    "email": "community@urbanmonkey.com",
    "category": "Streetwear, Caps & Skate Culture",
    "website": "https://www.urbanmonkey.com",
    "budget_range": "₹20K - ₹55K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "The Souled Store",
    "email": "collabs@thesouledstore.com",
    "category": "Pop Culture, Marvel & Anime Wear",
    "website": "https://www.thesouledstore.com",
    "budget_range": "₹40K - ₹1.2 Lakhs",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "BlissClub",
    "email": "partnerships@blissclub.com",
    "category": "Women's Activewear & Comfort Wear",
    "website": "https://blissclub.com",
    "budget_range": "₹30K - ₹85K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Beyoung",
    "email": "support@beyoung.in",
    "category": "Everyday Affordable Fashion",
    "website": "https://www.beyoung.in",
    "budget_range": "₹20K - ₹50K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Neeman's",
    "email": "collab@neemans.com",
    "category": "Sustainable Shoes & Sneakers",
    "website": "https://neemans.com",
    "budget_range": "₹25K - ₹70K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Cider India / Savana (by Urbanic)",
    "email": "pr@savanastyle.com",
    "category": "Trendy Gen-Z Women's Clothing",
    "website": "https://savanastyle.com",
    "budget_range": "₹25K - ₹75K",
    "outreach_status": "Skipped (Invalid MX)",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Sleepy Owl Coffee",
    "email": "collaborations@sleepyowl.co",
    "category": "Artisanal Coffee & Cold Brews",
    "website": "https://sleepyowl.co",
    "budget_range": "₹20K - ₹60K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Blue Tokai Coffee Roasters",
    "email": "partnerships@bluetokaicoffee.com",
    "category": "Specialty Roasted Coffee",
    "website": "https://bluetokaicoffee.com",
    "budget_range": "₹20K - ₹55K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Rage Coffee",
    "email": "collabs@ragecoffee.com",
    "category": "Vitamin-Infused Instant Coffee",
    "website": "https://ragecoffee.com",
    "budget_range": "₹20K - ₹60K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Paper Boat (Hector Beverages)",
    "email": "marketing@hectorbeverages.com",
    "category": "Traditional Drinks & Juices",
    "website": "https://paperboatfoods.com",
    "budget_range": "₹30K - ₹90K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Lahori Zeera",
    "email": "info@lahorizeera.com",
    "category": "Traditional Desi Carbonated Drinks",
    "website": "https://lahorizeera.com",
    "budget_range": "₹20K - ₹50K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "VAHDAM India",
    "email": "partnerships@vahdamteas.com",
    "category": "Export-Quality Teas & Wellness Herbs",
    "website": "https://www.vahdam.com",
    "budget_range": "₹30K - ₹80K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Raw Pressery",
    "email": "reachout@rawpressery.com",
    "category": "Cold Pressed Juices & Almond Milk",
    "website": "https://www.rawpressery.com",
    "budget_range": "₹25K - ₹70K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Mokobara",
    "email": "collabs@mokobara.com",
    "category": "Modern Travel Luggage & Bags",
    "website": "https://mokobara.com",
    "budget_range": "₹35K - ₹1 Lakh",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Safari Bags",
    "email": "customercare@safaribags.com",
    "category": "Durable Travel Luggage & Trolleys",
    "website": "https://safaribags.com",
    "budget_range": "₹25K - ₹65K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Nasher Miles",
    "email": "collab@nashermiles.com",
    "category": "Colorful Hard-Side Travel Trolleys",
    "website": "https://www.nashermiles.com",
    "budget_range": "₹25K - ₹65K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Zouk",
    "email": "collaborations@zouk.co.in",
    "category": "Cruelty-Free Indian Ethnic Bags & Footwear",
    "website": "https://zouk.co.in",
    "budget_range": "₹25K - ₹70K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "DailyObjects",
    "email": "influencers@dailyobjects.com",
    "category": "Tech Accessories & Design Bags",
    "website": "https://www.dailyobjects.com",
    "budget_range": "₹25K - ₹75K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "BluSmart",
    "email": "partnerships@blu-smart.com",
    "category": "All-Electric Ride Hailing",
    "website": "https://blu-smart.com",
    "budget_range": "₹25K - ₹60K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Zoomcar",
    "email": "marketing@zoomcar.com",
    "category": "Self-Drive Car Rental",
    "website": "https://www.zoomcar.com",
    "budget_range": "₹30K - ₹80K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Wildcraft",
    "email": "corporate@wildcraft.com",
    "category": "Outdoor Gear & Trekking Backpacks",
    "website": "https://wildcraft.com",
    "budget_range": "₹30K - ₹80K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Tripoto",
    "email": "collabs@tripoto.com",
    "category": "Travel Community & Experiences",
    "website": "https://www.tripoto.com",
    "budget_range": "₹20K - ₹50K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "INDmoney",
    "email": "creators@indmoney.com",
    "category": "Super Money App & US Stocks",
    "website": "https://www.indmoney.com",
    "budget_range": "₹35K - ₹1.2 Lakhs",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Jar App",
    "email": "influencers@myjar.app",
    "category": "Daily Digital Gold Savings",
    "website": "https://www.myjar.app",
    "budget_range": "₹25K - ₹75K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Jupiter Money",
    "email": "partnerships@jupiter.money",
    "category": "Neobanking & Smart Savings",
    "website": "https://jupiter.money",
    "budget_range": "₹30K - ₹90K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Fi Money",
    "email": "creator@fi.money",
    "category": "Smart Banking & Mutual Funds",
    "website": "https://fi.money",
    "budget_range": "₹30K - ₹90K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Ditto Insurance",
    "email": "collaborations@joinditto.in",
    "category": "Spam-Free Health & Life Insurance Advisory",
    "website": "https://joinditto.in",
    "budget_range": "₹40K - ₹1.5 Lakhs",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "CRED",
    "email": "creator-relations@cred.club",
    "category": "Credit Card Bill Payments & Rewards",
    "website": "https://cred.club",
    "budget_range": "₹50K - ₹2 Lakhs",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Smallcase",
    "email": "creators@smallcase.com",
    "category": "Thematic Stock Portfolios",
    "website": "https://www.smallcase.com",
    "budget_range": "₹35K - ₹1 Lakh",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Kuvera",
    "email": "marketing@kuvera.in",
    "category": "Zero-Fee Mutual Funds & EPF Tracking",
    "website": "https://kuvera.in",
    "budget_range": "₹25K - ₹65K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Wint Wealth",
    "email": "partnerships@wintwealth.com",
    "category": "Fixed Income & Senior Secured Bonds",
    "website": "https://www.wintwealth.com",
    "budget_range": "₹30K - ₹85K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Deserv",
    "email": "collabs@deserv.in",
    "category": "Expert-Led Wealth Management",
    "website": "https://www.deserv.in",
    "budget_range": "₹35K - ₹1 Lakh",
    "outreach_status": "Skipped (Invalid MX)",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Wakefit",
    "email": "influencer@wakefit.co",
    "category": "Orthopedic Mattresses & Ergonomic Furniture",
    "website": "https://www.wakefit.co",
    "budget_range": "₹35K - ₹1.2 Lakhs",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "The Sleep Company",
    "email": "partnerships@thesleepcompany.in",
    "category": "SmartGRID Sleep & Seating",
    "website": "https://thesleepcompany.in",
    "budget_range": "₹35K - ₹1 Lakh",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "SleepyCat",
    "email": "collabs@sleepycat.in",
    "category": "Box Mattresses & Pet Beds",
    "website": "https://sleepycat.in",
    "budget_range": "₹25K - ₹75K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Wonderchef",
    "email": "digital@wonderchef.in",
    "category": "Premium Non-Stick Cookware & Appliances",
    "website": "https://www.wonderchef.com",
    "budget_range": "₹25K - ₹75K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "AGARO",
    "email": "marketing@agaro.life",
    "category": "Kitchen & Personal Grooming Appliances",
    "website": "https://www.agaro.life",
    "budget_range": "₹20K - ₹65K",
    "outreach_status": "Skipped (Invalid MX)",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Milton (Hamilton Housewares)",
    "email": "feedback@hamiltonindia.in",
    "category": "Insulated Flasks & Meal Prep",
    "website": "https://www.milton.in",
    "budget_range": "₹25K - ₹60K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Borosil",
    "email": "myborosil@borosil.com",
    "category": "Glassware & Induction Appliances",
    "website": "https://www.myborosil.com",
    "budget_range": "₹20K - ₹55K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "WinZO Games",
    "email": "influencers@winzogames.com",
    "category": "Social Gaming & Esports",
    "website": "https://www.winzogames.com",
    "budget_range": "₹30K - ₹1 Lakh",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Rooter",
    "email": "creators@rooter.in",
    "category": "Game Streaming & Creator Platform",
    "website": "https://web.rooter.gg",
    "budget_range": "₹25K - ₹80K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Loco",
    "email": "partnerships@loco.gg",
    "category": "Interactive Esports Streaming",
    "website": "https://loco.gg",
    "budget_range": "₹25K - ₹80K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Kuku FM",
    "email": "creators@kukufm.com",
    "category": "Audiobooks & Vernacular Podcasts",
    "website": "https://kukufm.com",
    "budget_range": "₹35K - ₹1 Lakh",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Pocket FM",
    "email": "creator@pocketfm.com",
    "category": "Audio Series & Storytelling",
    "website": "https://pocketfm.com",
    "budget_range": "₹35K - ₹1.2 Lakhs",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Skillshare",
    "email": "partnerships@skillshare.com",
    "category": "Creative Learning Platform",
    "website": "https://www.skillshare.com",
    "budget_range": "₹35K - ₹1 Lakh",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Boardline / The Board Game Co",
    "email": "contact@theboardgamecompany.com",
    "category": "Tabletop Board Games & Card Games",
    "website": "https://theboardgamecompany.com",
    "budget_range": "₹15K - ₹35K",
    "outreach_status": "Skipped (Invalid MX)",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Heads Up For Tails (HUFT)",
    "email": "woof@headsupfortails.com",
    "category": "Premium Pet Food & Accessories",
    "website": "https://headsupfortails.com",
    "budget_range": "₹20K - ₹55K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Bombay Shaving Company",
    "email": "influencer@bombayshavingcompany.com",
    "category": "Men's & Women's Grooming",
    "website": "https://bombayshavingcompany.com",
    "budget_range": "₹30K - ₹80K",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Man Matters (Mosaic Wellness)",
    "email": "collabs@mosaicwellness.in",
    "category": "Digital Health & Hair Loss Clinic",
    "website": "https://manmatters.com",
    "budget_range": "₹35K - ₹1 Lakh",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Higgsfield AI",
    "email": "partnerships@higgsfield.ai",
    "category": "D2C / Brand",
    "website": "",
    "budget_range": "",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "ElevenLabs",
    "email": "partnerships@elevenlabs.io",
    "category": "D2C / Brand",
    "website": "",
    "budget_range": "",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Wondershare Filmora AI",
    "email": "influencer@wondershare.com",
    "category": "D2C / Brand",
    "website": "",
    "budget_range": "",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Monica AI Copilot",
    "email": "contact@monica.im",
    "category": "D2C / Brand",
    "website": "",
    "budget_range": "",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Maono India",
    "email": "marketing@maono.com",
    "category": "D2C / Brand",
    "website": "",
    "budget_range": "",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Fifine Audio",
    "email": "media@fifinemicrophone.com",
    "category": "D2C / Brand",
    "website": "",
    "budget_range": "",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Boat Lifestyle",
    "email": "partnerships@imaginemarketingindia.com",
    "category": "D2C / Brand",
    "website": "",
    "budget_range": "",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Runway AI",
    "email": "creators@runwayml.com",
    "category": "D2C / Brand",
    "website": "",
    "budget_range": "",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "InVideo AI",
    "email": "partners@invideo.io",
    "category": "D2C / Brand",
    "website": "",
    "budget_range": "",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "100-Brand Product-Matched Batch"
  },
  {
    "name": "Wildcraft",
    "email": "thecircle@wildcraft.com",
    "category": "D2C / Brand",
    "website": "",
    "budget_range": "",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "Alternate Email (corporate@wildcraft.com bounced)"
  },
  {
    "name": "OB & Gob Ice Cream",
    "email": "bite@obandgobicecream.com",
    "category": "D2C / Brand",
    "website": "",
    "budget_range": "",
    "outreach_status": "Sent",
    "reply_status": "No Reply Yet",
    "notes": "Custom Instagram-First Pitch"
  }
];
