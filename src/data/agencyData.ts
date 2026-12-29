import { NavItem, StatItem, Skill, Service, PortfolioProject, CaseStudyResult, Testimonial } from '../types';

export const agencyInfo = {
  name: "Noman IT Park",
  brandName: "Noman IT Park",
  role: "Digital Marketing & YouTube Growth Agency",
  tagline: "Your Growth Partner in Digital Marketing",
  heroDescription: "Noman IT Park is a digital marketing agency helping creators and businesses grow with YouTube SEO, channel growth, Google Ads, Meta Ads, and data-driven brand marketing.",
  aboutDescription: "We are a results-focused digital marketing agency specializing in YouTube SEO, channel growth, social media marketing, paid advertising, and online brand growth. Our team plans, executes, and optimizes every campaign around measurable business goals.",
  experienceYears: "3+",
  email: "smnomanitpark@gmail.com",
  phone: "+880 1303-474946",
  whatsapp: "https://wa.me/8801303474946",
  location: "Bangladesh (Serving Global Clients)",
  availability: "Accepting New Clients",
  socials: {
    facebook: "https://www.facebook.com/",
    linkedin: "https://www.linkedin.com/",
    instagram: "https://www.instagram.com/",
    youtube: "https://www.youtube.com/",
    whatsapp: "https://wa.me/8801303474946",
  }
};

// Team member names will be updated here as they are confirmed.
export const teamMembers = [
  { name: "Asraful Islam", role: "Agency Team Member", image: "/images/noman-it-park-leader.jpg" },
  { name: "bdmahfijur", role: "Agency Team Member", image: "/images/noman-it-park-team-4.jpg" },
  { name: "dmnowon", role: "Agency Team Member", image: "/images/noman-it-park-team-2.jpg" },
  { name: "bdarafat", role: "Agency Team Member", image: "/images/noman-it-park-team-3.jpg" },
];

export const navItems: NavItem[] = [
  { name: "Home", href: "#home" },
  { name: "About Us", href: "#about" },
  { name: "Team", href: "#team" },
  { name: "Services", href: "#services" },
  { name: "Our Work", href: "#portfolio" },
  { name: "Results", href: "#results" },
  { name: "Reviews", href: "#testimonials" },
  { name: "Contact Us", href: "#contact" },
];

export const statisticsData: StatItem[] = [
  {
    id: "exp",
    value: 3,
    suffix: "+",
    label: "Years of Experience",
    sublabel: "Agency Growth Team",
    iconName: "Clock"
  },
  {
    id: "clients",
    value: 250,
    suffix: "+",
    label: "Happy Clients",
    sublabel: "Across 20+ Countries",
    iconName: "Users"
  },
  {
    id: "video-seo",
    value: 1000,
    suffix: "+",
    label: "Videos SEO",
    sublabel: "Ranked on #1 Page",
    iconName: "Search"
  },
  {
    id: "promotions",
    value: 1500,
    suffix: "+",
    label: "Video Promotions",
    sublabel: "High Retention Traffic",
    iconName: "TrendingUp"
  },
  {
    id: "projects",
    value: 2500,
    suffix: "+",
    label: "Projects Delivered",
    sublabel: "100% On-Time Delivery",
    iconName: "CheckCircle2"
  }
];

export const skillsData: Skill[] = [
  { name: "YouTube SEO", percentage: 98, category: "SEO", description: "Vidiq, TubeBuddy, high-volume keyword ranking" },
  { name: "SEO", percentage: 95, category: "SEO", description: "Technical on-page, off-page & semantic ranking" },
  { name: "Google Ads", percentage: 92, category: "Ads", description: "Search, Display, Video Discovery & Performance Max" },
  { name: "Meta Ads", percentage: 90, category: "Ads", description: "Targeted Facebook & Instagram conversion campaigns" },
  { name: "Social Media Marketing", percentage: 94, category: "Social", description: "Brand positioning, content calendar & audience growth" },
  { name: "YouTube Promotion", percentage: 96, category: "Growth", description: "Targeted ad funnels & viral organic distribution" },
];

export const servicesData: Service[] = [
  {
    id: "youtube-seo",
    number: "01",
    title: "YouTube SEO",
    shortDescription: "Optimize titles, descriptions, keywords, tags, thumbnails and metadata to improve search visibility and organic reach.",
    fullDescription: "Deep algorithmic keyword research and competitor gap analysis to rank your videos on YouTube and Google Search. Includes click-worthy metadata crafting and Vidiq/TubeBuddy SEO score optimization.",
    iconName: "Youtube",
    benefits: [
      "Top YouTube Search Rankings",
      "Higher Organic Click-Through Rate (CTR)",
      "High Vidiq & TubeBuddy Scores (90-100/100)",
      "Long-term Evergreen Views"
    ],
    tags: ["Keywords", "Metadata", "Tags", "Vidiq", "Thumbnails"],
    deliverables: ["Comprehensive Keyword Audit", "Title & Description Optimization", "High-Volume Tag Placement", "Thumbnail Strategy Guidelines"]
  },
  {
    id: "youtube-channel-growth",
    number: "02",
    title: "YouTube Channel Growth",
    shortDescription: "Complete channel optimization and growth strategy designed to increase views, subscribers and engagement.",
    fullDescription: "End-to-end channel restructuring, playlist optimization, branding revamp, audience retention strategy, and community tab engagement to build an active subscriber community.",
    iconName: "TrendingUp",
    benefits: [
      "Rapid Subscriber Scaling",
      "Increased Average Watch Duration",
      "Higher Suggested Video Impressions",
      "Audience Retention Strategy"
    ],
    tags: ["Channel Audit", "Watch Time", "Retention", "Branding"],
    deliverables: ["Full Channel Architecture Audit", "Suggested Video Funnels", "Custom End Screen & Cards Setup", "Weekly Growth Roadmap"]
  },
  {
    id: "youtube-video-promotion",
    number: "03",
    title: "YouTube Video Promotion",
    shortDescription: "Targeted promotional campaigns to increase video visibility and attract relevant audiences.",
    fullDescription: "Laser-focused Google Video Ad campaigns targeting your niche audience worldwide or in high-CPM countries to drive genuine view retention and subscribers.",
    iconName: "Flame",
    benefits: [
      "100% Genuine & Niche Targeted Views",
      "High Audience Retention & Watch Time",
      "Safe Google Ad Compliant Methods",
      "Global or Geo-Targeted Traffic"
    ],
    tags: ["Google Ads", "Discovery Ads", "In-Feed Ads", "Engagement"],
    deliverables: ["Audience Persona Modeling", "Low-CPV Ad Setup", "Custom Placement Targeting", "Real-Time ROI Analytics"]
  },
  {
    id: "google-ads",
    number: "04",
    title: "Google Ads",
    shortDescription: "Professional Google Ads campaign setup, optimization and performance tracking.",
    fullDescription: "High-ROI PPC campaigns across Search, Display, Performance Max, and YouTube Ads to generate qualified leads, high-intent traffic, and scalable sales for your business.",
    iconName: "Target",
    benefits: [
      "High Return on Ad Spend (ROAS)",
      "Negative Keyword Filtering",
      "Conversion Tracking & Pixel Setup",
      "Budget & Bid Optimization"
    ],
    tags: ["PPC", "Search Ads", "P-Max", "Conversion Rate"],
    deliverables: ["Full Funnel Campaign Architecture", "A/B Copywriting Testing", "Negative Keyword Exclusions", "Weekly Performance Reporting"]
  },
  {
    id: "youtube-monetization",
    number: "05",
    title: "YouTube Monetization",
    shortDescription: "Help channels prepare for monetization and improve their overall channel performance.",
    fullDescription: "Strategically reaching the 4,000 public watch hours and 1,000 subscribers YouTube Partner Program criteria safely and sustainably through legitimate organic distribution and targeted promotions.",
    iconName: "DollarSign",
    benefits: [
      "Reach 4,000 Watch Hours Safely",
      "Fast 1,000+ Real Subscribers",
      "AdSense & Partner Program Preparation",
      "Re-application & Policy Compliance Fixes"
    ],
    tags: ["Watch Hours", "4000 Hours", "YPP", "AdSense"],
    deliverables: ["Watch Time Acceleration Plan", "Content Length Optimization", "Copyright & Reused Content Audit", "Direct Application Support"]
  },
  {
    id: "social-media-marketing",
    number: "06",
    title: "Social Media Marketing",
    shortDescription: "Strategic social media management and promotion for creators and businesses.",
    fullDescription: "Full-funnel social media growth covering Facebook, Instagram, TikTok, and LinkedIn to build loyal brand communities, boost engagement, and convert followers into paying clients.",
    iconName: "Share2",
    benefits: [
      "Consistent High-Quality Content Funnel",
      "Targeted Follower Growth",
      "Meta Ads Retargeting Funnels",
      "Multi-Platform Brand Authority"
    ],
    tags: ["Facebook", "Instagram", "Meta Ads", "Brand Growth"],
    deliverables: ["Brand Style & Voice Guidelines", "Monthly Content Calendar", "Lead Generation Ads", "Community Engagement Management"]
  }
];

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "tech-channel-seo",
    title: "Tech Hub: +380% Organic Views via Vidiq SEO",
    category: "YouTube Video SEO",
    filterCategory: "youtube-seo",
    image: "https://blogger.googleusercontent.com/img/a/AVvXsEiBGWeCaljaM3-IdQAGutZvXT6cPOdH7lbeEDmMkQSXoXLDKRTtK_-FPY23K-G4emMbsuKsGyITORQJtxu0I42Q8pThonlV6YP6CpfVLjsKxHJTk4luKTQhKOHhi7L9h74f_bSGXtYOC4BQ2qyIbIlV7lvh5Zfn6gyR25rTrXsq-W0QY2iGyA3NRUqzhg=w708-h511",
    description: "Complete YouTube SEO revamp for a tech review channel with 150k subscribers. Optimized 45+ video metadata sets resulting in #1 ranking for 18 competitive keywords.",
    metrics: [
      { label: "Views Growth", value: "+380%", growth: "Organic" },
      { label: "Vidiq Score", value: "98/100", growth: "SEO Max" },
      { label: "Ranked Tags", value: "18 Keywords", growth: "Rank #1-3" }
    ],
    client: "TechPulse Review Media",
    timeframe: "30 Days",
    tags: ["Vidiq", "Keyword Research", "Tags", "Search Ranking"]
  },
  {
    id: "ecommerce-google-ads",
    title: "E-Commerce Brand: 4.8x ROAS Google Ads Campaign",
    category: "Google Ads",
    filterCategory: "google-ads",
    image: "https://blogger.googleusercontent.com/img/a/AVvXsEhPv8sm4QKVul6evgSDPf_pqjeteg3Dx3OUKNHfdD2u27Q6hxn6pHSsfiuKybR39jj3QlucUb3s4BqWm6oN3wv_2XMDsokRA95m5Tr3W2NFOv-YdjDnOmATgX9124tc7SHS2gC-w0f8k7ZCKj2C6x2lkRZpzAefJf3Yeig2DbSgONtNMzruIlxrfhzP-g=w655-h304",
    description: "Engineered high-converting Google Search & Performance Max campaigns with precision negative keyword filtering and custom intent audiences.",
    metrics: [
      { label: "Average ROAS", value: "4.8x", growth: "+180%" },
      { label: "Revenue Generated", value: "$48,500+", growth: "30 Days" },
      { label: "Cost Per Acquisition", value: "$14.20", growth: "-42% CPA" }
    ],
    client: "Nordic Lifestyle Store",
    timeframe: "60 Days",
    tags: ["P-Max", "Search Ads", "ROAS", "Lead Gen"]
  },
  {
    id: "Blog-monetization",
    title: "Blog Video Creator: 4,000 Watch Hours & YPP Approval",
    category: "YouTube Monetization",
    filterCategory: "monetization",
    image: "https://blogger.googleusercontent.com/img/a/AVvXsEjqzVOFZpo53v4OR26USAKode2VxqGpyMV-YROo2DwT4a1veibydi6MB4tv5GSbewZAp4ekOJf2oupnyTm-n1IZaOcPXpJukIrXfJsCv8nxsOW6vSU6xV-TN0Nx1TUonZxtBe3YaaVLeZe3vDjBXFgX9PzqH-Ov-_lAm9ZCH2gP15Z2zBQ5W35ubBbUAA=w703-h360",
    description: "Accelerated organic watch time and subscriber acquisition using tailored long-form video hooks and Google Discovery promotions, getting channel monetized in 21 days.",
    metrics: [
      { label: "Watch Time", value: "4,650 Hours", growth: "Completed" },
      { label: "Subscribers", value: "+1,420", growth: "100% Real" },
      { label: "Approval Time", value: "21 Days", growth: "YPP Partner" }
    ],
    client: "Apex Realm Studio",
    timeframe: "3 Weeks",
    tags: ["4000 Watch Hours", "YPP", "AdSense", "Audience Retention"]
  },
  {
    id: "fitness-video-promotion",
    title: "Fitness Brand: 500k Targeted Views via Discovery Ads",
    category: "YouTube Promotion",
    filterCategory: "promotion",
    image: "https://blogger.googleusercontent.com/img/a/AVvXsEilFfSTq-97A6HNbXLBD8JAlLHj_ojbL5VeljKoZcBagI1zj-IVtjyo1idr77xZKWIZCdMfTRv-lkG8ZgeqR0B_pCwrp9clUIs5M4sBjMQLrlVDBvbICrPdzqvPSquhWxpc8qA_4VwGhda6NaWSixx-Rbo0Jy_5nLtlAF7lcFPOBFLiSGGLrq_TxpgCzQ=w769-h341",
    description: "Targeted fitness enthusiasts in the US, UK & Canada with high-retention in-feed video ads, driving massive video engagement and +8,500 new channel subscribers.",
    metrics: [
      { label: "Total Views", value: "540,000+", growth: "High Retention" },
      { label: "Avg View Duration", value: "6:45 min", growth: "62% AVD" },
      { label: "New Subs", value: "+8,500", growth: "Subscribers" }
    ],
    client: "CoreFlow Fitness",
    timeframe: "45 Days",
    tags: ["In-Feed Ads", "Discovery", "Targeted Traffic", "Retention"]
  },
  {
    id: "podcast-channel-growth",
    title: "Business Podcast: Channel Growth & 0 to 50k Subs",
    category: "Channel Growth",
    filterCategory: "youtube-seo",
    image: "https://blogger.googleusercontent.com/img/a/AVvXsEjsO95NN91NqDlS5_BKtfd_IEjeVoHRBYDZSEhypgZOKrLg7vBAuKUKcP-cu2PZaNLITCpbI_a1NOWXh_pl1gtz9pRxoiNc5-x9mc3vVplfIFyTozUJex3Gq0b3oFvW1CZDsBvZ9e4_dOwCNpniDyaVkHLY1Fj3f_94obe9SdhmcY2IcBrcpXHPNLOlWg=w662-h372",
    description: "Holistic YouTube growth strategy including short-form clipping distribution, custom end-screen loops, playlist SEO, and thumbnail CTR optimization from 3.2% to 11.8%.",
    metrics: [
      { label: "Subscriber Base", value: "52,000+", growth: "+50k in 90d" },
      { label: "Click Through Rate", value: "11.8%", growth: "from 3.2%" },
      { label: "Monthly Impressions", value: "4.2M+", growth: "Viral Funnel" }
    ],
    client: "Founders Talk Daily",
    timeframe: "90 Days",
    tags: ["Channel Strategy", "Thumbnail CTR", "Shorts Funnel", "Retention"]
  },
  {
    id: "app-launch-google-ads",
    title: "FinTech App: 15,000+ App Installs via Universal App Ads",
    category: "Google Ads",
    filterCategory: "google-ads",
    image: "https://blogger.googleusercontent.com/img/a/AVvXsEgG0X4FdAt48-H6xizcX_OTNyC02l-fgkRTWmP-ZiTbsmWs4KrS1Veuc1xEXEiwx68RQ73eeV-KeD91-0Yj5JBET2JEIt-cAPBEbkPzQVcQhNt48Md--yOqv_9BxLYszIf4jZo2fMSZPXDJUEjZFeVHk-UKqpY413rk2l0VeRopQ7HEheJ8jVJ8vhP8NQ",
    description: "High-volume Google App Campaign across YouTube, Search and Google Play Network, achieving an ultra-low Cost Per Install (CPI) of $0.68.",
    metrics: [
      { label: "App Installs", value: "15,400+", growth: "Verified" },
      { label: "Cost Per Install", value: "$0.68", growth: "Below Target" },
      { label: "Registration Rate", value: "74%", growth: "High Intent" }
    ],
    client: "PaySmart Mobile Wallet",
    timeframe: "30 Days",
    tags: ["App Campaigns", "UAC", "Google Ads", "Mobile Growth"]
  },
  {
    id: "travel-vlog-seo",
    title: "Travel Channel: 1.2M Organic Views from Search Queries",
    category: "YouTube Video SEO",
    filterCategory: "youtube-seo",
    image: "https://blogger.googleusercontent.com/img/a/AVvXsEiFxbAXJI-LZ08WgPNS_z4cJ1sxXtwI69g44ZG4cvFtMPtXFh96ZvvQLEIIkvav4QqCfQO_B7Y9wMGlQVTrUI6pDocK9fkkvvu47aMB6n_e6LowwejvoLcwEMsIP80wuO7H0lsnZw2rzHEsOHkhXCmf7TxDXO07Hp0KojhqS-WLmd1le9Cuh8k-F657_w=w719-h293",
    description: "Targeted high-volume travel destination keywords with multilingual subtitles, rich chapter timestamps, and TubeBuddy tag hierarchies.",
    metrics: [
      { label: "Search Views", value: "1,240,000+", growth: "+520%" },
      { label: "Top 3 Rankings", value: "24 Keywords", growth: "Global Rank" },
      { label: "New Subs", value: "+16,800", growth: "Passive Growth" }
    ],
    client: "Nomad Compass Travels",
    timeframe: "60 Days",
    tags: ["Destination SEO", "Chapters", "TubeBuddy", "Search Intent"]
  },
  {
    id: "finance-channel-monetization",
    title: "Personal Finance: Fast-Track Monetization in 18 Days",
    category: "YouTube Monetization",
    filterCategory: "monetization",
    image: "https://blogger.googleusercontent.com/img/a/AVvXsEjqzVOFZpo53v4OR26USAKode2VxqGpyMV-YROo2DwT4a1veibydi6MB4tv5GSbewZAp4ekOJf2oupnyTm-n1IZaOcPXpJukIrXfJsCv8nxsOW6vSU6xV-TN0Nx1TUonZxtBe3YaaVLeZe3vDjBXFgX9PzqH-Ov-_lAm9ZCH2gP15Z2zBQ5W35ubBbUAA=w703-h360",
    description: "Engineered 10-minute high-retention wealth building tutorials with targeted Discovery video ads to fulfill 4,000 hours in just 18 days.",
    metrics: [
      { label: "Watch Time", value: "4,320 Hours", growth: "18 Days" },
      { label: "Audience Retention", value: "58.4%", growth: "+22% AVD" },
      { label: "AdSense Status", value: "Monetized", growth: "High CPM" }
    ],
    client: "Wealth Blueprint Daily",
    timeframe: "18 Days",
    tags: ["High CPM", "4k Watch Hours", "Finance Niche", "Fast Approval"]
  },
  {
    id: "real-estate-lead-ads",
    title: "Luxury Real Estate: $2.4M Sales Pipeline via Google PPC",
    category: "Google Ads",
    filterCategory: "google-ads",
    image: "https://blogger.googleusercontent.com/img/a/AVvXsEj1_8gq04ZfXf7WipuBMwR3f208bBoRpeuCH0y3bBP_GGXEBl3fk1HCzq0rfIgJxFMkevbRXw15U7RkFVeepW-6tPyQde8wq8mS-tpJEXDUcCaPYov24LR9uHrAQyZGVYtOH8rFwzCOewwPBLNR4s_4F8PcpcT8aRApXk_xCkYZUxKHjbzrlUr_fUB2Rw",
    description: "Hyper-targeted Google Search & Call-only campaigns for luxury waterfront villas with negative keyword bidding to filter out non-buyers.",
    metrics: [
      { label: "Qualified Leads", value: "84 Buyers", growth: "High Intent" },
      { label: "Cost Per Lead", value: "$38.50", growth: "-48% CPL" },
      { label: "Pipeline Value", value: "$2,400,000", growth: "Closed Deals" }
    ],
    client: "Horizon Luxury Realty",
    timeframe: "45 Days",
    tags: ["Google Search", "Call Ads", "High Ticket", "Lead Gen"]
  },
  {
    id: "music-video-viral-promotion",
    title: "Music Artist: 850k Views & #4 Trending on YouTube",
    category: "YouTube Promotion",
    filterCategory: "promotion",
    image: "https://blogger.googleusercontent.com/img/a/AVvXsEhE7ATBpkA_uPcSPKZgmVrSImETJT7xCuWajZTO-Mplp3CHafUJR_K6r7UY9u-zj9sskKGTe1Q2UJw9EqK_o-OfrQcK9DKQa-Vw_ew1Rn5YnyXn4flo_JPRbf_jBCqN3DRauaxap_X5rcs1FUc0LA0RfSLmqdN-pTWg74Fg8bmTOMCs8ZYjloNO8_rv_Q",
    description: "Worldwide multi-country YouTube In-Stream campaign targeting pop and indie music listeners, triggering YouTube's algorithmic viral discovery curve.",
    metrics: [
      { label: "Video Views", value: "865,000+", growth: "Trending #4" },
      { label: "Likes & Shares", value: "48,000+", growth: "High Viral" },
      { label: "Spotify Streams", value: "+120,000", growth: "Cross-platform" }
    ],
    client: "EchoWave Records",
    timeframe: "14 Days",
    tags: ["In-Stream Ads", "Viral Music", "Trending Algorithm", "Engagement"]
  },
  {
    id: "crypto-edu-channel-growth",
    title: "Crypto Academy: +42,000 Subscribers in 60 Days",
    category: "Channel Growth",
    filterCategory: "youtube-seo",
    image: "https://blogger.googleusercontent.com/img/a/AVvXsEiaaeb5WCH5TbIhcKSNWb_A11ijs7sueN0Cv0_Vqh55Z017Ox6sgjXsrhxfAZa2EtiOHvblk9wImSAA5QXPtOg3MBUfU73x85RU9llIfSRZBBqKDGc0yU8HifxkwuuEn1DGW8c52QLZHVm5JWXI7SHm-Q3_pUYwyEAYngFc7syFngjZm4kLX-YrWhDl2Q",
    description: "End-to-end channel restructuring, thumbnail A/B testing with 14% CTR, and breaking-news SEO schema to capitalize on crypto market trends.",
    metrics: [
      { label: "Subscribers", value: "+42,500", growth: "In 60 Days" },
      { label: "Thumbnail CTR", value: "14.2%", growth: "from 4.1%" },
      { label: "Total Views", value: "3.8M+", growth: "Organic" }
    ],
    client: "Decentralized Edge",
    timeframe: "60 Days",
    tags: ["Crypto SEO", "Thumbnail CTR", "News Trend SEO", "Subscriber Funnel"]
  },
  {
    id: "saas-b2b-lead-generation",
    title: "B2B SaaS: 6.4x ROAS & 420 Product Demo Bookings",
    category: "Google Ads",
    filterCategory: "google-ads",
    image: "https://blogger.googleusercontent.com/img/a/AVvXsEig6CgyvTSPHfx8uy9678l-1AFJmTeO5HYiqHIEV7FfSFNdu4Ybyo7ssik5_P5fXVNwSSai_wBhhD58G254SOUbqJlZ1Bx_ZTB41EmzvXfclZ3mr_ROp7Iawn0U-7vmG2UBTaCw0YsVjsaKG3ZhTZiqbWgrDYT-X0RGTnUWMRi7tRHYntrIJ7DqB5m_Wg",
    description: "Competitor keyword bidding campaigns and remarketing ads across YouTube and Google Display for enterprise workflow software.",
    metrics: [
      { label: "Demo Bookings", value: "420 Demos", growth: "+210%" },
      { label: "Target ROAS", value: "6.4x", growth: "High Margin" },
      { label: "Cost Per Demo", value: "$32.00", growth: "-35% Cost" }
    ],
    client: "OmniFlow Automation",
    timeframe: "90 Days",
    tags: ["B2B SaaS", "Competitor Bidding", "P-Max", "Demo Funnel"]
  },
  {
    id: "cooking-recipe-monetization",
    title: "Culinary Channel: Full Monetization & 650k Monthly Views",
    category: "YouTube Monetization",
    filterCategory: "monetization",
    image: "https://blogger.googleusercontent.com/img/a/AVvXsEj_HLe2nE2CoJjG1Uq_QJO29pCDXQBFi9T5FI54WtLIcssATxTlJ9OjT3N5uTEuBnpmTwzPMqAQ4ws4ID21ITosHmqzxa4Q_CC9uoE1X6_NmQBCVZMI8XpzPTL1kLMmMEL9mdcD_ODK3MTvJdgipbWZ1WfPFgFkiJSc0WD2ni0J9r56UB4PUBj7MockBA=w717-h327",
    description: "Designed multi-recipe playlist structures and high-engagement end screens to maximize watch duration and achieve YouTube Partner Program approval.",
    metrics: [
      { label: "Watch Time", value: "5,100 Hours", growth: "Completed" },
      { label: "Monthly Views", value: "650,000+", growth: "Evergreen" },
      { label: "RPM Rate", value: "$6.80", growth: "AdSense Ready" }
    ],
    client: "Chef Bella's Kitchen",
    timeframe: "25 Days",
    tags: ["Food Niche", "Evergreen SEO", "YPP Monetization", "Playlists"]
  },
  {
    id: "automobile-review-promotion",
    title: "Auto Channel: 450k In-Feed Views for EV Launch Special",
    category: "YouTube Promotion",
    filterCategory: "promotion",
    image: "https://blogger.googleusercontent.com/img/a/AVvXsEgK-HgAcTQnRP1UgptFfi3SFNPvOTni6_Lmt6TxjEuRZykK-65dx7so7aK_9sTiJCG2NmQ6Q3Rqxudh2EQcphSbjejTmZOreMFtRnGvHMhlUErdtIQqbbLTYrjDPHT_WAYNurK166OlinPPHWovsSiXSyvOK7q4_HRMchTuH7MEDPluC-TkexEgnAV5Mg",
    description: "Laser-targeted promotions aiming at car enthusiasts and EV buyers in North America, generating massive comment engagement and test-drive inquiries.",
    metrics: [
      { label: "Targeted Views", value: "450,000+", growth: "High Intent" },
      { label: "Comments", value: "3,200+ Notes", growth: "High Engagement" },
      { label: "Subscriber Gain", value: "+7,400", growth: "Car Buyers" }
    ],
    client: "SpeedVolt EV Reviews",
    timeframe: "30 Days",
    tags: ["Auto Niche", "EV Promotion", "In-Feed Ads", "Engagement Lift"]
  },
  {
    id: "fashion-lookbook-seo",
    title: "Fashion Brand: Top #1 Search Rankings for Seasonal Trends",
    category: "YouTube Video SEO",
    filterCategory: "youtube-seo",
    image: "https://blogger.googleusercontent.com/img/a/AVvXsEgXQ8J_cEhHUdqFIOGxbKefv5MLmBhVEhc-UslPlCR5BlNJ46r2jPQTi8JocvwLslY69Kc8iPObz1j2WG9O7CfiRD9uAp9O-Py8jahQDSmIXR56ZGHoxARi-uEF-SobOaD9iFMXTRg8Szum86DO_MD006TLTQte1VM2u9pU4Huqen82cjUC1AaMASSezg",
    description: "Extracted high-CTR thumbnail hooks and optimized seasonal search tags for lookbooks and haul videos, generating constant organic sales leads.",
    metrics: [
      { label: "SEO Score", value: "99/100", growth: "Vidiq Max" },
      { label: "Search Traffic", value: "78.4%", growth: "Organic Search" },
      { label: "Sales Generated", value: "$36,200", growth: "Via Description Links" }
    ],
    client: "Aura Minimalist Apparel",
    timeframe: "45 Days",
    tags: ["Fashion SEO", "Affiliate Conversion", "Ranked Keywords", "Tags"]
  },
  {
    id: "ecommerce-pmax-scaling",
    title: "Home Decor D2C: 5.6x ROAS via Performance Max Scaling",
    category: "Google Ads",
    filterCategory: "google-ads",
    image: "https://blogger.googleusercontent.com/img/a/AVvXsEjlQprNEQ2_lDltkWKRTXgHd3qTHXIFELvW54EWj7q9Ip2R9jkAikHASFZ0LPx9iwFhW1T6PJhM23Qs1wQHWceHlTllISVbgG95HInySwna57SoMa39j8x5k0U2e_Z6UP4QLu7kYcNXs5UTUx-rf03lzf6t-89HhhiSd3UXlH9SxkzQQu07MCtoiJRj9g",
    description: "Scaled Google Shopping & Performance Max campaigns from $2k/mo to $25k/mo ad spend while maintaining a 5.6x profit ROAS across 1,200 SKUs.",
    metrics: [
      { label: "ROAS Return", value: "5.6x", growth: "Verified Scale" },
      { label: "Monthly Revenue", value: "$140,000+", growth: "+340%" },
      { label: "Cart Conversion", value: "4.8%", growth: "+1.9%" }
    ],
    client: "Velvet & Oak Living",
    timeframe: "60 Days",
    tags: ["Performance Max", "Shopping Ads", "Scale Spend", "D2C Scaling"]
  }
];

export const resultsCaseStudies: CaseStudyResult[] = [
  {
    id: "res-views",
    title: "Organic Views Explosion",
    metric: "+480%",
    growth: "Views Surge",
    category: "YouTube SEO & Suggested Algorithm",
    period: "Past 90 Days",
    iconName: "Eye",
    description: "Transformed stagnant video libraries into consistent 24/7 view drivers through strategic high-search-intent keyword mapping.",
    before: "12,400 views/mo",
    after: "71,900+ views/mo",
    highlightTag: "Algorithmic Lift"
  },
  {
    id: "res-watchtime",
    title: "Watch Time & Retention",
    metric: "+1.2M",
    growth: "Hours Gained",
    category: "Audience Retention Optimization",
    period: "Last 6 Months",
    iconName: "Clock",
    description: "Optimized video chaptering, pinned engagement loops, and metadata triggers that boost session duration across multiple creator niches.",
    before: "85k total hours",
    after: "1.28M total hours",
    highlightTag: "Monetization Ready"
  },
  {
    id: "res-subs",
    title: "Active Subscriber Growth",
    metric: "+85,000",
    growth: "Real Subscribers",
    category: "Full Channel Growth Funnel",
    period: "180 Days",
    iconName: "Users",
    description: "Built high-converting end-screen prompts, community tab polling funnels, and niche-targeted discovery campaigns for sustainable subscriber loyalty.",
    before: "4,200 subs",
    after: "89,500+ subs",
    highlightTag: "Organic Retention"
  },
  {
    id: "res-seo-score",
    title: "SEO Score Improvements",
    metric: "98/100",
    growth: "Vidiq & TubeBuddy",
    category: "Metadata & Keyword Architecture",
    period: "Every Client Video",
    iconName: "Award",
    description: "Ensured every single published video achieves optimal 95-100/100 SEO index scores with ranked top-tier search tags and high-CTR titles.",
    before: "32/100 Average",
    after: "98/100 Perfect SEO",
    highlightTag: "Top #1 Rankings"
  },
  {
    id: "res-monetization",
    title: "Monetization Milestone",
    metric: "$12,400+",
    growth: "Monthly Ad Revenue",
    category: "YPP Partner Scaling",
    period: "Channel Milestone",
    iconName: "DollarSign",
    description: "Guided creators through YPP approval, high CPM keyword positioning (Tech, Finance, Real Estate), and multi-ad break placement strategy.",
    before: "$0 (Unmonetized)",
    after: "$12,450/month",
    highlightTag: "Passive Income"
  },
  {
    id: "res-roas",
    title: "Advertising ROAS",
    metric: "4.6x",
    growth: "Average Return",
    category: "Google & Meta Paid Campaigns",
    period: "2024 - 2026",
    iconName: "TrendingUp",
    description: "Consistently delivering profitable return on ad spend across e-commerce, digital courses, SaaS, and lead-gen funnels through ruthless A/B testing.",
    before: "1.4x ROAS",
    after: "4.6x Verified ROAS",
    highlightTag: "High ROI"
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: "natasha",
    name: "Natasha",
    role: "E-commerce Owner",
    company: "LuxeAura Fashion",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
    rating: 5,
    quote: "The Google Ads campaign helped us reach a much larger audience and the results exceeded our expectations. Our revenue jumped by 240% within the first two months.",
    channelMetric: "4.8x ROAS Achieved"
  },
  {
    id: "alex",
    name: "Alex Johnson",
    role: "SaaS Founder",
    company: "CloudMetrics AI",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    rating: 5,
    quote: "Finally, someone who understands brand growth, not just vanity metrics. The results have been incredible. The Noman IT Park team optimized our entire YouTube presence and paid funnel.",
    channelMetric: "+14k B2B Signups"
  },
  {
    id: "emily",
    name: "Emily White",
    role: "Lifestyle Vlogger",
    company: "Living with Emily (320k Subs)",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=200&auto=format&fit=crop",
    rating: 4,
    quote: "Your channel's ranking is now significantly better and our organic traffic has increased. My latest videos rank in the top 3 spots for all my primary search terms! Great work on metadata.",
    channelMetric: "+450k Organic Views"
  },
  {
    id: "michael",
    name: "Michael Brown",
    role: "YouTube Creator",
    company: "TechNexus Media",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
    rating: 5,
    quote: "The delivered results exceeded our expectations and made a noticeable difference to our YouTube performance. Monetized in under a month and watch hours shot through the roof.",
    channelMetric: "4000+ Watch Hours"
  },
  {
    id: "david",
    name: "David Miller",
    role: "Agency Director",
    company: "Vanguard Media Group",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&auto=format&fit=crop",
    rating: 4,
    quote: "Noman IT Park is our go-to agency for YouTube SEO and video promotions. Extremely fast, responsive, and always delivers measurable growth that clients rave about.",
    channelMetric: "25+ Client Projects"
  },
  {
    id: "sophia",
    name: "Sophia Chen",
    role: "Education Channel Host",
    company: "LearnCode Academy",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop",
    rating: 5,
    quote: "Working with Noman IT Park transformed our click-through rate and search visibility. Their team analyzed our audience data and gave us actionable hooks that worked immediately.",
    channelMetric: "12.4% Avg CTR"
  },
  {
    id: "james-wilson",
    name: "James Wilson",
    role: "Tech Reviewer",
    company: "GadgetSphere (180k Subs)",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&auto=format&fit=crop",
    rating: 4,
    quote: "The Vidiq SEO optimization for my flagship review series was top tier. Almost every video hit the Suggested Feed within 48 hours of release. Solid communication.",
    channelMetric: "+190k Suggested Views"
  },
  {
    id: "liam-oconnor",
    name: "Liam O'Connor",
    role: "Gaming Streamer",
    company: "LiamPlays Live",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop",
    rating: 3,
    quote: "Good results on video SEO and ranking for competitive gaming tags. Monetization took slightly longer due to YouTube review queues, but overall gained over 80k legit views and 1.2k subs.",
    channelMetric: "+80k Organic Views"
  },
  {
    id: "olivia-taylor",
    name: "Olivia Taylor",
    role: "D2C Brand Founder",
    company: "GlowAura Skincare",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=200&auto=format&fit=crop",
    rating: 5,
    quote: "Our YouTube In-Feed ad campaign delivered an unbelievable 5.2x ROAS during our holiday launch. Noman IT Park's targeting precision saved us thousands in ad spend.",
    channelMetric: "5.2x Verified ROAS"
  },
  {
    id: "carlos-mendez",
    name: "Carlos Mendez",
    role: "Fitness Coach & Creator",
    company: "IronWill Training",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&auto=format&fit=crop",
    rating: 4,
    quote: "Channel engagement went up by 300%. The thumbnail redesigns and keyword strategy brought back dead videos to life. Very satisfied with the ongoing growth.",
    channelMetric: "+35k Subscribers"
  },
  {
    id: "sarah-jenkins",
    name: "Sarah Jenkins",
    role: "Real Estate Advisor",
    company: "Prime Living Realty",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop",
    rating: 3,
    quote: "Google Search Ads setup was very well executed and our cost per qualified buyer lead dropped by 30%. Took a couple of iterations to fine-tune local geofencing, but good overall.",
    channelMetric: "-30% Lead Cost"
  },
  {
    id: "daniel-park",
    name: "Daniel Park",
    role: "FinTech Content Creator",
    company: "Crypto & Markets Daily",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop",
    rating: 5,
    quote: "High CPM optimization was phenomenal. Noman IT Park restructured our titles and high-value finance keywords, increasing our AdSense RPM by 180% within 45 days.",
    channelMetric: "+180% AdSense RPM"
  }
];
