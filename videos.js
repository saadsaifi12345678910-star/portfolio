// Every video on the site (SaaS first, then Clipping, UGC, Explainers).
// Gaming videos are loaded from gaming/gaming.js (GAMING_VIDEOS).
const VIDEOS = [
  { id: "pulsepay", title: "PulsePay", kind: "SaaS launch film · 16:9", category: "saas", wide: true },
  { id: "encompass", title: "Encompass", kind: "SaaS launch ad · 16:9", category: "saas", wide: true },
  { id: "talvo", title: "Talvo", kind: "SaaS product film · 9:16", category: "saas" },
  { id: "kova", title: "Kova", kind: "App launch film · 9:16", category: "saas" },
  { id: "loop", title: "Loop", kind: "App launch film · 9:16", category: "saas" },
  { id: "goosebumps", title: "Goosebumps", kind: "Animated explainer · 9:16", category: "explainers" },
  { id: "wrinkle", title: "Why fingers wrinkle", kind: "Animated explainer · 9:16", category: "explainers" },
  { id: "villas", title: "Yoo Villas", kind: "Property & brand reel · 9:16", category: "reels" },
];

// Set to 0 for public launch (no blank placeholders).
const EMPTY = 0;

// Hero autoplay sequence.
const TOP = { laptop: ["pulsepay", "encompass"], phone: ["talvo", "reel"] };
