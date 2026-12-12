// Carte Blanche Social Copy & Scheduling Engine

// 1. Initial State & Configuration
const PLATFORMS_CONFIG = {
  twitter: { name: 'X', limit: 280, color: 'var(--color-twitter)', icon: `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>` },
  facebook: { name: 'Facebook', limit: 63206, color: 'var(--color-facebook)', icon: `<svg width="12" height="12" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>` },
  instagram: { name: 'Instagram', limit: 2200, color: 'var(--color-instagram-end)', icon: `<svg width="12" height="12" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>` },
  bluesky: { name: 'BlueSky', limit: 300, color: 'var(--color-bluesky)', icon: `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M12 11.272c-1.233-1.636-3.834-4.63-7.556-7.054C2.39 2.802 0 1.274 0 3.518c0 1.547.773 4.636 2.39 7.053 1.233 1.638 2.467 2.32 3.864 2.32C4.856 12.891 3.62 13.57 2.39 15.21c-1.617 2.417-2.39 5.506-2.39 7.053 0 2.244 2.39.716 4.444-1.303 3.722-2.424 6.323-5.418 7.556-7.054 1.233 1.636 3.834 4.63 7.556 7.054 2.054 2.02 4.444 3.547 4.444 1.303 0-1.547-.773-4.636-2.39-7.053-1.233-1.638-2.467-2.32-3.864-2.32 1.398 0 2.632-.68 3.864-2.32 1.617-2.417 2.39-5.506 2.39-7.053 0-2.244-2.39-.716-4.444 1.303-3.722 2.424-6.323 5.418-7.556 7.054z"/></svg>` },
  tiktok: { name: 'TikTok', limit: 2200, color: 'var(--color-tiktok)', icon: `<svg width="12" height="12" viewBox="0 0 24 24"><path d="M12.525.02c1.31-.03 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.52-4.06-1.37-.28-.2-.53-.43-.77-.68-.07 2.64-.02 5.28-.05 7.92-.09 2.11-.69 4.25-2.15 5.82-1.6 1.77-4.14 2.53-6.49 2.22-2.7-.31-5.12-2.22-5.99-4.83-1.07-3.05-.12-6.7 2.41-8.63 1.58-1.24 3.62-1.83 5.64-1.63v4.03c-1.12-.13-2.31.11-3.19.83-.93.73-1.38 1.99-1.2 3.16.19 1.41 1.37 2.59 2.79 2.77 1.53.22 3.15-.65 3.68-2.11.23-.62.29-1.29.28-1.95.01-4.73-.01-9.46.01-14.19z"/></svg>` },
  youtube: { name: 'YouTube', limit: 5000, color: 'var(--color-youtube)', icon: `<svg width="12" height="12" viewBox="0 0 24 24"><path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.518 3.5 12 3.5 12 3.5s-7.518 0-9.388.553a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11C4.482 20.5 12 20.5 12 20.5s7.518 0 9.388-.553a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>` }
};

const POST_TYPES_CONFIG = {
  Gallery: { label: 'Gallery', cssClass: 'type-gallery', desc: 'Multi-image carousel / photo gallery' },
  Promo: { label: 'Promo', cssClass: 'type-promo', desc: 'Promotional teaser / broadcast push' },
  Live: { label: 'Live', cssClass: 'type-live', desc: 'Live broadcast / real-time stream' }
};

// Automatic Carte Blanche broadcast sign-off copy for Promo & Gallery posts
const CARTE_BLANCHE_CTA_CONFIG = {
  facebook: {
    time: '7 pm',
    channel: 'on @MNet channel 101, and @Dstv Stream.',
    tags: '#southafrica #news'
  },
  twitter: {
    time: '7pm',
    channel: 'on @MNet channel 101, and @DStv Stream.',
    tags: ''
  },
  bluesky: {
    time: '7pm',
    channel: 'on M-Net channel 101, and DStv Stream.',
    tags: '#southafrica #news'
  },
  tiktok: {
    time: '7pm',
    channel: 'on @mnet channel 101, and @dstv_southafrica Stream.',
    tags: '#southafrica #news #fyp'
  },
  instagram: {
    time: '7pm',
    channel: 'on @mnettv channel 101, and @dstvza Stream.',
    tags: '#southafrica #news #instagram'
  }
};

const CARTE_BLANCHE_SUNDAY_LEAD_INS = [
  "That's #CarteBlanche tonight at",
  "Join #CarteBlanche tonight at",
  "Watch #CarteBlanche tonight at",
  "Set your reminder for #CarteBlanche tonight at"
];

const CARTE_BLANCHE_CTA_TRAILING_REGEX = /(?:\s*\n\s*|\s+|^)(?:That's|Join|Watch|Set your reminder for) #CarteBlanche (?:this Sunday|tonight) at 7 ?pm on (?:@MNet|M-Net|@mnet|@mnettv) channel 101, and (?:@Dstv|@DStv|DStv|@dstv_southafrica|@dstvza) Stream\.(?:\s+#[a-zA-Z0-9_]+)*\s*$/i;

function isAutoCtaEligiblePostType(postType) {
  return postType === 'Promo' || postType === 'Gallery';
}

function isSundayDateStr(dateStr) {
  if (!dateStr) return false;
  const parts = String(dateStr).split('-');
  if (parts.length !== 3) return false;
  const y = parseInt(parts[0], 10);
  const m = parseInt(parts[1], 10) - 1;
  const d = parseInt(parts[2], 10);
  if (isNaN(y) || isNaN(m) || isNaN(d)) return false;
  return new Date(y, m, d, 12, 0, 0).getDay() === 0;
}

function hasAutoBroadcastCta(text) {
  if (!text) return false;
  return CARTE_BLANCHE_CTA_TRAILING_REGEX.test(String(text));
}

function stripAutoBroadcastCta(text) {
  if (!text) return '';
  return String(text).replace(CARTE_BLANCHE_CTA_TRAILING_REGEX, '').trimEnd();
}

function getNextSundayCtaLeadInIndex(dateStr, platform, excludePostId = null) {
  const counts = new Array(CARTE_BLANCHE_SUNDAY_LEAD_INS.length).fill(0);
  (appState.posts || []).forEach(p => {
    if (!p || p.id === excludePostId) return;
    if (p.scheduledDate !== dateStr) return;
    if (!(p.platforms || []).includes(platform)) return;
    if (!isAutoCtaEligiblePostType(p.postType)) return;
    const postText = p.text || '';
    CARTE_BLANCHE_SUNDAY_LEAD_INS.forEach((lead, idx) => {
      if (postText.includes(lead)) {
        counts[idx] += 1;
      }
    });
  });
  let minIdx = 0;
  for (let i = 1; i < counts.length; i++) {
    if (counts[i] < counts[minIdx]) minIdx = i;
  }
  return minIdx;
}

function buildBroadcastCta(platform, dateStr, excludePostId = null) {
  const cfg = CARTE_BLANCHE_CTA_CONFIG[platform];
  if (!cfg || !dateStr) return '';
  const sunday = isSundayDateStr(dateStr);
  const leadIn = sunday
    ? CARTE_BLANCHE_SUNDAY_LEAD_INS[getNextSundayCtaLeadInIndex(dateStr, platform, excludePostId)]
    : "That's #CarteBlanche this Sunday at";
  const base = `${leadIn} ${cfg.time} ${cfg.channel}`;
  return cfg.tags ? `${base} ${cfg.tags}` : base;
}

function applyAutoBroadcastCta(text, { platform, dateStr, postType, excludePostId = null, forceReplace = false } = {}) {
  const raw = String(text || '').trim();
  if (!isAutoCtaEligiblePostType(postType)) {
    return raw;
  }
  if (!platform || !CARTE_BLANCHE_CTA_CONFIG[platform] || !dateStr) {
    return raw;
  }
  if (hasAutoBroadcastCta(raw) && !forceReplace) {
    return raw;
  }
  const base = forceReplace ? stripAutoBroadcastCta(raw) : raw;
  const cta = buildBroadcastCta(platform, dateStr, excludePostId);
  if (!cta) return base;
  return base ? `${base}\n\n${cta}` : cta;
}

const HP_PLATFORM_ORDER = ['facebook', 'twitter', 'youtube', 'tiktok', 'bluesky', 'instagram'];

function getDefaultHolidaySeasonYear() {
  const now = new Date();
  return now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear();
}

// Latest 2026 Optimal Upload Times (updated weekly every Monday)
const OPTIMAL_TIMES_LAST_UPDATED = '2026-12-09';
const OPTIMAL_TIMES_SOURCE = '2026 Sprout Social, Buffer & Hootsuite Benchmarks';

const POSTING_SUGGESTIONS = {
  Mon: [
    { platform: 'twitter', times: ['08:30 AM', '11:00 AM', '05:30 PM'], engagement: 90 },
    { platform: 'facebook', times: ['09:00 AM', '01:00 PM', '06:00 PM'], engagement: 89 },
    { platform: 'instagram', times: ['09:00 AM', '12:30 PM', '06:30 PM'], engagement: 91 },
    { platform: 'bluesky', times: ['10:00 AM', '12:30 PM', '06:00 PM'], engagement: 88 },
    { platform: 'tiktok', times: ['03:00 PM', '05:00 PM', '08:00 PM'], engagement: 92 },
    { platform: 'youtube', times: ['09:30 AM', '03:00 PM', '06:00 PM'], engagement: 88 }
  ],
  Tue: [
    { platform: 'twitter', times: ['09:00 AM', '11:00 AM', '05:30 PM'], engagement: 95 },
    { platform: 'facebook', times: ['09:00 AM', '01:00 PM', '06:00 PM'], engagement: 94 },
    { platform: 'instagram', times: ['09:00 AM', '01:00 PM', '06:00 PM'], engagement: 97 },
    { platform: 'bluesky', times: ['09:00 AM', '12:00 PM', '06:00 PM'], engagement: 93 },
    { platform: 'tiktok', times: ['02:00 PM', '05:00 PM', '08:00 PM'], engagement: 97 },
    { platform: 'youtube', times: ['09:30 AM', '03:00 PM', '06:00 PM'], engagement: 92 }
  ],
  Wed: [
    { platform: 'twitter', times: ['09:00 AM', '11:00 AM', '05:30 PM'], engagement: 97 },
    { platform: 'facebook', times: ['09:00 AM', '01:00 PM', '06:00 PM'], engagement: 96 },
    { platform: 'instagram', times: ['09:00 AM', '12:30 PM', '06:00 PM'], engagement: 98 },
    { platform: 'bluesky', times: ['09:00 AM', '12:30 PM', '06:30 PM'], engagement: 96 },
    { platform: 'tiktok', times: ['01:00 PM', '05:00 PM', '08:00 PM'], engagement: 97 },
    { platform: 'youtube', times: ['10:00 AM', '03:00 PM', '06:00 PM'], engagement: 93 }
  ],
  Thu: [
    { platform: 'twitter', times: ['09:00 AM', '11:00 AM', '05:30 PM'], engagement: 94 },
    { platform: 'facebook', times: ['09:00 AM', '01:00 PM', '06:30 PM'], engagement: 91 },
    { platform: 'instagram', times: ['09:00 AM', '01:00 PM', '06:30 PM'], engagement: 94 },
    { platform: 'bluesky', times: ['10:00 AM', '01:00 PM', '06:00 PM'], engagement: 93 },
    { platform: 'tiktok', times: ['02:00 PM', '05:00 PM', '08:00 PM'], engagement: 96 },
    { platform: 'youtube', times: ['10:00 AM', '03:00 PM', '06:00 PM'], engagement: 94 }
  ],
  Fri: [
    { platform: 'twitter', times: ['08:30 AM', '11:00 AM', '04:30 PM'], engagement: 88 },
    { platform: 'facebook', times: ['09:00 AM', '12:30 PM', '05:00 PM'], engagement: 87 },
    { platform: 'instagram', times: ['09:00 AM', '12:00 PM', '05:30 PM'], engagement: 91 },
    { platform: 'bluesky', times: ['09:00 AM', '12:00 PM', '05:00 PM'], engagement: 89 },
    { platform: 'tiktok', times: ['03:00 PM', '05:00 PM', '08:30 PM'], engagement: 95 },
    { platform: 'youtube', times: ['10:00 AM', '04:00 PM', '06:30 PM'], engagement: 96 }
  ],
  Sat: [
    { platform: 'twitter', times: ['09:30 AM', '01:00 PM', '06:00 PM'], engagement: 78 },
    { platform: 'facebook', times: ['10:00 AM', '01:30 PM', '07:00 PM'], engagement: 79 },
    { platform: 'instagram', times: ['10:00 AM', '01:30 PM', '07:00 PM'], engagement: 87 },
    { platform: 'bluesky', times: ['11:00 AM', '02:30 PM', '07:00 PM'], engagement: 81 },
    { platform: 'tiktok', times: ['11:00 AM', '04:00 PM', '08:30 PM'], engagement: 92 },
    { platform: 'youtube', times: ['10:00 AM', '02:00 PM', '05:30 PM'], engagement: 90 }
  ],
  Sun: [
    { platform: 'twitter', times: ['10:00 AM', '05:00 PM', '07:30 PM'], engagement: 95 },
    { platform: 'facebook', times: ['10:00 AM', '03:00 PM', '07:00 PM'], engagement: 90 },
    { platform: 'instagram', times: ['10:00 AM', '04:00 PM', '07:00 PM'], engagement: 93 },
    { platform: 'bluesky', times: ['11:00 AM', '04:30 PM', '08:00 PM'], engagement: 94 },
    { platform: 'tiktok', times: ['11:00 AM', '04:00 PM', '08:00 PM'], engagement: 94 },
    { platform: 'youtube', times: ['10:00 AM', '03:00 PM', '07:00 PM'], engagement: 97 }
  ]
};

function formatOptimalUpdatedLabel(isoDateStr) {
  if (!isoDateStr) return '';
  const parts = String(isoDateStr).split('-');
  if (parts.length !== 3) return isoDateStr;
  const monthShorts = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const y = parseInt(parts[0], 10);
  const m = parseInt(parts[1], 10) - 1;
  const d = parseInt(parts[2], 10);
  if (isNaN(y) || isNaN(m) || isNaN(d) || m < 0 || m > 11) return isoDateStr;
  return `${d} ${monthShorts[m]} ${y}`;
}

const MOCK_POSTS = [
  {
    id: 'post-1',
    title: 'CB Socials launch 🚀',
    text: 'Excited to announce the launch of CB Socials! A gorgeous, glassmorphic content dashboard that organizes post schedules and visualizes live preview feeds in real-time. Try it out now! #design #socialmedia #SaaS',
    platforms: ['twitter', 'bluesky', 'facebook'],
    scheduledDate: '2026-06-01',
    scheduledTime: '09:00',
    status: 'Scheduled'
  },
  {
    id: 'post-2',
    title: 'Behind the Scenes snapshot',
    text: 'A sneak peek of the premium dark-theme interface we created for social creators. Minimal design and ultra responsive. Let us know what you think!',
    platforms: ['instagram', 'tiktok'],
    scheduledDate: '2026-05-29',
    scheduledTime: '12:30',
    status: 'Published'
  },
  {
    id: 'post-3',
    title: 'Tips for scheduling engagement',
    text: 'Tip #1: Always check for platform specific character limits. For instance, Twitter has a 280 character ceiling while BlueSky allows up to 300! Aligning your campaigns ensures perfect formatting.',
    platforms: ['twitter', 'bluesky', 'youtube'],
    scheduledDate: '2026-06-03',
    scheduledTime: '18:00',
    status: 'Draft'
  }
];

const MOCK_COPY_LIBRARY = [
  {
    id: 'copy-1',
    title: 'Brand Bio — Short',
    category: 'Bios',
    platforms: ['twitter', 'instagram', 'bluesky'],
    text: 'Carte Blanche — where bold ideas meet beautiful execution. Content that cuts through the noise. 🎯',
    updatedAt: new Date().toISOString()
  },
  {
    id: 'copy-2',
    title: 'Weekly Hook',
    category: 'Hooks',
    platforms: ['tiktok', 'instagram'],
    text: 'This week we\'re talking about something that\'s been on everyone\'s mind. Stay tuned for the full breakdown 👀',
    updatedAt: new Date().toISOString()
  },
  {
    id: 'copy-3',
    title: 'General CTA',
    category: 'CTAs',
    platforms: ['facebook', 'instagram'],
    text: 'Love what you see? Drop a comment below or share this with someone who needs to hear it. 💬',
    updatedAt: new Date().toISOString()
  }
];

const SEED_STORIES = [
  // ── TBC / Unlinked ─────────────────────────────────────────────────────────
  { id: 'story-tbc-1', txDate: 'TBC', title: 'BECOMING DUMA', legalNote: '', copyVersions: ['Copy to be added — import DOCX or edit this story to add copy versions.'], updatedAt: new Date().toISOString() },
  { id: 'story-tbc-2', txDate: 'TBC', title: 'CLONED NUMBER PLATES', legalNote: '', copyVersions: ['Copy to be added — import DOCX or edit this story to add copy versions.'], updatedAt: new Date().toISOString() },
  { id: 'story-tbc-3', txDate: 'TBC', title: 'VILLAGE OF WITCHES', legalNote: '', copyVersions: ['Copy to be added — import DOCX or edit this story to add copy versions.'], updatedAt: new Date().toISOString() },
  { id: 'story-tbc-4', txDate: 'TBC', title: 'MADLANGA 101', legalNote: '', copyVersions: ['Copy to be added — import DOCX or edit this story to add copy versions.'], updatedAt: new Date().toISOString() },
  { id: 'story-tbc-5', txDate: 'TBC', title: 'LONELINESS CLUB', legalNote: '', copyVersions: ['Copy to be added — import DOCX or edit this story to add copy versions.'], updatedAt: new Date().toISOString() },
  { id: 'story-tbc-6', txDate: 'TBC', title: 'PASSION IN ACTION', legalNote: '', copyVersions: ['Copy to be added — import DOCX or edit this story to add copy versions.'], updatedAt: new Date().toISOString() },

  // ── 14 JUNE 2026 ───────────────────────────────────────────────────────────
  { id: 'story-jun14-1', txDate: '14 JUN 2026', title: 'REFORESTING THE CEDERBERG', legalNote: '', copyVersions: ['Copy to be added — import DOCX or edit this story to add copy versions.'], updatedAt: new Date().toISOString() },
  { id: 'story-jun14-2', txDate: '14 JUN 2026', title: 'ROAD TO NOWHERE', legalNote: '', copyVersions: ['Copy to be added — import DOCX or edit this story to add copy versions.'], updatedAt: new Date().toISOString() },
  { id: 'story-jun14-3', txDate: '14 JUN 2026', title: 'THIRST TRAP', legalNote: '', copyVersions: ['Copy to be added — import DOCX or edit this story to add copy versions.'], updatedAt: new Date().toISOString() },

  // ── 7 JUNE 2026 ────────────────────────────────────────────────────────────
  { id: 'story-jun7-1', txDate: '7 JUN 2026', title: 'FUTURE CLINIC', legalNote: '', copyVersions: ['Copy to be added — import DOCX or edit this story to add copy versions.'], updatedAt: new Date().toISOString() },
  { id: 'story-jun7-2', txDate: '7 JUN 2026', title: 'KILLER MIDWIFE', legalNote: '', copyVersions: ['Copy to be added — import DOCX or edit this story to add copy versions.'], updatedAt: new Date().toISOString() },
  { id: 'story-jun7-3', txDate: '7 JUN 2026', title: 'KIRSTENBOSCH COLLAPSE', legalNote: '', copyVersions: ['Copy to be added — import DOCX or edit this story to add copy versions.'], updatedAt: new Date().toISOString() },

  // ── 31 MAY 2026 ────────────────────────────────────────────────────────────
  { id: 'story-1', txDate: '31 MAY 2026', title: 'WRATH OF THE BREEDE', legalNote: '', copyVersions: ['Mud-caked cellars, uprooted trellises, vast expanses of vineyard reduced to swampland. The historic Robertson Wine Valley rebuilds after historic floods.', 'A legacy built by generations of farmers, threatened by historic floods in a matter of hours. What can be saved from the wreckage?', 'It tore through the valley with a force locals have never seen before. More than a million bottles of wine destroyed - livelihoods and legacies threatened. But the community\'s spirit is harder to wash away.'], updatedAt: new Date().toISOString() },
  { id: 'story-2', txDate: '31 MAY 2026', title: 'UNCOOPERATIVE COOPERATIVE', legalNote: 'No mention of Anweskus anywhere (even the filenames, please)', copyVersions: ['They packed up their lives and moved to a remote farm in search of self-governance. But this great trek is ending, for some, in tears.', 'Communal living on the remote West Coast. For some, a dream come true. But now, neighbours are turning on each other in a bitter fight for survival.', 'They were promised an Afrikaner utopia - freedom, ownership and work. Families put everything on the line - but now they are trapped in limbo.', 'It began as a dream of land, work and independence. Families invested everything. But was this remote cooperative ever even legal?'], updatedAt: new Date().toISOString() },
  { id: 'story-3', txDate: '31 MAY 2026', title: 'SKATE A NATION', legalNote: '', copyVersions: ['A skateboard, a stranger, and a journey that went viral - as crowds gather, communities rally and South Africans show up for something good.', 'An American skater set out from Uganda to cross Africa for charity. When his Ugandan teammates were denied SA visas, he pushed on alone. Then South Africa showed up.', 'What does it look like when a community decides to show up? A US skateboarder witnessed the spirit of South Africa.'], updatedAt: new Date().toISOString() },

  // ── 24 MAY 2026 ────────────────────────────────────────────────────────────
  { id: 'story-4', txDate: '24 MAY 2026', title: 'CONTRACT FOR VIOLENCE?', legalNote: 'No mention of Ensure anywhere (even the filenames, please)', copyVersions: ['Brutally beaten, driven away... Months later, he\'s still missing. An isolated incident, or a pattern of violence in plain sight?', 'A public security contract, reports of beatings, and a disappearance. A case of rogue officers, or a campaign of violence?', 'Reports of beatings - then, a brutal assault caught on camera. But no one has been charged. Is a security company targeting activists?', 'An alleged pattern of violence emerges on Durban\'s streets. Activists say warnings were ignored. Are authorities turning a blind eye?'], updatedAt: new Date().toISOString() },
  { id: 'story-5', txDate: '24 MAY 2026', title: 'VENEZUELA: A NATION REAWAKENS', legalNote: '', copyVersions: ['Its authoritarian president is gone, but Venezuela\'s future remains unwritten. A fragile new era of hope and uncertainty.', 'A South African teacher living in Caracas witnessed a nation in collapse... Now, through his eyes, we see Venezuela standing at a crossroads.', 'It\'s a country historically plagued by poverty, inflation and authoritarian government. Now, its future is in flux. A new era is beginning.'], updatedAt: new Date().toISOString() },

  // ── 17 MAY 2026 ────────────────────────────────────────────────────────────
  { id: 'story-6', txDate: '17 MAY 2026', title: 'SHERIFF SHAMBLES', legalNote: '', copyVersions: ['A deep dive into the world of sheriffs where allegations of corruption have surfaced. But the Minister of Justice says there is nothing to see here.', 'They\'re the enforcement arm of the courts, and it can be a lucrative position. But insiders say all is not well in the world of sheriffs.', 'Allegations against a vital arm of the justice system... The minister insists they hold no water. Who holds the truth?'], updatedAt: new Date().toISOString() }
];

// Firebase Client References & Initialization
let firebaseApp = null;
let firebaseAuth = null;
let firestoreDb = null;

const DEFAULT_FIREBASE_CONFIG = {
  apiKey: "AIzaSyCaBKQk602tqk0251lzped5FBf1mx6WxKs",
  authDomain: "cb-socials.firebaseapp.com",
  projectId: "cb-socials",
  storageBucket: "cb-socials.firebasestorage.app",
  messagingSenderId: "201282195290",
  appId: "1:201282195290:web:cd37171760b551e30c2d63",
  measurementId: "G-0P4Q2XCGD0"
};

function initFirebase() {
  const configStr = localStorage.getItem('cbsocials_firebase_config');
  let config = DEFAULT_FIREBASE_CONFIG;
  if (configStr) {
    try {
      config = JSON.parse(configStr);
    } catch (e) {
      console.error('Failed to parse override firebase config, using default:', e);
    }
  }
  
  if (config) {
    try {
      if (window.firebase) {
        if (window.firebase.apps.length === 0) {
          firebaseApp = window.firebase.initializeApp(config);
        } else {
          firebaseApp = window.firebase.app();
        }
        firebaseAuth = window.firebase.auth();
        firestoreDb = window.firebase.firestore();
        console.log('Firebase client initialized successfully.');
      } else {
        console.warn('Firebase library compat CDNs not loaded on window.');
      }
    } catch (e) {
      console.error('Failed to initialize Firebase client:', e);
    }
  }
}

// Keep track of IDs in the process of being deleted on the Firestore backend
const pendingDeletions = new Set();

// Safe localStorage parsing helper
function loadStoredData(key, fallback) {
  try {
    const stored = localStorage.getItem(key);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed !== null) return parsed;
      } catch (jsonErr) {
        // For backwards compatibility where simple strings were saved without JSON.stringify
        return stored;
      }
    }
  } catch (e) {
    console.error(`Error parsing stored data for key "${key}":`, e);
  }
  return fallback;
}

function cleanTextForMatching(t) {
  if (!t) return '';
  return t.trim()
    .replace(/\s+/g, ' ')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .toLowerCase();
}

function isSimilarTitle(titleA, titleB) {
  if (!titleA || !titleB) return false;
  const a = titleA.trim().toUpperCase();
  const b = titleB.trim().toUpperCase();
  if (a === b) return true;
  
  if (a.includes('/') && a.split('/').map(part => part.trim()).some(part => part === b)) {
    return true;
  }
  if (b.includes('/') && b.split('/').map(part => part.trim()).some(part => part === a)) {
    return true;
  }
  
  if (a.startsWith(b) && (a[b.length] === ' ' || a[b.length] === '/')) return true;
  if (b.startsWith(a) && (b[a.length] === ' ' || b[a.length] === '/')) return true;
  
  return false;
}

function cleanDuplicateStories(storiesList) {
  if (!Array.isArray(storiesList)) return [];
  
  const groups = [];
  storiesList.forEach(s => {
    if (!s.title) return;
    let foundGroup = groups.find(g => isSimilarTitle(g[0].title, s.title));
    if (foundGroup) {
      foundGroup.push(s);
    } else {
      groups.push([s]);
    }
  });

  const cleaned = [];
  groups.forEach(group => {
    if (group.length <= 1) {
      cleaned.push(...group);
    } else {
      // Find if there is a populated one (without the placeholder copy)
      const populated = group.filter(s => {
        const firstCopy = s.copyVersions && s.copyVersions[0];
        const hasPlaceholder = firstCopy && (
          (typeof firstCopy === 'string' && firstCopy.includes('Copy to be added')) ||
          (typeof firstCopy === 'object' && firstCopy.text && firstCopy.text.includes('Copy to be added'))
        );
        return !hasPlaceholder;
      });

      if (populated.length > 0) {
        // Keep only the populated version(s)
        cleaned.push(...populated);
      } else {
        // All are placeholder versions, keep the first one
        cleaned.push(group[0]);
      }
    }
  });
  
  return cleaned;
}

function getMergedStories() {
  let loaded = loadStoredData('cbsocials_stories', SEED_STORIES);
  if (!Array.isArray(loaded)) {
    loaded = SEED_STORIES;
  }
  
  let cleaned = cleanDuplicateStories(loaded);
  
  // Ensure every seed story exists in the cleaned list (by title similarity)
  SEED_STORIES.forEach(seed => {
    const exists = cleaned.some(s => s.id === seed.id || isSimilarTitle(s.title, seed.title));
    if (!exists) {
      cleaned.push({ ...seed });
    }
  });
  
  return cleaned.map(s => {
    if (s.txDate) s.txDate = normalizeDateString(s.txDate);
    return s;
  });
}

let appState = {
  posts: loadStoredData('cbsocials_posts', MOCK_POSTS),
  stories: getMergedStories(),
  isDirty: localStorage.getItem('cbsocials_stories_dirty') === 'true',
  storySearch: '',
  collapsedGroups: new Set(loadStoredData('cbsocials_collapsed_groups', [])),
  isFirstStoriesLoad: true,
  activeHubTab: 'stories',
  copyLibrary: loadStoredData('cbsocials_copy_library', MOCK_COPY_LIBRARY),
  activeCopyFilter: 'all',
  activeDay: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][new Date().getDay()],
  searchQuery: '',
  filterPlatform: 'all',
  filterStatus: 'all',
  selectedPreviewPostId: null,
  activePreviewPlatform: 'twitter',
  optimizerMode: 'industry',
  importedAnalytics: loadStoredData('cbsocials_analytics', []),
  analyticsUpdatedAt: loadStoredData('cbsocials_analytics_updated_at', ''),
  calendarNotes: loadStoredData('cbsocials_calendar_notes', []),
  currentCalendarDate: new Date(),
  calendarPlatformFilter: 'all',
  calendarTypeFilter: 'all',
  calendarViewMode: 'week',
  storiesHubCollapsed: loadStoredData('cb_stories_hub_collapsed', false),
  activeOptimizerPlatform: 'instagram',
  // Dec / Jan Content Planner state
  hpSeasonYear: loadStoredData('cb_hp_season_year', getDefaultHolidaySeasonYear()),
  hpPlatform: loadStoredData('cb_hp_platform_v2', 'all'),
  hpViewMode: loadStoredData('cb_hp_view_mode', 'timeline'), // 'timeline' | 'preview'
  hpMonthFilter: 'all', // 'all' | 'dec' | 'jan'
  hpTypeFilter: 'all', // 'all' | 'Gallery' | 'Promo' | 'Live' | 'untyped'
  hpSelectedWeekIdx: 0,
  // News Monitor state
  currentWorkspace: loadStoredData('cb_current_workspace', 'calendar'), // 'calendar' or 'news'
  newsKeywords: loadStoredData('cb_news_keywords', ['eskom', 'corruption', 'load shedding', 'inflation', 'policy', 'delivery']),
  globalNewsKeywords: loadStoredData('cb_global_news_keywords', ['united nations', 'climate change', 'election', 'global economy', 'protest', 'technology']),
  liveNewsFeed: loadStoredData('cb_live_news_feed', []),
  trackedNewsItems: loadStoredData('cb_tracked_news_items', [
    {
      id: 'news-1',
      title: 'City Power faces substation failure in Johannesburg North',
      category: 'delivery',
      source: 'Johannesburg Post',
      summary: 'A critical transformer blew at the local substation this morning, plunging several blocks into blackout. Repairs are estimated to take 24 to 48 hours.',
      timestamp: new Date(Date.now() - 4 * 3600 * 1000).toISOString()
    },
    {
      id: 'news-2',
      title: 'Consumer Price Index rises by 5.4% YoY',
      category: 'consumer',
      source: 'StatsSA Official Report',
      summary: 'Consumer price inflation ticked higher last month, driven primarily by fuel prices and food cost increases. Analysts urge vigilance.',
      timestamp: new Date(Date.now() - 8 * 3600 * 1000).toISOString()
    },
    {
      id: 'news-3',
      title: 'New Parliament bill proposes strict data security norms',
      category: 'policy',
      source: 'Government Gazette',
      summary: 'Draft legislation detailing amendments to digital sovereignty regulations has been officially tabled for open public comment.',
      timestamp: new Date(Date.now() - 20 * 3600 * 1000).toISOString()
    }
  ]),
  activeNewsCategoryFilter: 'all',
  newsSearchQuery: '',
  newsFeedSource: loadStoredData('cb_news_feed_source', 'live-rss'), // 'simulated' or 'live-rss'
  globalNewsFeed: loadStoredData('cb_global_news_feed', []),
  rssFeeds: loadStoredData('cb_rss_feeds', [
    'https://feeds.news24.com/articles/news24/SouthAfrica/rss',
    'https://feeds.news24.com/articles/netwerk24/nuus/rss',
    'https://ewn.co.za/RSS%20Feeds/Latest%20News',
    'https://rss.iol.io/iol/news',
    'https://www.dailymaverick.co.za/feed/',
    'https://maroelamedia.co.za/feed/',
    'https://mg.co.za/feed/',
    'https://businesstech.co.za/news/feed/',
    'https://mybroadband.co.za/news/feed/',
    'https://techcentral.co.za/feed/',
    'https://teeveetee.blogspot.com/feeds/posts/default?alt=rss',
    'https://www.businesslive.co.za/bd/rss',
    'https://www.moneyweb.co.za/feed/',
    'https://www.enca.com/feed/rss/latest-news',
    'https://www.timeslive.co.za/rss/',
    'https://www.dispatchlive.co.za/rss/',
    'https://www.citizen.co.za/feed/',
    'https://www.citizen.co.za/network-news/feed/'
  ]),
  globalRssFeeds: loadStoredData('cb_global_rss_feeds', [
    'https://feeds.bbci.co.uk/news/world/rss.xml',
    'https://rss.cnn.com/rss/edition.rss',
    'https://feeds.skynews.com/feeds/10115.xml',
    'https://www.aljazeera.com/xml/rss/all.xml',
    'https://news.google.com/rss/search?q=source:Reuters&hl=en-US&gl=US&ceid=US:en',
    'https://www.theguardian.com/world/rss',
    'https://rss.nytimes.com/services/xml/rss/nyt/World.xml',
    'https://www.france24.com/en/rss',
    'https://rss.dw.com/rdf/rss-en-all',
    'https://news.google.com/rss/search?q=source:%22The+Washington+Post%22',
    'https://news.google.com/rss/search?q=source:%22Associated+Press%22',
    'https://feeds.npr.org/1001/rss.xml',
    'https://news.google.com/rss/search?q=source:Bloomberg',
    'https://www.amnesty.org/en/feed/',
    'https://www.lemonde.fr/en/rss/une.xml',
    'https://www.bellingcat.com/feed/',
    'https://www.wired.com/feed/rss'
  ]),
  pressReleasesKeywords: loadStoredData('cb_press_releases_keywords', ['press release', 'announcement', 'launch', 'partnership', 'acquisition']),
  pressReleasesNewsFeed: loadStoredData('cb_press_releases_news_feed', []),
  pressReleasesFeeds: loadStoredData('cb_press_releases_feeds', [
    'https://www.da.org.za/feed',
    'https://news.google.com/rss/search?q=%22Economic+Freedom+Fighters%22+OR+source:EFF&hl=en-ZA&gl=ZA&ceid=ZA:en',
    'https://www.anc1912.org.za/feed/',
    'https://news.google.com/rss/search?q=%22uMkhonto+weSizwe%22+OR+%22MK+Party%22&hl=en-ZA&gl=ZA&ceid=ZA:en',
    'https://news.google.com/rss/search?q=%22Inkatha+Freedom+Party%22+OR+source:IFP&hl=en-ZA&gl=ZA&ceid=ZA:en',
    'https://news.google.com/rss/search?q=%22Patriotic+Alliance%22&hl=en-ZA&gl=ZA&ceid=ZA:en',
    'https://www.actionsa.org.za/feed/',
    'https://www.vfplus.org.za/feed',
    'https://cosatu.org.za/feed/',
    'https://news.google.com/rss/search?q=%22South+African+Federation+of+Trade+Unions%22+OR+SAFTU&hl=en-ZA&gl=ZA&ceid=ZA:en',
    'https://tac.org.za/feed/',
    'https://www.outa.co.za/feed',
    'https://www.corruptionwatch.org.za/feed/',
    'https://casac.org.za/feed/',
    'https://section27.org.za/feed/',
    'https://www.sanews.gov.za/rss.xml'
  ])
};

// Sync copy version platforms from scheduled posts
function syncCopyVersionPlatformsFromCalendar() {
  const updatedStoryIds = [];
  appState.stories.forEach(story => {
    let storyUpdated = false;
    if (story.copyVersions) {
      story.copyVersions.forEach((cv, idx) => {
        // Find all calendar posts for this story and copy version
        const posts = appState.posts.filter(p => p.storyId === story.id && p.cvIdx === idx);
        // Gather all platforms from these posts
        const activePlatforms = new Set();
        posts.forEach(p => {
          if (p.platforms) {
            p.platforms.forEach(plat => activePlatforms.add(plat));
          }
        });
        
        const currentPlats = typeof cv === 'string' ? [] : (cv.platforms || []);
        const match = currentPlats.length === activePlatforms.size && currentPlats.every(p => activePlatforms.has(p));
        
        if (!match) {
          storyUpdated = true;
          // Update the copy version platforms
          if (typeof cv === 'string') {
            story.copyVersions[idx] = { text: cv, platforms: Array.from(activePlatforms) };
          } else {
            cv.platforms = Array.from(activePlatforms);
          }
        }
      });
    }
    if (storyUpdated) {
      story.updatedAt = new Date().toISOString();
      updatedStoryIds.push(story.id);
    }
  });
  
  if (updatedStoryIds.length > 0) {
    saveStories(updatedStoryIds);
  }
  renderStoriesHub();
}

// Track IDs with local unsynced changes so a refresh never wipes them & auto-backup only writes deltas
const pendingPostSyncIds = new Set(loadStoredData('cbsocials_posts_pending_ids', []));
const pendingStorySyncIds = new Set(loadStoredData('cbsocials_stories_pending_ids', []));
const pendingCopySyncIds = new Set(loadStoredData('cbsocials_copy_pending_ids', []));
const pendingNoteSyncDates = new Set(loadStoredData('cbsocials_notes_pending_dates', []));
let postsSyncInFlight = 0;
let firestoreQuotaBackoffUntil = 0;

function persistPendingPostSyncIds() {
  try {
    localStorage.setItem('cbsocials_posts_pending_ids', JSON.stringify(Array.from(pendingPostSyncIds)));
  } catch (e) {
    console.error('Error saving pending post sync IDs:', e);
  }
}

function persistPendingExtraSyncIds() {
  try {
    localStorage.setItem('cbsocials_stories_pending_ids', JSON.stringify(Array.from(pendingStorySyncIds)));
    localStorage.setItem('cbsocials_copy_pending_ids', JSON.stringify(Array.from(pendingCopySyncIds)));
    localStorage.setItem('cbsocials_notes_pending_dates', JSON.stringify(Array.from(pendingNoteSyncDates)));
  } catch (e) {
    console.error('Error saving pending extra sync IDs:', e);
  }
}

function isFirestoreQuotaError(err) {
  if (!err) return false;
  const code = String(err.code || '').toLowerCase();
  const msg = String(err.message || '').toLowerCase();
  return code === 'resource-exhausted' || msg.includes('quota exceeded') || msg.includes('resource-exhausted');
}

function withPromiseTimeout(promise, ms = 20000) {
  return Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error('Firestore sync timed out (likely offline or quota backoff)')), ms))
  ]);
}

// Save state to LocalStorage and Firestore
function saveState(postIds = null) {
  try {
    localStorage.setItem('cbsocials_posts', JSON.stringify(appState.posts));
  } catch (e) {
    console.error('Error saving cbsocials_posts to localStorage:', e);
  }

  let idsToSync = [];
  if (postIds !== null) {
    const list = Array.isArray(postIds) ? postIds : [postIds];
    idsToSync = list.filter(Boolean);
    idsToSync.forEach(pid => pendingPostSyncIds.add(pid));
    persistPendingPostSyncIds();
  }

  // Trigger cloud sync only for changed/pending posts (never rewrite all 1000+ unchanged posts)
  if (idsToSync.length > 0 || pendingPostSyncIds.size > 0) {
    savePostsToCloud(idsToSync.length > 0 ? idsToSync : Array.from(pendingPostSyncIds));
  }

  try {
    updateStats();
  } catch (e) {
    console.error('Error updating stats:', e);
  }
  try {
    syncCopyVersionPlatformsFromCalendar();
  } catch (e) {
    console.error('Error syncing copy version platforms:', e);
  }
}

function deletePost(id) {
  const post = appState.posts.find(p => p.id === id);
  pendingPostSyncIds.delete(id);
  persistPendingPostSyncIds();

  if (post) {
    const storyId = post.storyId;
    const cvIdx = post.cvIdx;
    const platforms = post.platforms || [];
    
    appState.posts = appState.posts.filter(p => p.id !== id);
    if (appState.selectedPreviewPostId === id) {
      appState.selectedPreviewPostId = null;
    }
    try {
      localStorage.setItem('cbsocials_posts', JSON.stringify(appState.posts));
      updateStats();
      syncCopyVersionPlatformsFromCalendar();
    } catch (e) {
      console.error('Error updating local state after delete:', e);
    }
    if (firestoreDb) {
      deletePostFromDb(id);
    }
    
    // Recalculate and untoggle platforms in the hub if they are no longer scheduled anywhere for this version
    if (storyId && cvIdx !== undefined) {
      const story = appState.stories.find(s => s.id === storyId);
      if (story) {
        let cvObj = story.copyVersions[cvIdx];
        if (cvObj && typeof cvObj === 'object' && cvObj.platforms) {
          let updated = false;
          platforms.forEach(plat => {
            const otherScheduled = appState.posts.some(p => 
              p.storyId === storyId && 
              p.cvIdx === cvIdx && 
              p.platforms && p.platforms.includes(plat)
            );
            if (!otherScheduled) {
              const idx = cvObj.platforms.indexOf(plat);
              if (idx !== -1) {
                cvObj.platforms.splice(idx, 1);
                updated = true;
              }
            }
          });
          
          if (updated) {
            story.updatedAt = new Date().toISOString();
            saveStories([storyId]);
            renderStoriesHub();
          }
        }
      }
    }
  } else {
    appState.posts = appState.posts.filter(p => p.id !== id);
  }
  
  renderDrafts();
  renderCalendar();
  renderFeedSimulator();
  renderHolidayPlanner();
  showToast('Post deleted.');
}

async function saveStories(storyIds = null, localOnly = false) {
  try {
    appState.isDirty = true;
    localStorage.setItem('cbsocials_stories_dirty', 'true');
    localStorage.setItem('cbsocials_stories', JSON.stringify(appState.stories));
    console.log('Stories saved to localStorage (dirty state). Total:', appState.stories.length);
    
    if (localOnly) {
      appState.isDirty = false;
      localStorage.removeItem('cbsocials_stories_dirty');
      return;
    }
    
    if (firebaseAuth && firestoreDb) {
      const user = firebaseAuth.currentUser;
      if (user) {
        let storiesToSave = appState.stories;
        
        if (storyIds !== null) {
          const idsSet = new Set(Array.isArray(storyIds) ? storyIds : [storyIds]);
          storiesToSave = appState.stories.filter(s => idsSet.has(s.id));
        }
        
        if (storiesToSave.length > 0) {
          const chunkSize = 200;
          for (let i = 0; i < storiesToSave.length; i += chunkSize) {
            const chunk = storiesToSave.slice(i, i + chunkSize);
            const batch = firestoreDb.batch();
            chunk.forEach(s => {
              const docRef = firestoreDb.collection('stories').doc(s.id);
              batch.set(docRef, {
                id: s.id,
                txDate: s.txDate ? normalizeDateString(s.txDate) : 'TBC',
                title: s.title || '',
                legalNote: s.legalNote || '',
                copyVersions: s.copyVersions || [],
                updatedAt: s.updatedAt || new Date().toISOString(),
                userId: user.uid
              });
            });
            await batch.commit();
          }
          console.log(`Synced ${storiesToSave.length} stories to Firestore.`);
        }
        
        appState.isDirty = false;
        localStorage.removeItem('cbsocials_stories_dirty');
        console.log('Stories synced to Firestore successfully.');
        showToast('Stories synced to Cloud successfully!');
      }
    }
  } catch (e) {
    console.error('Error saving cbsocials_stories to Firestore:', e);
    showToast('Sync error: ' + e.message);
  }
}


function saveCopyLibrary(itemIds = null) {
  localStorage.setItem('cbsocials_copy_library', JSON.stringify(appState.copyLibrary));
  
  if (firebaseAuth && firestoreDb && firebaseAuth.currentUser) {
    let toSave = appState.copyLibrary;
    if (itemIds !== null) {
      const idsSet = new Set(Array.isArray(itemIds) ? itemIds : [itemIds]);
      toSave = appState.copyLibrary.filter(c => idsSet.has(c.id));
    }
    
    if (toSave.length > 0) {
      const batch = firestoreDb.batch();
      toSave.forEach(c => {
        const docRef = firestoreDb.collection('copy_library').doc(c.id);
        batch.set(docRef, {
          id: c.id,
          title: c.title || '',
          category: c.category || 'General',
          platforms: c.platforms || [],
          text: c.text || '',
          updatedAt: c.updatedAt || new Date().toISOString()
        });
      });
      batch.commit()
        .then(() => console.log('Copy Library templates saved to Firestore.'))
        .catch(err => console.error('Error saving copy library batch:', err));
    }
  }
}

// 2. DOM Elements
const elements = {
  dayTabsList: document.getElementById('day-tabs-list'),
  suggestionsGrid: document.getElementById('suggestions-grid'),
  draftsGrid: document.getElementById('drafts-grid'),
  draftsEmptyState: document.getElementById('drafts-empty-state'),
  searchInput: document.getElementById('search-input'),
  filterPlatform: document.getElementById('filter-platform'),
  filterStatus: document.getElementById('filter-status'),
  btnNewPost: document.getElementById('btn-new-post'),
  btnEmptyCreate: document.getElementById('btn-empty-create'),
  postModal: document.getElementById('post-modal'),
  modalTitle: document.getElementById('modal-title'),
  btnModalClose: document.getElementById('btn-modal-close'),
  btnModalCancel: document.getElementById('btn-modal-cancel'),
  btnModalDelete: document.getElementById('btn-modal-delete'),
  postForm: document.getElementById('post-form'),
  formPostId: document.getElementById('form-post-id'),
  formPostTitle: document.getElementById('form-post-title'),
  formPostDate: document.getElementById('form-post-date'),
  formPostTime: document.getElementById('form-post-time'),
  btnToggleAsap: document.getElementById('btn-toggle-asap'),
  formPostStatus: document.getElementById('form-post-status'),
  formPostType: document.getElementById('form-post-type'),
  formPostTypeSelector: document.getElementById('form-post-type-selector'),
  formPostAssetNote: document.getElementById('form-post-asset-note'),
  formPostText: document.getElementById('form-post-text'),
  formAutoCtaHint: document.getElementById('form-auto-cta-hint'),
  formCharCount: document.getElementById('form-char-count'),
  limitsWarnings: document.getElementById('limits-warnings'),
  feedSimulatorBody: document.getElementById('feed-simulator-body'),
  toast: document.getElementById('toast'),
  btnThemeToggle: document.getElementById('btn-theme-toggle'),
  countTotal: document.getElementById('count-total'),
  countScheduled: document.getElementById('count-scheduled'),
  countPublished: document.getElementById('count-published'),
  // Mode selectors & CSV elements
  modeIndustry: document.getElementById('mode-industry'),
  modeCustom: document.getElementById('mode-custom'),
  csvDropzone: document.getElementById('csv-dropzone'),
  csvFileInput: document.getElementById('csv-file-input'),
  csvBrowseTrigger: document.getElementById('csv-browse-trigger'),
  // Copy Library elements
  btnAddCopyItem: document.getElementById('btn-add-copy-item'),
  copyLibraryList: document.getElementById('copy-library-list'),
  copyLibraryEmpty: document.getElementById('copy-library-empty'),
  copyLibFilters: document.getElementById('copy-lib-filters'),
  copyItemModal: document.getElementById('copy-item-modal'),
  copyItemModalTitle: document.getElementById('copy-item-modal-title'),
  btnCopyItemModalClose: document.getElementById('btn-copy-item-modal-close'),
  btnCopyItemCancel: document.getElementById('btn-copy-item-cancel'),
  copyItemForm: document.getElementById('copy-item-form'),
  copyItemFormId: document.getElementById('copy-item-form-id'),
  copyItemFormTitle: document.getElementById('copy-item-form-title'),
  copyItemFormCategory: document.getElementById('copy-item-form-category'),
  copyItemFormText: document.getElementById('copy-item-form-text'),
  copyItemCharCount: document.getElementById('copy-item-char-count'),
  // Stories Hub elements
  storiesHubList: document.getElementById('stories-hub-list'),
  storiesHubEmpty: document.getElementById('stories-hub-empty'),
  storySearchInput: document.getElementById('story-search-input'),
  btnAddStory: document.getElementById('btn-add-story'),
  btnImportDocx: document.getElementById('btn-import-docx'),
  docxFileInput: document.getElementById('docx-file-input'),
  storyModal: document.getElementById('story-modal'),
  storyModalTitle: document.getElementById('story-modal-title'),
  btnStoryModalClose: document.getElementById('btn-story-modal-close'),
  btnStoryCancel: document.getElementById('btn-story-cancel'),
  storyForm: document.getElementById('story-form'),
  storyFormId: document.getElementById('story-form-id'),
  storyFormTxdate: document.getElementById('story-form-txdate'),
  storyFormTitle: document.getElementById('story-form-title'),
  storyFormLegal: document.getElementById('story-form-legal'),
  storyFormVersionsList: document.getElementById('story-copy-versions-list'),
  btnAddCopyVersion: document.getElementById('btn-add-copy-version'),
  hubTabStories: document.getElementById('hub-tab-stories'),
  hubTabDrafts: document.getElementById('hub-tab-drafts'),
  btnStoriesCollapseAll: document.getElementById('btn-stories-collapse-all'),
  btnStoriesExpandAll: document.getElementById('btn-stories-expand-all'),
  hubPanelStories: document.getElementById('hub-panel-stories'),
  hubPanelDrafts: document.getElementById('hub-panel-drafts'),
  btnCalendarPrev: document.getElementById('btn-calendar-prev'),
  btnCalendarNext: document.getElementById('btn-calendar-next'),
  btnCalendarToday: document.getElementById('btn-calendar-today'),
  btnToggleStoriesHub: document.getElementById('btn-toggle-stories-hub'),
  toggleStoriesHubLabel: document.getElementById('toggle-stories-hub-label'),
  calPlatformTabs: document.getElementById('cal-platform-tabs'),
  calTypeSummary: document.getElementById('cal-type-summary'),
  calTypeFilterGroup: document.getElementById('cal-type-filter-group'),
  optUpdatedBadge: document.getElementById('opt-updated-badge'),
  optUpdatedText: document.getElementById('opt-updated-text'),
  calendarMonthTitle: document.getElementById('calendar-month-title'),
  calendarGrid: document.getElementById('calendar-grid'),
  calendarNoteModal: document.getElementById('calendar-note-modal'),
  calendarNoteModalTitle: document.getElementById('calendar-note-modal-title'),
  btnCalendarNoteClose: document.getElementById('btn-calendar-note-close'),
  btnCalendarNoteCancel: document.getElementById('btn-calendar-note-cancel'),
  btnCalendarNoteDelete: document.getElementById('btn-calendar-note-delete'),
  calendarNoteForm: document.getElementById('calendar-note-form'),
  calendarNoteDate: document.getElementById('calendar-note-date'),
  calendarNoteText: document.getElementById('calendar-note-text'),

  // Push to Calendar elements
  pushCalendarModal: document.getElementById('push-calendar-modal'),
  pushCalendarForm: document.getElementById('push-calendar-form'),
  pushCalendarStoryId: document.getElementById('push-calendar-story-id'),
  pushCalendarCvIdx: document.getElementById('push-calendar-cv-idx'),
  pushCalendarCopyPreview: document.getElementById('push-calendar-copy-preview'),
  pushAutoCtaHint: document.getElementById('push-auto-cta-hint'),
  pushCalendarPlatformsContainer: document.getElementById('push-calendar-platforms-container'),
  pushPlatformsSelector: document.getElementById('push-platforms-selector'),
  pushPostType: document.getElementById('push-post-type'),
  pushPostTypeSelector: document.getElementById('push-post-type-selector'),
  pushPostAssetNote: document.getElementById('push-post-asset-note'),
  btnPushCalendarSave: document.getElementById('btn-push-calendar-save'),
  btnPushCalendarClose: document.getElementById('btn-push-calendar-close'),
  btnPushCalendarCancel: document.getElementById('btn-push-calendar-cancel'),

  // Help Guide Modal
  btnHelpToggle: document.getElementById('btn-help-toggle'),
  helpModal: document.getElementById('help-modal'),
  btnHelpModalClose: document.getElementById('btn-help-modal-close'),
  btnHelpCloseOk: document.getElementById('btn-help-close-ok'),

  // Supabase Database & Auth Elements
  btnDbStatus: document.getElementById('btn-db-status'),
  dbStatusDot: document.getElementById('db-status-dot'),
  dbStatusText: document.getElementById('db-status-text'),
  btnBackupStatus: document.getElementById('btn-backup-status'),
  backupStatusText: document.getElementById('backup-status-text'),
  btnLocalBackup: document.getElementById('btn-local-backup'),
  localBackupModal: document.getElementById('local-backup-modal'),
  localBackupCounts: document.getElementById('local-backup-counts'),
  btnLocalBackupClose: document.getElementById('btn-local-backup-close'),
  btnLocalBackupCancel: document.getElementById('btn-local-backup-cancel'),
  btnExportJsonBackup: document.getElementById('btn-export-json-backup'),
  btnImportJsonBackup: document.getElementById('btn-import-json-backup'),
  jsonBackupFileInput: document.getElementById('json-backup-file-input'),
  btnLogout: document.getElementById('btn-logout'),
  
  authOverlay: document.getElementById('auth-overlay'),
  authForm: document.getElementById('auth-form'),
  authEmail: document.getElementById('auth-email'),
  authPassword: document.getElementById('auth-password'),
  btnAuthSubmit: document.getElementById('btn-auth-submit'),
  btnAuthToggle: document.getElementById('btn-auth-toggle'),
  authToggleText: document.getElementById('auth-toggle-text'),
  authTitle: document.getElementById('auth-title'),
  authSubtitle: document.getElementById('auth-subtitle'),
  btnAuthDbConfig: document.getElementById('btn-auth-db-config'),

  dbSettingsModal: document.getElementById('db-settings-modal'),
  dbSettingsForm: document.getElementById('db-settings-form'),
  dbFirebaseConfig: document.getElementById('db-firebase-config'),
  btnDbSettingsCancel: document.getElementById('btn-db-settings-cancel'),
  btnDbSettingsClose: document.getElementById('btn-db-settings-close'),

  // Workspace Navigation & Dec/Jan Planner DOM elements
  navBtnCalendar: document.getElementById('nav-btn-calendar'),
  navBtnHolidayPlanner: document.getElementById('nav-btn-holiday-planner'),
  holidayPlannerWorkspace: document.getElementById('holiday-planner-workspace'),
  hpSeasonPrev: document.getElementById('hp-season-prev'),
  hpSeasonNext: document.getElementById('hp-season-next'),
  hpSeasonLabel: document.getElementById('hp-season-label'),
  hpTypeSummary: document.getElementById('hp-type-summary'),
  hpViewTimeline: document.getElementById('hp-view-timeline'),
  hpViewPreview: document.getElementById('hp-view-preview'),
  hpBtnSchedulePost: document.getElementById('hp-btn-schedule-post'),
  hpPlatformTabs: document.getElementById('hp-platform-tabs'),
  hpTypeFilterGroup: document.getElementById('hp-type-filter-group'),
  hpWeekStrip: document.getElementById('hp-week-strip'),
  hpTimelineContainer: document.getElementById('hp-timeline-container'),
  hpPreviewContainer: document.getElementById('hp-preview-container'),
  panelScheduler: document.getElementById('panel-scheduler'),
  dashboardGrid: document.querySelector('.dashboard-grid')
};

// Custom Suggestions Generator based on local parsed CSV data
function getCustomSuggestions() {
  const day = appState.activeDay;
  const analytics = appState.importedAnalytics || [];
  const platforms = ['bluesky', 'facebook', 'instagram', 'tiktok', 'twitter', 'youtube'];
  
  return platforms.map(plat => {
    // Filter points matching platform and day of week
    const matches = analytics.filter(p => p.platform === plat && p.dayOfWeek === day);
    
    let times = [];
    let engagement = 50;
    let isCustom = false;
    
    if (matches.length >= 3) {
      isCustom = true;
      // Group by hour bins and compute engagement
      const bins = {};
      matches.forEach(item => {
        const hour = item.hour;
        if (!bins[hour]) bins[hour] = { count: 0, sum: 0 };
        bins[hour].count++;
        bins[hour].sum += item.engagementCount;
      });
      
      // Sort bins by average engagement
      const sortedHours = Object.keys(bins).sort((a, b) => {
        return (bins[b].sum / bins[b].count) - (bins[a].sum / bins[a].count);
      });
      
      // Take top 3
      const topHours = sortedHours.slice(0, 3);
      times = topHours.map(h => {
        const hourNum = parseInt(h, 10);
        const ampm = hourNum >= 12 ? 'PM' : 'AM';
        const displayHour = hourNum % 12 === 0 ? 12 : hourNum % 12;
        return `${String(displayHour).padStart(2, '0')}:00 ${ampm}`;
      });
      
      // Pad if less than 3 times found
      while (times.length < 3) {
        const defSuggestions = POSTING_SUGGESTIONS[day].find(s => s.platform === plat);
        const nextTime = defSuggestions.times[times.length] || '12:00 PM';
        if (!times.includes(nextTime)) {
          times.push(nextTime);
        } else {
          times.push('09:00 AM');
        }
      }
      
      // Average engagement rate representation
      engagement = Math.min(100, Math.round(Math.max(...matches.map(m => m.engagementCount)) / 10));
      if (engagement < 30) engagement = 65;
    } else {
      // Fallback to industry standard
      const defSuggestions = POSTING_SUGGESTIONS[day].find(s => s.platform === plat);
      times = [...defSuggestions.times];
      engagement = defSuggestions.engagement;
    }
    
    // Sort times chronologically
    times.sort((a, b) => {
      return convertTo24h(a).localeCompare(convertTo24h(b));
    });
    
    return {
      platform: plat,
      times,
      engagement,
      isCustom
    };
  });
}

// 3. Scheduling suggestions renderer
function renderSuggestions() {
  if (!elements.suggestionsGrid) return;
  
  const suggestions = appState.optimizerMode === 'custom' 
    ? getCustomSuggestions() 
    : [...POSTING_SUGGESTIONS[appState.activeDay]];

  const targetPlat = appState.activeOptimizerPlatform || 'instagram';
  const item = suggestions.find(s => s.platform === targetPlat);
  
  elements.suggestionsGrid.innerHTML = '';
  
  if (!item || !item.times || item.times.length === 0) {
    elements.suggestionsGrid.innerHTML = `<span style="font-size: 0.7rem; color: var(--text-muted); padding: 0.2rem 0.5rem;">No suggestions available for this day.</span>`;
    return;
  }

  // Sync active platform tab button state in UI
  document.querySelectorAll('.opt-platform-tab').forEach(tab => {
    tab.classList.toggle('active', tab.dataset.platform === targetPlat);
  });

  const timesHtml = item.times.map(t => `
    <button class="time-pill" data-platform="${targetPlat}" data-time="${t}">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="margin-right: 0.25rem;"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
      ${t}
    </button>
  `).join('');
  
  elements.suggestionsGrid.innerHTML = timesHtml;

  // Attach event listeners to time pills
  elements.suggestionsGrid.querySelectorAll('.time-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      const platform = pill.dataset.platform;
      const timeStr = pill.dataset.time;
      openNewPostModalForSuggested(platform, timeStr);
    });
  });

  // Update "Updated: <date>" indicator right next to the optimal times
  if (elements.optUpdatedText && elements.optUpdatedBadge) {
    if (appState.optimizerMode === 'custom' && item.isCustom && appState.analyticsUpdatedAt) {
      const formatted = formatOptimalUpdatedLabel(appState.analyticsUpdatedAt);
      elements.optUpdatedText.textContent = `Updated: ${formatted}`;
      elements.optUpdatedBadge.title = `Custom analytics CSV last updated on ${formatted}`;
    } else {
      const formatted = formatOptimalUpdatedLabel(OPTIMAL_TIMES_LAST_UPDATED);
      elements.optUpdatedText.textContent = `Updated: ${formatted}`;
      elements.optUpdatedBadge.title = `Optimal upload times last updated on ${formatted} (${OPTIMAL_TIMES_SOURCE}) · Checked every Monday`;
    }
  }
}

// Convert 12 hour AM/PM string to 24h format for HTML time input
function convertTo24h(time12h) {
  const [time, modifier] = time12h.split(' ');
  let [hours, minutes] = time.split(':');
  if (hours === '12') {
    hours = '00';
  }
  if (modifier === 'PM') {
    hours = parseInt(hours, 10) + 12;
  }
  return `${String(hours).padStart(2, '0')}:${minutes}`;
}

function updateFormOptimumTimes() {
  const container = document.getElementById('form-optimum-times-container');
  if (!container) return;
  container.innerHTML = '';
  
  const dateVal = elements.formPostDate.value;
  if (!dateVal) return;
  let d;
  if (typeof dateVal === 'string' && dateVal.includes('-')) {
    const parts = dateVal.split('-');
    d = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10), 12, 0, 0);
  } else {
    d = new Date(dateVal);
  }
  if (isNaN(d.getTime())) return;
  
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const dayName = dayNames[d.getDay()];
  
  // Get all checked platforms
  const checkedPlats = [];
  document.querySelectorAll('input[name="form-platforms"]:checked').forEach(cb => {
    checkedPlats.push(cb.value);
  });
  
  if (checkedPlats.length === 0) return;
  
  // Get suggestions for each selected platform
  const allTimesMap = new Map(); // Keep track of unique times and their platform sources
  checkedPlats.forEach(plat => {
    let platTimes = [];
    if (appState.optimizerMode === 'custom') {
      platTimes = getCustomSuggestions().find(s => s.platform === plat)?.times || [];
    } else {
      platTimes = POSTING_SUGGESTIONS[dayName]?.find(s => s.platform === plat)?.times || [];
    }
    platTimes.forEach(tStr => {
      if (!allTimesMap.has(tStr)) {
        allTimesMap.set(tStr, []);
      }
      allTimesMap.get(tStr).push(plat);
    });
  });
  
  if (allTimesMap.size > 0) {
    container.innerHTML = `
      <span style="font-size:0.62rem; color:var(--text-muted); text-transform:uppercase; font-weight:700; margin-right:0.25rem; width:100%; display:block; margin-bottom:0.15rem;">Optimum Times:</span>
    `;
    
    // Sort times
    const sortedTimes = Array.from(allTimesMap.keys()).sort((a, b) => {
      return convertTo24h(a).localeCompare(convertTo24h(b));
    });
    
    sortedTimes.forEach(tStr => {
      const timeVal = convertTo24h(tStr);
      const platforms = allTimesMap.get(tStr);
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = 'form-optimum-pill';
      pill.style.cssText = `
        background: rgba(255,255,255,0.06);
        border: 1px solid var(--border-glass);
        color: var(--text-secondary);
        font-size: 0.62rem;
        padding: 0.15rem 0.45rem;
        border-radius: 4px;
        cursor: pointer;
        transition: all 0.15s ease;
      `;
      
      let badgeIndicators = platforms.map(pl => {
        let name = '';
        if (pl === 'twitter') name = 'X';
        else if (pl === 'bluesky') name = 'BS';
        else if (pl === 'instagram') name = 'IG';
        else if (pl === 'facebook') name = 'FB';
        else if (pl === 'tiktok') name = 'TT';
        else if (pl === 'youtube') name = 'YT';
        return name;
      }).join(', ');
      
      pill.innerHTML = `${tStr} <span style="font-size:0.55rem; color:var(--text-muted);">(${badgeIndicators})</span>`;
      pill.addEventListener('click', () => {
        elements.formPostTime.value = timeVal;
        
        container.querySelectorAll('.form-optimum-pill').forEach(p => {
          p.style.background = 'rgba(255,255,255,0.06)';
          p.style.borderColor = 'var(--border-glass)';
          p.style.color = 'var(--text-secondary)';
        });
        pill.style.background = 'var(--primary)';
        pill.style.borderColor = 'var(--primary)';
        pill.style.color = '#fff';
      });
      container.appendChild(pill);
    });
  }
}

function updatePushOptimumTimes(plat, dateVal) {
  const container = document.getElementById(`push-optimum-${plat}`);
  if (!container) return;
  container.innerHTML = '';
  
  if (!dateVal) return;
  let d;
  if (typeof dateVal === 'string' && dateVal.includes('-')) {
    const parts = dateVal.split('-');
    d = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10), 12, 0, 0);
  } else {
    d = new Date(dateVal);
  }
  if (isNaN(d.getTime())) return;
  
  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const dayName = dayNames[d.getDay()];
  
  // Find suggestions for this day and platform
  let suggestions = [];
  if (appState.optimizerMode === 'custom') {
    suggestions = getCustomSuggestions().find(s => s.platform === plat)?.times || [];
  } else {
    suggestions = POSTING_SUGGESTIONS[dayName]?.find(s => s.platform === plat)?.times || [];
  }
  
  if (suggestions.length > 0) {
    container.innerHTML = `
      <span style="font-size:0.72rem; color:var(--text-muted); text-transform:uppercase; font-weight:700; margin-right:0.35rem;">Optimum:</span>
    `;
    suggestions.forEach(tStr => {
      const timeVal = convertTo24h(tStr);
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = 'push-optimum-pill';
      pill.style.cssText = `
        background: rgba(255,255,255,0.06);
        border: 1px solid var(--border-glass);
        color: var(--text-secondary);
        font-size: 0.82rem;
        font-weight: 600;
        padding: 0.25rem 0.65rem;
        border-radius: 6px;
        cursor: pointer;
        transition: all 0.15s ease;
      `;
      pill.innerHTML = tStr;
      pill.addEventListener('click', () => {
        const timeInput = document.getElementById(`push-time-${plat}`);
        if (timeInput) {
          timeInput.value = timeVal;
        }
        // Highlight selected pill
        container.querySelectorAll('.push-optimum-pill').forEach(p => {
          p.style.background = 'rgba(255,255,255,0.06)';
          p.style.borderColor = 'var(--border-glass)';
          p.style.color = 'var(--text-secondary)';
        });
        pill.style.background = 'var(--primary)';
        pill.style.borderColor = 'var(--primary)';
        pill.style.color = '#fff';
      });
      container.appendChild(pill);
    });
  } else {
    container.innerHTML = `<span style="font-size:0.62rem; color:var(--text-muted);">No suggestions for this day</span>`;
  }
}

// Map day of week name to the upcoming calendar date
function getNextDateForDay(dayName) {
  const daysMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const targetDay = daysMap[dayName];
  const today = new Date();
  const currentDay = today.getDay();
  
  let distance = targetDay - currentDay;
  if (distance < 0) distance += 7; // Target day next week if it already passed this week
  
  const targetDate = new Date(today);
  targetDate.setDate(today.getDate() + distance);
  return targetDate.toISOString().split('T')[0];
}

function openNewPostModalForSuggested(platform, time12h) {
  resetPostForm();
  
  // Set values based on suggestion
  elements.formPostDate.value = getNextDateForDay(appState.activeDay);
  elements.formPostTime.value = convertTo24h(time12h);
  elements.formPostStatus.value = 'Scheduled';
  
  // Set platform checkbox
  document.querySelectorAll('input[name="form-platforms"]').forEach(cb => {
    cb.checked = (cb.value === platform);
    // Trigger styling change
    cb.dispatchEvent(new Event('change'));
  });

  elements.modalTitle.textContent = 'Create Suggested Draft';
  elements.postModal.style.display = 'flex';
  updateWarnings();
}

// 4. Copy Drafts Hub Renderer
function renderDrafts() {
  const scrollContainer = elements.draftsGrid ? elements.draftsGrid.closest('.drafts-list-container') : null;
  const prevScrollTop = scrollContainer ? scrollContainer.scrollTop : 0;
  const query = appState.searchQuery.toLowerCase();
  
  const filteredPosts = appState.posts.filter(post => {
    if (!post) return false;
    const matchesSearch = post.title.toLowerCase().includes(query) || post.text.toLowerCase().includes(query);
    const matchesPlatform = appState.filterPlatform === 'all' || (post.platforms && post.platforms.includes(appState.filterPlatform));
    const matchesStatus = appState.filterStatus === 'all' || post.status === appState.filterStatus;
    
    return matchesSearch && matchesPlatform && matchesStatus;
  });

  if (filteredPosts.length === 0) {
    elements.draftsGrid.innerHTML = '';
    elements.draftsEmptyState.style.display = 'flex';
    return;
  }

  elements.draftsEmptyState.style.display = 'none';
  const frag = document.createDocumentFragment();

  filteredPosts.forEach(post => {
    const card = document.createElement('div');
    card.className = `draft-card ${appState.selectedPreviewPostId === post.id ? 'active-preview-card' : ''}`;
    
    // Character Limit checks
    let limitBadgesHTML = '';
    const platformsList = post.platforms || [];
    platformsList.forEach(plat => {
      const config = PLATFORMS_CONFIG[plat];
      if (!config) return;
      const count = post.text.length;
      let warningClass = '';
      if (count > config.limit) {
        warningClass = 'danger';
      } else if (count > config.limit * 0.9) {
        warningClass = 'warning';
      }
      
      limitBadgesHTML += `
        <span class="mini-counter-badge ${warningClass}">
          ${config.name.split('/')[0]}: ${count}/${config.limit}
        </span>
      `;
    });

    const formattedTime = post.scheduledDate ? `${post.scheduledDate} @ ${post.scheduledTime}` : 'Not scheduled';
    const typeBadgeHTML = renderPostTypeBadgeHtml(post.postType);

    card.innerHTML = `
      <div class="draft-card-header">
        <div class="draft-title">${escapeHtml(post.title)}</div>
        <div style="display:flex; align-items:center; gap:0.35rem; flex-shrink:0;">
          ${typeBadgeHTML}
          <div class="status-indicator status-${post.status.toLowerCase()}">
            <span class="status-dot"></span>
            <span>${post.status}</span>
          </div>
        </div>
      </div>
      
      <div class="draft-body">${escapeHtml(post.text)}</div>
      
      <div class="draft-platforms">
        ${platformsList.map(plat => {
          const config = PLATFORMS_CONFIG[plat];
          return `<span class="mini-badge" style="background: ${config.color}">${config.name}</span>`;
        }).join('')}
      </div>

      <div class="card-counter-row">
        ${limitBadgesHTML}
      </div>

      <div class="draft-meta">
        <div class="draft-time">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          <span>${formattedTime}</span>
        </div>
      </div>

      <div class="draft-actions">
        <button class="btn btn-outline btn-sm btn-action-preview" data-id="${post.id}">Preview Feed</button>
        <button class="btn btn-outline btn-sm btn-action-copy" data-id="${post.id}">Copy Copy</button>
        <button class="btn btn-outline btn-sm btn-action-edit" data-id="${post.id}">Edit</button>
        <button class="btn btn-outline btn-sm btn-action-delete" style="color: var(--color-danger); border-color: rgba(239,68,68,0.2)" data-id="${post.id}">Delete</button>
      </div>
    `;

    // Highlight selected card if it matches preview ID
    if (appState.selectedPreviewPostId === post.id) {
      card.style.borderColor = 'var(--primary)';
      card.style.background = 'var(--card-hover-bg)';
    }

    frag.appendChild(card);
  });

  elements.draftsGrid.replaceChildren(frag);
  if (scrollContainer) scrollContainer.scrollTop = prevScrollTop;

  // Attach Action Button Handlers
  elements.draftsGrid.querySelectorAll('.btn-action-preview').forEach(btn => {
    btn.addEventListener('click', (e) => {
      appState.selectedPreviewPostId = btn.dataset.id;
      renderDrafts();
      renderFeedSimulator();
    });
  });

  elements.draftsGrid.querySelectorAll('.btn-action-copy').forEach(btn => {
    btn.addEventListener('click', () => {
      const post = appState.posts.find(p => p.id === btn.dataset.id);
      if (post) {
        navigator.clipboard.writeText(post.text).then(() => {
          showToast('Copy text copied to clipboard!');
        });
      }
    });
  });

  elements.draftsGrid.querySelectorAll('.btn-action-edit').forEach(btn => {
    btn.addEventListener('click', () => {
      openEditPostModal(btn.dataset.id);
    });
  });

  elements.draftsGrid.querySelectorAll('.btn-action-delete').forEach(btn => {
    btn.addEventListener('click', () => {
      if (confirm('Are you sure you want to delete this post draft?')) {
        deletePost(btn.dataset.id);
      }
    });
  });
}

// Helper to escape HTML tags
function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// 5. Mock Preview Simulator Feed Renderer
function renderFeedSimulator() {
  const feed = elements.feedSimulatorBody;
  if (!feed) return;
  
  if (!appState.selectedPreviewPostId) {
    feed.innerHTML = `
      <div class="preview-placeholder">
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="22" y2="7"/><line x1="2" y1="17" x2="22" y2="17"/></svg>
        <p>Select "Preview Feed" on a post draft card to preview simulated live output.</p>
      </div>
    `;
    return;
  }

  const post = appState.posts.find(p => p.id === appState.selectedPreviewPostId);
  if (!post) {
    appState.selectedPreviewPostId = null;
    renderFeedSimulator();
    return;
  }

  const activePlatform = appState.activePreviewPlatform;
  
  // Custom styling rendering based on selected simulator platform
  if (activePlatform === 'twitter') {
    feed.innerHTML = `
      <div class="sim-tweet">
        <div class="sim-user-row">
          <div class="sim-avatar">CB</div>
          <div class="sim-user-info">
            <span class="sim-display-name">CB Socials <svg width="12" height="12" viewBox="0 0 24 24" fill="#1da1f2"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg></span>
            <span class="sim-handle">@cb_socials</span>
          </div>
        </div>
        <div class="sim-text">${formatHashtagsAndLinks(escapeHtml(post.text))}</div>
        <div class="sim-footer">
          <span>9:41 AM · ${post.scheduledDate || 'Today'} · CB Socials Scheduler</span>
        </div>
      </div>
    `;
  } else if (activePlatform === 'bluesky') {
    feed.innerHTML = `
      <div class="sim-bluesky">
        <div class="sim-user-row">
          <div class="sim-avatar">🦋</div>
          <div class="sim-user-info">
            <span class="sim-display-name">cbsocials.bsky.social</span>
            <span class="sim-handle">@cbsocials.bsky.social</span>
          </div>
        </div>
        <div class="sim-text">${formatHashtagsAndLinks(escapeHtml(post.text))}</div>
        <div class="sim-footer">
          <span>9:41 AM · ${post.scheduledDate || 'Today'}</span>
        </div>
      </div>
    `;
  } else if (activePlatform === 'instagram') {
    feed.innerHTML = `
      <div class="sim-instagram">
        <div class="sim-ig-header">
          <div class="sim-ig-avatar">
            <div class="sim-ig-avatar-inner">IG</div>
          </div>
          <span style="font-weight: 700; font-size: 0.75rem;">cb_socials</span>
        </div>
        <div class="sim-ig-image-placeholder">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
          <span style="font-size: 0.7rem; font-weight: 600;">Post Image / Media Placeholder</span>
        </div>
        <div class="sim-ig-actions">
          <span style="color: red; font-size: 0.95rem;">♥</span>
          <span style="font-size: 0.95rem;">💬</span>
          <span style="font-size: 0.95rem;">✈</span>
        </div>
        <div class="sim-ig-caption">
          <span class="sim-ig-user">cb_socials</span>${formatHashtagsAndLinks(escapeHtml(post.text))}
        </div>
      </div>
    `;
  } else if (activePlatform === 'facebook') {
    feed.innerHTML = `
      <div class="sim-facebook">
        <div class="sim-fb-header">
          <div class="sim-fb-avatar">FB</div>
          <div class="sim-fb-meta">
            <span class="sim-fb-name">CB Socials Hub</span>
            <span class="sim-fb-time">${post.scheduledDate || 'Today'} at 9:41 AM · 🌐</span>
          </div>
        </div>
        <div class="sim-fb-text">${formatHashtagsAndLinks(escapeHtml(post.text))}</div>
      </div>
    `;
  }
}

function formatHashtagsAndLinks(text) {
  return text
    .replace(/(#[a-zA-Z0-9_]+)/g, '<span style="color: var(--primary)">$1</span>')
    .replace(/(@[a-zA-Z0-9_]+)/g, '<span style="color: var(--primary)">$1</span>')
    .replace(/(https?:\/\/[^\s]+)/g, '<span style="text-decoration: underline; color: var(--color-bluesky)">$1</span>');
}

// 6. Stats Calculator
function updateStats() {
  const total = appState.posts.length;
  const scheduled = appState.posts.filter(p => p.status === 'Scheduled').length;
  const published = appState.posts.filter(p => p.status === 'Published').length;

  if (elements.countTotal) elements.countTotal.textContent = total;
  if (elements.countScheduled) elements.countScheduled.textContent = scheduled;
  if (elements.countPublished) elements.countPublished.textContent = published;
}

function renderPostTypeBadgeHtml(postType) {
  if (!postType || !POST_TYPES_CONFIG[postType]) return '';
  const cfg = POST_TYPES_CONFIG[postType];
  return `<span class="post-type-badge ${cfg.cssClass}">${cfg.label}</span>`;
}

function updateFormAutoCtaHint() {
  if (!elements.formAutoCtaHint) return;
  const postType = elements.formPostType ? elements.formPostType.value : '';
  const dateVal = elements.formPostDate ? elements.formPostDate.value : '';
  const text = elements.formPostText ? elements.formPostText.value : '';
  const excludeId = elements.formPostId ? (elements.formPostId.value || null) : null;
  const checkedPlats = [];
  document.querySelectorAll('input[name="form-platforms"]:checked').forEach(cb => checkedPlats.push(cb.value));
  const ctaPlats = checkedPlats.filter(pl => Boolean(CARTE_BLANCHE_CTA_CONFIG[pl]));

  if (isAutoCtaEligiblePostType(postType) && dateVal && ctaPlats.length > 0) {
    elements.formAutoCtaHint.className = 'auto-cta-hint is-active';
    if (hasAutoBroadcastCta(text)) {
      elements.formAutoCtaHint.textContent = '✓ Carte Blanche broadcast sign-off included in copy.';
    } else if (ctaPlats.length === 1) {
      const cta = buildBroadcastCta(ctaPlats[0], dateVal, excludeId);
      elements.formAutoCtaHint.textContent = `Auto sign-off on save: ${cta}`;
    } else {
      elements.formAutoCtaHint.textContent = `✓ On save, each selected platform will get its tailored Carte Blanche sign-off (${isSundayDateStr(dateVal) ? 'Sunday tonight' : 'Mon–Sat'}).`;
    }
    elements.formAutoCtaHint.style.display = 'block';
  } else if (postType === 'Live') {
    elements.formAutoCtaHint.className = 'auto-cta-hint is-muted';
    elements.formAutoCtaHint.textContent = 'Live content — broadcast sign-off will not be added.';
    elements.formAutoCtaHint.style.display = 'block';
  } else if (!isAutoCtaEligiblePostType(postType)) {
    elements.formAutoCtaHint.className = 'auto-cta-hint is-muted';
    elements.formAutoCtaHint.textContent = 'Select Promo or Gallery to automatically append the Carte Blanche sign-off.';
    elements.formAutoCtaHint.style.display = 'block';
  } else {
    elements.formAutoCtaHint.style.display = 'none';
  }
}

function syncFormPostTextCta({ switchedType = false, switchedMeta = false } = {}) {
  if (!elements.formPostText) return;
  const postType = elements.formPostType ? elements.formPostType.value : '';
  const dateVal = elements.formPostDate ? elements.formPostDate.value : '';
  const excludeId = elements.formPostId ? (elements.formPostId.value || null) : null;
  const text = elements.formPostText.value || '';
  const checkedPlats = [];
  document.querySelectorAll('input[name="form-platforms"]:checked').forEach(cb => checkedPlats.push(cb.value));
  const ctaPlats = checkedPlats.filter(pl => Boolean(CARTE_BLANCHE_CTA_CONFIG[pl]));

  if (switchedType) {
    if (isAutoCtaEligiblePostType(postType)) {
      if (text.trim() && ctaPlats.length === 1 && dateVal && !hasAutoBroadcastCta(text)) {
        elements.formPostText.value = applyAutoBroadcastCta(text, {
          platform: ctaPlats[0],
          dateStr: dateVal,
          postType,
          excludePostId: excludeId
        });
        updateWarnings();
      }
    } else if (hasAutoBroadcastCta(text)) {
      elements.formPostText.value = stripAutoBroadcastCta(text);
      updateWarnings();
    }
  } else if (switchedMeta) {
    if (isAutoCtaEligiblePostType(postType) && hasAutoBroadcastCta(text)) {
      if (ctaPlats.length === 1 && dateVal) {
        elements.formPostText.value = applyAutoBroadcastCta(text, {
          platform: ctaPlats[0],
          dateStr: dateVal,
          postType,
          excludePostId: excludeId,
          forceReplace: true
        });
        updateWarnings();
      } else if (ctaPlats.length === 0) {
        elements.formPostText.value = stripAutoBroadcastCta(text);
        updateWarnings();
      }
    }
  }

  updateFormAutoCtaHint();
}

function setFormPostType(val, { syncText = false } = {}) {
  const normalized = (val && POST_TYPES_CONFIG[val]) ? val : '';
  if (elements.formPostType) {
    elements.formPostType.value = normalized;
  }
  if (elements.formPostTypeSelector) {
    elements.formPostTypeSelector.querySelectorAll('.post-type-option').forEach(btn => {
      btn.classList.toggle('active', (btn.dataset.type || '') === normalized);
    });
  }
  if (syncText) {
    syncFormPostTextCta({ switchedType: true });
  } else {
    updateFormAutoCtaHint();
  }
}

// 7. Modal Handlers
function openNewPostModal() {
  resetPostForm();
  setFormPostType('Promo');
  elements.modalTitle.textContent = 'Create Copy Draft';
  elements.postModal.style.display = 'flex';
  updateWarnings();
  updateFormAutoCtaHint();
}

function setFormAsapMode(isAsap) {
  if (elements.btnToggleAsap) {
    elements.btnToggleAsap.classList.toggle('active', Boolean(isAsap));
  }
  if (elements.formPostTime) {
    elements.formPostTime.disabled = Boolean(isAsap);
    elements.formPostTime.required = !isAsap;
    if (isAsap) {
      elements.formPostTime.value = '';
    } else if (!elements.formPostTime.value) {
      elements.formPostTime.value = '09:00';
    }
  }
}

function openNewPostModalPrefilled({ date = null, time = '09:00', platform = null, postType = '', status = 'Scheduled', assetNote = '' } = {}) {
  resetPostForm();
  if (date) elements.formPostDate.value = date;
  if (time === 'ASAP') {
    setFormAsapMode(true);
  } else if (time) {
    setFormAsapMode(false);
    elements.formPostTime.value = time;
  }
  if (status) elements.formPostStatus.value = status;
  if (elements.formPostAssetNote) elements.formPostAssetNote.value = assetNote || '';

  if (platform && platform !== 'all') {
    document.querySelectorAll('input[name="form-platforms"]').forEach(cb => {
      cb.checked = cb.value === platform;
    });
  } else if (platform === 'all') {
    document.querySelectorAll('input[name="form-platforms"]').forEach(cb => {
      cb.checked = ['facebook', 'twitter', 'youtube', 'tiktok', 'bluesky'].includes(cb.value);
    });
  }

  const resolvedType = (postType && POST_TYPES_CONFIG[postType]) ? postType : 'Promo';
  setFormPostType(resolvedType);

  elements.modalTitle.textContent = 'Schedule Dec / Jan Post';
  elements.postModal.style.display = 'flex';
  updateWarnings();
  updateFormOptimumTimes();
  updateFormAutoCtaHint();
}

function openEditPostModal(id) {
  const post = appState.posts.find(p => p.id === id);
  if (!post) return;

  resetPostForm();
  
  elements.formPostId.value = post.id;
  elements.formPostTitle.value = post.title;
  elements.formPostDate.value = post.scheduledDate;
  if (post.scheduledTime === 'ASAP') {
    setFormAsapMode(true);
  } else {
    setFormAsapMode(false);
    elements.formPostTime.value = post.scheduledTime || '09:00';
  }
  elements.formPostStatus.value = post.status;
  if (elements.formPostAssetNote) elements.formPostAssetNote.value = post.assetNote || '';
  elements.formPostText.value = post.text;

  // Check boxes for platforms
  document.querySelectorAll('input[name="form-platforms"]').forEach(cb => {
    cb.checked = (post.platforms || []).includes(cb.value);
  });

  setFormPostType(post.postType || '');

  elements.modalTitle.textContent = 'Edit Copy Draft';
  if (elements.btnModalDelete) elements.btnModalDelete.style.display = 'inline-block';
  elements.postModal.style.display = 'flex';
  
  updateWarnings();
  updateFormOptimumTimes();
  updateFormAutoCtaHint();
}

function resetPostForm() {
  elements.formPostId.value = '';
  elements.formPostTitle.value = '';
  elements.formPostDate.value = new Date().toISOString().split('T')[0];
  setFormAsapMode(false);
  elements.formPostTime.value = '12:00';
  elements.formPostStatus.value = 'Draft';
  setFormPostType('');
  if (elements.formPostAssetNote) elements.formPostAssetNote.value = '';
  elements.formPostText.value = '';
  if (elements.btnModalDelete) elements.btnModalDelete.style.display = 'none';
  
  document.querySelectorAll('input[name="form-platforms"]').forEach(cb => {
    cb.checked = (cb.value === 'twitter'); // Default check Twitter
  });
  updateFormOptimumTimes();
}

function updateWarnings() {
  const text = elements.formPostText.value;
  elements.formCharCount.textContent = `${text.length} characters`;

  // Collect checked platforms
  const checkedPlats = [];
  document.querySelectorAll('input[name="form-platforms"]:checked').forEach(cb => {
    checkedPlats.push(cb.value);
  });

  elements.limitsWarnings.innerHTML = '';
  
  if (checkedPlats.length === 0) {
    elements.limitsWarnings.innerHTML = `
      <div class="warning-item warning">
        ⚠️ Select at least one platform to validate limits.
      </div>
    `;
    return;
  }

  checkedPlats.forEach(plat => {
    const config = PLATFORMS_CONFIG[plat];
    if (!config) return;

    if (text.length > config.limit) {
      const over = text.length - config.limit;
      const warningDiv = document.createElement('div');
      warningDiv.className = 'warning-item danger';
      warningDiv.innerHTML = `
        ❌ <strong>${config.name} limit exceeded!</strong> Over by ${over} character(s) (Maximum ${config.limit}).
      `;
      elements.limitsWarnings.appendChild(warningDiv);
    } else if (text.length > config.limit * 0.9) {
      const remaining = config.limit - text.length;
      const warningDiv = document.createElement('div');
      warningDiv.className = 'warning-item warning';
      warningDiv.innerHTML = `
        ⚠️ <strong>${config.name} limit warning.</strong> ${remaining} character(s) left.
      `;
      elements.limitsWarnings.appendChild(warningDiv);
    }
  });
}

// Toast Helper
function showToast(message) {
  elements.toast.querySelector('.toast-message').textContent = message;
  elements.toast.classList.add('show');
  setTimeout(() => {
    elements.toast.classList.remove('show');
  }, 2500);
}

// Function to switch between workspaces (Calendar Workspace vs Dec / Jan Planner)
function switchWorkspace(tab) {
  const activeTab = tab === 'holiday-planner' ? 'holiday-planner' : 'calendar';
  appState.currentWorkspace = activeTab;
  localStorage.setItem('cb_current_workspace', activeTab);

  if (elements.navBtnCalendar) {
    elements.navBtnCalendar.classList.toggle('active', activeTab === 'calendar');
  }
  if (elements.navBtnHolidayPlanner) {
    elements.navBtnHolidayPlanner.classList.toggle('active', activeTab === 'holiday-planner');
  }

  document.body.classList.remove(
    'body-workspace-calendar',
    'body-workspace-holiday-planner',
    'body-workspace-news',
    'body-workspace-global-news',
    'body-workspace-press-releases'
  );

  if (activeTab === 'holiday-planner') {
    document.body.classList.add('body-workspace-holiday-planner');
    if (elements.panelScheduler) elements.panelScheduler.style.display = 'none';
    if (elements.dashboardGrid) elements.dashboardGrid.style.display = 'none';
    if (elements.holidayPlannerWorkspace) elements.holidayPlannerWorkspace.style.display = 'flex';
    renderHolidayPlanner();
  } else {
    document.body.classList.add('body-workspace-calendar');
    if (elements.holidayPlannerWorkspace) elements.holidayPlannerWorkspace.style.display = 'none';
    if (elements.panelScheduler) elements.panelScheduler.style.display = 'flex';
    if (elements.dashboardGrid) elements.dashboardGrid.style.display = 'grid';
  }
}

// 8. Event Listeners Init
function initEvents() {
  // Theme Toggle
  elements.btnThemeToggle.addEventListener('click', () => {
    const currentTheme = document.body.getAttribute('data-theme') || 'dark';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.body.setAttribute('data-theme', newTheme);
    localStorage.setItem('cbsocials_theme', newTheme);
  });

  // Load Theme
  const savedTheme = localStorage.getItem('cbsocials_theme') || 'dark';
  document.body.setAttribute('data-theme', savedTheme);

  // Day suggestions picker
  elements.dayTabsList.querySelectorAll('.day-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      elements.dayTabsList.querySelector('.day-tab.active').classList.remove('active');
      tab.classList.add('active');
      appState.activeDay = tab.dataset.day;
      renderSuggestions();
    });
  });

  // Optimizer platform tabs selector click
  document.querySelectorAll('.opt-platform-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.opt-platform-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      appState.activeOptimizerPlatform = tab.dataset.platform;
      renderSuggestions();
    });
  });

  // Search & Filter
  elements.searchInput.addEventListener('input', (e) => {
    appState.searchQuery = e.target.value;
    renderDrafts();
  });

  elements.filterPlatform.addEventListener('change', (e) => {
    appState.filterPlatform = e.target.value;
    renderDrafts();
  });

  elements.filterStatus.addEventListener('change', (e) => {
    appState.filterStatus = e.target.value;
    renderDrafts();
  });

  // Modal open triggers
  elements.btnNewPost.addEventListener('click', openNewPostModal);
  elements.btnEmptyCreate.addEventListener('click', openNewPostModal);

  // Modal close triggers
  elements.btnModalClose.addEventListener('click', () => {
    elements.postModal.style.display = 'none';
  });
  elements.btnModalCancel.addEventListener('click', () => {
    elements.postModal.style.display = 'none';
  });
  if (elements.btnModalDelete) {
    elements.btnModalDelete.addEventListener('click', () => {
      const id = elements.formPostId.value;
      if (id && confirm('Are you sure you want to delete this post draft?')) {
        deletePost(id);
        elements.postModal.style.display = 'none';
      }
    });
  }

  // Close modal when clicking outside
  window.addEventListener('click', (e) => {
    if (e.target === elements.postModal) {
      elements.postModal.style.display = 'none';
    }
  });

  // Live validation on post edit
  elements.formPostText.addEventListener('input', () => {
    updateWarnings();
    updateFormAutoCtaHint();
  });
  document.querySelectorAll('input[name="form-platforms"]').forEach(cb => {
    cb.addEventListener('change', () => {
      updateWarnings();
      updateFormOptimumTimes();
      syncFormPostTextCta({ switchedMeta: true });
    });
  });
  elements.formPostDate.addEventListener('change', () => {
    updateFormOptimumTimes();
    syncFormPostTextCta({ switchedMeta: true });
  });

  // Post Type segmented selector & ASAP toggle inside Post Modal
  if (elements.formPostTypeSelector) {
    elements.formPostTypeSelector.querySelectorAll('.post-type-option').forEach(btn => {
      btn.addEventListener('click', () => {
        setFormPostType(btn.dataset.type || '', { syncText: true });
      });
    });
  }

  if (elements.btnToggleAsap) {
    elements.btnToggleAsap.addEventListener('click', () => {
      const nextState = !elements.btnToggleAsap.classList.contains('active');
      setFormAsapMode(nextState);
    });
  }

  // Post form submit
  elements.postForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const id = elements.formPostId.value;
    const title = elements.formPostTitle.value.trim();
    const text = elements.formPostText.value.trim();
    const date = elements.formPostDate.value;
    const isAsap = elements.btnToggleAsap && elements.btnToggleAsap.classList.contains('active');
    const time = isAsap ? 'ASAP' : elements.formPostTime.value;
    const status = elements.formPostStatus.value;
    const postType = elements.formPostType ? elements.formPostType.value : '';
    const assetNote = elements.formPostAssetNote ? elements.formPostAssetNote.value.trim() : '';

    const platforms = [];
    document.querySelectorAll('input[name="form-platforms"]:checked').forEach(cb => {
      platforms.push(cb.value);
    });

    if (platforms.length === 0) {
      alert('Please select at least one social platform.');
      return;
    }

    // Check if the time slot for the specific platform has already been used (allow multiple ASAP posts)
    if (time !== 'ASAP') {
      for (const plat of platforms) {
        const existing = appState.posts.find(p => 
          p.id !== id && 
          p.scheduledDate === date && 
          p.scheduledTime === time && 
          (p.platforms || []).includes(plat)
        );
        if (existing) {
          alert(`The time slot ${time} on ${date} for ${plat.toUpperCase()} has already been used by the post:\n"${existing.title}"`);
          return;
        }
      }
    }

    const savedPostIds = [];
    const nowIso = new Date().toISOString();

    if (id) {
      // Edit post
      const index = appState.posts.findIndex(p => p.id === id);
      if (index !== -1) {
        const originalPost = appState.posts[index];
        const prevEligible = isAutoCtaEligiblePostType(originalPost.postType);
        const nextEligible = isAutoCtaEligiblePostType(postType);
        const prevSunday = isSundayDateStr(originalPost.scheduledDate);
        const nextSunday = isSundayDateStr(date);
        const prevCtaPlatKey = (originalPost.platforms || []).filter(pl => Boolean(CARTE_BLANCHE_CTA_CONFIG[pl])).join(',');
        const nextCtaPlats = platforms.filter(pl => Boolean(CARTE_BLANCHE_CTA_CONFIG[pl]));
        const nextCtaPlatKey = nextCtaPlats.join(',');

        let finalText = text;
        if (!prevEligible && nextEligible) {
          if (nextCtaPlats.length === 1 && date && !hasAutoBroadcastCta(finalText)) {
            finalText = applyAutoBroadcastCta(finalText, {
              platform: nextCtaPlats[0],
              dateStr: date,
              postType,
              excludePostId: id
            });
          }
        } else if (prevEligible && !nextEligible) {
          if (hasAutoBroadcastCta(finalText)) {
            finalText = stripAutoBroadcastCta(finalText);
          }
        } else if (nextEligible && hasAutoBroadcastCta(finalText) && (prevSunday !== nextSunday || prevCtaPlatKey !== nextCtaPlatKey)) {
          if (nextCtaPlats.length === 1 && date) {
            finalText = applyAutoBroadcastCta(finalText, {
              platform: nextCtaPlats[0],
              dateStr: date,
              postType,
              excludePostId: id,
              forceReplace: true
            });
          } else if (nextCtaPlats.length === 0) {
            finalText = stripAutoBroadcastCta(finalText);
          }
        }

        appState.posts[index] = {
          ...originalPost,
          title, text: finalText, platforms, scheduledDate: date, scheduledTime: time, status, postType, assetNote,
          updatedAt: nowIso
        };
        savedPostIds.push(id);
        showToast('Draft updated successfully!');

        // Update story copy version tags
        let storyId = originalPost.storyId;
        let cvIdx = originalPost.cvIdx;
        
        // Fallback for older posts or minor edits: match by cleaned text
        if (!storyId || cvIdx === undefined) {
          const cleanText = cleanTextForMatching(stripAutoBroadcastCta(finalText));
          const matchingStory = appState.stories.find(s => 
            (s.copyVersions || []).some(cv => cleanTextForMatching(getCopyVersionText(cv)) === cleanText)
          );
          if (matchingStory) {
            storyId = matchingStory.id;
            cvIdx = matchingStory.copyVersions.findIndex(cv => cleanTextForMatching(getCopyVersionText(cv)) === cleanText);
            
            // Retroactively set storyId and cvIdx on the post object
            appState.posts[index].storyId = storyId;
            appState.posts[index].cvIdx = cvIdx;
          }
        }

        if (storyId && cvIdx !== undefined) {
          const story = appState.stories.find(s => s.id === storyId);
          if (story) {
            let cvObj = story.copyVersions[cvIdx];
            if (typeof cvObj === 'string') {
              cvObj = { text: cvObj, platforms: [] };
              story.copyVersions[cvIdx] = cvObj;
            }
            if (!cvObj.platforms) cvObj.platforms = [];
            
            let updated = false;
            const isDifferent = cvObj.platforms.length !== platforms.length || 
                                !cvObj.platforms.every(p => platforms.includes(p));
            if (isDifferent) {
              cvObj.platforms = [...platforms];
              updated = true;
            }
            
            if (updated) {
              story.updatedAt = new Date().toISOString();
              saveStories([storyId]);
              renderStoriesHub();
            }
          }
        }
      }
    } else {
      // Create new
      const ctaPlats = platforms.filter(pl => Boolean(CARTE_BLANCHE_CTA_CONFIG[pl]));
      if (isAutoCtaEligiblePostType(postType) && date && ctaPlats.length > 1) {
        // Split per platform so each platform receives its exact Carte Blanche broadcast CTA
        platforms.forEach(plat => {
          const postText = applyAutoBroadcastCta(text, {
            platform: plat,
            dateStr: date,
            postType
          });
          const newPost = {
            id: `post-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            title, text: postText, platforms: [plat], scheduledDate: date, scheduledTime: time, status, postType, assetNote,
            updatedAt: nowIso
          };
          savedPostIds.push(newPost.id);
          appState.posts.push(newPost);
          appState.selectedPreviewPostId = newPost.id;
        });
        showToast(`Created ${platforms.length} platform-tailored calendar posts!`);
      } else {
        const postText = (isAutoCtaEligiblePostType(postType) && date && ctaPlats.length === 1)
          ? applyAutoBroadcastCta(text, { platform: ctaPlats[0], dateStr: date, postType })
          : text;
        const newPost = {
          id: `post-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          title, text: postText, platforms, scheduledDate: date, scheduledTime: time, status, postType, assetNote,
          updatedAt: nowIso
        };
        savedPostIds.push(newPost.id);
        appState.posts.push(newPost);
        // Auto-preview new drafts
        appState.selectedPreviewPostId = newPost.id;
        showToast('New copy draft created!');
      }
    }

    saveState(savedPostIds.length > 0 ? savedPostIds : null);
    elements.postModal.style.display = 'none';
    renderDrafts();
    renderCalendar();
    renderFeedSimulator();
    renderHolidayPlanner();
  });

  // Feed preview switcher
  document.querySelectorAll('.preview-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const previewPlatform = tab.dataset.previewPlatform;
      document.querySelector('.preview-tab.active').classList.remove('active');
      tab.classList.add('active');
      appState.activePreviewPlatform = previewPlatform;
      renderFeedSimulator();
    });
  });

  // Optimizer Mode Toggles
  if (elements.modeIndustry) {
    elements.modeIndustry.addEventListener('click', () => {
      elements.modeIndustry.classList.add('active');
      elements.modeCustom.classList.remove('active');
      appState.optimizerMode = 'industry';
      renderSuggestions();
    });
  }

  if (elements.modeCustom) {
    elements.modeCustom.addEventListener('click', () => {
      elements.modeCustom.classList.add('active');
      elements.modeIndustry.classList.remove('active');
      appState.optimizerMode = 'custom';
      renderSuggestions();
    });
  }

  // Browse file trigger
  elements.csvBrowseTrigger.addEventListener('click', () => {
    elements.csvFileInput.click();
  });

  elements.csvFileInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
      handleCSVUpload(e.target.files[0]);
    }
  });

  // Drag and Drop events
  const dropzone = elements.csvDropzone;
  ['dragenter', 'dragover'].forEach(eventName => {
    dropzone.addEventListener(eventName, (e) => {
      e.preventDefault();
      dropzone.classList.add('dragging');
    }, false);
  });

  ['dragleave', 'drop'].forEach(eventName => {
    dropzone.addEventListener(eventName, (e) => {
      e.preventDefault();
      dropzone.classList.remove('dragging');
    }, false);
  });

  dropzone.addEventListener('drop', (e) => {
    const dt = e.dataTransfer;
    const files = dt.files;
    if (files.length > 0) {
      handleCSVUpload(files[0]);
    }
  });

  // ── Copy Library Events ───────────────────────────────────────────────────
  if (elements.btnAddCopyItem) {
    elements.btnAddCopyItem.addEventListener('click', () => openCopyItemModal());

    elements.btnCopyItemModalClose.addEventListener('click', closeCopyItemModal);
    elements.btnCopyItemCancel.addEventListener('click', closeCopyItemModal);

    window.addEventListener('click', (e) => {
      if (e.target === elements.copyItemModal) closeCopyItemModal();
    });

    // Live char counter in copy library modal
    elements.copyItemFormText.addEventListener('input', () => {
      const len = elements.copyItemFormText.value.length;
      elements.copyItemCharCount.textContent = `${len} character${len !== 1 ? 's' : ''}`;
    });

    // Category filter pills
    elements.copyLibFilters.querySelectorAll('.copy-filter-pill').forEach(pill => {
      pill.addEventListener('click', () => {
        elements.copyLibFilters.querySelectorAll('.copy-filter-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        appState.activeCopyFilter = pill.dataset.filter;
        renderCopyLibrary();
      });
    });

    // Copy Library form submit
    elements.copyItemForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const id = elements.copyItemFormId.value;
      const title = elements.copyItemFormTitle.value.trim();
      const category = elements.copyItemFormCategory.value;
      const text = elements.copyItemFormText.value.trim();
      const platforms = [];
      document.querySelectorAll('input[name="copy-item-platforms"]:checked').forEach(cb => {
        platforms.push(cb.value);
      });

      if (id) {
        // Edit existing
        const idx = appState.copyLibrary.findIndex(c => c.id === id);
        if (idx !== -1) {
          appState.copyLibrary[idx] = { id, title, category, platforms, text, updatedAt: new Date().toISOString() };
          showToast('Copy updated!');
        }
      } else {
        // Add new
        appState.copyLibrary.unshift({
          id: `copy-${Date.now()}`,
          title, category, platforms, text,
          updatedAt: new Date().toISOString()
        });
        showToast('Copy added to library!');
      }

      saveCopyLibrary();
      closeCopyItemModal();
      renderCopyLibrary();
    });
  }

  // ── Stories Hub Events ───────────────────────────────────────────────────
  // Hub tab switching
  [elements.hubTabStories, elements.hubTabDrafts].forEach(tab => {
    tab.addEventListener('click', () => {
      const hub = tab.dataset.hub;
      appState.activeHubTab = hub;
      elements.hubTabStories.classList.toggle('active', hub === 'stories');
      elements.hubTabDrafts.classList.toggle('active', hub === 'drafts');
      
      elements.hubPanelStories.style.display = hub === 'stories' ? 'flex' : 'none';
      elements.hubPanelDrafts.style.display = hub === 'drafts' ? 'flex' : 'none';
    });
  });

  // Story search
  elements.storySearchInput.addEventListener('input', (e) => {
    appState.storySearch = e.target.value.toLowerCase();
    renderStoriesHub();
  });

  if (elements.btnStoriesCollapseAll) {
    elements.btnStoriesCollapseAll.addEventListener('click', () => {
      const txDates = [...new Set(appState.stories.map(s => s.txDate || 'TBC'))];
      txDates.forEach(d => appState.collapsedGroups.add(d));
      localStorage.setItem('cbsocials_collapsed_groups', JSON.stringify([...appState.collapsedGroups]));
      renderStoriesHub();
    });
  }

  if (elements.btnStoriesExpandAll) {
    elements.btnStoriesExpandAll.addEventListener('click', () => {
      appState.collapsedGroups.clear();
      localStorage.setItem('cbsocials_collapsed_groups', JSON.stringify([]));
      renderStoriesHub();
    });
  }

  // Add Story button
  elements.btnAddStory.addEventListener('click', () => openStoryModal());

  // ── Workspace Tab Navigation ────────────────────────
  const workspaceButtons = [
    elements.navBtnCalendar,
    elements.navBtnHolidayPlanner
  ].filter(Boolean);

  workspaceButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      switchWorkspace(btn.dataset.tab);
    });
  });

  initHolidayPlannerEvents();

  if (elements.btnBackupStatus) {
    elements.btnBackupStatus.addEventListener('click', () => {
      runAutoBackupToFirestore({ manual: true, reason: 'manual-click' });
    });
  }

  if (elements.btnLocalBackup) {
    elements.btnLocalBackup.addEventListener('click', openLocalBackupModal);
  }
  if (elements.btnLocalBackupClose) {
    elements.btnLocalBackupClose.addEventListener('click', closeLocalBackupModal);
  }
  if (elements.btnLocalBackupCancel) {
    elements.btnLocalBackupCancel.addEventListener('click', closeLocalBackupModal);
  }
  if (elements.btnExportJsonBackup) {
    elements.btnExportJsonBackup.addEventListener('click', exportDashboardJsonBackup);
  }
  if (elements.btnImportJsonBackup && elements.jsonBackupFileInput) {
    elements.btnImportJsonBackup.addEventListener('click', () => elements.jsonBackupFileInput.click());
    elements.jsonBackupFileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files.length > 0) {
        importAndMergeDashboardJsonBackup(e.target.files[0]);
      }
      e.target.value = '';
    });
  }

  // Import DOCX button
  elements.btnImportDocx.addEventListener('click', () => elements.docxFileInput.click());
  elements.docxFileInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) handleDocxImport(e.target.files[0]);
    e.target.value = ''; // reset so same file can be re-imported
  });

  // Story modal close
  elements.btnStoryModalClose.addEventListener('click', closeStoryModal);
  elements.btnStoryCancel.addEventListener('click', closeStoryModal);

  window.addEventListener('click', (e) => {
    if (e.target === elements.storyModal) closeStoryModal();
    if (e.target === elements.calendarNoteModal) closeCalendarNoteModal();
    if (e.target === elements.pushCalendarModal) closePushToCalendarModal();
  });

  // Add copy version textarea
  elements.btnAddCopyVersion.addEventListener('click', () => addCopyVersionField());

  // Push to Calendar Modal Events
  if (elements.pushPostTypeSelector) {
    elements.pushPostTypeSelector.querySelectorAll('.post-type-option').forEach(btn => {
      btn.addEventListener('click', () => {
        setPushPostType(btn.dataset.type || '');
      });
    });
  }

  if (elements.pushCalendarForm) {
    elements.pushCalendarForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const storyId = elements.pushCalendarStoryId.value;
      const cvIdx = parseInt(elements.pushCalendarCvIdx.value, 10);
      const story = appState.stories.find(s => s.id === storyId);
      if (!story) return;
      
      const cv = story.copyVersions[cvIdx];
      const text = getCopyVersionText(cv);
      
      // Get all checked platforms in the selector
      const selectedPlatforms = [];
      document.querySelectorAll('input[name="push-platforms"]:checked').forEach(cb => {
        selectedPlatforms.push(cb.value);
      });
      
      if (selectedPlatforms.length === 0) {
        alert('Please select at least one platform to schedule.');
        return;
      }
      
      // Check if time slot is already used for each selected platform
      for (const plat of selectedPlatforms) {
        const dateVal = document.getElementById(`push-date-${plat}`).value;
        const timeVal = document.getElementById(`push-time-${plat}`).value;
        if (!dateVal || !timeVal) continue;
        
        const existing = appState.posts.find(p => 
          p.scheduledDate === dateVal && 
          p.scheduledTime === timeVal && 
          (p.platforms || []).includes(plat)
        );
        if (existing) {
          alert(`The time slot ${timeVal} on ${dateVal} for ${plat.toUpperCase()} has already been used by the post:\n"${existing.title}"`);
          return;
        }
      }
      
      // For each platform, create a separate post/draft item
      const createdPostIds = [];
      const pushNowIso = new Date().toISOString();
      const selectedPostType = elements.pushPostType ? elements.pushPostType.value : '';
      const selectedAssetNote = elements.pushPostAssetNote ? elements.pushPostAssetNote.value.trim() : '';
      selectedPlatforms.forEach(plat => {
        const dateVal = document.getElementById(`push-date-${plat}`).value;
        const timeVal = document.getElementById(`push-time-${plat}`).value;
        const postText = applyAutoBroadcastCta(text, {
          platform: plat,
          dateStr: dateVal,
          postType: selectedPostType
        });
        
        const newPost = {
          id: `post-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          storyId: story.id,
          cvIdx: cvIdx,
          title: `${story.title} (${plat.toUpperCase()})`,
          text: postText,
          platforms: [plat],
          scheduledDate: dateVal,
          scheduledTime: timeVal,
          status: 'Scheduled',
          postType: selectedPostType,
          assetNote: selectedAssetNote,
          updatedAt: pushNowIso
        };
        
        createdPostIds.push(newPost.id);
        appState.posts.unshift(newPost);
      });

      // Synchronize chosen platform(s) to the copy version's tagged platforms in the hub
      if (story.copyVersions && story.copyVersions[cvIdx]) {
        let cvObj = story.copyVersions[cvIdx];
        if (typeof cvObj === 'string') {
          cvObj = { text: cvObj, platforms: [] };
          story.copyVersions[cvIdx] = cvObj;
        }
        if (!cvObj.platforms) cvObj.platforms = [];
        
        let updated = false;
        selectedPlatforms.forEach(plat => {
          if (!cvObj.platforms.includes(plat)) {
            cvObj.platforms.push(plat);
            updated = true;
          }
        });
        
        if (updated) {
          story.updatedAt = new Date().toISOString();
          saveStories([story.id]);
          renderStoriesHub();
        }
      }
      
      saveState(createdPostIds);
      renderDrafts();
      renderFeedSimulator();
      renderCalendar();
      renderHolidayPlanner();
      closePushToCalendarModal();
      showToast('Copy scheduled & added to Calendar!');
    });
  }
  if (elements.btnPushCalendarClose) {
    elements.btnPushCalendarClose.addEventListener('click', closePushToCalendarModal);
  }
  if (elements.btnPushCalendarCancel) {
    elements.btnPushCalendarCancel.addEventListener('click', closePushToCalendarModal);
  }

  // Story form submit
  elements.storyForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const id = elements.storyFormId.value;
    const txDateInput = elements.storyFormTxdate.value;
    const txDate = txDateInput ? normalizeDateString(formatDateToStandard(txDateInput)) : 'TBC';
    const title = elements.storyFormTitle.value.trim().toUpperCase();
    const legalNote = elements.storyFormLegal.value.trim();
    const copyVersions = [];
    
    elements.storyFormVersionsList.querySelectorAll('.copy-version-field').forEach((el, index) => {
      const ta = el.querySelector('textarea');
      if (ta) {
        const v = ta.value.trim();
        if (v) {
          let platforms = [];
          if (id) {
            const story = appState.stories.find(s => s.id === id);
            if (story && story.copyVersions && story.copyVersions[index]) {
              const oldCv = story.copyVersions[index];
              if (getCopyVersionText(oldCv) === v) {
                platforms = getCopyVersionPlatforms(oldCv);
              }
            }
          }
          copyVersions.push({ text: v, platforms });
        }
      }
    });

    const targetId = id || `story-${Date.now()}`;
    if (id) {
      const idx = appState.stories.findIndex(s => s.id === id);
      if (idx !== -1) {
        appState.stories[idx] = { id, txDate, title, legalNote, copyVersions, updatedAt: new Date().toISOString() };
        showToast('Story updated!');
      }
    } else {
      appState.stories.unshift({ id: targetId, txDate, title, legalNote, copyVersions, updatedAt: new Date().toISOString() });
      showToast('Story added!');
    }
    saveStories([targetId]);
    closeStoryModal();
    renderStoriesHub();
  });

  // Help Guide Modal Event Listeners
  if (elements.btnHelpToggle) {
    elements.btnHelpToggle.addEventListener('click', () => {
      if (elements.helpModal) elements.helpModal.style.display = 'flex';
    });
  }
  if (elements.btnHelpModalClose) {
    elements.btnHelpModalClose.addEventListener('click', () => {
      if (elements.helpModal) elements.helpModal.style.display = 'none';
    });
  }
  if (elements.btnHelpCloseOk) {
    elements.btnHelpCloseOk.addEventListener('click', () => {
      if (elements.helpModal) elements.helpModal.style.display = 'none';
    });
  }
  window.addEventListener('click', (e) => {
    if (elements.helpModal && e.target === elements.helpModal) {
      elements.helpModal.style.display = 'none';
    }
  });

  // DB Settings Event Listeners
  if (elements.btnDbStatus) {
    elements.btnDbStatus.addEventListener('click', () => {
      if (elements.dbFirebaseConfig) elements.dbFirebaseConfig.value = localStorage.getItem('cbsocials_firebase_config') || '';
      if (elements.dbSettingsModal) elements.dbSettingsModal.style.display = 'flex';
    });
  }
  if (elements.btnDbSettingsClose) {
    elements.btnDbSettingsClose.addEventListener('click', () => {
      if (elements.dbSettingsModal) elements.dbSettingsModal.style.display = 'none';
    });
  }
  if (elements.btnDbSettingsCancel) {
    elements.btnDbSettingsCancel.addEventListener('click', () => {
      if (elements.dbSettingsModal) elements.dbSettingsModal.style.display = 'none';
    });
  }
  window.addEventListener('click', (e) => {
    if (elements.dbSettingsModal && e.target === elements.dbSettingsModal) {
      elements.dbSettingsModal.style.display = 'none';
    }
  });

  if (elements.dbSettingsForm) {
    elements.dbSettingsForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const configStr = elements.dbFirebaseConfig ? elements.dbFirebaseConfig.value.trim() : '';
      
      if (configStr) {
        try {
          JSON.parse(configStr); // Quick syntax validation
          localStorage.setItem('cbsocials_firebase_config', configStr);
          showToast('Firebase configuration saved. Re-connecting...');
        } catch (err) {
          alert('Invalid configuration JSON format. Please verify the copied config.');
          return;
        }
      } else {
        localStorage.removeItem('cbsocials_firebase_config');
        showToast('Credentials cleared. Reverting to Local Mode.');
      }
      if (elements.dbSettingsModal) elements.dbSettingsModal.style.display = 'none';
      await initAuth();
    });
  }

  // Auth Overlay Event Listeners
  let authMode = 'login';
  if (elements.btnAuthToggle) {
    elements.btnAuthToggle.addEventListener('click', () => {
      if (authMode === 'login') {
        authMode = 'signup';
        if (elements.authTitle) elements.authTitle.textContent = 'Create an Account';
        if (elements.authSubtitle) elements.authSubtitle.textContent = 'Sign up to sync socials copy in real-time';
        if (elements.btnAuthSubmit) elements.btnAuthSubmit.textContent = 'Sign Up';
        if (elements.authToggleText) elements.authToggleText.textContent = 'Already have an account?';
        elements.btnAuthToggle.textContent = 'Log In';
      } else {
        authMode = 'login';
        if (elements.authTitle) elements.authTitle.textContent = 'Log in to Dashboard';
        if (elements.authSubtitle) elements.authSubtitle.textContent = 'Enter your email and password to sync socials copy';
        if (elements.btnAuthSubmit) elements.btnAuthSubmit.textContent = 'Log In';
        if (elements.authToggleText) elements.authToggleText.textContent = 'Need an account?';
        elements.btnAuthToggle.textContent = 'Sign Up';
      }
    });
  }

  if (elements.authForm) {
    elements.authForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = elements.authEmail ? elements.authEmail.value.trim() : '';
      const password = elements.authPassword ? elements.authPassword.value : '';
      
      if (!firebaseAuth) {
        showToast('Firebase client not connected. Configure connection first.');
        return;
      }
      
      if (elements.btnAuthSubmit) {
        elements.btnAuthSubmit.disabled = true;
        elements.btnAuthSubmit.textContent = authMode === 'login' ? 'Logging in...' : 'Signing up...';
      }
      
      try {
        if (authMode === 'login') {
          await firebaseAuth.signInWithEmailAndPassword(email, password);
          showToast('Logged in successfully!');
        } else {
          await firebaseAuth.createUserWithEmailAndPassword(email, password);
          showToast('Sign up successful! You are now logged in.');
        }
        await initAuth();
      } catch (err) {
        console.error('Authentication error:', err);
        alert(err.message || 'Authentication failed. Please verify credentials.');
        if (elements.btnAuthSubmit) {
          elements.btnAuthSubmit.textContent = authMode === 'login' ? 'Log In' : 'Sign Up';
        }
      } finally {
        if (elements.btnAuthSubmit) {
          elements.btnAuthSubmit.disabled = false;
        }
      }
    });
  }

  if (elements.btnAuthDbConfig) {
    elements.btnAuthDbConfig.addEventListener('click', () => {
      if (elements.dbFirebaseConfig) elements.dbFirebaseConfig.value = localStorage.getItem('cbsocials_firebase_config') || '';
      if (elements.dbSettingsModal) elements.dbSettingsModal.style.display = 'flex';
    });
  }

  if (elements.btnLogout) {
    elements.btnLogout.addEventListener('click', async () => {
      if (firebaseAuth) {
        await firebaseAuth.signOut();
        showToast('Logged out.');
        await initAuth();
      }
    });
  }

  // Sync state if credentials change in another tab
  window.addEventListener('storage', async (e) => {
    if (e.key === 'cbsocials_firebase_config') {
      console.log('Firebase credentials updated in another window/tab. Re-connecting...');
      await initAuth();
    }
  });

  // Calendar Events
  if (elements.btnCalendarPrev) {
    elements.btnCalendarPrev.addEventListener('click', () => {
      if (appState.calendarViewMode === 'week' || appState.calendarViewMode === 'look') {
        appState.currentCalendarDate.setDate(appState.currentCalendarDate.getDate() - 7);
      } else {
        appState.currentCalendarDate.setMonth(appState.currentCalendarDate.getMonth() - 1);
      }
      renderCalendar();
    });
  }
  if (elements.btnCalendarNext) {
    elements.btnCalendarNext.addEventListener('click', () => {
      if (appState.calendarViewMode === 'week' || appState.calendarViewMode === 'look') {
        appState.currentCalendarDate.setDate(appState.currentCalendarDate.getDate() + 7);
      } else {
        appState.currentCalendarDate.setMonth(appState.currentCalendarDate.getMonth() + 1);
      }
      renderCalendar();
    });
  }
  if (elements.btnCalendarToday) {
    elements.btnCalendarToday.addEventListener('click', () => {
      appState.currentCalendarDate = new Date();
      renderCalendar();
    });
  }

  // Toggle Stories Copy Hub visibility for full-width matrix view when desired
  function applyStoriesHubCollapseState() {
    if (elements.dashboardGrid) {
      elements.dashboardGrid.classList.toggle('stories-hub-collapsed', Boolean(appState.storiesHubCollapsed));
    }
    if (elements.btnToggleStoriesHub) {
      elements.btnToggleStoriesHub.classList.toggle('active', !appState.storiesHubCollapsed);
    }
    if (elements.toggleStoriesHubLabel) {
      elements.toggleStoriesHubLabel.textContent = appState.storiesHubCollapsed ? 'Show Stories Hub' : 'Hide Stories Hub';
    }
  }
  applyStoriesHubCollapseState();
  if (elements.btnToggleStoriesHub) {
    elements.btnToggleStoriesHub.addEventListener('click', () => {
      appState.storiesHubCollapsed = !appState.storiesHubCollapsed;
      localStorage.setItem('cb_stories_hub_collapsed', JSON.stringify(appState.storiesHubCollapsed));
      applyStoriesHubCollapseState();
    });
  }

  // Calendar Type Filter Pills (All / Gallery / Promo / Live / Untyped)
  if (elements.calTypeFilterGroup) {
    elements.calTypeFilterGroup.addEventListener('click', (e) => {
      const btn = e.target.closest('.hp-type-filter-btn');
      if (!btn) return;
      appState.calendarTypeFilter = btn.dataset.calTypeFilter || 'all';
      renderCalendar();
    });
  }

  // Calendar View Toggles
  document.querySelectorAll('.calendar-view-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.calendar-view-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      appState.calendarViewMode = btn.dataset.view;
      renderCalendar();
    });
  });
  if (elements.calendarNoteForm) {
    elements.calendarNoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const dateStr = elements.calendarNoteDate.value;
      const text = elements.calendarNoteText.value;
      saveCalendarNote(dateStr, text);
      closeCalendarNoteModal();
    });
  }
  if (elements.btnCalendarNoteCancel) {
    elements.btnCalendarNoteCancel.addEventListener('click', closeCalendarNoteModal);
  }
  if (elements.btnCalendarNoteClose) {
    elements.btnCalendarNoteClose.addEventListener('click', closeCalendarNoteModal);
  }
  if (elements.btnCalendarNoteDelete) {
    elements.btnCalendarNoteDelete.addEventListener('click', () => {
      const dateStr = elements.calendarNoteDate.value;
      saveCalendarNote(dateStr, '');
      closeCalendarNoteModal();
    });
  }

  // Calendar platform filters
  document.querySelectorAll('.calendar-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.calendar-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      appState.calendarPlatformFilter = btn.dataset.platform;
      
      const calendarSection = document.getElementById('panel-calendar-fullwidth');
      const rectBefore = calendarSection ? calendarSection.getBoundingClientRect() : null;
      const scrollTopBefore = window.scrollY;

      renderCalendar();

      if (calendarSection && rectBefore) {
        const rectAfter = calendarSection.getBoundingClientRect();
        const diff = rectAfter.top - rectBefore.top;
        if (Math.abs(diff) > 1) {
          window.scrollTo(0, scrollTopBefore + diff);
        }
      }
    });
  });

  // Dragstart delegation for copy rows
  if (elements.storiesHubList) {
    elements.storiesHubList.addEventListener('dragstart', (e) => {
      const row = e.target.closest('.story-copy-row');
      if (row) {
        e.dataTransfer.setData('application/json', JSON.stringify({
          storyId: row.dataset.storyId,
          cvIdx: parseInt(row.dataset.cvIdx, 10)
        }));
        e.dataTransfer.effectAllowed = 'copy';
        
        // Auto scroll calendar into view after drag starts (prevents drag image clipping)
        setTimeout(() => {
          const calendar = document.getElementById('panel-calendar-fullwidth');
          if (calendar) {
            calendar.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }, 50);
      }
    });
  }

}

// ── Copy Library Modal Helpers ────────────────────────────────────────────────
function openCopyItemModal(id = null) {
  elements.copyItemFormId.value = '';
  elements.copyItemFormTitle.value = '';
  elements.copyItemFormCategory.value = 'General';
  elements.copyItemFormText.value = '';
  elements.copyItemCharCount.textContent = '0 characters';
  document.querySelectorAll('input[name="copy-item-platforms"]').forEach(cb => { cb.checked = false; });

  if (id) {
    const item = appState.copyLibrary.find(c => c.id === id);
    if (item) {
      elements.copyItemFormId.value = item.id;
      elements.copyItemFormTitle.value = item.title;
      elements.copyItemFormCategory.value = item.category;
      elements.copyItemFormText.value = item.text;
      elements.copyItemCharCount.textContent = `${item.text.length} characters`;
      document.querySelectorAll('input[name="copy-item-platforms"]').forEach(cb => {
        cb.checked = (item.platforms || []).includes(cb.value);
      });
      elements.copyItemModalTitle.textContent = 'Edit Copy';
    }
  } else {
    elements.copyItemModalTitle.textContent = 'Add Copy';
  }

  elements.copyItemModal.style.display = 'flex';
}

function closeCopyItemModal() {
  elements.copyItemModal.style.display = 'none';
}

// Helper functions to retrieve active workspace state info
function getCurrentWorkspaceKeywordsInfo() {
  const ws = appState.currentWorkspace;
  if (ws === 'global-news') {
    if (!Array.isArray(appState.globalNewsKeywords)) {
      appState.globalNewsKeywords = [];
    }
    return {
      array: appState.globalNewsKeywords,
      key: 'cb_global_news_keywords',
      set: (val) => appState.globalNewsKeywords = val
    };
  } else if (ws === 'press-releases') {
    if (!Array.isArray(appState.pressReleasesKeywords)) {
      appState.pressReleasesKeywords = [];
    }
    return {
      array: appState.pressReleasesKeywords,
      key: 'cb_press_releases_keywords',
      set: (val) => appState.pressReleasesKeywords = val
    };
  } else {
    if (!Array.isArray(appState.newsKeywords)) {
      appState.newsKeywords = [];
    }
    return {
      array: appState.newsKeywords,
      key: 'cb_news_keywords',
      set: (val) => appState.newsKeywords = val
    };
  }
}

function getCurrentWorkspaceFeedsInfo() {
  const ws = appState.currentWorkspace;
  if (ws === 'global-news') {
    return {
      array: appState.globalRssFeeds,
      key: 'cb_global_rss_feeds',
      set: (val) => appState.globalRssFeeds = val
    };
  } else if (ws === 'press-releases') {
    return {
      array: appState.pressReleasesFeeds,
      key: 'cb_press_releases_feeds',
      set: (val) => appState.pressReleasesFeeds = val
    };
  } else {
    return {
      array: appState.rssFeeds,
      key: 'cb_rss_feeds',
      set: (val) => appState.rssFeeds = val
    };
  }
}

function getCurrentWorkspaceLiveFeedInfo() {
  const ws = appState.currentWorkspace;
  if (ws === 'global-news') {
    return {
      array: appState.globalNewsFeed || [],
      set: (val) => appState.globalNewsFeed = val,
      key: 'cb_global_news_feed'
    };
  } else if (ws === 'press-releases') {
    return {
      array: appState.pressReleasesNewsFeed || [],
      set: (val) => appState.pressReleasesNewsFeed = val,
      key: 'cb_press_releases_news_feed'
    };
  } else {
    return {
      array: appState.liveNewsFeed || [],
      set: (val) => appState.liveNewsFeed = val,
      key: 'cb_live_news_feed'
    };
  }
}

// ── News Monitor Rendering and Feed Simulation Helpers ─────────────────────────
function renderKeywords() {
  if (!elements.keywordPillsContainer) return;
  const container = elements.keywordPillsContainer;
  container.innerHTML = '';
  
  const kwInfo = getCurrentWorkspaceKeywordsInfo();
  const keywordsArray = kwInfo.array;

  if (keywordsArray.length === 0) {
    container.innerHTML = `<span style="font-size:0.75rem; color:var(--text-muted);">No keywords set. Add keywords to filter simulated news updates.</span>`;
    return;
  }

  keywordsArray.forEach(kw => {
    const pill = document.createElement('span');
    pill.className = 'keyword-pill';
    pill.innerHTML = `
      #${kw}
      <button class="btn-remove-keyword" data-keyword="${kw}" title="Remove keyword">&times;</button>
    `;
    pill.querySelector('.btn-remove-keyword').addEventListener('click', (e) => {
      const keywordToRemove = e.target.dataset.keyword;
      const updated = keywordsArray.filter(k => k !== keywordToRemove);
      kwInfo.set(updated);
      localStorage.setItem(kwInfo.key, JSON.stringify(updated));
      appState.newsFeedPage = 1; // Reset pagination page to 1
      renderKeywords();
      renderLiveFeed(); // Update the live feed immediately to reflect the removed keyword filter
      showToast(`Keyword "${keywordToRemove}" removed.`);
      saveSettingsToCloud();
    });
    container.appendChild(pill);
  });
}

function getSourceColor(sourceName) {
  if (!sourceName) return 'var(--color-danger)';
  const cleanName = sourceName.trim().toLowerCase();
  const colors = [
    '#3b82f6', // Blue
    '#10b981', // Emerald Green
    '#f59e0b', // Amber Orange
    '#8b5cf6', // Violet
    '#ec4899', // Pink
    '#06b6d4', // Cyan
    '#14b8a6', // Teal
    '#f43f5e', // Rose
    '#6366f1', // Indigo
    '#0085ff'  // Bluesky
  ];
  let hash = 0;
  for (let i = 0; i < cleanName.length; i++) {
    hash = cleanName.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % colors.length;
  return colors[index];
}

function renderLiveFeed() {
  if (!elements.liveFeedContent) return;
  const container = elements.liveFeedContent;
  container.innerHTML = '';

  const feedsList = getCurrentWorkspaceLiveFeedInfo().array;
  const keywordsArray = getCurrentWorkspaceKeywordsInfo().array;

  const matchedItems = feedsList.filter(item => {
    if (keywordsArray.length === 0) return true; // Show all if no keywords are set
    return keywordsArray.some(kw => {
      const kwLower = kw.toLowerCase();
      return item.title.toLowerCase().includes(kwLower) || 
             (item.summary && item.summary.toLowerCase().includes(kwLower));
    });
  });

  if (matchedItems.length === 0) {
    const isLive = appState.newsFeedSource === 'live-rss';
    const message = isLive
      ? 'No live updates matching keywords. Try adding more general keywords or check your internet connection.'
      : 'No updates matching keywords. Simulated updates arrive every 30 seconds.';
    container.innerHTML = `
      <div class="preview-placeholder" style="flex:1;">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><circle cx="9" cy="9" r="2"/></svg>
        <p style="font-size:0.75rem;">${message}</p>
      </div>
    `;
    return;
  }

  // PAGINATION LOGIC
  const FEED_PAGE_SIZE = 12;
  const totalItems = matchedItems.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / FEED_PAGE_SIZE));
  
  if (!appState.newsFeedPage) {
    appState.newsFeedPage = 1;
  }
  
  // Clamp page
  appState.newsFeedPage = Math.max(1, Math.min(appState.newsFeedPage, totalPages));
  
  const startIdx = (appState.newsFeedPage - 1) * FEED_PAGE_SIZE;
  const endIdx = startIdx + FEED_PAGE_SIZE;
  const paginatedItems = matchedItems.slice(startIdx, endIdx);

  // Render items wrapper
  const listWrapper = document.createElement('div');
  listWrapper.style.cssText = 'display:flex; flex-direction:column; gap:0.75rem; flex:1;';
  
  paginatedItems.forEach(item => {
    const card = document.createElement('div');
    const ws = appState.currentWorkspace;
    card.className = ws === 'press-releases' ? `live-feed-card news-card-${item.category}` : 'live-feed-card';
    
    // Set custom property for source-based color coding
    const sColor = getSourceColor(item.source);
    card.style.setProperty('--source-color', sColor);
    
    let badgeHTML = '';
    
    if (ws === 'press-releases') {
      let badgeClass = 'badge-cat-political';
      let categoryLabel = 'POLITICAL';
      if (item.category === 'political') { badgeClass = 'badge-cat-political'; categoryLabel = 'POLITICAL'; }
      else if (item.category === 'government') { badgeClass = 'badge-cat-government'; categoryLabel = 'GOVERNMENT'; }
      else if (item.category === 'npo-ngo') { badgeClass = 'badge-cat-npo-ngo'; categoryLabel = 'NPO/NGO'; }
      else { categoryLabel = (item.category || 'Press Release').toUpperCase(); }
      
      badgeHTML = `<span class="news-category-badge ${badgeClass}" style="font-size: 0.55rem; padding: 0.15rem 0.35rem;">${categoryLabel}</span>`;
    } else if (ws === 'news') {
      const isIol = (item.source && item.source.toLowerCase().includes('iol')) || (item.link && item.link.toLowerCase().includes('iol.co.za'));
      const isTimesLive = (item.source && item.source.toLowerCase().includes('timeslive')) || (item.link && item.link.toLowerCase().includes('timeslive.co.za'));
      if (isIol || isTimesLive) {
        badgeHTML = `<span class="news-category-badge badge-cat-breaking" style="font-size: 0.55rem; padding: 0.15rem 0.35rem;">FACT CHECK</span>`;
      }
    }

    let markBadgeHTML = '';
    if (item.mark === 'useful') {
      markBadgeHTML = `<span class="news-category-badge" style="background: rgba(52, 211, 153, 0.2); border: 1px solid #34d399; color: #34d399; font-size: 0.55rem; padding: 0.15rem 0.35rem; text-transform: uppercase;">USEFUL</span>`;
    } else if (item.mark === 'follow') {
      markBadgeHTML = `<span class="news-category-badge" style="background: rgba(96, 165, 250, 0.2); border: 1px solid #60a5fa; color: #60a5fa; font-size: 0.55rem; padding: 0.15rem 0.35rem; text-transform: uppercase;">FOLLOW</span>`;
    } else if (item.mark === 'cb-update') {
      markBadgeHTML = `<span class="news-category-badge" style="background: rgba(251, 146, 60, 0.2); border: 1px solid #fb923c; color: #fb923c; font-size: 0.55rem; padding: 0.15rem 0.35rem; text-transform: uppercase;">CB UPDATE</span>`;
    }

    card.innerHTML = `
      <div class="live-feed-card-header">
        <div style="display: flex; align-items: center; gap: 0.4rem; flex-wrap: wrap;">
          ${badgeHTML}
          ${markBadgeHTML}
          <span>Source: <strong style="color: var(--source-color);">${escapeHtml(item.source)}</strong></span>
        </div>
        <span>${formatTimeAgo(new Date(item.timestamp))}</span>
      </div>
      <h4 class="live-feed-card-title clickable-title">${escapeHtml(item.title)}</h4>
      <p class="live-feed-card-summary">${escapeHtml(item.summary)}</p>
      <div class="live-feed-card-actions" style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 0.5rem; width: 100%;">
        <div style="display: flex; gap: 0.4rem;">
          <button class="btn btn-primary btn-sm btn-formulate" data-id="${item.id}" style="font-size:0.7rem; padding:0.25rem 0.6rem; border-radius:4px;">Formulate Post</button>
          <button class="btn btn-outline btn-sm btn-track-article" data-id="${item.id}" style="font-size:0.7rem; padding:0.25rem 0.6rem; border-radius:4px;">Track Article</button>
        </div>
        <div class="live-feed-card-marks" style="display: flex; align-items: center; gap: 0.35rem;">
          <span style="font-size: 0.62rem; color: var(--text-muted);">Mark:</span>
          <button class="btn-mark btn-mark-useful ${item.mark === 'useful' ? 'active' : ''}" data-id="${item.id}" data-mark="useful">Useful</button>
          <button class="btn-mark btn-mark-follow ${item.mark === 'follow' ? 'active' : ''}" data-id="${item.id}" data-mark="follow">Follow</button>
          <button class="btn-mark btn-mark-cb ${item.mark === 'cb-update' ? 'active' : ''}" data-id="${item.id}" data-mark="cb-update">CB Update</button>
        </div>
      </div>
    `;

    // Click handler for marks
    card.querySelectorAll('.btn-mark').forEach(btn => {
      btn.addEventListener('click', () => {
        const markType = btn.dataset.mark;
        const feedInfo = getCurrentWorkspaceLiveFeedInfo();
        const updatedArray = feedInfo.array.map(fItem => {
          if (fItem.id === item.id || (fItem.title === item.title && fItem.timestamp === item.timestamp)) {
            return {
              ...fItem,
              mark: fItem.mark === markType ? null : markType
            };
          }
          return fItem;
        });

        feedInfo.set(updatedArray);
        localStorage.setItem(feedInfo.key, JSON.stringify(updatedArray));
        renderLiveFeed();
        showToast('Wire item marked successfully!');
      });
    });

    // Click handler for title to read natively
    card.querySelector('.live-feed-card-title').addEventListener('click', () => {
      openArticleReaderModal(item.title, item.link, item.source, item.timestamp);
    });

    // Click handler for formulate post
    card.querySelector('.btn-formulate').addEventListener('click', () => {
      openFormulateModal(item.title, item.summary, item.source);
    });

    // Track article
    card.querySelector('.btn-track-article').addEventListener('click', () => {
      const exists = appState.trackedNewsItems.some(n => n.title === item.title);
      if (exists) {
        showToast('Article is already tracked!');
      } else {
        appState.trackedNewsItems.unshift({
          id: `news-${Date.now()}`,
          title: item.title,
          category: item.category,
          source: item.source,
          summary: item.summary,
          timestamp: new Date().toISOString()
        });
        localStorage.setItem('cb_tracked_news_items', JSON.stringify(appState.trackedNewsItems));
        renderTrackedNews();
        showToast('Added to Tracked News Items!');
        saveTrackedNewsToCloud();
      }
    });

    listWrapper.appendChild(card);
  });
  
  container.appendChild(listWrapper);

  // Render pagination toolbar
  if (totalPages > 1) {
    const pagToolbar = document.createElement('div');
    pagToolbar.className = 'news-pagination-toolbar';
    pagToolbar.style.cssText = 'display:flex; justify-content:space-between; align-items:center; padding:0.75rem 0.25rem; border-top:1px solid var(--border-glass); margin-top:0.75rem; gap:1rem;';
    
    const prevBtn = document.createElement('button');
    prevBtn.className = 'btn btn-outline btn-sm';
    prevBtn.textContent = '← Prev';
    prevBtn.style.padding = '0.3rem 0.65rem';
    prevBtn.style.fontSize = '0.75rem';
    if (appState.newsFeedPage === 1) {
      prevBtn.disabled = true;
      prevBtn.style.opacity = '0.5';
      prevBtn.style.cursor = 'not-allowed';
    }
    prevBtn.addEventListener('click', () => {
      appState.newsFeedPage--;
      renderLiveFeed();
      container.scrollTop = 0;
    });

    const infoSpan = document.createElement('span');
    infoSpan.style.fontSize = '0.75rem';
    infoSpan.style.color = 'var(--text-secondary)';
    infoSpan.textContent = `Page ${appState.newsFeedPage} of ${totalPages} (${totalItems} total)`;

    const nextBtn = document.createElement('button');
    nextBtn.className = 'btn btn-outline btn-sm';
    nextBtn.textContent = 'Next →';
    nextBtn.style.padding = '0.3rem 0.65rem';
    nextBtn.style.fontSize = '0.75rem';
    if (appState.newsFeedPage === totalPages) {
      nextBtn.disabled = true;
      nextBtn.style.opacity = '0.5';
      nextBtn.style.cursor = 'not-allowed';
    }
    nextBtn.addEventListener('click', () => {
      appState.newsFeedPage++;
      renderLiveFeed();
      container.scrollTop = 0;
    });

    pagToolbar.appendChild(prevBtn);
    pagToolbar.appendChild(infoSpan);
    pagToolbar.appendChild(nextBtn);
    container.appendChild(pagToolbar);
  }
}

function renderNewsTabsSwitcher() {
  const switcher = document.getElementById('news-hub-tab-switcher');
  if (!switcher) return;

  const ws = appState.currentWorkspace;
  if (ws === 'press-releases') {
    switcher.style.display = 'flex';
    switcher.innerHTML = `
      <button class="hub-tab active" data-category-filter="all">All</button>
      <button class="hub-tab" data-category-filter="political">Political</button>
      <button class="hub-tab" data-category-filter="government">Government</button>
      <button class="hub-tab" data-category-filter="npo-ngo">NPO/NGO</button>
    `;
    
    // Set initial filter to all
    appState.activeNewsCategoryFilter = 'all';

    // Attach click listeners
    const tabs = switcher.querySelectorAll('button');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        appState.activeNewsCategoryFilter = tab.dataset.categoryFilter;
        renderTrackedNews();
      });
    });
  } else {
    switcher.style.display = 'none';
    switcher.innerHTML = '';
    appState.activeNewsCategoryFilter = 'all';
  }
}

function renderTrackedNews() {
  if (!elements.newsCategoriesList) return;
  const container = elements.newsCategoriesList;
  container.innerHTML = '';

  const filter = appState.activeNewsCategoryFilter;
  const query = appState.newsSearchQuery;

  const items = appState.trackedNewsItems.filter(item => {
    const matchesCat = (filter === 'all' || item.category === filter);
    const matchesSearch = !query || 
      item.title.toLowerCase().includes(query) || 
      item.summary.toLowerCase().includes(query);
    return matchesCat && matchesSearch;
  });

  if (items.length === 0) {
    container.innerHTML = `
      <div class="preview-placeholder" style="padding: 2rem 0;">
        <p style="font-size:0.75rem;">No tracked articles match your criteria.</p>
      </div>
    `;
    return;
  }

  items.forEach(item => {
    const card = document.createElement('div');
    card.className = 'news-tracker-item';
    
    let badgeHTML = '';
    const ws = appState.currentWorkspace;

    if (ws === 'press-releases') {
      let badgeClass = 'badge-cat-npo-ngo';
      let categoryLabel = 'Press Release';
      if (item.category === 'political') { badgeClass = 'badge-cat-political'; categoryLabel = 'POLITICAL'; }
      else if (item.category === 'government') { badgeClass = 'badge-cat-government'; categoryLabel = 'GOVERNMENT'; }
      else if (item.category === 'npo-ngo') { badgeClass = 'badge-cat-npo-ngo'; categoryLabel = 'NPO/NGO'; }
      else { categoryLabel = (item.category || 'Press Release').toUpperCase(); }
      badgeHTML = `<span class="news-category-badge ${badgeClass}">${categoryLabel}</span>`;
    } else if (ws === 'news') {
      const isIol = (item.source && item.source.toLowerCase().includes('iol')) || (item.link && item.link.toLowerCase().includes('iol.co.za'));
      const isTimesLive = (item.source && item.source.toLowerCase().includes('timeslive')) || (item.link && item.link.toLowerCase().includes('timeslive.co.za'));
      if (isIol || isTimesLive) {
        badgeHTML = `<span class="news-category-badge badge-cat-breaking">FACT CHECK</span>`;
      }
    }

    card.innerHTML = `
      <div class="news-tracker-header">
        <div>
          ${badgeHTML}
          <span style="font-size:0.7rem; color:var(--text-muted);${badgeHTML ? ' margin-left:0.4rem;' : ''}">Source: ${escapeHtml(item.source)}</span>
        </div>
        <div style="display:flex; gap:0.35rem;">
          <button class="btn-copy-lib-action btn-news-edit" data-id="${item.id}" title="Edit article">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
          </button>
          <button class="btn-copy-lib-action btn-copy-lib-delete btn-news-delete" data-id="${item.id}" title="Delete article">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
          </button>
        </div>
      </div>
      <h4 class="live-feed-card-title">${escapeHtml(item.title)}</h4>
      <p class="live-feed-card-summary">${escapeHtml(item.summary)}</p>
      <div style="display:flex; justify-content:space-between; align-items:center; margin-top:0.25rem;">
        <span style="font-size:0.7rem; color:var(--text-muted);">${formatTimeAgo(new Date(item.timestamp))}</span>
        <button class="btn btn-primary btn-sm btn-formulate-tracked" data-id="${item.id}" style="font-size:0.7rem; padding:0.25rem 0.65rem; border-radius:4px;">
          Formulate Draft Post
        </button>
      </div>
    `;

    card.querySelector('.btn-formulate-tracked').addEventListener('click', () => {
      openFormulateModal(item.title, item.summary, item.source);
    });

    card.querySelector('.btn-news-edit').addEventListener('click', () => {
      openNewsModal(item.id);
    });

    card.querySelector('.btn-news-delete').addEventListener('click', () => {
      appState.trackedNewsItems = appState.trackedNewsItems.filter(n => n.id !== item.id);
      localStorage.setItem('cb_tracked_news_items', JSON.stringify(appState.trackedNewsItems));
      renderTrackedNews();
      showToast('Article removed from tracking.');
      deleteTrackedNewsFromDb(item.id);
    });

    container.appendChild(card);
  });
}

function openNewsModal(id = null) {
  elements.newsFormId.value = '';
  elements.newsFormTitle.value = '';
  
  const ws = appState.currentWorkspace;
  const select = elements.newsFormCategory;
  const categoryGroup = select.closest('.form-group');
  const titleGroup = elements.newsFormTitle.closest('.form-group');

  if (ws === 'press-releases') {
    select.innerHTML = `
      <option value="political">POLITICAL</option>
      <option value="government">GOVERNMENT</option>
      <option value="npo-ngo">NPO/NGO</option>
    `;
    select.value = 'political';
    if (categoryGroup) categoryGroup.style.display = 'block';
    if (titleGroup) titleGroup.style.width = '';
  } else {
    // Hide category selection for Local/Global News since there are no categories
    if (categoryGroup) categoryGroup.style.display = 'none';
    if (titleGroup) titleGroup.style.width = '100%';
    select.innerHTML = `<option value="updates">Updates</option>`;
    select.value = 'updates';
  }
  
  elements.newsFormSource.value = '';
  elements.newsFormSummary.value = '';

  const scrapeUrlInput = document.getElementById('news-scrape-url');
  const scrapeStatusSpan = document.getElementById('news-scrape-status');
  if (scrapeUrlInput) scrapeUrlInput.value = '';
  if (scrapeStatusSpan) {
    scrapeStatusSpan.textContent = 'Paste any live news URL above and click Auto-Fill to scrape title, source and text instantly.';
    scrapeStatusSpan.style.color = 'var(--text-muted)';
  }

  if (id) {
    const item = appState.trackedNewsItems.find(n => n.id === id);
    if (item) {
      elements.newsFormId.value = item.id;
      elements.newsFormTitle.value = item.title;
      elements.newsFormCategory.value = item.category;
      elements.newsFormSource.value = item.source;
      elements.newsFormSummary.value = item.summary;
    }
  }

  elements.newsModal.style.display = 'flex';
}

function closeNewsModal() {
  elements.newsModal.style.display = 'none';
  const scrapeUrlInput = document.getElementById('news-scrape-url');
  const scrapeStatusSpan = document.getElementById('news-scrape-status');
  if (scrapeUrlInput) scrapeUrlInput.value = '';
  if (scrapeStatusSpan) {
    scrapeStatusSpan.textContent = 'Paste any live news URL above and click Auto-Fill to scrape title, source and text instantly.';
    scrapeStatusSpan.style.color = 'var(--text-muted)';
  }
}

function openFormulateModal(title, summary, source) {
  openNewPostModal();
  elements.formPostTitle.value = `News Post: ${title.substring(0, 30)}...`;
  
  // Format template social copy based on the source and article summary
  elements.formPostText.value = `BREAKING NEWS // ${title.toUpperCase()}\n\n${summary.substring(0, 160)}...\n\nSource: ${source} #CarteBlanche #SocialUpdates`;
  
  const charCounter = elements.formCharCount;
  if (charCounter) {
    charCounter.textContent = `${elements.formPostText.value.length} characters`;
  }
}

// ── RSS Feeds Manager & Client Fetcher ─────────────────────────────────────────
function openRssManagerModal() {
  renderRssFeedsList();
  elements.rssManagerModal.style.display = 'flex';
}

function closeRssManagerModal() {
  elements.rssManagerModal.style.display = 'none';
}

function renderRssFeedsList() {
  const container = elements.rssFeedsList;
  if (!container) return;
  container.innerHTML = '';

  const feedsInfo = getCurrentWorkspaceFeedsInfo();
  const feeds = feedsInfo.array;

  if (feeds.length === 0) {
    container.innerHTML = `<div style="font-size:0.75rem;color:var(--text-muted);text-align:center;padding:1rem 0;">No feeds added yet.</div>`;
    return;
  }

  feeds.forEach((feed, idx) => {
    const row = document.createElement('div');
    row.style.cssText = 'display:flex; justify-content:space-between; align-items:center; background:rgba(0,0,0,0.15); padding:0.4rem 0.6rem; border-radius:6px; border:1px solid var(--border-glass); font-size:0.75rem;';
    
    let domain = 'Feed';
    try {
      domain = new URL(feed).hostname;
    } catch(e){}

    row.innerHTML = `
      <div style="flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; padding-right:0.5rem;" title="${feed}">
        <strong>${domain}</strong> <span style="color:var(--text-muted); font-size:0.7rem;">(${feed})</span>
      </div>
      <button class="btn-copy-lib-action btn-rss-delete" data-index="${idx}" style="color:var(--color-danger); cursor:pointer;">
        &times;
      </button>
    `;

    row.querySelector('.btn-rss-delete').addEventListener('click', (e) => {
      const index = parseInt(e.target.dataset.index, 10);
      feeds.splice(index, 1);
      feedsInfo.set(feeds);
      localStorage.setItem(feedsInfo.key, JSON.stringify(feeds));
      renderRssFeedsList();
      fetchLiveRSSFeeds();
      showToast('RSS Feed removed.');
      saveSettingsToCloud();
    });

    container.appendChild(row);
  });
}

function normalizeRssUrl(url) {
  if (!url) return '';
  let cleanUrl = url.trim().toLowerCase();
  
  // Migrate old down domain to the new working subdomain
  if (cleanUrl.includes('feeds.24.com')) {
    url = url.replace('feeds.24.com', 'feeds.news24.com');
    cleanUrl = cleanUrl.replace('feeds.24.com', 'feeds.news24.com');
  }

  // Strip trailing slash for exact matching
  if (cleanUrl.endsWith('/')) {
    cleanUrl = cleanUrl.slice(0, -1);
  }
  
  // Strip protocol prefix to make matching simpler and domain-independent
  cleanUrl = cleanUrl.replace(/^https?:\/\/(www\.)?/, '');

  const mapping = {
    'news24.com': 'https://feeds.news24.com/articles/news24/SouthAfrica/rss',
    'netwerk24.com': 'https://feeds.news24.com/articles/netwerk24/nuus/rss',
    'ewn.co.za': 'https://ewn.co.za/RSS%20Feeds/Latest%20News',
    'iol.co.za': 'https://rss.iol.io/iol/news',
    'dailymaverick.co.za': 'https://www.dailymaverick.co.za/feed/',
    'maroelamedia.co.za': 'https://maroelamedia.co.za/feed/',
    'mg.co.za': 'https://mg.co.za/feed/',
    'businesstech.co.za/news': 'https://businesstech.co.za/news/feed/',
    'businesstech.co.za': 'https://businesstech.co.za/news/feed/',
    'mybroadband.co.za/news': 'https://mybroadband.co.za/news/feed/',
    'mybroadband.co.za': 'https://mybroadband.co.za/news/feed/',
    'techcentral.co.za': 'https://techcentral.co.za/feed/',
    'teeveetee.blogspot.com': 'https://teeveetee.blogspot.com/feeds/posts/default?alt=rss',
    'businessday.co.za': 'https://www.businesslive.co.za/bd/rss',
    'moneyweb.co.za': 'https://www.moneyweb.co.za/feed/',
    'enca.com': 'https://www.enca.com/feed/rss/latest-news',
    'timeslive.co.za': 'https://www.timeslive.co.za/rss/',
    'dailydispatch.co.za': 'https://www.dispatchlive.co.za/rss/',
    'citizen.co.za': 'https://www.citizen.co.za/feed/',
    'citizen.co.za/network-news': 'https://www.citizen.co.za/network-news/feed/'
  };

  if (mapping[cleanUrl]) {
    return mapping[cleanUrl];
  }

  return url;
}

// Helper for fetching with a timeout
async function fetchWithTimeout(resource, options = {}) {
  const { timeout = 5000 } = options;
  
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);
  
  try {
    const response = await fetch(resource, {
      ...options,
      signal: controller.signal
    });
    clearTimeout(id);
    return response;
  } catch (error) {
    clearTimeout(id);
    throw error;
  }
}

// Proxy Providers Definition
const PROXY_PROVIDERS = [
  {
    name: 'rss2json',
    fetch: async (url) => {
      const res = await fetchWithTimeout(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(url)}`, { timeout: 3000 });
      if (!res.ok) throw new Error('Status not OK');
      const data = await res.json();
      if (!data || data.status !== 'ok' || !Array.isArray(data.items)) throw new Error('Invalid rss2json response');
      return { format: 'json', content: data };
    }
  },
  {
    name: 'corsproxy.io',
    fetch: async (url) => {
      const res = await fetchWithTimeout(`https://corsproxy.io/?url=${encodeURIComponent(url)}`, { timeout: 3000 });
      if (!res.ok) throw new Error('Status not OK');
      const text = await res.text();
      if (!text || text.includes('error') || text.includes('Access Denied')) throw new Error('Invalid response content');
      return { format: 'xml', content: text };
    }
  },
  {
    name: 'thingproxy',
    fetch: async (url) => {
      const res = await fetchWithTimeout(`https://thingproxy.freeboard.io/fetch/${url}`, { timeout: 3000 });
      if (!res.ok) throw new Error('Status not OK');
      const text = await res.text();
      if (!text || text.includes('error')) throw new Error('Invalid response content');
      return { format: 'xml', content: text };
    }
  },
  {
    name: 'codetabs',
    fetch: async (url) => {
      const res = await fetchWithTimeout(`https://api.codetabs.com/v1/proxy/?quest=${encodeURIComponent(url)}`, { timeout: 3000 });
      if (!res.ok) throw new Error('Status not OK');
      const text = await res.text();
      if (!text || text.includes('Error')) throw new Error('Invalid response content');
      return { format: 'xml', content: text };
    }
  },
  {
    name: 'allorigins',
    fetch: async (url) => {
      const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`;
      const res = await fetchWithTimeout(proxyUrl, { timeout: 4000 });
      if (!res.ok) throw new Error('Status not OK');
      const data = await res.json();
      if (!data || !data.contents) throw new Error('Invalid JSON wrapper');
      return { format: 'xml', content: data.contents };
    }
  }
];

// Session storage cache for proxy success history to speed up successive fetches
function getSucceededProxyIndex(feedUrl) {
  try {
    const cache = JSON.parse(sessionStorage.getItem('cb_feed_proxy_cache') || '{}');
    return typeof cache[feedUrl] === 'number' ? cache[feedUrl] : null;
  } catch (e) {
    return null;
  }
}

function setSucceededProxyIndex(feedUrl, index) {
  try {
    const cache = JSON.parse(sessionStorage.getItem('cb_feed_proxy_cache') || '{}');
    cache[feedUrl] = index;
    sessionStorage.setItem('cb_feed_proxy_cache', JSON.stringify(cache));
  } catch (e) {
    // ignore
  }
}

// Client-side RSS fetching via public cross-origin API proxies
async function fetchLiveRSSFeeds() {
  if (appState.newsFeedSource !== 'live-rss') return;

  const feedsInfo = getCurrentWorkspaceFeedsInfo();
  const feeds = feedsInfo.array;
  const feedStateInfo = getCurrentWorkspaceLiveFeedInfo();

  if (feeds.length === 0) {
    feedStateInfo.set([]);
    renderLiveFeed();
    return;
  }

  let allItems = [];
  const container = elements.liveFeedContent;
  container.innerHTML = `
    <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; padding:3rem; gap:0.5rem;">
      <span class="live-pulse-dot" style="background:#60a5fa; box-shadow: 0 0 8px #60a5fa;"></span>
      <span style="font-size:0.75rem; color:var(--text-muted);">Fetching live feeds...</span>
    </div>
  `;

  // Fetch feeds sequentially/concurrently
  const fetchPromises = feeds.map(async (feedUrl) => {
    try {
      let result = null;
      let success = false;
      let usedProxyIdx = -1;

      // Try cached successful proxy provider first
      const cachedIdx = getSucceededProxyIndex(feedUrl);
      if (cachedIdx !== null && cachedIdx >= 0 && cachedIdx < PROXY_PROVIDERS.length) {
        const provider = PROXY_PROVIDERS[cachedIdx];
        try {
          console.log(`[RSS] Trying cached proxy (${provider.name}) for: ${feedUrl}`);
          result = await provider.fetch(feedUrl);
          success = true;
          usedProxyIdx = cachedIdx;
          console.log(`[RSS] Cache hit! Successfully fetched via cached proxy (${provider.name}): ${feedUrl}`);
        } catch (e) {
          console.warn(`[RSS] Cached proxy (${provider.name}) failed, clearing cache entry and trying fallbacks...`, e);
          setSucceededProxyIndex(feedUrl, null);
        }
      }

      // Fallback sequentially through proxy providers
      if (!success) {
        for (let i = 0; i < PROXY_PROVIDERS.length; i++) {
          if (i === cachedIdx) continue; // Skip since we already tried it
          const provider = PROXY_PROVIDERS[i];
          try {
            console.log(`[RSS] Trying proxy (${provider.name}) for: ${feedUrl}`);
            result = await provider.fetch(feedUrl);
            success = true;
            usedProxyIdx = i;
            setSucceededProxyIndex(feedUrl, i);
            console.log(`[RSS] Successfully fetched via ${provider.name}: ${feedUrl}`);
            break;
          } catch (e) {
            console.warn(`[RSS] Proxy ${provider.name} failed for ${feedUrl}: ${e.message}`);
          }
        }
      }

      if (!success || !result) {
        console.warn(`[RSS] All proxies failed to fetch RSS feed: ${feedUrl}`);
        return;
      }

      let parsedItems = [];
      let channelTitle = 'RSS Feed';

      if (result.format === 'json') {
        const data = result.content;
        channelTitle = data.feed.title || "RSS Feed";
        if (Array.isArray(data.items)) {
          data.items.forEach((item) => {
            const title = item.title || "No Title";
            const link = item.link || feedUrl;
            const summary = (item.description || item.content || "").replace(/<\/?[^>]+(>|$)/g, "").substring(0, 160);
            const timestamp = item.pubDate ? new Date(item.pubDate).toISOString() : new Date().toISOString();
            parsedItems.push({ title, link, summary, timestamp });
          });
        }
      } else {
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(result.content, "text/xml");
        
        if (xmlDoc.querySelector("parsererror")) {
          console.warn(`[RSS] XML parsing error for feed: ${feedUrl}`);
          return;
        }

        const items = xmlDoc.querySelectorAll("item");
        channelTitle = xmlDoc.querySelector("channel > title")?.textContent || "RSS Feed";

        items.forEach((item) => {
          const title = item.querySelector("title")?.textContent || "No Title";
          const link = item.querySelector("link")?.textContent || feedUrl;
          const descriptionRaw = item.querySelector("description")?.textContent || "";
          const summary = descriptionRaw.replace(/<\/?[^>]+(>|$)/g, "").substring(0, 160);
          const pubDateStr = item.querySelector("pubDate")?.textContent;
          const timestamp = pubDateStr ? new Date(pubDateStr).toISOString() : new Date().toISOString();
          parsedItems.push({ title, link, summary, timestamp });
        });
      }

      parsedItems.forEach((pItem, idx) => {
        // limit to 30 articles per feed
        if (idx >= 30) return;

        // Infer Category based on Title keywords or Workspace type
        let category = 'updates';
        const ws = appState.currentWorkspace;

        if (ws === 'press-releases') {
          category = 'political'; // Default for press releases
          const feedUrlL = feedUrl.toLowerCase();
          const sourceL = channelTitle.toLowerCase();
          
          if (
            feedUrlL.includes('gov.za') || 
            feedUrlL.includes('gcis') || 
            feedUrlL.includes('sanews') ||
            sourceL.includes('gov') || 
            sourceL.includes('government') ||
            sourceL.includes('gcis')
          ) {
            category = 'government';
          } else if (
            feedUrlL.includes('outa') || 
            feedUrlL.includes('corruption') || 
            feedUrlL.includes('casac') || 
            feedUrlL.includes('section27') || 
            feedUrlL.includes('cosatu') || 
            feedUrlL.includes('saftu') || 
            feedUrlL.includes('tac.org.za') ||
            sourceL.includes('outa') || 
            sourceL.includes('corruption watch') || 
            sourceL.includes('casac') || 
            sourceL.includes('section 27') || 
            sourceL.includes('cosatu') || 
            sourceL.includes('saftu') || 
            sourceL.includes('treatment action')
          ) {
            category = 'npo-ngo';
          }
        } else {
          const titleL = pItem.title.toLowerCase();
          if (titleL.includes('break') || titleL.includes('kill') || titleL.includes('warn') || titleL.includes('arrest')) {
            category = 'breaking';
          } else if (titleL.includes('power') || titleL.includes('water') || titleL.includes('eskom') || titleL.includes('municip') || titleL.includes('load')) {
            category = 'delivery';
          } else if (titleL.includes('price') || titleL.includes('inflation') || titleL.includes('scam') || titleL.includes('bank') || titleL.includes('fraud')) {
            category = 'consumer';
          } else if (titleL.includes('bill') || titleL.includes('parliament') || titleL.includes('court') || titleL.includes('policy') || titleL.includes('law')) {
            category = 'policy';
          }
        }

        allItems.push({
          id: `rss-${channelTitle}-${idx}-${Date.now()}`,
          title: pItem.title,
          summary: pItem.summary,
          category,
          source: channelTitle,
          link: pItem.link,
          timestamp: pItem.timestamp
        });
      });
    } catch (err) {
      console.warn(`Failed to parse RSS Feed: ${feedUrl}`, err);
    }
  });

  await Promise.all(fetchPromises);

  // Merge new items with existing items, ensuring uniqueness by link or title
  const existingItems = feedStateInfo.array;
  const mergedItems = [...allItems];
  
  existingItems.forEach(existing => {
    const isDuplicate = mergedItems.some(item => 
      (item.link && existing.link && item.link === existing.link) || 
      (item.title === existing.title)
    );
    if (!isDuplicate) {
      mergedItems.push(existing);
    }
  });

  // Sort by date descending
  mergedItems.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  
  const finalMerged = mergedItems.slice(0, 150);
  feedStateInfo.set(finalMerged);
  localStorage.setItem(feedStateInfo.key, JSON.stringify(finalMerged));
  
  if (
    appState.currentWorkspace === 'news' || 
    appState.currentWorkspace === 'global-news' || 
    appState.currentWorkspace === 'press-releases'
  ) {
    renderLiveFeed();
  }
}

// Background Live News Simulation Loop
let newsSimulationInterval = null;
const SIMULATION_TEMPLATES = [
  {
    title: "Eskom reports unit failures at Tutuka and Majuba stations",
    category: "delivery",
    source: "PowerWatch SA",
    summary: "Two generation units broke down early today, putting severe pressure on capacity. Energy analysts predict load shedding stages may escalate tomorrow."
  },
  {
    title: "Gauteng water reservoir levels fall below 35%",
    category: "delivery",
    source: "Municipal Bulletin",
    summary: "Due to high temperatures and pumping station failures, municipal water boards warn that supply restrictions will be enforced across JHB Metro."
  },
  {
    title: "New Treasury regulations proposed to tighten tender transparency",
    category: "policy",
    source: "Financial News",
    summary: "The Finance Department announced draft regulations mandating real-time database auditing of all municipal tenders exceeding 5 million ZAR."
  },
  {
    title: "Nersa approves tariff restructure for major industrial users",
    category: "policy",
    source: "Business Intelligence",
    summary: "National Energy Regulator has signed off on changes to peak industrial rates, hoping to incentivize heavy factories to operate during off-peak hours."
  },
  {
    title: "Scam alert: SMS phishing targeting banking clients nationwide",
    category: "consumer",
    source: "SA Banking Risk Office",
    summary: "Security researchers identify a massive spoofing campaign sending fake text warnings about account suspension to collect client login keys."
  },
  {
    title: "Petrol prices estimated to increase by 42c next month",
    category: "consumer",
    source: "Automobile Club",
    summary: "Rising global oil benchmarks combined with local currency pressure point to a retail price hike. Transport logistics groups warn margins will suffer."
  },
  {
    title: "Corruption trial of regional director set to resume",
    category: "breaking",
    source: "News24",
    summary: "The High Court will reopen the hearing on financial irregularities surrounding regional infrastructure budgets. The state prosecutor files new evidence."
  },
  {
    title: "Special Investigating Unit raids municipal procurement offices",
    category: "breaking",
    source: "SIU Press Office",
    summary: "Investigators have secured digital documents and contracts detailing municipal hardware acquisitions that took place over the last fiscal year."
  }
];

function initNewsWireLoop() {
  if (newsSimulationInterval) clearInterval(newsSimulationInterval);

  // Generate seed articles instantly on start if feed is empty and source is simulated
  if (appState.newsFeedSource === 'simulated' && appState.liveNewsFeed.length === 0) {
    for (let i = 0; i < 15; i++) {
      const template = SIMULATION_TEMPLATES[Math.floor(Math.random() * SIMULATION_TEMPLATES.length)];
      appState.liveNewsFeed.unshift({
        id: `sim-${Date.now()}-${i}`,
        ...template,
        timestamp: new Date(Date.now() - i * 15 * 60 * 1000).toISOString()
      });
    }
    localStorage.setItem('cb_live_news_feed', JSON.stringify(appState.liveNewsFeed));
  }

  if (appState.newsFeedSource === 'simulated') {
    newsSimulationInterval = setInterval(() => {
      if (appState.newsFeedSource !== 'simulated') return;

      const template = SIMULATION_TEMPLATES[Math.floor(Math.random() * SIMULATION_TEMPLATES.length)];
      appState.liveNewsFeed.unshift({
        id: `sim-${Date.now()}`,
        ...template,
        timestamp: new Date().toISOString()
      });

      // Cap at 60 simulated items
      if (appState.liveNewsFeed.length > 60) {
        appState.liveNewsFeed.pop();
      }

      localStorage.setItem('cb_live_news_feed', JSON.stringify(appState.liveNewsFeed));
      
      if (appState.currentWorkspace === 'news') {
        renderLiveFeed();
      }
    }, 30000); // Trigger simulated article every 30 seconds
  } else if (appState.newsFeedSource === 'live-rss') {
    // Automatic Live News Wire background refresh every 60 seconds
    newsSimulationInterval = setInterval(() => {
      if (appState.newsFeedSource !== 'live-rss') return;
      console.log('[News Wire] Performing automatic background refresh of RSS feeds...');
      fetchLiveRSSFeeds();
    }, 60000);
  }
}

function closeCopyItemModal() {
  elements.copyItemModal.style.display = 'none';
}

// ── Copy Library Renderer ─────────────────────────────────────────────────────
function renderCopyLibrary() {
  if (!elements.copyLibraryList) return;
  const filter = appState.activeCopyFilter;
  const items = appState.copyLibrary.filter(c => filter === 'all' || c.category === filter);

  const list = elements.copyLibraryList;
  const emptyEl = elements.copyLibraryEmpty;

  list.innerHTML = '';

  if (items.length === 0) {
    emptyEl.style.display = 'flex';
    return;
  }

  emptyEl.style.display = 'none';

  items.forEach(item => {
    const card = document.createElement('div');
    card.className = 'copy-lib-card';

    // Platform badges
    const platBadges = (item.platforms || []).map(plat => {
      const cfg = PLATFORMS_CONFIG[plat];
      if (!cfg) return '';
      return `<span class="copy-lib-plat-badge" style="background:${cfg.color}">${cfg.name}</span>`;
    }).join('');

    // Format updated time
    const updatedDate = new Date(item.updatedAt);
    const timeAgo = formatTimeAgo(updatedDate);

    card.innerHTML = `
      <div class="copy-lib-card-top">
        <div class="copy-lib-card-meta">
          <span class="copy-lib-category-tag">${escapeHtml(item.category)}</span>
          <span class="copy-lib-time">${timeAgo}</span>
        </div>
        <div class="copy-lib-card-actions">
          <button class="btn-copy-lib-action btn-copy-lib-copy" data-id="${item.id}" title="Copy to clipboard">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          </button>
          <button class="btn-copy-lib-action btn-copy-lib-draft" data-id="${item.id}" title="Push to draft">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
          </button>
          <button class="btn-copy-lib-action btn-copy-lib-edit" data-id="${item.id}" title="Edit">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
          </button>
          <button class="btn-copy-lib-action btn-copy-lib-delete" data-id="${item.id}" title="Delete">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
          </button>
        </div>
      </div>
      <h4 class="copy-lib-card-title">${escapeHtml(item.title)}</h4>
      <p class="copy-lib-card-text">${escapeHtml(item.text)}</p>
      ${platBadges ? `<div class="copy-lib-plat-badges">${platBadges}</div>` : ''}
    `;

    list.appendChild(card);
  });

  // Attach button events
  list.querySelectorAll('.btn-copy-lib-copy').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = appState.copyLibrary.find(c => c.id === btn.dataset.id);
      if (item) {
        navigator.clipboard.writeText(item.text).then(() => showToast('Copy text copied to clipboard!'));
      }
    });
  });

  list.querySelectorAll('.btn-copy-lib-draft').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = appState.copyLibrary.find(c => c.id === btn.dataset.id);
      if (!item) return;
      const newPost = {
        id: `post-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        title: item.title,
        text: item.text,
        platforms: item.platforms && item.platforms.length > 0 ? item.platforms : ['twitter'],
        scheduledDate: new Date().toISOString().split('T')[0],
        scheduledTime: '12:00',
        status: 'Draft',
        postType: '',
        assetNote: '',
        updatedAt: new Date().toISOString()
      };
      appState.posts.unshift(newPost);
      appState.selectedPreviewPostId = newPost.id;
      saveState([newPost.id]);
      renderDrafts();
      renderFeedSimulator();
      renderHolidayPlanner();
      showToast(`"${item.title}" pushed to drafts!`);
    });
  });

  list.querySelectorAll('.btn-copy-lib-edit').forEach(btn => {
    btn.addEventListener('click', () => openCopyItemModal(btn.dataset.id));
  });

  list.querySelectorAll('.btn-copy-lib-delete').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = appState.copyLibrary.find(c => c.id === btn.dataset.id);
      if (!item) return;
      if (confirm(`Delete "${item.title}"? This cannot be undone.`)) {
        appState.copyLibrary = appState.copyLibrary.filter(c => c.id !== btn.dataset.id);
        saveCopyLibrary();
        renderCopyLibrary();
        showToast('Copy deleted.');
        deleteCopyFromDb(btn.dataset.id);
      }
    });
  });
}

// ── Time-ago helper ───────────────────────────────────────────────────────────
function formatTimeAgo(date) {
  const parsedDate = typeof date === 'string' ? new Date(date) : date;
  if (!parsedDate || isNaN(parsedDate.getTime())) return '';
  const now = new Date();
  const diff = Math.floor((now - parsedDate) / 1000);
  if (diff < 60) return 'Just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`;
  return parsedDate.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}

// Helper to extract text from a copy version (which can be a string or object)
function getCopyVersionText(cv) {
  if (!cv) return '';
  return typeof cv === 'string' ? cv : (cv.text || '');
}

// Helper to extract platforms from a copy version
function getCopyVersionPlatforms(cv) {
  if (!cv) return [];
  return typeof cv === 'string' ? [] : (cv.platforms || []);
}

// ── Stories Hub ───────────────────────────────────────────────────────────────
function renderStoriesHub() {
  const container = elements.storiesHubList;
  const emptyEl = elements.storiesHubEmpty;
  const prevScrollTop = container ? container.scrollTop : 0;
  const query = appState.storySearch;

  let stories = appState.stories;
  if (query) {
    stories = stories.filter(s =>
      s.title.toLowerCase().includes(query) ||
      (s.txDate || '').toLowerCase().includes(query) ||
      (s.legalNote || '').toLowerCase().includes(query) ||
      (s.copyVersions || []).some(v => getCopyVersionText(v).toLowerCase().includes(query))
    );
  }

  if (stories.length === 0) {
    container.innerHTML = '';
    emptyEl.style.display = 'flex';
    return;
  }
  emptyEl.style.display = 'none';
  const frag = document.createDocumentFragment();

  // Sort by TX date descending (most recent first)
  const sortedStories = [...stories].sort((a, b) => {
    return parseTxDate(b.txDate) - parseTxDate(a.txDate);
  });

  // Group by TX date
  const groups = {};
  sortedStories.forEach(s => {
    const key = s.txDate ? normalizeDateString(s.txDate) : 'TBC';
    if (!groups[key]) groups[key] = [];
    groups[key].push(s);
  });

  // Calculate upcoming Sunday string (e.g., "7 JUN 2026")
  const today = new Date();
  const dayOfWeekNum = today.getDay();
  const diffDays = dayOfWeekNum === 0 ? 0 : 7 - dayOfWeekNum;
  const upcomingSunday = new Date(today);
  upcomingSunday.setDate(today.getDate() + diffDays);
  const months = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];
  const upcomingSundayStr = `${upcomingSunday.getDate()} ${months[upcomingSunday.getMonth()]} ${upcomingSunday.getFullYear()}`;

  // If this is the initial load, collapse all groups except the Active Broadcast Week
  if (appState.isFirstStoriesLoad && Object.keys(groups).length > 0) {
    appState.collapsedGroups.clear();
    Object.keys(groups).forEach(key => {
      const isUpcomingActive = key !== 'TBC' && key !== 'UNLINKED' && parseTxDate(key) === parseTxDate(upcomingSundayStr);
      if (!isUpcomingActive) {
        appState.collapsedGroups.add(key);
      }
    });
    appState.isFirstStoriesLoad = false;
    localStorage.setItem('cbsocials_collapsed_groups', JSON.stringify([...appState.collapsedGroups]));
  }

  // Sort groups: place TBC/Unlinked at the absolute top, then chronological descending
  const sortedGroupKeys = Object.keys(groups).sort((a, b) => {
    const isATbc = a.includes('TBC') || a.includes('UNLINKED');
    const isBTbc = b.includes('TBC') || b.includes('UNLINKED');
    if (isATbc && !isBTbc) return -1;
    if (!isATbc && isBTbc) return 1;
    return parseTxDate(b) - parseTxDate(a);
  });

  sortedGroupKeys.forEach(txDate => {
    const isCollapsed = appState.collapsedGroups.has(txDate);
    const groupEl = document.createElement('div');
    groupEl.className = 'story-date-group' + (isCollapsed ? ' collapsed' : '');

    const storyList = groups[txDate];
    const groupHeader = document.createElement('div');
    
    const isTbc = txDate.includes('TBC') || txDate.includes('UNLINKED');
    const isUpcomingActive = !isTbc && parseTxDate(txDate) === parseTxDate(upcomingSundayStr);

    let headerClass = 'story-date-header story-date-header--clickable';
    let labelIcon = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`;
    let labelText = `TX: <strong>${escapeHtml(txDate)}</strong>`;
    let activeBadgeHtml = '';

    if (isTbc) {
      headerClass += ' story-date-header--tbc';
      labelIcon = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`;
      labelText = `<strong style="color: var(--color-warning);">UNLINKED DRAFTS / TBC</strong>`;
    } else if (isUpcomingActive) {
      headerClass += ' story-date-header--active-week';
      activeBadgeHtml = `<span class="active-week-badge">Active Broadcast Week</span>`;
    }

    groupHeader.className = headerClass;
    groupHeader.setAttribute('role', 'button');
    groupHeader.setAttribute('aria-expanded', isCollapsed ? 'false' : 'true');
    groupHeader.innerHTML = `
      <div class="story-date-label">
        ${labelIcon}
        <span>${labelText}</span>
      </div>
      <div style="display:flex;align-items:center;gap:0.5rem;">
        ${activeBadgeHtml}
        <span class="story-count-badge">${storyList.length} ${storyList.length === 1 ? 'story' : 'stories'}</span>
        <svg class="story-group-chevron" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
      </div>
    `;

    groupHeader.addEventListener('click', () => {
      const nowCollapsed = groupEl.classList.toggle('collapsed');
      groupHeader.setAttribute('aria-expanded', nowCollapsed ? 'false' : 'true');
      if (nowCollapsed) {
        appState.collapsedGroups.add(txDate);
      } else {
        appState.collapsedGroups.delete(txDate);
      }
      localStorage.setItem('cbsocials_collapsed_groups', JSON.stringify([...appState.collapsedGroups]));
    });

    groupEl.appendChild(groupHeader);

    storyList.forEach(story => {
      const storyCard = document.createElement('div');
      storyCard.className = 'story-card';

      const legalHtml = story.legalNote ? `
        <div class="story-legal-note">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          <span>${escapeHtml(story.legalNote)}</span>
        </div>
      ` : '';

      const copyVersionsHtml = (story.copyVersions || []).map((cv, i) => {
        const text = getCopyVersionText(cv);
        const cvPlatforms = getCopyVersionPlatforms(cv);
        
        const platformsList = ['twitter', 'bluesky', 'instagram', 'facebook', 'tiktok', 'youtube'];
        const platformBadgesHtml = platformsList.map(plat => {
          const isActive = cvPlatforms.includes(plat);
          let nameLetter = '';
          if (plat === 'twitter') nameLetter = 'X';
          else if (plat === 'bluesky') nameLetter = 'BS';
          else if (plat === 'instagram') nameLetter = 'IG';
          else if (plat === 'facebook') nameLetter = 'FB';
          else if (plat === 'tiktok') nameLetter = 'TT';
          else if (plat === 'youtube') nameLetter = 'YT';
          const config = PLATFORMS_CONFIG[plat];
          return `
            <button class="cv-platform-toggle ${isActive ? 'active' : ''}" 
                    data-story-id="${story.id}" 
                    data-cv-idx="${i}" 
                    data-platform="${plat}" 
                    style="--plat-color: ${config.color}"
                    title="Toggle ${config.name}">
              ${nameLetter}
            </button>
          `;
        }).join('');

        let warningsHtml = '';
        cvPlatforms.forEach(plat => {
          const limit = PLATFORMS_CONFIG[plat]?.limit;
          if (limit && text.length > limit) {
            const label = plat === 'twitter' ? 'X' : plat.toUpperCase();
            warningsHtml += `<span class="copy-limit-badge" title="Exceeds ${PLATFORMS_CONFIG[plat].name} character limit of ${limit}">⚠️ ${label}</span>`;
          }
        });

        return `
          <div class="story-copy-row" draggable="true" data-story-id="${story.id}" data-cv-idx="${i}">
            <div class="story-copy-num">V${i + 1}</div>
            <div class="story-copy-text-container">
              <div class="story-copy-text">${escapeHtml(text)}</div>
              <div class="story-copy-platforms-row">
                <span class="story-copy-platforms-label">Platforms:</span>
                ${platformBadgesHtml}
                ${warningsHtml}
              </div>
            </div>
            <div class="story-copy-actions">
              <button class="btn-copy-lib-action btn-story-copy-version" data-id="${story.id}" data-idx="${i}" title="Copy to clipboard">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
              </button>
              <button class="btn-copy-lib-action btn-story-calendar-version" data-id="${story.id}" data-idx="${i}" title="Push to calendar">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              </button>
            </div>
          </div>
        `;
      }).join('');

      storyCard.innerHTML = `
        <div class="story-card-header">
          <h4 class="story-title">${escapeHtml(story.title)}</h4>
          <div class="story-card-controls">
            <button class="btn-copy-lib-action btn-story-edit" data-id="${story.id}" title="Edit story">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
            </button>
            <button class="btn-copy-lib-action btn-copy-lib-delete btn-story-delete" data-id="${story.id}" title="Delete story">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
            </button>
          </div>
        </div>
        ${legalHtml}
        <div class="story-copies-list">
          ${copyVersionsHtml || '<p style="font-size:0.72rem;color:var(--text-muted);padding:0.5rem 0;">No copy versions yet.</p>'}
        </div>
      `;

      groupEl.appendChild(storyCard);
    });

    frag.appendChild(groupEl);
  });

  container.replaceChildren(frag);
  container.scrollTop = prevScrollTop;

  // Attach copy/draft/edit/delete/platform-toggle events
  container.querySelectorAll('.btn-story-copy-version').forEach(btn => {
    btn.addEventListener('click', () => {
      const story = appState.stories.find(s => s.id === btn.dataset.id);
      if (!story) return;
      const text = getCopyVersionText(story.copyVersions[parseInt(btn.dataset.idx, 10)]);
      navigator.clipboard.writeText(text).then(() => showToast('Copy text copied to clipboard!'));
    });
  });

  container.querySelectorAll('.btn-story-calendar-version').forEach(btn => {
    btn.addEventListener('click', () => {
      const story = appState.stories.find(s => s.id === btn.dataset.id);
      if (!story) return;
      const cvIdx = parseInt(btn.dataset.idx, 10);
      const cv = story.copyVersions[cvIdx];
      const text = getCopyVersionText(cv);
      const taggedPlatforms = getCopyVersionPlatforms(cv);
      
      openPushToCalendarModal(story.id, cvIdx, text, taggedPlatforms);
    });
  });

  container.querySelectorAll('.btn-story-edit').forEach(btn => {
    btn.addEventListener('click', () => openStoryModal(btn.dataset.id));
  });

  container.querySelectorAll('.cv-platform-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const storyId = btn.dataset.storyId;
      const cvIdx = parseInt(btn.dataset.cvIdx, 10);
      const platform = btn.dataset.platform;

      const story = appState.stories.find(s => s.id === storyId);
      if (!story) return;

      // Ensure the copy version is structured as an object
      let cv = story.copyVersions[cvIdx];
      if (typeof cv === 'string') {
        cv = { text: cv, platforms: [] };
        story.copyVersions[cvIdx] = cv;
      }

      if (!cv.platforms) cv.platforms = [];

      const platIdx = cv.platforms.indexOf(platform);
      if (platIdx !== -1) {
        // Toggle off: remove this platform from any scheduled posts on the calendar for this story and copy version
        const modifiedIds = [];
        const removedIds = [];
        appState.posts.forEach(p => {
          if (p.storyId === storyId && p.cvIdx === cvIdx && p.platforms && p.platforms.includes(platform)) {
            p.platforms = p.platforms.filter(plat => plat !== platform);
            p.updatedAt = new Date().toISOString();
            if (p.platforms.length === 0) {
              removedIds.push(p.id);
            } else {
              modifiedIds.push(p.id);
            }
          }
        });
        // Remove empty posts (posts with no platforms left)
        appState.posts = appState.posts.filter(p => p.platforms && p.platforms.length > 0);
        removedIds.forEach(rid => {
          pendingPostSyncIds.delete(rid);
          if (firestoreDb) deletePostFromDb(rid);
        });
        persistPendingPostSyncIds();
        saveState(modifiedIds);
        renderCalendar();
        renderHolidayPlanner();
      } else {
        // Toggle on: open the push to calendar modal
        const text = getCopyVersionText(cv);
        openPushToCalendarModal(storyId, cvIdx, text, [platform]);
      }
    });
  });

  container.querySelectorAll('.btn-story-delete').forEach(btn => {
    btn.addEventListener('click', () => {
      const story = appState.stories.find(s => s.id === btn.dataset.id);
      if (!story) return;
      if (confirm(`Delete "${story.title}"? This cannot be undone.`)) {
        appState.stories = appState.stories.filter(s => s.id !== btn.dataset.id);
        saveStories(null, true);
        if (firestoreDb) {
          deleteStoryFromDb(btn.dataset.id);
        }
        renderStoriesHub();
        showToast('Story deleted.');
      }
    });
  });
}

function parseTxDate(dateStr) {
  if (!dateStr || typeof dateStr !== 'string') return 0;
  const clean = dateStr.toUpperCase().trim();
  if (clean === 'TBC' || clean === 'UNLINKED' || clean === '') return 0;
  try {
    const ymdMatch = clean.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    if (ymdMatch) {
      const year = parseInt(ymdMatch[1], 10);
      const monthIdx = parseInt(ymdMatch[2], 10) - 1;
      const day = parseInt(ymdMatch[3], 10);
      return new Date(year, monthIdx, day).getTime();
    }
    const matched = clean.match(/(\d+)\s+([A-Z]+)\s+(\d+)/);
    if (matched) {
      const day = parseInt(matched[1], 10);
      const monthStr = matched[2];
      const year = parseInt(matched[3], 10);
      const months3 = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
      const monthsFull = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];
      let monthIdx = monthsFull.indexOf(monthStr);
      if (monthIdx === -1) {
        monthIdx = months3.indexOf(monthStr);
      }
      if (monthIdx !== -1) {
        return new Date(year, monthIdx, day).getTime();
      }
    }
    const d = new Date(clean);
    return isNaN(d.getTime()) ? 0 : d.getTime();
  } catch(e) { return 0; }
}

function formatDateToStandard(dateStr) {
  if (!dateStr) return 'TBC';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  const year = parts[0];
  const monthIdx = parseInt(parts[1], 10) - 1;
  const day = parseInt(parts[2], 10);
  const months = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];
  return `${day} ${months[monthIdx]} ${year}`;
}

function normalizeDateString(dateStr) {
  if (!dateStr) return 'TBC';
  const clean = dateStr.toUpperCase().trim();
  if (clean === 'TBC' || clean === 'UNLINKED' || clean === '') return 'TBC';
  const timestamp = parseTxDate(dateStr);
  if (timestamp === 0) return dateStr;
  const d = new Date(timestamp);
  const day = d.getDate();
  const months = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];
  const month = months[d.getMonth()];
  const year = d.getFullYear();
  return `${day} ${month} ${year}`;
}

function formatStandardToInputDate(stdDateStr) {
  if (!stdDateStr || stdDateStr === 'TBC') return '';
  const parts = stdDateStr.trim().toUpperCase().split(/\s+/);
  if (parts.length !== 3) return '';
  const day = parts[0].padStart(2, '0');
  const monthStr = parts[1];
  const year = parts[2];
  const months3 = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  const monthsFull = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];
  let monthIdx = monthsFull.indexOf(monthStr);
  if (monthIdx === -1) {
    monthIdx = months3.indexOf(monthStr);
  }
  if (monthIdx === -1) return '';
  const month = String(monthIdx + 1).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// ── Cloud Firestore Posts Sync ───────────────────────────────────────────────
let postsRealtimeListener = null;

function setupRealtimePostsSubscription() {
  if (!firestoreDb || postsRealtimeListener) return;
  
  postsRealtimeListener = firestoreDb
    .collection('cbsocials_posts')
    .onSnapshot((snapshot) => {
      const updatedPosts = [];
      snapshot.forEach(doc => {
        if (pendingDeletions.has(doc.id)) return; // Skip if currently deleting in backend
        const data = doc.data();
        updatedPosts.push({
          id: doc.id,
          storyId: data.storyId || null,
          cvIdx: data.cvIdx !== undefined ? data.cvIdx : null,
          title: data.title || '',
          text: data.text || '',
          platforms: data.platforms || [],
          scheduledDate: data.scheduledDate || '',
          scheduledTime: data.scheduledTime || '',
          status: data.status || 'Draft',
          postType: data.postType || '',
          assetNote: data.assetNote || '',
          updatedAt: data.updatedAt || new Date().toISOString()
        });
      });
      
      if (postsSyncInFlight > 0) {
        console.log('Posts sync in flight; deferring cloud snapshot overwrite...');
        return;
      }
      
      if (updatedPosts.length > 0 || pendingPostSyncIds.size > 0) {
        // Merge cloud posts with any unsynced local posts so a refresh never wipes local additions/edits
        const mergedMap = new Map();
        updatedPosts.forEach(p => mergedMap.set(p.id, p));

        if (pendingPostSyncIds.size > 0) {
          const localPosts = loadStoredData('cbsocials_posts', appState.posts || []);
          const localMap = new Map((Array.isArray(localPosts) ? localPosts : []).map(p => [p.id, p]));
          pendingPostSyncIds.forEach(pid => {
            if (pendingDeletions.has(pid)) return;
            const localPost = localMap.get(pid) || (appState.posts || []).find(p => p && p.id === pid);
            if (localPost) {
              mergedMap.set(pid, localPost);
            }
          });
        }

        appState.posts = Array.from(mergedMap.values());
        localStorage.setItem('cbsocials_posts', JSON.stringify(appState.posts));
        
        syncCopyVersionPlatformsFromCalendar();
        renderDrafts();
        renderCalendar();
        renderFeedSimulator();
        renderHolidayPlanner();
        console.log('Firebase Firestore posts synchronized. Total:', appState.posts.length);

        // Flush any pending unsynced local posts back up to Firestore now that we're connected
        if (pendingPostSyncIds.size > 0) {
          savePostsToCloud(Array.from(pendingPostSyncIds));
        }
      } else {
        const local = localStorage.getItem('cbsocials_posts');
        let localPosts = [];
        try {
          localPosts = local ? JSON.parse(local) : [];
        } catch (e) {
          localPosts = [];
        }
        if (localPosts.length > 0) {
          console.log('Cloud has no posts, uploading local posts...');
          appState.posts = localPosts;
          savePostsToCloud();
        } else {
          appState.posts = MOCK_POSTS;
          localStorage.setItem('cbsocials_posts', JSON.stringify(appState.posts));
          savePostsToCloud();
        }
      }
    }, (err) => {
      console.error('Firebase Firestore posts realtime sync error:', err);
    });
}

async function savePostsToCloud(postIds = null) {
  if (!firebaseAuth || !firestoreDb) return;
  const user = firebaseAuth.currentUser;
  if (!user) return;
  if (Date.now() < firestoreQuotaBackoffUntil) {
    updateBackupStatusUi('quota');
    return;
  }

  let postsToSave = [];
  if (postIds !== null) {
    const idSet = new Set(Array.isArray(postIds) ? postIds : [postIds]);
    postsToSave = (appState.posts || []).filter(p => p && p.id && idSet.has(p.id));
  } else if (pendingPostSyncIds.size > 0) {
    postsToSave = (appState.posts || []).filter(p => p && p.id && pendingPostSyncIds.has(p.id));
  } else {
    // Nothing pending — do 0 writes to protect Firestore quota
    return;
  }

  // Filter out any invalid Firestore document IDs (cannot be empty or contain '/')
  postsToSave = postsToSave.filter(p => typeof p.id === 'string' && p.id.trim() !== '' && !p.id.includes('/'));
  if (postsToSave.length === 0) return;

  postsSyncInFlight++;
  try {
    // Chunk writes into batches of 200 to stay safely below Firestore's 500-write batch limit
    const chunkSize = 200;
    for (let i = 0; i < postsToSave.length; i += chunkSize) {
      const chunk = postsToSave.slice(i, i + chunkSize);
      const batch = firestoreDb.batch();

      chunk.forEach(p => {
        const docRef = firestoreDb.collection('cbsocials_posts').doc(p.id);
        batch.set(docRef, {
          id: p.id,
          storyId: p.storyId || null,
          cvIdx: p.cvIdx !== undefined && p.cvIdx !== null ? p.cvIdx : null,
          title: p.title || '',
          text: p.text || '',
          platforms: Array.isArray(p.platforms) ? p.platforms : [],
          scheduledDate: p.scheduledDate || '',
          scheduledTime: p.scheduledTime || '',
          status: p.status || 'Draft',
          postType: p.postType || '',
          assetNote: p.assetNote || '',
          updatedAt: p.updatedAt || new Date().toISOString(),
          userId: user.uid
        }, { merge: true });
      });

      await withPromiseTimeout(batch.commit(), 20000);

      // Mark committed IDs as synced
      chunk.forEach(p => pendingPostSyncIds.delete(p.id));
      persistPendingPostSyncIds();
    }

    lastAutoBackupMs = Date.now();
    localStorage.setItem('cbsocials_last_auto_backup_ms', String(lastAutoBackupMs));
    updateBackupStatusUi('ok');
    console.log(`Synced ${postsToSave.length} post(s) to Firebase Firestore successfully.`);
  } catch (err) {
    console.error('Failed to save posts to Firebase:', err);
    if (isFirestoreQuotaError(err)) {
      firestoreQuotaBackoffUntil = Date.now() + 15 * 60 * 1000;
      updateBackupStatusUi('quota');
      showToast('Firestore daily quota reached — saved locally & will sync once quota resets.');
    } else {
      updateBackupStatusUi('error', `${pendingPostSyncIds.size} pending`);
      showToast('Saved locally — cloud sync will retry automatically.');
    }
  } finally {
    postsSyncInFlight = Math.max(0, postsSyncInFlight - 1);
  }
}

async function deletePostFromDb(postId) {
  if (!firestoreDb) return;
  pendingDeletions.add(postId);
  try {
    await firestoreDb.collection('cbsocials_posts').doc(postId).delete();
    console.log('Post deleted from Firebase:', postId);
  } catch (err) {
    console.error('Error deleting post from Firebase:', err);
  } finally {
    // Keep it in pendingDeletions briefly after resolution to swallow any echo snapshots
    setTimeout(() => pendingDeletions.delete(postId), 1000);
  }
}

// ── Automatic 5-Minute Full Firestore Backup ─────────────────────────────────
const AUTO_BACKUP_INTERVAL_MS = 5 * 60 * 1000; // 5 minutes
let autoBackupIntervalId = null;
let autoBackupCatchupTimerId = null;
let autoBackupGlobalListenersBound = false;
let isAutoBackupRunning = false;
let lastAutoBackupMs = Number(localStorage.getItem('cbsocials_last_auto_backup_ms') || 0);

function formatBackupClock(tsMs) {
  if (!tsMs) return '';
  const d = new Date(tsMs);
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
}

function updateBackupStatusUi(state, customText = '') {
  if (!elements.btnBackupStatus || !elements.backupStatusText) return;
  elements.btnBackupStatus.classList.remove('is-backing-up', 'backup-ok', 'backup-error');

  if (state === 'running') {
    elements.btnBackupStatus.classList.add('is-backing-up');
    elements.backupStatusText.textContent = 'Backing up...';
    elements.btnBackupStatus.title = 'Backing up pending changes to Firestore...';
  } else if (state === 'ok') {
    elements.btnBackupStatus.classList.add('backup-ok');
    const clock = formatBackupClock(lastAutoBackupMs);
    elements.backupStatusText.textContent = clock ? `Synced ${clock}` : 'Auto-backup 5m';
    elements.btnBackupStatus.title = `All content synced to Firestore (${clock || 'up to date'}). Checks for unsynced changes every 5 min (delta-only to preserve quota). Click to check/sync now.`;
  } else if (state === 'quota') {
    elements.btnBackupStatus.classList.add('backup-error');
    const pendingTotal = pendingPostSyncIds.size + pendingStorySyncIds.size + pendingCopySyncIds.size + pendingNoteSyncDates.size;
    elements.backupStatusText.textContent = pendingTotal > 0 ? `Quota limit (${pendingTotal} local)` : 'Quota limit';
    elements.btnBackupStatus.title = 'Firestore daily write quota exceeded. Your changes are safely stored locally and will auto-sync once Firestore quota resets (or after upgrading Firebase plan).';
  } else if (state === 'error') {
    elements.btnBackupStatus.classList.add('backup-error');
    elements.backupStatusText.textContent = customText || 'Backup retrying';
    elements.btnBackupStatus.title = 'Last sync failed — saved locally and will retry every 5 minutes. Click to retry now.';
  } else {
    const clock = formatBackupClock(lastAutoBackupMs);
    elements.backupStatusText.textContent = clock ? `Synced ${clock}` : 'Auto-backup 5m';
    elements.btnBackupStatus.title = 'Checks & backs up unsynced changes to Firestore every 5 minutes (quota-safe delta sync). Click to sync now.';
  }
}

async function commitChunkedFirestoreWrites(collectionName, items, mapItemFn, chunkSize = 200) {
  const validItems = (items || []).filter(item => item && typeof item.id === 'string' && item.id.trim() !== '' && !item.id.includes('/'));
  let written = 0;

  for (let i = 0; i < validItems.length; i += chunkSize) {
    const chunk = validItems.slice(i, i + chunkSize);
    const batch = firestoreDb.batch();
    chunk.forEach(item => {
      const docRef = firestoreDb.collection(collectionName).doc(item.id);
      batch.set(docRef, mapItemFn(item), { merge: true });
    });
    await withPromiseTimeout(batch.commit(), 20000);
    written += chunk.length;
  }

  return written;
}

async function runAutoBackupToFirestore({ manual = false, reason = 'interval-5m' } = {}) {
  if (!firebaseAuth || !firestoreDb) return false;
  const user = firebaseAuth.currentUser;
  if (!user) return false;
  if (typeof navigator !== 'undefined' && navigator.onLine === false) {
    if (manual) showToast('Offline — content is saved locally and will back up when reconnected.');
    return false;
  }
  if (!manual && Date.now() < firestoreQuotaBackoffUntil) {
    updateBackupStatusUi('quota');
    return false;
  }
  if (isAutoBackupRunning) return false;

  // Delta-only: collect ONLY unsynced / pending documents so we never burn Firestore daily write quota!
  const dirtyPosts = (appState.posts || []).filter(p => p && p.id && pendingPostSyncIds.has(p.id));
  const dirtyStories = (appState.stories || []).filter(s => s && s.id && (pendingStorySyncIds.has(s.id) || (appState.isDirty && pendingStorySyncIds.size === 0)));
  const dirtyCopy = (appState.copyLibrary || []).filter(c => c && c.id && pendingCopySyncIds.has(c.id));
  const dirtyNotes = (appState.calendarNotes || []).filter(n => n && n.date && pendingNoteSyncDates.has(n.date));
  const totalDirty = dirtyPosts.length + dirtyStories.length + dirtyCopy.length + dirtyNotes.length;

  // If nothing is pending, perform ZERO Firestore writes!
  if (totalDirty === 0) {
    lastAutoBackupMs = Date.now();
    localStorage.setItem('cbsocials_last_auto_backup_ms', String(lastAutoBackupMs));
    updateBackupStatusUi('ok');
    console.log(`[Auto-Backup] (${reason}) Everything already synced to Firestore (0 writes needed).`);
    if (manual) {
      showToast('All content is already synced to Firestore!');
    }
    return true;
  }

  isAutoBackupRunning = true;
  postsSyncInFlight++;
  updateBackupStatusUi('running');

  try {
    const nowIso = new Date().toISOString();

    // 1. Back up ONLY dirty/pending posts
    const postsCount = await commitChunkedFirestoreWrites(
      'cbsocials_posts',
      dirtyPosts,
      (p) => ({
        id: p.id,
        storyId: p.storyId || null,
        cvIdx: p.cvIdx !== undefined && p.cvIdx !== null ? p.cvIdx : null,
        title: p.title || '',
        text: p.text || '',
        platforms: Array.isArray(p.platforms) ? p.platforms : [],
        scheduledDate: p.scheduledDate || '',
        scheduledTime: p.scheduledTime || '',
        status: p.status || 'Draft',
        postType: p.postType || '',
        assetNote: p.assetNote || '',
        updatedAt: p.updatedAt || nowIso,
        userId: user.uid
      })
    );
    dirtyPosts.forEach(p => pendingPostSyncIds.delete(p.id));
    persistPendingPostSyncIds();

    // 2. Back up ONLY dirty stories
    const storiesCount = await commitChunkedFirestoreWrites(
      'stories',
      dirtyStories,
      (s) => ({
        id: s.id,
        txDate: s.txDate ? normalizeDateString(s.txDate) : 'TBC',
        title: s.title || '',
        legalNote: s.legalNote || '',
        copyVersions: s.copyVersions || [],
        updatedAt: s.updatedAt || nowIso,
        userId: user.uid
      })
    );
    dirtyStories.forEach(s => pendingStorySyncIds.delete(s.id));
    appState.isDirty = false;
    localStorage.removeItem('cbsocials_stories_dirty');

    // 3. Back up ONLY dirty copy library items
    const copyCount = await commitChunkedFirestoreWrites(
      'copy_library',
      dirtyCopy,
      (c) => ({
        id: c.id,
        title: c.title || '',
        category: c.category || 'General',
        platforms: Array.isArray(c.platforms) ? c.platforms : [],
        text: c.text || '',
        updatedAt: c.updatedAt || nowIso,
        userId: user.uid
      })
    );
    dirtyCopy.forEach(c => pendingCopySyncIds.delete(c.id));

    // 4. Back up ONLY dirty calendar notes
    const validNotes = dirtyNotes.filter(n => typeof n.date === 'string' && n.date.trim() !== '' && !n.date.includes('/'));
    for (let i = 0; i < validNotes.length; i += 200) {
      const chunk = validNotes.slice(i, i + 200);
      const batch = firestoreDb.batch();
      chunk.forEach(n => {
        const docRef = firestoreDb.collection('calendar_notes').doc(n.date);
        batch.set(docRef, {
          date: n.date,
          text: n.text || '',
          updatedAt: n.updatedAt || nowIso,
          userId: user.uid
        }, { merge: true });
      });
      await withPromiseTimeout(batch.commit(), 20000);
    }
    validNotes.forEach(n => pendingNoteSyncDates.delete(n.date));
    persistPendingExtraSyncIds();

    // 5. Update backup metadata (1 write)
    await withPromiseTimeout(
      firestoreDb.collection('settings').doc('auto_backup_meta').set({
        lastBackupAt: nowIso,
        reason,
        syncedPosts: postsCount,
        syncedStories: storiesCount,
        syncedCopy: copyCount,
        syncedNotes: validNotes.length,
        totalPosts: (appState.posts || []).length,
        backedUpBy: user.email || user.uid
      }, { merge: true }),
      20000
    );

    firestoreQuotaBackoffUntil = 0;
    lastAutoBackupMs = Date.now();
    localStorage.setItem('cbsocials_last_auto_backup_ms', String(lastAutoBackupMs));
    updateBackupStatusUi('ok');
    console.log(`[Auto-Backup] Completed delta sync (${reason}) — ${postsCount} posts, ${storiesCount} stories, ${copyCount} copy items, ${validNotes.length} notes written.`);

    if (manual) {
      showToast(`Backed up ${totalDirty} unsynced item(s) to Firestore!`);
    }
    return true;
  } catch (err) {
    console.error('[Auto-Backup] Firestore backup failed:', err);
    if (isFirestoreQuotaError(err)) {
      firestoreQuotaBackoffUntil = Date.now() + 15 * 60 * 1000;
      updateBackupStatusUi('quota');
      if (manual) {
        showToast('Firestore daily quota exceeded — changes are safely stored locally until quota resets.');
      }
    } else {
      updateBackupStatusUi('error', `${pendingPostSyncIds.size} pending`);
      if (manual) {
        showToast('Sync timed out or failed — changes stay saved locally and will retry.');
      }
    }
    return false;
  } finally {
    postsSyncInFlight = Math.max(0, postsSyncInFlight - 1);
    isAutoBackupRunning = false;
  }
}

function startAutoBackupLoop() {
  stopAutoBackupLoop();
  if (elements.btnBackupStatus) {
    elements.btnBackupStatus.style.display = 'inline-flex';
  }
  updateBackupStatusUi(lastAutoBackupMs ? 'ok' : 'idle');

  // Run every 5 minutes
  autoBackupIntervalId = setInterval(() => {
    runAutoBackupToFirestore({ manual: false, reason: 'interval-5m' });
  }, AUTO_BACKUP_INTERVAL_MS);

  // Catch up shortly after login if pending changes exist or >= 5 min since last backup
  autoBackupCatchupTimerId = setTimeout(() => {
    const overdue = !lastAutoBackupMs || (Date.now() - lastAutoBackupMs >= AUTO_BACKUP_INTERVAL_MS);
    if (pendingPostSyncIds.size > 0 || appState.isDirty || overdue) {
      runAutoBackupToFirestore({ manual: false, reason: 'startup-catchup' });
    }
  }, 15000);

  if (!autoBackupGlobalListenersBound) {
    autoBackupGlobalListenersBound = true;
    window.addEventListener('online', () => {
      if (firebaseAuth && firebaseAuth.currentUser) {
        runAutoBackupToFirestore({ manual: false, reason: 'reconnected' });
      }
    });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && firebaseAuth && firebaseAuth.currentUser) {
        if (pendingPostSyncIds.size > 0 || appState.isDirty || (Date.now() - lastAutoBackupMs >= AUTO_BACKUP_INTERVAL_MS)) {
          runAutoBackupToFirestore({ manual: false, reason: 'tab-visible-catchup' });
        }
      }
    });
  }
}

function stopAutoBackupLoop() {
  if (autoBackupIntervalId) {
    clearInterval(autoBackupIntervalId);
    autoBackupIntervalId = null;
  }
  if (autoBackupCatchupTimerId) {
    clearTimeout(autoBackupCatchupTimerId);
    autoBackupCatchupTimerId = null;
  }
  if (elements.btnBackupStatus) {
    elements.btnBackupStatus.style.display = 'none';
  }
}

// ── Local JSON Backup Export & Non-Destructive Merge Restore ────────────────
function openLocalBackupModal() {
  if (!elements.localBackupModal) return;
  if (elements.localBackupCounts) {
    const postsCount = (appState.posts || []).length;
    const storiesCount = (appState.stories || []).length;
    const copyCount = (appState.copyLibrary || []).length;
    const notesCount = (appState.calendarNotes || []).length;
    const pendingCount = pendingPostSyncIds.size;
    elements.localBackupCounts.innerHTML = `
      <span class="hp-stat-chip">Posts <strong>${postsCount}</strong></span>
      <span class="hp-stat-chip">Stories <strong>${storiesCount}</strong></span>
      <span class="hp-stat-chip">Copy <strong>${copyCount}</strong></span>
      <span class="hp-stat-chip">Notes <strong>${notesCount}</strong></span>
      ${pendingCount > 0 ? `<span class="hp-stat-chip chip-promo">Unsynced <strong>${pendingCount}</strong></span>` : ''}
    `;
  }
  elements.localBackupModal.style.display = 'flex';
}

function closeLocalBackupModal() {
  if (elements.localBackupModal) {
    elements.localBackupModal.style.display = 'none';
  }
}

function exportDashboardJsonBackup() {
  const payload = {
    exportedAt: new Date().toISOString(),
    posts: appState.posts || [],
    stories: appState.stories || [],
    copyLibrary: appState.copyLibrary || [],
    calendarNotes: appState.calendarNotes || []
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const stamp = new Date().toISOString().replace(/[:T]/g, '-').slice(0, 16);
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `cb_socials_backup_${stamp}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast(`Downloaded backup (${payload.posts.length} posts)!`);
}

function importAndMergeDashboardJsonBackup(file) {
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      const data = JSON.parse(ev.target.result);
      const importedPosts = Array.isArray(data) ? data : (Array.isArray(data.posts) ? data.posts : []);
      const importedNotes = Array.isArray(data.calendarNotes) ? data.calendarNotes : [];
      const importedCopy = Array.isArray(data.copyLibrary) ? data.copyLibrary : [];

      let addedPosts = 0;
      let updatedPosts = 0;
      const changedPostIds = [];
      const existingMap = new Map((appState.posts || []).map(p => [p.id, p]));

      importedPosts.forEach(p => {
        if (!p || !p.title || !p.scheduledDate) return;
        const id = p.id || `post-import-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
        const normalized = {
          ...p,
          id,
          platforms: Array.isArray(p.platforms) ? p.platforms : [],
          postType: p.postType || '',
          assetNote: p.assetNote || '',
          status: p.status || 'Scheduled',
          updatedAt: p.updatedAt || new Date().toISOString()
        };
        const existing = existingMap.get(id);
        if (!existing) {
          existingMap.set(id, normalized);
          changedPostIds.push(id);
          addedPosts++;
        } else if (
          existing.title !== normalized.title ||
          existing.text !== normalized.text ||
          existing.scheduledDate !== normalized.scheduledDate ||
          existing.scheduledTime !== normalized.scheduledTime ||
          existing.postType !== normalized.postType ||
          existing.assetNote !== normalized.assetNote ||
          existing.status !== normalized.status
        ) {
          existingMap.set(id, normalized);
          changedPostIds.push(id);
          updatedPosts++;
        }
      });

      if (changedPostIds.length > 0) {
        appState.posts = Array.from(existingMap.values());
        saveState(changedPostIds);
      }

      // Merge any missing calendar notes
      if (importedNotes.length > 0) {
        const noteMap = new Map((appState.calendarNotes || []).map(n => [n.date, n]));
        let notesChanged = false;
        importedNotes.forEach(n => {
          if (n && n.date && n.text && !noteMap.has(n.date)) {
            noteMap.set(n.date, n);
            pendingNoteSyncDates.add(n.date);
            notesChanged = true;
          }
        });
        if (notesChanged) {
          appState.calendarNotes = Array.from(noteMap.values());
          localStorage.setItem('cbsocials_calendar_notes', JSON.stringify(appState.calendarNotes));
          persistPendingExtraSyncIds();
        }
      }

      // Merge any missing copy library entries
      if (importedCopy.length > 0) {
        const copyMap = new Map((appState.copyLibrary || []).map(c => [c.id, c]));
        let copyChanged = false;
        importedCopy.forEach(c => {
          if (c && c.id && !copyMap.has(c.id)) {
            copyMap.set(c.id, c);
            pendingCopySyncIds.add(c.id);
            copyChanged = true;
          }
        });
        if (copyChanged) {
          appState.copyLibrary = Array.from(copyMap.values());
          localStorage.setItem('cbsocials_copy_library', JSON.stringify(appState.copyLibrary));
          persistPendingExtraSyncIds();
        }
      }

      renderDrafts();
      renderCalendar();
      renderFeedSimulator();
      renderHolidayPlanner();
      renderCopyLibrary();
      closeLocalBackupModal();
      showToast(`Merged backup: +${addedPosts} new, ${updatedPosts} updated post(s).`);
    } catch (err) {
      console.error('Failed to import JSON backup:', err);
      showToast('Invalid backup JSON file.');
    }
  };
  reader.readAsText(file);
}

// ── Cloud Firestore Tracked Articles Sync ──────────────────────────────────────────────
let trackedNewsRealtimeListener = null;

function setupRealtimeTrackedNewsSubscription() {
  if (!firestoreDb || trackedNewsRealtimeListener) return;

  trackedNewsRealtimeListener = firestoreDb
    .collection('tracked_articles')
    .onSnapshot((snapshot) => {
      const updatedItems = [];
      snapshot.forEach(doc => {
        if (pendingDeletions.has(doc.id)) return; // Skip if currently deleting in backend
        const data = doc.data();
        updatedItems.push({
          id: doc.id,
          title: data.title || '',
          category: data.category || 'updates',
          source: data.source || '',
          summary: data.summary || '',
          timestamp: data.timestamp || new Date().toISOString()
        });
      });

      // Sort by date descending
      updatedItems.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

      // Overwrite state and localStorage if there is any update
      if (updatedItems.length > 0 || appState.trackedNewsItems.length > 0) {
        const match = appState.trackedNewsItems.length === updatedItems.length &&
                      appState.trackedNewsItems.every((item, idx) => item.id === updatedItems[idx].id);
        if (!match) {
          appState.trackedNewsItems = updatedItems;
          localStorage.setItem('cb_tracked_news_items', JSON.stringify(appState.trackedNewsItems));
          renderTrackedNews();
        }
      }
    }, (err) => {
      console.error('Error fetching tracked articles from Firestore:', err);
    });
}

function saveTrackedNewsToCloud() {
  if (firebaseAuth && firestoreDb && firebaseAuth.currentUser) {
    const batch = firestoreDb.batch();
    appState.trackedNewsItems.forEach(item => {
      const docRef = firestoreDb.collection('tracked_articles').doc(item.id);
      batch.set(docRef, {
        id: item.id,
        title: item.title,
        category: item.category,
        source: item.source,
        summary: item.summary,
        timestamp: item.timestamp,
        updatedAt: new Date().toISOString()
      });
    });
    batch.commit()
      .then(() => console.log('Tracked articles batch saved to Firestore.'))
      .catch(e => console.error('Error batch saving tracked articles:', e));
  }
}

async function deleteTrackedNewsFromDb(itemId) {
  if (!firestoreDb) return;
  pendingDeletions.add(itemId);
  try {
    await firestoreDb.collection('tracked_articles').doc(itemId).delete();
    console.log('Tracked article deleted from Firestore:', itemId);
  } catch (err) {
    console.error('Error deleting tracked article from Firestore:', err);
  } finally {
    setTimeout(() => pendingDeletions.delete(itemId), 1000);
  }
}

// ── Cloud Firestore Copy Library Sync ───────────────────────────────────────────────
let copyLibraryRealtimeListener = null;

function setupRealtimeCopyLibrarySubscription() {
  if (!firestoreDb || copyLibraryRealtimeListener) return;

  copyLibraryRealtimeListener = firestoreDb
    .collection('copy_library')
    .onSnapshot((snapshot) => {
      const updatedLibrary = [];
      snapshot.forEach(doc => {
        if (pendingDeletions.has(doc.id)) return; // Skip if currently deleting in backend
        const data = doc.data();
        updatedLibrary.push({
          id: doc.id,
          title: data.title || '',
          category: data.category || 'General',
          platforms: data.platforms || [],
          text: data.text || '',
          updatedAt: data.updatedAt || new Date().toISOString()
        });
      });

      updatedLibrary.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));

      if (updatedLibrary.length > 0 || appState.copyLibrary.length > 0) {
        const match = appState.copyLibrary.length === updatedLibrary.length &&
                      appState.copyLibrary.every((c, idx) => c.id === updatedLibrary[idx].id);
        if (!match) {
          appState.copyLibrary = updatedLibrary;
          localStorage.setItem('cbsocials_copy_library', JSON.stringify(appState.copyLibrary));
          renderCopyLibrary();
        }
      }
    }, (err) => {
      console.error('Error subscribing to Copy Library in Firestore:', err);
    });
}

async function deleteCopyFromDb(copyId) {
  if (!firestoreDb) return;
  pendingDeletions.add(copyId);
  try {
    await firestoreDb.collection('copy_library').doc(copyId).delete();
    console.log('Copy Library template deleted from Firebase:', copyId);
  } catch (err) {
    console.error('Error deleting copy template from Firebase:', err);
  } finally {
    setTimeout(() => pendingDeletions.delete(copyId), 1000);
  }
}

// ── Cloud Firestore Settings Sync (Keywords & Feeds) ──────────────────────────────────
let settingsRealtimeListener = null;
let globalSettingsRealtimeListener = null;
let pressReleasesSettingsRealtimeListener = null;

function setupRealtimeSettingsSubscription() {
  if (!firestoreDb) return;

  if (!settingsRealtimeListener) {
    settingsRealtimeListener = firestoreDb
      .collection('settings')
      .doc('news_monitor')
      .onSnapshot((doc) => {
        if (doc.exists) {
          const data = doc.data();
          let changed = false;

          if (data.keywords && Array.isArray(data.keywords)) {
            const match = appState.newsKeywords.length === data.keywords.length &&
                          appState.newsKeywords.every((kw, idx) => kw === data.keywords[idx]);
            if (!match) {
              appState.newsKeywords = data.keywords;
              localStorage.setItem('cb_news_keywords', JSON.stringify(appState.newsKeywords));
              renderKeywords();
              changed = true;
            }
          }

          if (data.feeds && Array.isArray(data.feeds)) {
            const normalizedFeeds = Array.from(new Set(data.feeds.map(normalizeRssUrl)));
            if (normalizedFeeds.length > 0) {
              const match = appState.rssFeeds.length === normalizedFeeds.length &&
                            appState.rssFeeds.every((f, idx) => f === normalizedFeeds[idx]);
              if (!match) {
                appState.rssFeeds = normalizedFeeds;
                localStorage.setItem('cb_rss_feeds', JSON.stringify(appState.rssFeeds));
                if (appState.currentWorkspace === 'news') {
                  renderRssFeedsList();
                  changed = true;
                }
              }
            } else if (appState.rssFeeds.length > 0) {
              saveSettingsToCloud();
            }
          }

          if (changed && appState.currentWorkspace === 'news') {
            fetchLiveRSSFeeds();
          }
        }
      }, (err) => {
        console.error('Error fetching Local settings from Firestore:', err);
      });
  }

  if (!globalSettingsRealtimeListener) {
    globalSettingsRealtimeListener = firestoreDb
      .collection('settings')
      .doc('global_news_monitor')
      .onSnapshot((doc) => {
        if (doc.exists) {
          const data = doc.data();
          let changed = false;

          if (data.keywords && Array.isArray(data.keywords)) {
            const match = appState.globalNewsKeywords.length === data.keywords.length &&
                          appState.globalNewsKeywords.every((kw, idx) => kw === data.keywords[idx]);
            if (!match) {
              appState.globalNewsKeywords = data.keywords;
              localStorage.setItem('cb_global_news_keywords', JSON.stringify(appState.globalNewsKeywords));
              renderKeywords();
              changed = true;
            }
          }

          if (data.feeds && Array.isArray(data.feeds)) {
            const normalizedFeeds = Array.from(new Set(data.feeds.map(normalizeRssUrl)));
            if (normalizedFeeds.length > 0) {
              const match = appState.globalRssFeeds.length === normalizedFeeds.length &&
                            appState.globalRssFeeds.every((f, idx) => f === normalizedFeeds[idx]);
              if (!match) {
                appState.globalRssFeeds = normalizedFeeds;
                localStorage.setItem('cb_global_rss_feeds', JSON.stringify(appState.globalRssFeeds));
                if (appState.currentWorkspace === 'global-news') {
                  renderRssFeedsList();
                  changed = true;
                }
              }
            } else if (appState.globalRssFeeds.length > 0) {
              saveSettingsToCloud();
            }
          }

          if (changed && appState.currentWorkspace === 'global-news') {
            fetchLiveRSSFeeds();
          }
        }
      }, (err) => {
        console.error('Error fetching Global settings from Firestore:', err);
      });
  }

  if (!pressReleasesSettingsRealtimeListener) {
    pressReleasesSettingsRealtimeListener = firestoreDb
      .collection('settings')
      .doc('press_releases_monitor')
      .onSnapshot((doc) => {
        if (doc.exists) {
          const data = doc.data();
          let changed = false;

          if (data.keywords && Array.isArray(data.keywords)) {
            const match = appState.pressReleasesKeywords.length === data.keywords.length &&
                          appState.pressReleasesKeywords.every((kw, idx) => kw === data.keywords[idx]);
            if (!match) {
              appState.pressReleasesKeywords = data.keywords;
              localStorage.setItem('cb_press_releases_keywords', JSON.stringify(appState.pressReleasesKeywords));
              renderKeywords();
              changed = true;
            }
          }

          if (data.feeds && Array.isArray(data.feeds)) {
            const normalizedFeeds = Array.from(new Set(data.feeds.map(normalizeRssUrl)));
            if (normalizedFeeds.length > 0) {
              const match = appState.pressReleasesFeeds.length === normalizedFeeds.length &&
                            appState.pressReleasesFeeds.every((f, idx) => f === normalizedFeeds[idx]);
              if (!match) {
                appState.pressReleasesFeeds = normalizedFeeds;
                localStorage.setItem('cb_press_releases_feeds', JSON.stringify(appState.pressReleasesFeeds));
                if (appState.currentWorkspace === 'press-releases') {
                  renderRssFeedsList();
                  changed = true;
                }
              }
            } else if (appState.pressReleasesFeeds.length > 0) {
              saveSettingsToCloud();
            }
          }

          if (changed && appState.currentWorkspace === 'press-releases') {
            fetchLiveRSSFeeds();
          }
        }
      }, (err) => {
        console.error('Error fetching Press Releases settings from Firestore:', err);
      });
  }
}

function saveSettingsToCloud() {
  if (firebaseAuth && firestoreDb && firebaseAuth.currentUser) {
    const ws = appState.currentWorkspace;
    let docId = 'news_monitor';
    let feeds = appState.rssFeeds;
    let keywords = appState.newsKeywords;

    if (ws === 'global-news') {
      docId = 'global_news_monitor';
      feeds = appState.globalRssFeeds;
      keywords = appState.globalNewsKeywords;
    } else if (ws === 'press-releases') {
      docId = 'press_releases_monitor';
      feeds = appState.pressReleasesFeeds;
      keywords = appState.pressReleasesKeywords;
    }

    firestoreDb.collection('settings').doc(docId).set({
      keywords: keywords,
      feeds: feeds,
      updatedAt: new Date().toISOString()
    }).then(() => {
      console.log(`${ws} settings successfully saved to Firestore.`);
    }).catch(e => {
      console.error('Error saving settings to Firestore:', e);
    });
  }
}

// ── Calendar Notes ────────────────────────────────────────────────────────────
let calendarRealtimeListener = null;

function setupRealtimeCalendarNotesSubscription() {
  if (!firestoreDb || calendarRealtimeListener) return;
  
  calendarRealtimeListener = firestoreDb
    .collection('calendar_notes')
    .onSnapshot((snapshot) => {
      const updatedNotes = [];
      snapshot.forEach(doc => {
        const data = doc.data();
        updatedNotes.push({
          id: doc.id,
          date: data.date,
          text: data.text,
          updatedAt: data.updatedAt
        });
      });
      
      appState.calendarNotes = updatedNotes;
      localStorage.setItem('cbsocials_calendar_notes', JSON.stringify(appState.calendarNotes));
      renderCalendar();
      console.log('Firebase Firestore calendar notes synchronized. Total:', updatedNotes.length);
    }, (err) => {
      console.error('Firebase Firestore calendar notes realtime sync error:', err);
    });
}

async function saveCalendarNote(date, text) {
  const existingIdx = appState.calendarNotes.findIndex(n => n.date === date);
  const updatedAt = new Date().toISOString();
  
  if (text.trim() === '') {
    if (existingIdx !== -1) {
      appState.calendarNotes.splice(existingIdx, 1);
    }
    if (firebaseAuth && firestoreDb && firebaseAuth.currentUser) {
      try {
        await firestoreDb.collection('calendar_notes').doc(date).delete();
      } catch (e) {
        console.error('Failed to delete calendar note in Firestore:', e);
      }
    }
  } else {
    const noteObj = {
      id: date,
      date,
      text: text.trim(),
      updatedAt
    };
    if (existingIdx !== -1) {
      appState.calendarNotes[existingIdx] = noteObj;
    } else {
      appState.calendarNotes.push(noteObj);
    }
    
    if (firebaseAuth && firestoreDb && firebaseAuth.currentUser) {
      try {
        await firestoreDb.collection('calendar_notes').doc(date).set({
          date,
          text: text.trim(),
          updatedAt,
          userId: firebaseAuth.currentUser.uid
        });
      } catch (e) {
        console.error('Failed to save calendar note in Firestore:', e);
      }
    }
  }
  
  localStorage.setItem('cbsocials_calendar_notes', JSON.stringify(appState.calendarNotes));
  renderCalendar();
}

function buildCalendarWeekObject(mondayDate, weekLabel = null, activeMonth = null) {
  const monthShorts = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthFulls = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];
  const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const fullDayNames = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];
  const todayStr = formatLocalDateStr(new Date());

  const days = [];
  let isCurrentWeek = false;
  for (let i = 0; i < 7; i++) {
    const d = new Date(mondayDate.getFullYear(), mondayDate.getMonth(), mondayDate.getDate() + i);
    const y = d.getFullYear();
    const m = d.getMonth();
    const dayNum = d.getDate();
    const dateStr = formatLocalDateStr(d);
    if (dateStr === todayStr) isCurrentWeek = true;
    days.push({
      date: d,
      dateStr,
      year: y,
      month: m,
      dayNum,
      dayName: dayNames[i],
      fullDayName: fullDayNames[i],
      monthShort: monthShorts[m],
      monthFull: monthFulls[m],
      inSeason: activeMonth === null ? true : m === activeMonth,
      isToday: dateStr === todayStr,
      holidayName: getHolidayNameForDate(m, dayNum)
    });
  }

  const first = days[0];
  const last = days[6];
  let rangeLabel = '';
  let scheduleTitleRange = '';
  if (first.year !== last.year) {
    rangeLabel = `${first.dayNum} ${first.monthShort} ${first.year} – ${last.dayNum} ${last.monthShort} ${last.year}`;
    scheduleTitleRange = `${first.dayNum} ${first.monthFull} ${first.year} - ${last.dayNum} ${last.monthFull} ${last.year}`;
  } else if (first.month !== last.month) {
    rangeLabel = `${first.dayNum} ${first.monthShort} – ${last.dayNum} ${last.monthShort} ${last.year}`;
    scheduleTitleRange = `${first.dayNum} ${first.monthFull} - ${last.dayNum} ${last.monthFull} ${last.year}`;
  } else {
    rangeLabel = `${first.dayNum} – ${last.dayNum} ${first.monthShort} ${first.year}`;
    scheduleTitleRange = `${first.dayNum} - ${last.dayNum} ${first.monthFull} ${first.year}`;
  }

  return {
    weekLabel,
    days,
    rangeLabel,
    scheduleTitleRange,
    isCurrentWeek
  };
}

function getMondayForDate(dateObj) {
  const c = new Date(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate());
  const dow = (c.getDay() + 6) % 7; // Mon=0..Sun=6
  return new Date(c.getFullYear(), c.getMonth(), c.getDate() - dow);
}

function getMonthWeekObjects(year, month) {
  const firstOfMonth = new Date(year, month, 1);
  const lastOfMonth = new Date(year, month + 1, 0);
  const startMon = getMondayForDate(firstOfMonth);
  const lastDow = (lastOfMonth.getDay() + 6) % 7;
  const endSun = new Date(year, month, lastOfMonth.getDate() + (6 - lastDow));

  const weeks = [];
  let cursor = new Date(startMon);
  let idx = 1;
  while (cursor <= endSun) {
    weeks.push(buildCalendarWeekObject(cursor, `Week ${idx}`, month));
    cursor = new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate() + 7);
    idx++;
  }
  return weeks;
}

function captureScheduleScrollState(rootEl) {
  const isVisible = Boolean(rootEl && rootEl.offsetParent !== null);
  const state = {
    isVisible,
    winX: window.scrollX || window.pageXOffset || 0,
    winY: window.scrollY || window.pageYOffset || 0,
    rootTop: rootEl ? rootEl.scrollTop : 0,
    rootLeft: rootEl ? rootEl.scrollLeft : 0,
    matrixByKey: {},
    sidebarTop: null,
    sidebarLeft: null
  };
  if (rootEl) {
    rootEl.querySelectorAll('.hp-matrix-scroll').forEach((el, idx) => {
      const card = el.closest('[data-cal-week-monday], [id^="hp-week-card-"]');
      const key = card
        ? (card.dataset.calWeekMonday ? `cal:${card.dataset.calWeekMonday}` : `hp:${card.id}`)
        : `idx:${idx}`;
      state.matrixByKey[key] = { top: el.scrollTop, left: el.scrollLeft };
    });
    const sidebar = rootEl.querySelector('.hp-sidebar-day-list');
    if (sidebar) {
      state.sidebarTop = sidebar.scrollTop;
      state.sidebarLeft = sidebar.scrollLeft;
    }
  }
  return state;
}

function restoreScheduleScrollState(rootEl, state) {
  if (!rootEl || !state) return;

  const restoreInner = (onlyIfReset = false) => {
    rootEl.querySelectorAll('.hp-matrix-scroll').forEach((el, idx) => {
      const card = el.closest('[data-cal-week-monday], [id^="hp-week-card-"]');
      const key = card
        ? (card.dataset.calWeekMonday ? `cal:${card.dataset.calWeekMonday}` : `hp:${card.id}`)
        : `idx:${idx}`;
      const saved = state.matrixByKey[key];
      if (saved) {
        if (!onlyIfReset || (saved.top > 0 && el.scrollTop === 0)) el.scrollTop = saved.top;
        if (!onlyIfReset || (saved.left > 0 && el.scrollLeft === 0)) el.scrollLeft = saved.left;
      }
    });

    if (state.sidebarTop !== null) {
      const sidebar = rootEl.querySelector('.hp-sidebar-day-list');
      if (sidebar) {
        if (!onlyIfReset || (state.sidebarTop > 0 && sidebar.scrollTop === 0)) sidebar.scrollTop = state.sidebarTop;
        if (!onlyIfReset || ((state.sidebarLeft || 0) > 0 && sidebar.scrollLeft === 0)) sidebar.scrollLeft = state.sidebarLeft || 0;
      }
    }
  };

  restoreInner(false);

  if (state.rootTop || state.rootLeft) {
    rootEl.scrollTop = state.rootTop;
    rootEl.scrollLeft = state.rootLeft;
  }

  if (state.isVisible) {
    window.scrollTo(state.winX, state.winY);
  }

  requestAnimationFrame(() => restoreInner(true));
}

function renderCalendar() {
  if (!elements.calendarGrid) return;
  const scrollState = captureScheduleScrollState(elements.calendarGrid);
  const tabsScrollLeft = elements.calPlatformTabs ? elements.calPlatformTabs.scrollLeft : 0;

  const d = appState.currentCalendarDate;
  const year = d.getFullYear();
  const month = d.getMonth();
  const viewMode = appState.calendarViewMode || 'week';
  const platFilter = appState.calendarPlatformFilter || 'all';
  const typeFilter = appState.calendarTypeFilter || 'all';

  // Sync view button active state
  document.querySelectorAll('.calendar-view-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.view === viewMode);
  });

  // Sync type filter active state
  if (elements.calTypeFilterGroup) {
    elements.calTypeFilterGroup.querySelectorAll('.hp-type-filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.calTypeFilter === typeFilter);
    });
  }

  // Update nav tooltips
  if (elements.btnCalendarPrev) {
    elements.btnCalendarPrev.title = viewMode === 'month' ? 'Previous Month' : 'Previous Week';
  }
  if (elements.btnCalendarNext) {
    elements.btnCalendarNext.title = viewMode === 'month' ? 'Next Month' : 'Next Week';
  }

  const monthNames = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];

  // Build week list for active view
  let weeksToRender = [];
  if (viewMode === 'month') {
    weeksToRender = getMonthWeekObjects(year, month);
    if (elements.calendarMonthTitle) {
      elements.calendarMonthTitle.textContent = `${monthNames[month]} ${year}`;
    }
  } else {
    const activeWeek = buildCalendarWeekObject(getMondayForDate(d), null, null);
    weeksToRender = [activeWeek];
    if (elements.calendarMonthTitle) {
      elements.calendarMonthTitle.textContent = activeWeek.rangeLabel;
    }
  }

  // Collect all date strings visible in the active week/month
  const visibleDateSet = new Set();
  weeksToRender.forEach(wk => {
    wk.days.forEach(day => {
      if (viewMode !== 'month' || day.inSeason) {
        visibleDateSet.add(day.dateStr);
      }
    });
  });

  // Posts in active period (all platforms, before type filter) for platform tab counts
  const periodPostsAllPlats = (appState.posts || [])
    .filter(p => p && visibleDateSet.has(p.scheduledDate))
    .sort((a, b) => {
      const dateCmp = (a.scheduledDate || '').localeCompare(b.scheduledDate || '');
      if (dateCmp !== 0) return dateCmp;
      return compareScheduledTimes(a.scheduledTime, b.scheduledTime);
    });

  // Render platform tabs matching Dec / Jan Planner
  if (elements.calPlatformTabs) {
    const tabsHtml = [
      `<button class="hp-platform-tab ${platFilter === 'all' ? 'active' : ''}" data-platform="all">
        <span>All Platforms</span>
        <span class="hp-plat-count">${periodPostsAllPlats.length}</span>
      </button>`,
      ...HP_PLATFORM_ORDER.map(plat => {
        const cfg = PLATFORMS_CONFIG[plat];
        const count = periodPostsAllPlats.filter(p => (p.platforms || []).includes(plat)).length;
        return `
          <button class="hp-platform-tab ${platFilter === plat ? 'active' : ''}" data-platform="${plat}">
            ${cfg.icon}
            <span>${cfg.name}</span>
            <span class="hp-plat-count">${count}</span>
          </button>
        `;
      })
    ].join('');

    elements.calPlatformTabs.innerHTML = tabsHtml;
    elements.calPlatformTabs.scrollLeft = tabsScrollLeft;
    elements.calPlatformTabs.querySelectorAll('.hp-platform-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        appState.calendarPlatformFilter = btn.dataset.platform;
        renderCalendar();
      });
    });
  }

  // Period posts filtered by platform (for summary counts)
  const periodPostsForPlat = platFilter === 'all'
    ? periodPostsAllPlats
    : periodPostsAllPlats.filter(p => (p.platforms || []).includes(platFilter));

  if (elements.calTypeSummary) {
    const gCount = periodPostsForPlat.filter(p => p.postType === 'Gallery').length;
    const pCount = periodPostsForPlat.filter(p => p.postType === 'Promo').length;
    const lCount = periodPostsForPlat.filter(p => p.postType === 'Live').length;
    elements.calTypeSummary.innerHTML = `
      <span class="hp-stat-chip">Total <strong>${periodPostsForPlat.length}</strong></span>
      <span class="hp-stat-chip chip-gallery">Gallery <strong>${gCount}</strong></span>
      <span class="hp-stat-chip chip-promo">Promo <strong>${pCount}</strong></span>
      <span class="hp-stat-chip chip-live">Live <strong>${lCount}</strong></span>
    `;
  }

  // Final filtered posts (by platform + postType)
  const filteredPosts = periodPostsForPlat.filter(p => {
    if (typeFilter === 'untyped') return !p.postType || !POST_TYPES_CONFIG[p.postType];
    if (typeFilter !== 'all') return p.postType === typeFilter;
    return true;
  });

  // ── Mode: PLATFORM LOOK (Visual preview for active week) ──
  if (viewMode === 'look') {
    const activeWeek = weeksToRender[0];
    renderCalendarWeeklyPlatformLook(activeWeek, filteredPosts, platFilter, typeFilter);
    restoreScheduleScrollState(elements.calendarGrid, scrollState);
    return;
  }

  // ── Mode: WEEK or MONTH (Unified Social Uploads Schedule Day x Platform Matrix) ──
  const columns = platFilter === 'all' ? HP_PLATFORM_ORDER : [platFilter];
  const isSinglePlatform = columns.length === 1;
  const platLabel = platFilter === 'all' ? 'All Platforms' : (PLATFORMS_CONFIG[platFilter]?.name || platFilter);

  const columnHeadersHtml = columns.map(plat => {
    const cfg = PLATFORMS_CONFIG[plat];
    const displayName = plat === 'twitter' ? 'TWITTER (X)' : cfg.name.toUpperCase();
    return `
      <th data-col-platform="${plat}">
        <div class="hp-matrix-th-inner">
          ${cfg.icon}
          <span>${displayName}</span>
        </div>
      </th>
    `;
  }).join('');

  const html = weeksToRender.map((wk, wkIdx) => {
    const wkDateSet = new Set(wk.days.map(day => day.dateStr));
    const wkPosts = filteredPosts.filter(p => wkDateSet.has(p.scheduledDate));
    const wg = wkPosts.filter(p => p.postType === 'Gallery').length;
    const wp = wkPosts.filter(p => p.postType === 'Promo').length;
    const wl = wkPosts.filter(p => p.postType === 'Live').length;

    const rowsHtml = wk.days.map(day => {
      const note = (appState.calendarNotes || []).find(n => n.date === day.dateStr);
      const hasNote = Boolean(note && note.text);
      const rowClasses = [
        'hp-matrix-row',
        viewMode === 'month' && !day.inSeason ? 'out-of-season' : '',
        day.isToday ? 'is-today' : ''
      ].filter(Boolean).join(' ');

      const cellsHtml = columns.map(plat => {
        const cellPosts = filteredPosts.filter(p => p.scheduledDate === day.dateStr && (p.platforms || []).includes(plat));

        if (cellPosts.length === 0) {
          return `
            <td class="hp-matrix-cell is-empty"
                data-date="${day.dateStr}"
                data-platform="${plat}"
                data-in-season="1"
                data-quick-date="${day.dateStr}"
                data-quick-platform="${plat}"
                title="Click to schedule ${PLATFORMS_CONFIG[plat]?.name || plat} post on ${day.dayNum} ${day.monthShort} (or drop a story copy here)">
              <div class="hp-empty-dash-wrap">
                <span class="hp-empty-dash">--</span>
                <span class="hp-empty-add-label">+ Add</span>
              </div>
            </td>
          `;
        }

        return `
          <td class="hp-matrix-cell has-posts"
              data-date="${day.dateStr}"
              data-platform="${plat}"
              data-in-season="1">
            <div class="hp-matrix-slots-stack">
              ${cellPosts.map(p => renderMatrixSlotHtml(p, plat)).join('')}
            </div>
            <button type="button" class="hp-cell-add-more" data-quick-date="${day.dateStr}" data-quick-platform="${plat}">+ Add upload</button>
          </td>
        `;
      }).join('');

      return `
        <tr class="${rowClasses}">
          <td class="hp-matrix-day-cell">
            <div class="hp-matrix-day-name">${day.fullDayName}</div>
            <div class="hp-matrix-day-date">${day.dayNum} ${day.monthShort} ${day.year}</div>
            ${day.holidayName ? `<div class="hp-matrix-day-holiday">${escapeHtml(day.holidayName)}</div>` : ''}
            <button type="button" class="hp-day-note-btn ${hasNote ? 'has-note' : ''}" data-note-date="${day.dateStr}" title="${hasNote ? escapeHtml(note.text) : 'Add daily upload note'}">
              <span>${hasNote ? '📝' : '+'}</span>
              <span class="hp-day-note-text">${hasNote ? escapeHtml(note.text) : 'Note'}</span>
            </button>
          </td>
          ${cellsHtml}
        </tr>
      `;
    }).join('');

    return `
      <article class="hp-week-card ${wk.isCurrentWeek ? 'is-current-week' : ''}" data-cal-week-monday="${wk.days[0].dateStr}">
        <div class="hp-matrix-top-banner">
          <div class="hp-matrix-headline">SOCIAL UPLOADS SCHEDULE [${wk.scheduleTitleRange}]</div>
          <div class="hp-week-header">
            <div class="hp-week-title-wrap">
              ${wk.weekLabel ? `<span class="hp-week-num-tag">${wk.weekLabel}</span>` : ''}
              ${wk.isCurrentWeek ? `<span class="hp-week-badge-now">Current Week</span>` : ''}
            </div>
            <div class="hp-week-header-right">
              <div class="hp-week-counts">
                <span><strong>${wkPosts.length}</strong> scheduled</span>
                ${wg ? `${renderPostTypeBadgeHtml('Gallery')} <span>${wg}</span>` : ''}
                ${wp ? `${renderPostTypeBadgeHtml('Promo')} <span>${wp}</span>` : ''}
                ${wl ? `${renderPostTypeBadgeHtml('Live')} <span>${wl}</span>` : ''}
              </div>
              <button type="button" class="btn btn-outline btn-sm cal-btn-open-look" data-week-monday="${wk.days[0].dateStr}" style="padding:0.32rem 0.68rem; font-size:0.72rem;">
                See ${escapeHtml(platLabel)} Look →
              </button>
            </div>
          </div>
        </div>

        <div class="hp-matrix-scroll">
          <table class="hp-matrix-table ${isSinglePlatform ? 'is-single-platform' : ''}">
            <thead>
              <tr>
                <th class="hp-col-day">DAY</th>
                ${columnHeadersHtml}
              </tr>
            </thead>
            <tbody>
              ${rowsHtml}
            </tbody>
          </table>
        </div>
      </article>
    `;
  }).join('');

  elements.calendarGrid.innerHTML = html;

  // Bind "See ... Look" buttons
  elements.calendarGrid.querySelectorAll('.cal-btn-open-look').forEach(btn => {
    btn.addEventListener('click', () => {
      const parts = (btn.dataset.weekMonday || '').split('-');
      if (parts.length === 3) {
        appState.currentCalendarDate = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10), 12, 0, 0);
      }
      appState.calendarViewMode = 'look';
      renderCalendar();
    });
  });

  // Bind daily upload note buttons
  elements.calendarGrid.querySelectorAll('.hp-day-note-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const dateStr = btn.dataset.noteDate;
      const existingNote = (appState.calendarNotes || []).find(n => n.date === dateStr);
      openCalendarNoteModal(dateStr, existingNote ? existingNote.text : '');
    });
  });

  // Bind quick-add on empty cells & "+ Add upload" buttons
  elements.calendarGrid.querySelectorAll('[data-quick-date]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const prefillType = ['Gallery', 'Promo', 'Live'].includes(typeFilter) ? typeFilter : '';
      openNewPostModalPrefilled({
        date: el.dataset.quickDate,
        platform: el.dataset.quickPlatform || platFilter,
        postType: prefillType,
        status: 'Scheduled'
      });
    });
  });

  // Bind Drag & Drop onto Day x Platform cells: supports BOTH Stories Copy Hub drops AND post slot rescheduling!
  elements.calendarGrid.querySelectorAll('.hp-matrix-cell').forEach(cell => {
    cell.addEventListener('dragover', (e) => {
      e.preventDefault();
      cell.classList.add('drag-over');
    });
    cell.addEventListener('dragleave', () => {
      cell.classList.remove('drag-over');
    });
    cell.addEventListener('drop', (e) => {
      e.preventDefault();
      cell.classList.remove('drag-over');
      const targetDate = cell.dataset.date;
      const targetPlat = cell.dataset.platform || null;

      // 1. Existing post slot drag-to-reschedule/move
      const draggedPostId = e.dataTransfer.getData('text/hp-post-id');
      if (draggedPostId) {
        const sourcePlat = e.dataTransfer.getData('text/hp-source-platform') || null;
        rescheduleHolidayPost(draggedPostId, targetDate, sourcePlat, targetPlat);
        return;
      }

      // 2. Story copy version dropped from Stories Copy Hub
      try {
        const rawData = e.dataTransfer.getData('application/json');
        if (rawData) {
          const data = JSON.parse(rawData);
          if (data && data.storyId && data.cvIdx !== undefined) {
            const story = appState.stories.find(s => s.id === data.storyId);
            if (story) {
              const cv = story.copyVersions[data.cvIdx];
              const text = getCopyVersionText(cv);
              const taggedPlatforms = [...(getCopyVersionPlatforms(cv) || [])];
              if (targetPlat && !taggedPlatforms.includes(targetPlat)) {
                taggedPlatforms.push(targetPlat);
              }
              openPushToCalendarModal(story.id, data.cvIdx, text, taggedPlatforms, targetDate);
            }
          }
        }
      } catch (err) {
        console.error('Error handling copy drop on schedule matrix:', err);
      }
    });
  });

  attachHolidayPostInteractions(elements.calendarGrid);
  restoreScheduleScrollState(elements.calendarGrid, scrollState);
}

function renderCalendarWeeklyPlatformLook(week, filteredPosts, plat, typeFilter) {
  if (!elements.calendarGrid) return;
  const wkDateSet = new Set(week.days.map(d => d.dateStr));
  const wkPosts = filteredPosts.filter(p => wkDateSet.has(p.scheduledDate));
  const platInfo = getPlatformHandleInfo(plat);
  const hasLiveThisWeek = wkPosts.some(p => p.postType === 'Live');

  const formatDayShort = (dateStr) => {
    const match = week.days.find(d => d.dateStr === dateStr);
    return match ? `${match.dayName} ${match.dayNum} ${match.monthShort}` : dateStr;
  };

  let visualFeedHtml = '';
  if (wkPosts.length === 0) {
    visualFeedHtml = `
      <div class="hp-preview-empty">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="opacity:0.65;"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
        <h4 style="margin:0; font-family:'Outfit', sans-serif; color:var(--text-primary);">No posts scheduled for ${escapeHtml(plat === 'all' ? 'All Platforms' : (PLATFORMS_CONFIG[plat]?.name || plat))} this week</h4>
        <p>Click any day on the right or switch back to the Weekly Schedule Matrix to add posts.</p>
      </div>
    `;
  } else if (plat === 'instagram') {
    visualFeedHtml = `
      <div class="hp-ig-grid">
        ${wkPosts.map(p => {
          const typeCls = p.postType && POST_TYPES_CONFIG[p.postType] ? POST_TYPES_CONFIG[p.postType].cssClass : '';
          return `
            <div class="hp-ig-tile ${typeCls} hp-preview-clickable" data-post-id="${p.id}">
              <div class="hp-tile-top">
                <span class="hp-tile-date">${formatDayShort(p.scheduledDate)} · ${escapeHtml(p.scheduledTime || '')}</span>
                ${renderPostTypeBadgeHtml(p.postType)}
              </div>
              <div style="display:flex; flex-direction:column; gap:0.25rem;">
                <div class="hp-tile-caption">${escapeHtml(p.title)}</div>
                <div class="hp-tile-sub">${escapeHtml(p.text)}</div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  } else if (plat === 'tiktok') {
    visualFeedHtml = `
      <div class="hp-tt-grid">
        ${wkPosts.map(p => {
          const typeCls = p.postType && POST_TYPES_CONFIG[p.postType] ? POST_TYPES_CONFIG[p.postType].cssClass : '';
          return `
            <div class="hp-tt-tile ${typeCls} hp-preview-clickable" data-post-id="${p.id}">
              <div class="hp-tile-top">
                <span class="hp-tile-date">${formatDayShort(p.scheduledDate)}</span>
                ${renderPostTypeBadgeHtml(p.postType)}
              </div>
              <div style="display:flex; flex-direction:column; gap:0.3rem;">
                <span style="font-size:0.65rem; font-weight:700; color:var(--color-tiktok);">${escapeHtml(p.scheduledTime || '')}</span>
                <div class="hp-tile-caption">${escapeHtml(p.title)}</div>
                <div class="hp-tile-sub">${escapeHtml(p.text)}</div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  } else if (plat === 'youtube') {
    visualFeedHtml = `
      <div class="hp-yt-grid">
        ${wkPosts.map(p => {
          const typeCls = p.postType && POST_TYPES_CONFIG[p.postType] ? POST_TYPES_CONFIG[p.postType].cssClass : '';
          return `
            <div class="hp-yt-card hp-preview-clickable" data-post-id="${p.id}">
              <div class="hp-yt-thumb ${typeCls}">
                <div class="hp-tile-top">
                  <span class="hp-tile-date">${formatDayShort(p.scheduledDate)} · ${escapeHtml(p.scheduledTime || '')}</span>
                  ${renderPostTypeBadgeHtml(p.postType)}
                </div>
                <div style="font-family:'Outfit',sans-serif; font-weight:800; font-size:0.9rem; color:#fff; text-shadow:0 2px 8px rgba(0,0,0,0.6);">
                  ${escapeHtml(p.title)}
                </div>
              </div>
              <div class="hp-yt-body">
                <div class="hp-post-snippet">${escapeHtml(p.text)}</div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  } else {
    visualFeedHtml = `
      <div class="hp-feed-stream">
        ${wkPosts.map(p => {
          const typeCfg = p.postType && POST_TYPES_CONFIG[p.postType] ? POST_TYPES_CONFIG[p.postType] : null;
          const platBadges = (p.platforms || []).map(pl => `<span class="calendar-post-badge ${pl}">${getPlatformShortCode(pl)}</span>`).join('');
          const mediaCard = typeCfg ? `
            <div class="hp-feed-media-banner ${typeCfg.cssClass}">
              <span>${typeCfg.label} Asset · ${typeCfg.desc}</span>
              ${renderPostTypeBadgeHtml(p.postType)}
            </div>
          ` : '';
          return `
            <div class="hp-feed-post hp-preview-clickable" data-post-id="${p.id}">
              <div class="hp-feed-post-head">
                <div class="hp-feed-author">
                  <span class="hp-feed-mini-avatar">CB</span>
                  <div>
                    <strong style="color:var(--text-primary);">${escapeHtml(platInfo.name)}</strong>
                    <span style="color:var(--text-muted); margin-left:0.3rem; font-size:0.74rem;">${escapeHtml(platInfo.handle)}</span>
                  </div>
                </div>
                <div style="display:flex; align-items:center; gap:0.4rem; flex-wrap:wrap;">
                  <span style="font-size:0.72rem; font-weight:700; color:var(--primary);">${formatDayShort(p.scheduledDate)} · ${escapeHtml(p.scheduledTime || '')}</span>
                  ${plat === 'all' ? platBadges : ''}
                </div>
              </div>
              <div style="font-size:0.8rem; font-weight:700; color:var(--text-primary);">${escapeHtml(p.title)}</div>
              <div class="hp-feed-copy">${formatHashtagsAndLinks(escapeHtml(p.text))}</div>
              ${mediaCard}
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  const sidebarDaysHtml = week.days.map(day => {
    const dayPosts = wkPosts.filter(p => p.scheduledDate === day.dateStr);
    return `
      <div class="hp-sidebar-day-row">
        <div class="hp-sidebar-day-head">
          <span>${day.dayName} ${day.dayNum} ${day.monthShort}</span>
          <button type="button" class="hp-day-add-btn" data-quick-date="${day.dateStr}" title="Schedule post on ${day.dayNum} ${day.monthShort}">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          </button>
        </div>
        ${dayPosts.length > 0
          ? dayPosts.map(p => renderHolidayPostCardHtml(p, plat === 'all')).join('')
          : `<span style="font-size:0.7rem; color:var(--text-muted);">No posts scheduled</span>`
        }
      </div>
    `;
  }).join('');

  elements.calendarGrid.innerHTML = `
    <div class="hp-preview-layout">
      <div class="grid-panel hp-platform-mockup-panel">
        <div class="hp-mockup-chrome">
          <div class="hp-mockup-profile">
            <div class="hp-mockup-avatar ${hasLiveThisWeek ? 'has-live' : ''}">CB</div>
            <div class="hp-mockup-handle-wrap">
              <div class="hp-mockup-name">
                ${escapeHtml(platInfo.name)}
                ${hasLiveThisWeek ? renderPostTypeBadgeHtml('Live') : ''}
              </div>
              <div class="hp-mockup-handle">${escapeHtml(platInfo.handle)} · ${escapeHtml(platInfo.subtitle)}</div>
            </div>
          </div>
          <button type="button" class="btn btn-outline btn-sm" id="cal-back-to-matrix" style="font-size:0.72rem; padding:0.3rem 0.65rem;">← Back to Matrix</button>
        </div>
        ${visualFeedHtml}
      </div>

      <aside class="grid-panel hp-week-sidebar">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <h3 style="margin:0; font-family:'Outfit', sans-serif; font-size:0.95rem;">${week.rangeLabel}</h3>
          <span style="font-size:0.72rem; color:var(--text-muted);">Click Gallery / Promo / Live to tag</span>
        </div>
        <div class="hp-sidebar-day-list">${sidebarDaysHtml}</div>
      </aside>
    </div>
  `;

  const backBtn = document.getElementById('cal-back-to-matrix');
  if (backBtn) {
    backBtn.addEventListener('click', () => {
      appState.calendarViewMode = 'week';
      renderCalendar();
    });
  }

  elements.calendarGrid.querySelectorAll('.hp-preview-clickable').forEach(el => {
    el.addEventListener('click', () => openEditPostModal(el.dataset.postId));
  });

  elements.calendarGrid.querySelectorAll('[data-quick-date]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const prefillType = ['Gallery', 'Promo', 'Live'].includes(typeFilter) ? typeFilter : '';
      openNewPostModalPrefilled({
        date: el.dataset.quickDate,
        platform: plat,
        postType: prefillType,
        status: 'Scheduled'
      });
    });
  });

  attachHolidayPostInteractions(elements.calendarGrid);
}

function setPushPostType(val) {
  const normalized = (val && POST_TYPES_CONFIG[val]) ? val : '';
  if (elements.pushPostType) {
    elements.pushPostType.value = normalized;
  }
  if (elements.pushPostTypeSelector) {
    elements.pushPostTypeSelector.querySelectorAll('.post-type-option').forEach(btn => {
      btn.classList.toggle('active', (btn.dataset.type || '') === normalized);
    });
  }
  updatePushCalendarCtaPreview();
}

function updatePushCalendarCtaPreview() {
  if (!elements.pushCalendarModal || !elements.pushCalendarCopyPreview) return;
  const baseText = elements.pushCalendarModal.dataset.baseText || '';
  const postType = elements.pushPostType ? elements.pushPostType.value : '';
  const eligible = isAutoCtaEligiblePostType(postType);

  const selectedPlatforms = [];
  document.querySelectorAll('input[name="push-platforms"]:checked').forEach(cb => {
    selectedPlatforms.push(cb.value);
  });

  const ctaEntries = [];
  selectedPlatforms.forEach(plat => {
    const dateInput = document.getElementById(`push-date-${plat}`);
    const dateVal = dateInput ? dateInput.value : (elements.pushCalendarModal.dataset.targetDate || new Date().toISOString().split('T')[0]);
    const ctaEl = document.getElementById(`push-cta-${plat}`);
    const cta = (eligible && CARTE_BLANCHE_CTA_CONFIG[plat] && dateVal)
      ? buildBroadcastCta(plat, dateVal)
      : '';
    if (cta) {
      ctaEntries.push({ plat, dateVal, cta });
    }
    if (ctaEl) {
      if (cta) {
        ctaEl.textContent = `Auto sign-off: ${cta}`;
        ctaEl.style.display = 'block';
      } else {
        ctaEl.textContent = '';
        ctaEl.style.display = 'none';
      }
    }
  });

  if (eligible && ctaEntries.length === 1) {
    const { plat, dateVal } = ctaEntries[0];
    elements.pushCalendarCopyPreview.textContent = applyAutoBroadcastCta(baseText, {
      platform: plat,
      dateStr: dateVal,
      postType
    });
    if (elements.pushAutoCtaHint) {
      elements.pushAutoCtaHint.className = 'auto-cta-hint is-active';
      elements.pushAutoCtaHint.textContent = `✓ Auto sign-off included (${PLATFORMS_CONFIG[plat]?.name || plat}${isSundayDateStr(dateVal) ? ' · Sunday' : ' · Mon–Sat'})`;
      elements.pushAutoCtaHint.style.display = 'block';
    }
  } else {
    elements.pushCalendarCopyPreview.textContent = baseText;
    if (elements.pushAutoCtaHint) {
      if (eligible && ctaEntries.length > 1) {
        elements.pushAutoCtaHint.className = 'auto-cta-hint is-active';
        elements.pushAutoCtaHint.textContent = `✓ Auto sign-off active — each platform below will get its tailored Carte Blanche sign-off appended.`;
        elements.pushAutoCtaHint.style.display = 'block';
      } else if (postType === 'Live') {
        elements.pushAutoCtaHint.className = 'auto-cta-hint is-muted';
        elements.pushAutoCtaHint.textContent = 'Live content — broadcast sign-off will not be added.';
        elements.pushAutoCtaHint.style.display = 'block';
      } else if (!eligible) {
        elements.pushAutoCtaHint.className = 'auto-cta-hint is-muted';
        elements.pushAutoCtaHint.textContent = 'Select Promo or Gallery above to automatically append the Carte Blanche sign-off.';
        elements.pushAutoCtaHint.style.display = 'block';
      } else {
        elements.pushAutoCtaHint.style.display = 'none';
      }
    }
  }
}

function openPushToCalendarModal(storyId, cvIdx, text, taggedPlatforms, targetDate = null) {
  elements.pushCalendarStoryId.value = storyId;
  elements.pushCalendarCvIdx.value = cvIdx;
  elements.pushCalendarModal.dataset.baseText = text || '';
  elements.pushCalendarCopyPreview.textContent = text;
  const activeTypeFilter = ['Gallery', 'Promo', 'Live'].includes(appState.calendarTypeFilter) ? appState.calendarTypeFilter : 'Promo';
  setPushPostType(activeTypeFilter);
  if (elements.pushPostAssetNote) elements.pushPostAssetNote.value = '';
  
  // Save parameters to modal state for redraws
  elements.pushCalendarModal.dataset.storyId = storyId;
  elements.pushCalendarModal.dataset.cvIdx = cvIdx;
  elements.pushCalendarModal.dataset.targetDate = targetDate || '';
  
  const selector = elements.pushPlatformsSelector;
  selector.innerHTML = '';
  
  const platformsList = ['bluesky', 'facebook', 'instagram', 'tiktok', 'twitter', 'youtube'];
  
  platformsList.forEach(plat => {
    const isChecked = taggedPlatforms && taggedPlatforms.includes(plat);
    const wrapper = document.createElement('label');
    let themeClass = `${plat}-theme`;
    if (plat === 'twitter') themeClass = 'x-theme';
    wrapper.className = `platform-checkbox-wrapper ${themeClass}`;
    
    let nameLabel = '';
    if (plat === 'twitter') nameLabel = 'X';
    else if (plat === 'bluesky') nameLabel = 'BlueSky';
    else if (plat === 'instagram') nameLabel = 'Instagram';
    else if (plat === 'facebook') nameLabel = 'Facebook';
    else if (plat === 'tiktok') nameLabel = 'TikTok';
    else if (plat === 'youtube') nameLabel = 'YouTube';
    
    wrapper.innerHTML = `
      <input type="checkbox" name="push-platforms" value="${plat}" ${isChecked ? 'checked' : ''}>
      <span class="checkbox-custom"></span>
      <span class="platform-name" style="font-size: 0.85rem;">${nameLabel}</span>
    `;
    
    wrapper.querySelector('input').addEventListener('change', () => {
      renderPushCalendarInputs();
    });
    
    selector.appendChild(wrapper);
  });
  
  renderPushCalendarInputs();
  elements.pushCalendarModal.style.display = 'flex';
}

function renderPushCalendarInputs() {
  const container = elements.pushCalendarPlatformsContainer;
  container.innerHTML = '';
  
  const selectedPlatforms = [];
  document.querySelectorAll('input[name="push-platforms"]:checked').forEach(cb => {
    selectedPlatforms.push(cb.value);
  });
  
  const targetDate = elements.pushCalendarModal.dataset.targetDate || new Date().toISOString().split('T')[0];
  const storyId = elements.pushCalendarModal.dataset.storyId;
  const story = appState.stories.find(s => s.id === storyId);
  
  let defaultDate = targetDate;
  if (!elements.pushCalendarModal.dataset.targetDate && story && story.txDate && story.txDate !== 'TBC') {
    const parsedTime = parseTxDate(story.txDate);
    if (parsedTime > 0) {
      defaultDate = new Date(parsedTime).toISOString().split('T')[0];
    }
  }

  if (selectedPlatforms.length === 0) {
    container.innerHTML = `
      <div style="font-size:0.75rem; color:var(--color-warning); padding:0.5rem; border:1px dashed var(--color-warning); border-radius:4px; text-align:center; width:100%;">
        No platforms selected. Please check at least one platform above to configure schedule times.
      </div>
    `;
    elements.btnPushCalendarSave.disabled = true;
  } else {
    elements.btnPushCalendarSave.disabled = false;
    
    selectedPlatforms.forEach(plat => {
      const config = PLATFORMS_CONFIG[plat];
      const platRow = document.createElement('div');
      platRow.className = 'push-calendar-row';
      platRow.style.cssText = `
        display: flex;
        flex-direction: column;
        gap: 0.35rem;
        background: rgba(255,255,255,0.02);
        padding: 0.5rem 0.65rem;
        border-radius: 6px;
        border: 1px solid var(--border-glass);
        margin-bottom: 0.4rem;
        width: 100%;
      `;
      
      let nameLetter = '';
      if (plat === 'twitter') nameLetter = 'X';
      else if (plat === 'bluesky') nameLetter = 'BS';
      else if (plat === 'instagram') nameLetter = 'IG';
      else if (plat === 'facebook') nameLetter = 'FB';
      else if (plat === 'tiktok') nameLetter = 'TT';
      else if (plat === 'youtube') nameLetter = 'YT';
      
      platRow.innerHTML = `
        <div style="display:flex; justify-content:space-between; align-items:center; width:100%; flex-wrap:wrap; gap:0.5rem;">
          <span class="push-calendar-platform-badge" style="background: ${config.color}; font-size:0.8rem; padding:0.2rem 0.5rem; border-radius:4px; color:#fff; font-weight:700;">${nameLetter} (${config.name})</span>
          <div class="push-calendar-inputs" style="display:flex; gap:0.4rem; align-items:center;">
            <input type="date" id="push-date-${plat}" name="push-date-${plat}" value="${defaultDate}" required style="font-size:0.85rem; padding:0.25rem 0.45rem; border-radius:4px; background:rgba(0,0,0,0.25); border:1px solid var(--border-glass); color:#fff;">
            <input type="time" id="push-time-${plat}" name="push-time-${plat}" value="09:00" required style="font-size:0.85rem; padding:0.25rem 0.45rem; border-radius:4px; background:rgba(0,0,0,0.25); border:1px solid var(--border-glass); color:#fff;">
          </div>
        </div>
        <div class="push-optimum-times" id="push-optimum-${plat}" style="display:flex; flex-wrap:wrap; gap:0.25rem; align-items:center; padding-left:0.1rem; margin-top:0.15rem;">
          <!-- Populated dynamically -->
        </div>
        <div class="push-cta-preview" id="push-cta-${plat}" style="display:none;"></div>
      `;
      
      container.appendChild(platRow);
      
      // Update optimum times for the default date
      updatePushOptimumTimes(plat, defaultDate);
      
      // Watch date input changes to update optimum times & broadcast sign-off preview
      platRow.querySelector(`input[type="date"]`).addEventListener('change', (e) => {
        updatePushOptimumTimes(plat, e.target.value);
        updatePushCalendarCtaPreview();
      });
    });
  }

  updatePushCalendarCtaPreview();
}

function closePushToCalendarModal() {
  elements.pushCalendarModal.style.display = 'none';
}

function openCalendarNoteModal(dateStr, currentText) {
  const parts = dateStr.split('-');
  const months = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];
  const humanDate = `${parseInt(parts[2], 10)} ${months[parseInt(parts[1], 10) - 1]} ${parts[0]}`;
  
  elements.calendarNoteModalTitle.textContent = `Upload Notes for ${humanDate}`;
  elements.calendarNoteDate.value = dateStr;
  elements.calendarNoteText.value = currentText;
  
  elements.calendarNoteModal.style.display = 'flex';
  elements.calendarNoteText.focus();
}

function closeCalendarNoteModal() {
  elements.calendarNoteModal.style.display = 'none';
}

// ── Story Modal ───────────────────────────────────────────────────────────────
function openStoryModal(id = null) {
  elements.storyFormId.value = '';
  elements.storyFormTxdate.value = '';
  elements.storyFormTitle.value = '';
  elements.storyFormLegal.value = '';
  elements.storyFormVersionsList.innerHTML = '';

  if (id) {
    const story = appState.stories.find(s => s.id === id);
    if (story) {
      elements.storyFormId.value = story.id;
      elements.storyFormTxdate.value = formatStandardToInputDate(story.txDate);
      elements.storyFormTitle.value = story.title;
      elements.storyFormLegal.value = story.legalNote || '';
      (story.copyVersions || []).forEach(v => addCopyVersionField(v));
      elements.storyModalTitle.textContent = 'Edit Story';
    }
  } else {
    elements.storyModalTitle.textContent = 'Add Story';
    addCopyVersionField(); // Start with one empty version
  }

  elements.storyModal.style.display = 'flex';
}

function closeStoryModal() {
  elements.storyModal.style.display = 'none';
}

function addCopyVersionField(value = '') {
  const textVal = typeof value === 'string' ? value : (value.text || '');
  const list = elements.storyFormVersionsList;
  const idx = list.children.length + 1;
  const wrapper = document.createElement('div');
  wrapper.className = 'copy-version-field';
  wrapper.innerHTML = `
    <div class="copy-version-field-header">
      <span class="copy-version-label">Version ${idx}</span>
      <button type="button" class="btn-copy-version-remove" title="Remove">
        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    </div>
    <textarea placeholder="Write copy version ${idx}..." style="min-height:70px; resize:vertical;">${escapeHtml(textVal)}</textarea>
  `;
  wrapper.querySelector('.btn-copy-version-remove').addEventListener('click', () => {
    wrapper.remove();
    // Re-number remaining versions
    list.querySelectorAll('.copy-version-label').forEach((lbl, i) => {
      lbl.textContent = `Version ${i + 1}`;
    });
  });
  list.appendChild(wrapper);
}

// ── Client-side DOCX Importer ─────────────────────────────────────────────────
function handleDocxImport(file) {
  const reader = new FileReader();
  reader.onload = async (e) => {
    try {
      const arrayBuffer = e.target.result;
      const stories = await parseDocxToStories(arrayBuffer);
      if (stories.length === 0) {
        showToast('No stories found in document.');
        return;
      }
      // Merge: add stories not already in state (match by title+date)
      let added = 0;
      const affectedIds = [];
      stories.forEach(s => {
        const exists = appState.stories.find(existing =>
          existing.title === s.title && existing.txDate === s.txDate
        );
        if (!exists) {
          appState.stories.push(s);
          added++;
          affectedIds.push(s.id);
        } else {
          // Update copy versions & legal note (preserving platform assignments where text matches)
          const oldVersions = exists.copyVersions || [];
          exists.copyVersions = s.copyVersions.map(newCvText => {
            const match = oldVersions.find(oldCv => getCopyVersionText(oldCv) === newCvText);
            return match ? match : newCvText;
          });
          exists.legalNote = s.legalNote;
          exists.updatedAt = s.updatedAt || new Date().toISOString();
          affectedIds.push(exists.id);
        }
      });
      saveStories(affectedIds);
      renderStoriesHub();
      showToast(`Imported ${stories.length} stories (${added} new, ${stories.length - added} updated)!`);
    } catch(err) {
      console.error('DOCX import error:', err);
      alert('Could not parse DOCX: ' + err.message);
    }
  };
  reader.readAsArrayBuffer(file);
}

async function parseDocxToStories(arrayBuffer) {
  // Unzip the DOCX (it's a ZIP file) and read word/document.xml
  const zip = await unzipDocx(arrayBuffer);
  const xmlText = new TextDecoder('utf-8').decode(zip['word/document.xml']);

  const parser = new DOMParser();
  const doc = parser.parseFromString(xmlText, 'application/xml');
  const NS = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';

  const paragraphs = [];
  doc.querySelectorAll('p').forEach(para => {
    const pPr = para.querySelector('pPr');
    const pStyle = pPr ? pPr.querySelector('pStyle') : null;
    const style = pStyle ? pStyle.getAttributeNS(NS, 'val') || pStyle.getAttribute('w:val') : null;

    let text = '';
    let isBold = false;
    para.querySelectorAll('r').forEach(run => {
      const rPr = run.querySelector('rPr');
      const bold = rPr && (rPr.querySelector('b') !== null);
      const tEl = run.querySelector('t');
      if (tEl && tEl.textContent) {
        text += tEl.textContent;
        if (bold) isBold = true;
      }
    });

    text = text.trim()
      .replace(/\u2019/g, "'").replace(/\u2018/g, "'")
      .replace(/\u201c/g, '"').replace(/\u201d/g, '"')
      .replace(/\u2026/g, '...').replace(/\u2013/g, '-').replace(/\u2014/g, '-')
      .replace(/\ufffd/g, '').replace(/\u00a0/g, ' ');

    if (text) paragraphs.push({ text, bold: isBold, style });
  });

  // Parse structure identical to Python parser
  const stories = [];
  let currentDate = null;
  let currentStory = null;
  const SKIP = ['FOR LATER', 'BEST OF 2025', 'MASTER DOC', 'TEASER COPY'];

  function looksLikeDate(t) {
    return /^\d{1,2}\s+[A-Z]+\s+\d{4}$/.test(t.trim());
  }
  function isTxDate(p) {
    return (p.bold && p.style === 'Heading1') || (p.bold && looksLikeDate(p.text));
  }
  function isStoryTitle(p) {
    if (p.style === 'Heading3') return true;
    const t = p.text.trim();
    return t === t.toUpperCase() && t.length < 80 && !p.bold && !looksLikeDate(t);
  }
  function isLegalNote(p) {
    return p.bold && !isTxDate(p) && !isStoryTitle(p);
  }

  paragraphs.forEach(p => {
    if (SKIP.some(s => p.text.includes(s))) return;
    if (isTxDate(p)) {
      if (currentStory) stories.push(currentStory);
      currentDate = normalizeDateString(p.text);
      currentStory = null;
    } else if (isStoryTitle(p) && currentDate) {
      if (currentStory) stories.push(currentStory);
      currentStory = { id: `story-${Date.now()}-${Math.random().toString(36).slice(2,6)}`, txDate: currentDate, title: p.text, legalNote: '', copyVersions: [], updatedAt: new Date().toISOString() };
    } else if (currentStory) {
      if (isLegalNote(p)) {
        currentStory.legalNote = p.text;
      } else {
        currentStory.copyVersions.push(p.text);
      }
    }
  });
  if (currentStory) stories.push(currentStory);
  return stories;
}

// Minimal DOCX unzipper using DecompressionStream (available in modern browsers)
async function unzipDocx(arrayBuffer) {
  const files = {};
  // Use JSZip-style manual parsing via DataView
  // DOCX files are ZIP archives — we iterate the local file headers
  const data = new Uint8Array(arrayBuffer);
  const view = new DataView(arrayBuffer);
  let offset = 0;

  while (offset < data.length - 4) {
    const sig = view.getUint32(offset, true);
    if (sig !== 0x04034b50) break; // Local file header signature

    const compression = view.getUint16(offset + 8, true);
    const compressedSize = view.getUint32(offset + 18, true);
    const uncompressedSize = view.getUint32(offset + 22, true);
    const fileNameLen = view.getUint16(offset + 26, true);
    const extraFieldLen = view.getUint16(offset + 28, true);
    const fileNameBytes = data.slice(offset + 30, offset + 30 + fileNameLen);
    const fileName = new TextDecoder().decode(fileNameBytes);
    const dataOffset = offset + 30 + fileNameLen + extraFieldLen;
    const compressedData = data.slice(dataOffset, dataOffset + compressedSize);

    if (compression === 0) {
      // Stored (no compression)
      files[fileName] = compressedData;
    } else if (compression === 8) {
      // Deflate — use DecompressionStream
      try {
        const ds = new DecompressionStream('deflate-raw');
        const writer = ds.writable.getWriter();
        const reader = ds.readable.getReader();
        writer.write(compressedData);
        writer.close();
        const chunks = [];
        let done = false;
        while (!done) {
          const result = await reader.read();
          done = result.done;
          if (result.value) chunks.push(result.value);
        }
        const totalLen = chunks.reduce((sum, c) => sum + c.length, 0);
        const combined = new Uint8Array(totalLen);
        let pos = 0;
        chunks.forEach(c => { combined.set(c, pos); pos += c.length; });
        files[fileName] = combined;
      } catch (e) {
        // Skip files that fail decompression
      }
    }

    offset = dataOffset + compressedSize;
  }

  if (!files['word/document.xml']) {
    throw new Error('Could not find word/document.xml in the uploaded file. Please ensure it is a valid .docx file.');
  }

  return files;
}


function handleCSVUpload(file) {
  const reader = new FileReader();
  reader.onload = function(e) {
    const text = e.target.result;
    try {
      const rows = parseCSVText(text);
      if (rows.length < 2) {
        alert('CSV file appears to be empty or formatting is incorrect.');
        return;
      }
      const parsedPoints = processCSVData(rows);
      if (parsedPoints.length === 0) {
        alert('Could not detect social analytics headers in CSV. Please verify column headers.');
        return;
      }
      
      // Store in state and save
      appState.importedAnalytics = [...appState.importedAnalytics, ...parsedPoints];
      appState.analyticsUpdatedAt = formatLocalDateStr(new Date());
      localStorage.setItem('cbsocials_analytics', JSON.stringify(appState.importedAnalytics));
      localStorage.setItem('cbsocials_analytics_updated_at', JSON.stringify(appState.analyticsUpdatedAt));
      
      showToast(`Imported ${parsedPoints.length} analytics data points successfully!`);
      
      // Auto toggle to custom mode and re-render
      elements.modeCustom.click();
    } catch (err) {
      console.error(err);
      alert('Error parsing CSV: ' + err.message);
    }
  };
  reader.readAsText(file);
}

// Robust CSV Line Parser supporting quotes
function parseCSVText(text) {
  const lines = [];
  let row = [""];
  let inQuotes = false;
  
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    const next = text[i+1];
    
    if (c === '"') {
      if (inQuotes && next === '"') {
        row[row.length - 1] += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (c === ',' && !inQuotes) {
      row.push('');
    } else if ((c === '\r' || c === '\n') && !inQuotes) {
      if (c === '\r' && next === '\n') {
        i++;
      }
      lines.push(row);
      row = [''];
    } else {
      row[row.length - 1] += c;
    }
  }
  if (row.length > 1 || row[0] !== '') {
    lines.push(row);
  }
  return lines;
}

// Maps column indexes from headers and parses raw lines into structured objects
// Helper to parse dates like "29 May", "9 November" without year or specific locales
function parseResilientDate(dateStr) {
  if (!dateStr) return null;
  
  // Try standard Date constructor
  let date = new Date(dateStr);
  if (!isNaN(date.getTime())) return date;
  
  // Custom dictionary parsing for formats like "29 May", "9 November", etc.
  const monthsMap = {
    jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11,
    january: 0, february: 1, march: 2, april: 3, june: 5, july: 6, august: 7, september: 8, october: 9, november: 10, december: 11
  };
  
  const tokens = dateStr.toLowerCase().split(/[\s,]+/);
  let day = 1;
  let month = -1;
  let year = new Date().getFullYear();
  
  tokens.forEach(token => {
    const num = parseInt(token, 10);
    if (!isNaN(num)) {
      if (num > 31) {
        year = num;
      } else {
        day = num;
      }
    } else if (monthsMap[token] !== undefined) {
      month = monthsMap[token];
    }
  });
  
  if (month !== -1) {
    return new Date(year, month, day, 12, 0, 0); // Default to midday
  }
  
  return null;
}

// Maps column indexes from headers and parses raw lines into structured objects
function processCSVData(rows) {
  const parsed = [];
  let platform = 'bluesky'; // default
  
  // 1. Resiliently search for the platform name in the file text
  const fileText = JSON.stringify(rows).toLowerCase();
  if (fileText.includes('bluesky') || fileText.includes('bsky')) {
    platform = 'bluesky';
  } else if (fileText.includes('tiktok') || fileText.includes('play count')) {
    platform = 'tiktok';
  } else if (fileText.includes('youtube') || fileText.includes('subscribers') || fileText.includes('watch time')) {
    platform = 'youtube';
  } else if (fileText.includes('tweet') || fileText.includes('twitter') || fileText.includes('impressions')) {
    platform = 'twitter';
  } else if (fileText.includes('facebook') || fileText.includes('organic reach')) {
    platform = 'facebook';
  } else if (fileText.includes('instagram') || fileText.includes('insta')) {
    platform = 'instagram';
  }

  // 2. Scan for "best time to post" summary row (like BlueSky Overview layout)
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    const cleanRow = row.map(cell => String(cell).replace(/^\ufeff/, '').replace(/^["']|["']$/g, '').trim());
    const lowerRow = cleanRow.map(c => c.toLowerCase());
    
    const bestTimeIdx = lowerRow.findIndex(c => c.includes('best time to post'));
    if (bestTimeIdx !== -1 && i + 1 < rows.length) {
      const dataRow = rows[i+1].map(cell => String(cell).replace(/^\ufeff/, '').replace(/^["']|["']$/g, '').trim());
      const bestTimeVal = dataRow[bestTimeIdx]; // e.g. "Sunday 21:00"
      
      if (bestTimeVal) {
        // Parse formats like "Sunday 21:00" or "Sunday at 9pm"
        const tokens = bestTimeVal.split(/[\s:]+/);
        const dayMap = {
          sunday: 'Sun', monday: 'Mon', tuesday: 'Tue', wednesday: 'Wed', thursday: 'Thu', friday: 'Fri', saturday: 'Sat',
          sun: 'Sun', mon: 'Mon', tue: 'Tue', wed: 'Wed', thu: 'Thu', fri: 'Fri', sat: 'Sat'
        };
        
        let dayOfWeek = 'Sun';
        let hour = 12;
        
        tokens.forEach(tok => {
          const t = tok.toLowerCase();
          if (dayMap[t]) {
            dayOfWeek = dayMap[t];
          } else {
            const val = parseInt(tok, 10);
            if (!isNaN(val) && val >= 0 && val <= 23) {
              hour = val;
            }
          }
        });
        
        const engagementsIdx = lowerRow.findIndex(c => c.includes('engagement'));
        const followersIdx = lowerRow.findIndex(c => c.includes('follower') || c.includes('member'));
        
        const engagements = engagementsIdx !== -1 ? (parseInt(dataRow[engagementsIdx], 10) || 100) : 100;
        const reach = followersIdx !== -1 ? (parseInt(dataRow[followersIdx], 10) || 500) : 500;
        
        // Push 3 points around this best time to populate suggestions grid bins
        for (let offset = -1; offset <= 1; offset++) {
          parsed.push({
            platform,
            dayOfWeek,
            hour: (hour + offset + 24) % 24,
            engagementCount: Math.round(engagements * (offset === 0 ? 1 : 0.8)),
            reachCount: reach
          });
        }
      }
    }
  }

  // 3. Scan for individual post item headers (fallback post list parsing)
  let headerRowIndex = -1;
  for (let i = 0; i < Math.min(20, rows.length); i++) {
    const row = rows[i];
    const cleanHeaders = row.map(h => String(h).replace(/^\ufeff/, '').replace(/^["']|["']$/g, '').trim().toLowerCase());
    if (cleanHeaders.includes('post') || cleanHeaders.includes('post text') || cleanHeaders.includes('tweet') || cleanHeaders.includes('video title') || cleanHeaders.includes('post id')) {
      if (!cleanHeaders.includes('best time to post')) {
        headerRowIndex = i;
        break;
      }
    }
  }

  if (headerRowIndex !== -1) {
    const headers = rows[headerRowIndex].map(h => String(h).replace(/^\ufeff/, '').replace(/^["']|["']$/g, '').trim().toLowerCase());
    
    let timeCol = headers.findIndex(h => h.includes('time') || h.includes('date') || h.includes('posted'));
    let viewCol = headers.findIndex(h => h.includes('views') || h.includes('impressions') || h.includes('clicks') || h.includes('reach') || h.includes('play'));
    let likeCol = headers.findIndex(h => h.includes('likes') || h.includes('engagements') || h.includes('reactions'));
    
    if (timeCol !== -1 && viewCol !== -1) {
      for (let i = headerRowIndex + 1; i < rows.length; i++) {
        const row = rows[i];
        if (row.length < Math.max(timeCol, viewCol) + 1) continue;
        
        // Stop if we hit a blank line or a new section
        if (row.length < 2 || !row[0]) break;
        
        const timeVal = String(row[timeCol]).trim().replace(/^["']|["']$/g, '');
        if (!timeVal) continue;
        
        const dateObj = parseResilientDate(timeVal);
        if (!dateObj || isNaN(dateObj.getTime())) continue;
        
        const daysMap = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const dayOfWeek = daysMap[dateObj.getDay()];
        const hour = dateObj.getHours();
        
        const views = parseInt(String(row[viewCol]).replace(/[^0-9]/g, ''), 10) || 0;
        const likes = likeCol !== -1 ? (parseInt(String(row[likeCol]).replace(/[^0-9]/g, ''), 10) || 0) : 0;
        
        parsed.push({
          platform,
          dayOfWeek,
          hour,
          engagementCount: likes + 1,
          reachCount: views
        });
      }
    }
  }

  return parsed;
}

// Firebase Authentication, Realtime Synchronisation & DB Sync
let realtimeListener = null;

async function initAuth() {
  initFirebase();
  
  if (!firebaseAuth || !firestoreDb) {
    // Local/Offline fallback mode
    elements.authOverlay.style.display = 'none';
    elements.btnLogout.style.display = 'none';
    
    // Set UI indicators to local mode
    if (elements.dbStatusDot) elements.dbStatusDot.className = 'db-status-dot';
    if (elements.dbStatusText) elements.dbStatusText.textContent = 'Local Mode';
    if (elements.btnDbStatus) elements.btnDbStatus.title = 'Database Connection Status (Local Mode)';
    
    if (realtimeListener) {
      realtimeListener();
      realtimeListener = null;
    }
    
    // Restore stories from local storage
    appState.stories = getMergedStories();
    renderStoriesHub();
    return;
  }
  
  // Set up Firebase Authentication state changes listener
  firebaseAuth.onAuthStateChanged(async (user) => {
    if (!user) {
      // User is not logged in, show auth form overlay
      elements.authOverlay.style.display = 'flex';
      elements.btnLogout.style.display = 'none';
      
      if (elements.dbStatusDot) elements.dbStatusDot.className = 'db-status-dot offline';
      if (elements.dbStatusText) elements.dbStatusText.textContent = 'Offline (Click to login)';
      if (elements.btnDbStatus) elements.btnDbStatus.title = 'Database Connection Offline. Log in to sync.';
      
      if (realtimeListener) {
        realtimeListener();
        realtimeListener = null;
      }
      if (calendarRealtimeListener) {
        calendarRealtimeListener();
        calendarRealtimeListener = null;
      }
      if (postsRealtimeListener) {
        postsRealtimeListener();
        postsRealtimeListener = null;
      }
      if (settingsRealtimeListener) {
        settingsRealtimeListener();
        settingsRealtimeListener = null;
      }
      if (globalSettingsRealtimeListener) {
        globalSettingsRealtimeListener();
        globalSettingsRealtimeListener = null;
      }
      if (trackedNewsRealtimeListener) {
        trackedNewsRealtimeListener();
        trackedNewsRealtimeListener = null;
      }
      if (copyLibraryRealtimeListener) {
        copyLibraryRealtimeListener();
        copyLibraryRealtimeListener = null;
      }
      stopAutoBackupLoop();
    } else {
      // User is logged in, hide auth overlay and set status to connected
      elements.authOverlay.style.display = 'none';
      elements.btnLogout.style.display = 'inline-block';
      
      if (elements.dbStatusDot) elements.dbStatusDot.className = 'db-status-dot connected';
      if (elements.dbStatusText) elements.dbStatusText.textContent = 'Connected';
      if (elements.btnDbStatus) elements.btnDbStatus.title = `Connected to Firebase as ${user.email}`;
      
      // Listen to realtime updates
      setupRealtimeSubscription();
      setupRealtimeCalendarNotesSubscription();
      setupRealtimePostsSubscription();
      setupRealtimeCopyLibrarySubscription();
      startAutoBackupLoop();
    }
  });
}

async function deleteStoryFromDb(storyId) {
  if (!firestoreDb) return;
  pendingDeletions.add(storyId);
  try {
    await firestoreDb.collection('stories').doc(storyId).delete();
    console.log('Story deleted from Firebase:', storyId);
  } catch (err) {
    console.error('Error deleting story from Firebase:', err);
    showToast('Failed to delete story from database.');
  } finally {
    setTimeout(() => pendingDeletions.delete(storyId), 1000);
  }
}

async function restoreStoriesFromBackup() {
  try {
    let stored = localStorage.getItem('cbsocials_stories');
    let stories = [];
    try {
      stories = stored ? JSON.parse(stored) : [];
    } catch (e) {
      stories = [];
    }
    
    if (stories.length === 0) {
      console.log('Local storage empty, fetching parsed_stories.json backup from server...');
      const response = await fetch('parsed_stories.json');
      if (response.ok) {
        const parsed = await response.json();
        if (parsed && parsed.length > 0) {
          // Format correctly to match appState.stories expectations
          stories = parsed.map((s, idx) => ({
            id: s.id || `story-backup-${idx}-${Date.now()}`,
            txDate: s.txDate ? normalizeDateString(s.txDate) : 'TBC',
            title: s.title || '',
            legalNote: s.legalNote || '',
            copyVersions: s.copyVersions || [],
            updatedAt: s.updatedAt || new Date().toISOString()
          }));
        }
      }
    }
    
    if (stories.length === 0) {
      stories = SEED_STORIES;
    }
    
    appState.stories = stories;
    localStorage.setItem('cbsocials_stories', JSON.stringify(appState.stories));
    renderStoriesHub();
    
    // Sync to Firestore using the batch save function
    await saveStories();
    showToast('Stories restored from local backup successfully!');
  } catch (err) {
    console.error('Failed to restore stories from backup:', err);
  }
}

let isFirstLoad = true;

function setupRealtimeSubscription() {
  if (!firestoreDb || realtimeListener) return;
  
  realtimeListener = firestoreDb
    .collection('stories')
    .orderBy('updatedAt', 'desc')
    .onSnapshot((snapshot) => {
      const updatedStories = [];
      snapshot.forEach(doc => {
        const data = doc.data();
        if (pendingDeletions.has(data.id) || pendingDeletions.has(doc.id)) return; // Skip if currently deleting in backend
        updatedStories.push({
          id: data.id,
          txDate: data.txDate ? normalizeDateString(data.txDate) : 'TBC',
          title: data.title,
          legalNote: data.legalNote,
          copyVersions: data.copyVersions,
          updatedAt: data.updatedAt
        });
      });
      
      // Filter out duplicate placeholder versions from Firestore snapshot
      const cleanedSnapshot = cleanDuplicateStories(updatedStories);
      
      // If duplicates were found and filtered out, delete them from Firestore
      if (cleanedSnapshot.length < updatedStories.length) {
        console.log('Detected duplicate placeholder stories in Firestore snapshot. Cleaning cloud...');
        const idsToKeep = new Set(cleanedSnapshot.map(s => s.id));
        updatedStories.forEach(s => {
          if (!idsToKeep.has(s.id)) {
            firestoreDb.collection('stories').doc(s.id).delete()
              .then(() => console.log(`Deleted duplicate seed story ${s.title} (${s.id}) from Firestore`))
              .catch(e => console.error('Error deleting duplicate from Firestore:', e));
          }
        });
      }
      
      if (appState.isDirty) {
        console.log('Local changes are unsynced (dirty state). Skipping cloud override and uploading local state...');
        saveStories();
        return;
      }
      
      const localStoriesCleaned = cleanDuplicateStories(appState.stories);
      if (cleanedSnapshot.length > 0) {
        if (cleanedSnapshot.length >= localStoriesCleaned.length) {
          // Override local stories list with Cloud Database snapshot
          appState.stories = cleanedSnapshot;
          localStorage.setItem('cbsocials_stories', JSON.stringify(appState.stories));
          renderStoriesHub();
          isFirstLoad = false;
          console.log('Firebase Firestore snapshot synchronized and cleaned. Total:', cleanedSnapshot.length);
        } else {
          // Local state has more stories than the cloud (likely a pending local upload).
          // Push local stories to the cloud to ensure all users receive the latest set.
          console.log('Local client has more stories than Cloud. Uploading local copy to Firestore...');
          saveStories();
        }
      } else if (isFirstLoad) {
        // First load and cloud database is completely empty. Restore from local backup.
        isFirstLoad = false;
        console.log('Cloud database is empty on first load. Restoring from local backup...');
        restoreStoriesFromBackup();
      } else {
        // User manually deleted all stories
        appState.stories = [];
        localStorage.setItem('cbsocials_stories', JSON.stringify(appState.stories));
        renderStoriesHub();
      }
    }, (err) => {
      console.error('Firebase Firestore realtime sync error:', err);
    });
}

// 9. Startup Initialization
function init() {
  // Highlight the tab matching the current activeDay
  if (elements.dayTabsList) {
    const currentTab = elements.dayTabsList.querySelector(`.day-tab[data-day="${appState.activeDay}"]`);
    if (currentTab) {
      const activeTab = elements.dayTabsList.querySelector('.day-tab.active');
      if (activeTab) activeTab.classList.remove('active');
      currentTab.classList.add('active');
    }
  }

  initEvents();
  initAuth();
  renderSuggestions();
  renderDrafts();
  renderCopyLibrary();
  renderStoriesHub();
  renderCalendar();
  renderHolidayPlanner();
  updateStats();
  
  // Set initial workspace (Calendar Workspace vs Dec / Jan Planner) from storage
  switchWorkspace(appState.currentWorkspace);

  // Start by previewing the first post if any exists
  if (appState.posts.length > 0) {
    appState.selectedPreviewPostId = appState.posts[0].id;
    renderDrafts();
    renderFeedSimulator();
  }
}

function closeArticleReaderModal() {
  const modal = document.getElementById('article-reader-modal');
  if (modal) modal.style.display = 'none';
}

async function openArticleReaderModal(title, link, source, timestamp) {
  const modal = document.getElementById('article-reader-modal');
  const readerTitle = document.getElementById('article-reader-title');
  const readerSource = document.getElementById('article-reader-source');
  const readerDate = document.getElementById('article-reader-date');
  const readerContent = document.getElementById('article-reader-content');
  const readerPaywallAlert = document.getElementById('article-reader-paywall-alert');
  const btnOriginal = document.getElementById('btn-article-reader-original');
  const imageContainer = document.getElementById('article-reader-image-container');
  const imageEl = document.getElementById('article-reader-image');
  const bylineContainer = document.getElementById('article-reader-byline-container');
  const bylineEl = document.getElementById('article-reader-byline');
  
  if (!modal) return;
  
  // Reset and set meta details
  readerTitle.textContent = title;
  readerSource.textContent = source;
  btnOriginal.href = link;
  
  if (imageContainer) imageContainer.style.display = 'none';
  if (bylineContainer) bylineContainer.style.display = 'none';
  
  // Format initial date/time published from the feed timestamp
  let initialDateString = '';
  try {
    const d = new Date(timestamp);
    initialDateString = d.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }) + ' at ' + d.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  } catch(e) {
    initialDateString = formatTimeAgo(new Date(timestamp));
  }
  readerDate.textContent = initialDateString;
  
  // Show loading
  readerContent.innerHTML = `
    <div style="display:flex; flex-direction:column; align-items:center; gap:0.5rem; padding:2rem 0; color:var(--text-muted);">
      <svg class="spinner" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="animation: spin 1s linear infinite;"><path d="M21 12a9 9 0 11-6.219-8.56"/></svg>
      <span style="font-size:0.75rem;">Fetching full article natively via proxy...</span>
    </div>
  `;
  
  readerPaywallAlert.style.display = 'none';
  modal.style.display = 'flex';
  
  let htmlText = '';
  let success = false;
  
  // Try proxies sequentially
  for (let i = 0; i < PROXY_PROVIDERS.length; i++) {
    const provider = PROXY_PROVIDERS[i];
    if (provider.name === 'rss2json') continue; // Only fetch raw HTML
    try {
      console.log(`[Reader] Fetching article via ${provider.name}: ${link}`);
      const resObj = await provider.fetch(link);
      if (resObj && resObj.content) {
        htmlText = resObj.content;
        success = true;
        break;
      }
    } catch (e) {
      console.warn(`[Reader] Proxy ${provider.name} failed:`, e);
    }
  }
  
  if (!success || !htmlText) {
    readerContent.innerHTML = `
      <div style="text-align:center; padding:2rem 0; color:var(--text-muted);">
        <p style="font-size:0.8rem; margin-bottom:1rem;">Could not fetch article content natively due to origin access restrictions or proxy limitations.</p>
        <p style="font-size:0.75rem;">Please read the article directly on the host website.</p>
      </div>
    `;
    return;
  }
  
  try {
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlText, "text/html");
    
    // 1. Extract byline / author
    const author = doc.querySelector('meta[name="author"]')?.getAttribute('content') ||
                   doc.querySelector('meta[property="og:article:author"]')?.getAttribute('content') ||
                   doc.querySelector('meta[name="twitter:creator"]')?.getAttribute('content') ||
                   doc.querySelector('.byline')?.textContent ||
                   doc.querySelector('.author')?.textContent ||
                   doc.querySelector('[itemprop="author"]')?.textContent ||
                   '';
    const bylineCleaned = author.trim().replace(/\s+/g, ' ');
    if (bylineCleaned && bylineContainer && bylineEl) {
      bylineEl.textContent = bylineCleaned;
      bylineContainer.style.display = 'block';
    }
    
    // 2. Extract publication date/time
    const pubTime = doc.querySelector('meta[property="article:published_time"]')?.getAttribute('content') ||
                    doc.querySelector('meta[property="og:article:published_time"]')?.getAttribute('content') ||
                    doc.querySelector('meta[name="publish-date"]')?.getAttribute('content') ||
                    doc.querySelector('meta[name="publication-date"]')?.getAttribute('content') ||
                    doc.querySelector('time')?.getAttribute('datetime') ||
                    doc.querySelector('time')?.textContent ||
                    '';
    if (pubTime) {
      try {
        const parsedDate = new Date(pubTime);
        if (!isNaN(parsedDate.getTime())) {
          readerDate.textContent = parsedDate.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          }) + ' at ' + parsedDate.toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
          });
        }
      } catch (e) {
        // keep initial Date
      }
    }
    
    // 3. Extract display/feature image
    const imgUrl = doc.querySelector('meta[property="og:image"]')?.getAttribute('content') ||
                   doc.querySelector('meta[name="twitter:image"]')?.getAttribute('content') ||
                   doc.querySelector('link[rel="image_src"]')?.getAttribute('href') ||
                   '';
    if (imgUrl && imageContainer && imageEl && (imgUrl.startsWith('http://') || imgUrl.startsWith('https://'))) {
      imageEl.src = imgUrl;
      imageContainer.style.display = 'block';
    }
    
    // 4. Check for paywall indicators
    let isPaywalled = false;
    const urlLower = link.toLowerCase();
    const htmlLower = htmlText.toLowerCase();
    
    if (
      urlLower.includes('/premium') || 
      urlLower.includes('/subscriber') || 
      urlLower.includes('/opinion/') || 
      urlLower.includes('/exclusive')
    ) {
      isPaywalled = true;
    }
    
    const paywallKeywords = [
      'paywall', 'exclusive to subscriber', 'subscriber-only', 'reserved for subscriber',
      'read the full story by subscribing', 'sign in to read the full story', 'premium content',
      'choose a plan to continue reading', 'subscription is required', 'this article is exclusive',
      'subscriber exclusive', 'limited access'
    ];
    
    if (paywallKeywords.some(kw => htmlLower.includes(kw))) {
      isPaywalled = true;
    }
    
    // 5. Extract paragraphs
    const articleContainer = doc.querySelector('article') || doc.querySelector('.article-body') || doc.querySelector('.story-content') || doc.body;
    let paragraphs = Array.from(articleContainer.querySelectorAll('p'));
    
    // Filter paragraphs: skip short ones, nav links, cookie prompts, etc.
    let textParagraphs = paragraphs
      .map(p => p.textContent.trim())
      .filter(txt => {
        if (txt.length < 30) return false;
        const boilerplates = [
          'cookie', 'all rights reserved', 'read more:', 'sign up for', 'subscriber agreement',
          'terms of service', 'privacy policy', 'click here to', 'follow us on', 'feedback'
        ];
        return !boilerplates.some(b => txt.toLowerCase().includes(b));
      });
      
    // If we extracted very few substantial paragraphs, or found typical paywall cuts:
    if (textParagraphs.length <= 2 && (htmlLower.includes('subscrib') || htmlLower.includes('sign in') || htmlLower.includes('register'))) {
      isPaywalled = true;
    }
    
    if (isPaywalled) {
      readerPaywallAlert.style.display = 'flex';
    }
    
    if (textParagraphs.length === 0) {
      const metaDesc = doc.querySelector('meta[property="og:description"]')?.getAttribute('content') ||
                       doc.querySelector('meta[name="description"]')?.getAttribute('content') ||
                       '';
      if (metaDesc) {
        textParagraphs = [metaDesc, "[No further readable content extracted natively. Please visit the original site.]"];
      } else {
        textParagraphs = ["No readable text paragraphs found in this article natively. Please click 'View Full Article' to read."];
      }
    }
    
    // Inject content
    readerContent.innerHTML = textParagraphs
      .map(txt => `<p style="margin-bottom:1rem; text-indent: 1rem; text-align: justify;">${escapeHtml(txt)}</p>`)
      .join('');
      
  } catch (err) {
    console.error('Error parsing natively:', err);
    readerContent.innerHTML = `<p style="color:var(--color-danger);">Error occurred while parsing article text content.</p>`;
  }
}

// ============================================================================
// Dec / Jan Content Planner & Post Type (Gallery / Promo / Live) Engine
// ============================================================================

function formatLocalDateStr(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getHolidayNameForDate(monthIndex, dayNum) {
  if (monthIndex === 11) {
    if (dayNum === 16) return 'Reconciliation Day';
    if (dayNum === 24) return 'Christmas Eve';
    if (dayNum === 25) return 'Christmas Day';
    if (dayNum === 26) return 'Day of Goodwill';
    if (dayNum === 31) return "New Year's Eve";
  } else if (monthIndex === 0) {
    if (dayNum === 1) return "New Year's Day";
  }
  return '';
}

function getDecJanWeeks(seasonYear) {
  const dec1 = new Date(seasonYear, 11, 1);
  const jan31 = new Date(seasonYear + 1, 0, 31);

  // Find Monday on or before Dec 1
  const dec1Dow = (dec1.getDay() + 6) % 7; // Mon=0 .. Sun=6
  const startMonday = new Date(seasonYear, 11, 1 - dec1Dow);

  // Find Sunday on or after Jan 31
  const jan31Dow = (jan31.getDay() + 6) % 7;
  const endSunday = new Date(seasonYear + 1, 0, 31 + (6 - jan31Dow));

  const monthShorts = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthFulls = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];
  const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const fullDayNames = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'];
  const todayStr = formatLocalDateStr(new Date());

  const weeks = [];
  let cursor = new Date(startMonday);
  let weekIndex = 0;

  while (cursor <= endSunday) {
    const days = [];
    let hasDec = false;
    let hasJan = false;
    let isCurrentWeek = false;

    for (let i = 0; i < 7; i++) {
      const d = new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate() + i);
      const y = d.getFullYear();
      const m = d.getMonth();
      const dayNum = d.getDate();
      const dateStr = formatLocalDateStr(d);
      const inSeason = (y === seasonYear && m === 11) || (y === seasonYear + 1 && m === 0);

      if (y === seasonYear && m === 11) hasDec = true;
      if (y === seasonYear + 1 && m === 0) hasJan = true;
      if (dateStr === todayStr) isCurrentWeek = true;

      days.push({
        date: d,
        dateStr,
        year: y,
        month: m,
        dayNum,
        dayName: dayNames[i],
        fullDayName: fullDayNames[i],
        monthShort: monthShorts[m],
        monthFull: monthFulls[m],
        inSeason,
        isToday: dateStr === todayStr,
        holidayName: getHolidayNameForDate(m, dayNum)
      });
    }

    const first = days[0];
    const last = days[6];
    let rangeLabel = '';
    let scheduleTitleRange = '';
    if (first.year !== last.year) {
      rangeLabel = `${first.dayNum} ${first.monthShort} ${first.year} – ${last.dayNum} ${last.monthShort} ${last.year}`;
      scheduleTitleRange = `${first.dayNum} ${first.monthFull} ${first.year} - ${last.dayNum} ${last.monthFull} ${last.year}`;
    } else if (first.month !== last.month) {
      rangeLabel = `${first.dayNum} ${first.monthShort} – ${last.dayNum} ${last.monthShort} ${last.year}`;
      scheduleTitleRange = `${first.dayNum} ${first.monthFull} - ${last.dayNum} ${last.monthFull} ${last.year}`;
    } else {
      rangeLabel = `${first.dayNum} – ${last.dayNum} ${first.monthShort} ${first.year}`;
      scheduleTitleRange = `${first.dayNum} - ${last.dayNum} ${first.monthFull} ${first.year}`;
    }

    // Group under January once the week starts in January (or has no Dec days)
    const sectionMonth = !hasDec ? 'jan' : 'dec';

    weeks.push({
      index: weekIndex,
      weekNum: weekIndex + 1,
      days,
      rangeLabel,
      scheduleTitleRange,
      hasDec,
      hasJan,
      isCrossover: hasDec && hasJan,
      sectionMonth,
      isCurrentWeek
    });

    cursor = new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate() + 7);
    weekIndex++;
  }

  return weeks;
}

function isDateInDecJanSeason(dateStr, seasonYear) {
  if (!dateStr || typeof dateStr !== 'string') return false;
  const start = `${seasonYear}-12-01`;
  const end = `${seasonYear + 1}-01-31`;
  return dateStr >= start && dateStr <= end;
}

function compareScheduledTimes(tA, tB) {
  const a = tA || '';
  const b = tB || '';
  if (a === 'ASAP' && b !== 'ASAP') return -1;
  if (b === 'ASAP' && a !== 'ASAP') return 1;
  return a.localeCompare(b);
}

function getHolidayPlannerPosts(seasonYear, platform = 'all', typeFilter = 'all') {
  return (appState.posts || [])
    .filter(p => {
      if (!p || !isDateInDecJanSeason(p.scheduledDate, seasonYear)) return false;
      if (platform !== 'all' && !(p.platforms || []).includes(platform)) return false;
      if (typeFilter === 'untyped') {
        if (p.postType && POST_TYPES_CONFIG[p.postType]) return false;
      } else if (typeFilter !== 'all') {
        if (p.postType !== typeFilter) return false;
      }
      return true;
    })
    .sort((a, b) => {
      const dateCmp = (a.scheduledDate || '').localeCompare(b.scheduledDate || '');
      if (dateCmp !== 0) return dateCmp;
      return compareScheduledTimes(a.scheduledTime, b.scheduledTime);
    });
}

function setPostType(postId, newType) {
  const post = appState.posts.find(p => p.id === postId);
  if (!post) return;
  const prevType = post.postType || '';
  const nextType = prevType === newType ? '' : newType;
  const nowIso = new Date().toISOString();
  post.postType = nextType;

  const affectedIds = [post.id];
  const postPlatforms = Array.isArray(post.platforms) ? [...post.platforms] : [];
  const ctaPlats = postPlatforms.filter(pl => Boolean(CARTE_BLANCHE_CTA_CONFIG[pl]));

  if (isAutoCtaEligiblePostType(nextType)) {
    if (post.scheduledDate && !hasAutoBroadcastCta(post.text)) {
      if (ctaPlats.length === 1) {
        post.text = applyAutoBroadcastCta(post.text, {
          platform: ctaPlats[0],
          dateStr: post.scheduledDate,
          postType: nextType,
          excludePostId: post.id
        });
      } else if (ctaPlats.length > 1) {
        // Split multi-platform post so each platform receives its tailored Carte Blanche sign-off
        const baseText = post.text;
        const [firstPlat, ...restPlats] = postPlatforms;
        post.platforms = [firstPlat];
        post.text = applyAutoBroadcastCta(baseText, {
          platform: firstPlat,
          dateStr: post.scheduledDate,
          postType: nextType,
          excludePostId: post.id
        });
        restPlats.forEach(plat => {
          const sibling = {
            ...post,
            id: `post-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            platforms: [plat],
            text: applyAutoBroadcastCta(baseText, {
              platform: plat,
              dateStr: post.scheduledDate,
              postType: nextType
            }),
            updatedAt: nowIso
          };
          appState.posts.push(sibling);
          affectedIds.push(sibling.id);
        });
      }
    }
  } else if (isAutoCtaEligiblePostType(prevType) && hasAutoBroadcastCta(post.text)) {
    post.text = stripAutoBroadcastCta(post.text);
  }

  post.updatedAt = nowIso;
  saveState(affectedIds);
  renderHolidayPlanner();
  renderCalendar();
  renderDrafts();
  showToast(nextType ? `Marked as ${nextType}` : 'Post type cleared');
}

function rescheduleHolidayPost(postId, targetDateStr, sourcePlatform = null, targetPlatform = null) {
  const post = appState.posts.find(p => p.id === postId);
  if (!post || !targetDateStr) return;

  const movingPlatform = targetPlatform && sourcePlatform && targetPlatform !== sourcePlatform;
  if (post.scheduledDate === targetDateStr && !movingPlatform) return;

  let nextPlatforms = [...(post.platforms || [])];
  if (movingPlatform) {
    nextPlatforms = nextPlatforms.filter(pl => pl !== sourcePlatform);
    if (!nextPlatforms.includes(targetPlatform)) nextPlatforms.push(targetPlatform);
  }

  // Check for platform/time slot collision on target date (skip for ASAP)
  if (post.scheduledTime && post.scheduledTime !== 'ASAP') {
    for (const plat of nextPlatforms) {
      const conflict = appState.posts.find(p =>
        p.id !== post.id &&
        p.scheduledDate === targetDateStr &&
        p.scheduledTime === post.scheduledTime &&
        (p.platforms || []).includes(plat)
      );
      if (conflict) {
        showToast(`Slot ${post.scheduledTime} on ${targetDateStr} (${plat.toUpperCase()}) is already used by "${conflict.title}".`);
        return;
      }
    }
  }

  const prevDate = post.scheduledDate;
  post.scheduledDate = targetDateStr;
  if (movingPlatform) {
    post.platforms = nextPlatforms;
  }

  if (isAutoCtaEligiblePostType(post.postType) && hasAutoBroadcastCta(post.text)) {
    const dayKindChanged = isSundayDateStr(prevDate) !== isSundayDateStr(targetDateStr);
    if (dayKindChanged || movingPlatform) {
      const ctaPlats = (post.platforms || []).filter(pl => Boolean(CARTE_BLANCHE_CTA_CONFIG[pl]));
      if (ctaPlats.length === 1) {
        post.text = applyAutoBroadcastCta(post.text, {
          platform: ctaPlats[0],
          dateStr: targetDateStr,
          postType: post.postType,
          excludePostId: post.id,
          forceReplace: true
        });
      } else if (ctaPlats.length === 0) {
        post.text = stripAutoBroadcastCta(post.text);
      }
    }
  }

  post.updatedAt = new Date().toISOString();
  saveState([post.id]);
  renderHolidayPlanner();
  renderCalendar();
  renderDrafts();
  showToast(
    movingPlatform
      ? `Moved "${post.title}" to ${targetDateStr} (${(PLATFORMS_CONFIG[targetPlatform]?.name || targetPlatform)})`
      : `Rescheduled "${post.title}" to ${targetDateStr}`
  );
}

function getPlatformShortCode(plat) {
  if (plat === 'twitter') return 'X';
  if (plat === 'bluesky') return 'BS';
  if (plat === 'instagram') return 'IG';
  if (plat === 'facebook') return 'FB';
  if (plat === 'tiktok') return 'TT';
  if (plat === 'youtube') return 'YT';
  return plat.toUpperCase();
}

function getPlatformHandleInfo(plat) {
  const map = {
    instagram: { name: 'Carte Blanche', handle: '@carteblanchetv', subtitle: 'Instagram Profile Grid · 3-Column Layout' },
    facebook: { name: 'Carte Blanche', handle: 'facebook.com/carteblanchetv', subtitle: 'Facebook Page Timeline' },
    twitter: { name: 'Carte Blanche', handle: '@carteblanchetv', subtitle: 'X (Twitter) Profile Timeline' },
    bluesky: { name: 'Carte Blanche', handle: '@carteblanche.bsky.social', subtitle: 'BlueSky Profile Feed' },
    tiktok: { name: 'Carte Blanche', handle: '@carteblanchetv', subtitle: 'TikTok Vertical Profile Grid' },
    youtube: { name: 'Carte Blanche', handle: '@CarteBlancheTV', subtitle: 'YouTube Channel Uploads & Live' },
    all: { name: 'Carte Blanche', handle: 'All Platforms', subtitle: 'Combined Multi-Platform Feed' }
  };
  return map[plat] || map.all;
}

function initHolidayPlannerEvents() {
  if (elements.hpSeasonPrev) {
    elements.hpSeasonPrev.addEventListener('click', () => {
      appState.hpSeasonYear = Number(appState.hpSeasonYear) - 1;
      localStorage.setItem('cb_hp_season_year', JSON.stringify(appState.hpSeasonYear));
      appState.hpSelectedWeekIdx = 0;
      renderHolidayPlanner();
    });
  }

  if (elements.hpSeasonNext) {
    elements.hpSeasonNext.addEventListener('click', () => {
      appState.hpSeasonYear = Number(appState.hpSeasonYear) + 1;
      localStorage.setItem('cb_hp_season_year', JSON.stringify(appState.hpSeasonYear));
      appState.hpSelectedWeekIdx = 0;
      renderHolidayPlanner();
    });
  }

  if (elements.hpViewTimeline) {
    elements.hpViewTimeline.addEventListener('click', () => {
      appState.hpViewMode = 'timeline';
      localStorage.setItem('cb_hp_view_mode', JSON.stringify('timeline'));
      renderHolidayPlanner();
    });
  }

  if (elements.hpViewPreview) {
    elements.hpViewPreview.addEventListener('click', () => {
      appState.hpViewMode = 'preview';
      localStorage.setItem('cb_hp_view_mode', JSON.stringify('preview'));
      renderHolidayPlanner();
    });
  }

  if (elements.hpBtnSchedulePost) {
    elements.hpBtnSchedulePost.addEventListener('click', () => {
      const weeks = getDecJanWeeks(Number(appState.hpSeasonYear));
      const activeWeek = weeks[appState.hpSelectedWeekIdx] || weeks[0];
      const firstInSeasonDay = (activeWeek && activeWeek.days.find(d => d.inSeason)) || { dateStr: `${appState.hpSeasonYear}-12-01` };
      const prefillType = ['Gallery', 'Promo', 'Live'].includes(appState.hpTypeFilter) ? appState.hpTypeFilter : '';
      openNewPostModalPrefilled({
        date: firstInSeasonDay.dateStr,
        platform: appState.hpPlatform,
        postType: prefillType,
        status: 'Scheduled'
      });
    });
  }

  if (elements.hpTypeFilterGroup) {
    elements.hpTypeFilterGroup.addEventListener('click', (e) => {
      const btn = e.target.closest('.hp-type-filter-btn');
      if (!btn) return;
      appState.hpTypeFilter = btn.dataset.typeFilter || 'all';
      renderHolidayPlanner();
    });
  }
}

function renderHolidayPlanner() {
  if (!elements.holidayPlannerWorkspace) return;
  const timelineScrollState = captureScheduleScrollState(elements.hpTimelineContainer);
  const previewScrollState = captureScheduleScrollState(elements.hpPreviewContainer);
  const hpTabsScrollLeft = elements.hpPlatformTabs ? elements.hpPlatformTabs.scrollLeft : 0;
  const hpStripScrollLeft = elements.hpWeekStrip ? elements.hpWeekStrip.scrollLeft : 0;

  const seasonYear = Number(appState.hpSeasonYear) || getDefaultHolidaySeasonYear();
  const weeks = getDecJanWeeks(seasonYear);
  if (appState.hpSelectedWeekIdx >= weeks.length || appState.hpSelectedWeekIdx < 0) {
    const currentIdx = weeks.findIndex(w => w.isCurrentWeek);
    appState.hpSelectedWeekIdx = currentIdx !== -1 ? currentIdx : 0;
  }

  // Season title
  if (elements.hpSeasonLabel) {
    elements.hpSeasonLabel.textContent = `Dec ${seasonYear} – Jan ${seasonYear + 1}`;
  }

  // View toggle active state
  if (elements.hpViewTimeline) elements.hpViewTimeline.classList.toggle('active', appState.hpViewMode === 'timeline');
  if (elements.hpViewPreview) elements.hpViewPreview.classList.toggle('active', appState.hpViewMode === 'preview');

  // Type filter active state
  if (elements.hpTypeFilterGroup) {
    elements.hpTypeFilterGroup.querySelectorAll('.hp-type-filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.typeFilter === appState.hpTypeFilter);
    });
  }

  // Render platform tabs with counts across Dec–Jan (All Platforms first for full weekly matrix)
  if (elements.hpPlatformTabs) {
    const allSeasonPosts = getHolidayPlannerPosts(seasonYear, 'all', 'all');
    const platformTabsHtml = [
      `<button class="hp-platform-tab ${appState.hpPlatform === 'all' ? 'active' : ''}" data-platform="all">
        <span>All Platforms</span>
        <span class="hp-plat-count">${allSeasonPosts.length}</span>
      </button>`,
      ...HP_PLATFORM_ORDER.map(plat => {
        const cfg = PLATFORMS_CONFIG[plat];
        const count = allSeasonPosts.filter(p => (p.platforms || []).includes(plat)).length;
        const activeCls = appState.hpPlatform === plat ? 'active' : '';
        return `
          <button class="hp-platform-tab ${activeCls}" data-platform="${plat}">
            ${cfg.icon}
            <span>${cfg.name}</span>
            <span class="hp-plat-count">${count}</span>
          </button>
        `;
      })
    ].join('');

    elements.hpPlatformTabs.innerHTML = platformTabsHtml;
    elements.hpPlatformTabs.scrollLeft = hpTabsScrollLeft;
    elements.hpPlatformTabs.querySelectorAll('.hp-platform-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        appState.hpPlatform = btn.dataset.platform;
        localStorage.setItem('cb_hp_platform_v2', JSON.stringify(appState.hpPlatform));
        renderHolidayPlanner();
      });
    });
  }

  // Posts for selected platform (before type filter, for summary stats)
  const platformSeasonPosts = getHolidayPlannerPosts(seasonYear, appState.hpPlatform, 'all');
  const galleryCount = platformSeasonPosts.filter(p => p.postType === 'Gallery').length;
  const promoCount = platformSeasonPosts.filter(p => p.postType === 'Promo').length;
  const liveCount = platformSeasonPosts.filter(p => p.postType === 'Live').length;

  if (elements.hpTypeSummary) {
    elements.hpTypeSummary.innerHTML = `
      <span class="hp-stat-chip">Total <strong>${platformSeasonPosts.length}</strong></span>
      <span class="hp-stat-chip chip-gallery">Gallery <strong>${galleryCount}</strong></span>
      <span class="hp-stat-chip chip-promo">Promo <strong>${promoCount}</strong></span>
      <span class="hp-stat-chip chip-live">Live <strong>${liveCount}</strong></span>
    `;
  }

  // Filtered posts for rendering
  const filteredPosts = getHolidayPlannerPosts(seasonYear, appState.hpPlatform, appState.hpTypeFilter);

  // Render Month & Week Navigation Strip
  if (elements.hpWeekStrip) {
    const monthBtns = appState.hpViewMode === 'timeline' ? `
      <button class="hp-month-btn ${appState.hpMonthFilter === 'all' ? 'active' : ''}" data-month="all">Dec + Jan</button>
      <button class="hp-month-btn ${appState.hpMonthFilter === 'dec' ? 'active' : ''}" data-month="dec">Dec ${seasonYear}</button>
      <button class="hp-month-btn ${appState.hpMonthFilter === 'jan' ? 'active' : ''}" data-month="jan">Jan ${seasonYear + 1}</button>
      <span class="hp-strip-divider"></span>
    ` : '';

    const weekPills = weeks.map(wk => {
      const wkDateSet = new Set(wk.days.filter(d => d.inSeason).map(d => d.dateStr));
      const wkCount = filteredPosts.filter(p => wkDateSet.has(p.scheduledDate)).length;
      const isActive = appState.hpViewMode === 'preview' && appState.hpSelectedWeekIdx === wk.index;
      return `
        <button class="hp-week-pill ${isActive ? 'active' : ''}" data-week-idx="${wk.index}" title="${wk.rangeLabel}">
          <span>W${wk.weekNum}</span>
          <span style="opacity:0.72; font-weight:500;">${wk.days[0].dayNum} ${wk.days[0].monthShort}</span>
          <span class="hp-wk-dot">${wkCount}</span>
        </button>
      `;
    }).join('');

    elements.hpWeekStrip.innerHTML = monthBtns + weekPills;
    elements.hpWeekStrip.scrollLeft = hpStripScrollLeft;

    elements.hpWeekStrip.querySelectorAll('.hp-month-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        appState.hpMonthFilter = btn.dataset.month;
        renderHolidayPlanner();
      });
    });

    elements.hpWeekStrip.querySelectorAll('.hp-week-pill').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.dataset.weekIdx, 10);
        appState.hpSelectedWeekIdx = idx;
        if (appState.hpViewMode === 'preview') {
          renderHolidayPlanner();
        } else {
          // If month filter hid this week, switch to all so it's visible and scroll smoothly
          const targetWeek = weeks[idx];
          if (appState.hpMonthFilter === 'dec' && !targetWeek.hasDec) appState.hpMonthFilter = 'all';
          if (appState.hpMonthFilter === 'jan' && !targetWeek.hasJan) appState.hpMonthFilter = 'all';
          renderHolidayPlanner();
          const el = document.getElementById(`hp-week-card-${idx}`);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  // Render active view mode
  if (appState.hpViewMode === 'timeline') {
    if (elements.hpTimelineContainer) elements.hpTimelineContainer.style.display = 'flex';
    if (elements.hpPreviewContainer) elements.hpPreviewContainer.style.display = 'none';
    renderHolidayPlannerTimeline(seasonYear, weeks, filteredPosts);
    restoreScheduleScrollState(elements.hpTimelineContainer, timelineScrollState);
  } else {
    if (elements.hpTimelineContainer) elements.hpTimelineContainer.style.display = 'none';
    if (elements.hpPreviewContainer) elements.hpPreviewContainer.style.display = 'flex';
    renderHolidayPlannerWeeklyPreview(seasonYear, weeks, filteredPosts);
    restoreScheduleScrollState(elements.hpPreviewContainer, previewScrollState);
  }
}

function renderHolidayPostCardHtml(post, showPlatformBadges) {
  const typeCls = post.postType && POST_TYPES_CONFIG[post.postType] ? POST_TYPES_CONFIG[post.postType].cssClass : '';
  const statusLower = (post.status || 'Draft').toLowerCase();
  const isPublished = post.status === 'Published';

  const platBadges = showPlatformBadges
    ? (post.platforms || []).map(pl => `<span class="calendar-post-badge ${pl}">${getPlatformShortCode(pl)}</span>`).join('')
    : '';

  return `
    <div class="hp-post-card ${typeCls}${isPublished ? ' is-published' : ''}" data-post-id="${post.id}" draggable="true"${isPublished ? ` title="${escapeHtml(post.title)} (Published)"` : ''}>
      <div class="hp-post-top">
        <span class="hp-post-time">
          <span class="hp-status-dot status-${statusLower}" title="${escapeHtml(post.status || 'Draft')}"></span>
          ${escapeHtml(post.scheduledTime || '--:--')}
        </span>
        <div class="hp-post-actions">
          <button type="button" class="calendar-post-action-btn hp-btn-copy" data-id="${post.id}" title="Copy text">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:11px;height:11px;"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          </button>
          <button type="button" class="calendar-post-action-btn hp-btn-publish ${isPublished ? 'published' : ''}" data-id="${post.id}" title="${isPublished ? 'Mark Scheduled' : 'Mark Published'}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="width:11px;height:11px;"><polyline points="20 6 9 17 4 12"/></svg>
          </button>
        </div>
      </div>
      <div class="hp-post-title" title="${escapeHtml(post.title)}">${escapeHtml(post.title)}</div>
      <div class="hp-post-snippet">${escapeHtml(post.text)}</div>
      <div class="hp-post-meta-row">
        ${renderPostTypeBadgeHtml(post.postType)}
        ${platBadges ? `<div class="hp-post-plat-badges">${platBadges}</div>` : ''}
      </div>
      <div class="hp-inline-type-bar" title="Mark post type">
        <button type="button" class="hp-inline-type-btn type-gallery ${post.postType === 'Gallery' ? 'active' : ''}" data-post-id="${post.id}" data-set-type="Gallery">Gallery</button>
        <button type="button" class="hp-inline-type-btn type-promo ${post.postType === 'Promo' ? 'active' : ''}" data-post-id="${post.id}" data-set-type="Promo">Promo</button>
        <button type="button" class="hp-inline-type-btn type-live ${post.postType === 'Live' ? 'active' : ''}" data-post-id="${post.id}" data-set-type="Live">Live</button>
      </div>
    </div>
  `;
}

function renderMatrixSlotHtml(post, platKey) {
  const statusLower = (post.status || 'Draft').toLowerCase();
  const isPublished = post.status === 'Published';
  const timeLabel = post.scheduledTime || 'ASAP';
  const detailText = post.assetNote ? `- ${post.assetNote}` : (post.text ? `- ${post.text}` : '');
  const typeCls = post.postType && POST_TYPES_CONFIG[post.postType] ? POST_TYPES_CONFIG[post.postType].cssClass : 'type-untyped';

  return `
    <div class="hp-matrix-slot ${typeCls}${isPublished ? ' is-published' : ''}" data-post-id="${post.id}" data-source-platform="${platKey}" draggable="true"${isPublished ? ` title="${escapeHtml(post.title)} (Published)"` : ''}>
      <div class="hp-slot-time-bar">
        <span class="hp-slot-time-left">
          <span class="hp-status-dot status-${statusLower}" title="${escapeHtml(post.status || 'Draft')}"></span>
          <span class="hp-slot-time-text">${escapeHtml(timeLabel)}</span>
          ${renderPostTypeBadgeHtml(post.postType)}
        </span>
        <span class="hp-slot-time-right">
          <button type="button" class="calendar-post-action-btn hp-btn-copy" data-id="${post.id}" title="Copy text" aria-label="Copy text">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:12px;height:12px;"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
          </button>
          <button type="button" class="calendar-post-action-btn hp-btn-publish ${isPublished ? 'published' : ''}" data-id="${post.id}" title="${isPublished ? 'Published — click to mark Scheduled' : 'Mark as Published'}" aria-label="${isPublished ? 'Mark Scheduled' : 'Mark Published'}">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" style="width:12px;height:12px;"><polyline points="20 6 9 17 4 12"/></svg>
          </button>
        </span>
      </div>
      <div class="hp-slot-title-row" title="${escapeHtml(post.title)}">${escapeHtml(post.title)}</div>
      ${detailText ? `<div class="hp-slot-detail-row" title="${escapeHtml(post.text || post.assetNote)}">${escapeHtml(detailText)}</div>` : ''}
      <div class="hp-slot-type-row" title="Mark post type">
        <button type="button" class="hp-inline-type-btn type-gallery ${post.postType === 'Gallery' ? 'active' : ''}" data-post-id="${post.id}" data-set-type="Gallery">Gallery</button>
        <button type="button" class="hp-inline-type-btn type-promo ${post.postType === 'Promo' ? 'active' : ''}" data-post-id="${post.id}" data-set-type="Promo">Promo</button>
        <button type="button" class="hp-inline-type-btn type-live ${post.postType === 'Live' ? 'active' : ''}" data-post-id="${post.id}" data-set-type="Live">Live</button>
      </div>
    </div>
  `;
}

function attachHolidayPostInteractions(container) {
  container.querySelectorAll('.hp-inline-type-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      setPostType(btn.dataset.postId, btn.dataset.setType);
    });
  });

  container.querySelectorAll('.hp-btn-copy').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const post = appState.posts.find(p => p.id === btn.dataset.id);
      if (post && post.text) {
        navigator.clipboard.writeText(post.text).then(() => showToast('Post copy copied to clipboard!'));
      }
    });
  });

  container.querySelectorAll('.hp-btn-publish').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const post = appState.posts.find(p => p.id === btn.dataset.id);
      if (post) {
        post.status = post.status === 'Published' ? 'Scheduled' : 'Published';
        post.updatedAt = new Date().toISOString();
        saveState([post.id]);
        renderHolidayPlanner();
        renderCalendar();
        renderDrafts();
        showToast(`Post marked as ${post.status.toLowerCase()}.`);
      }
    });
  });

  container.querySelectorAll('.hp-post-card, .hp-matrix-slot').forEach(card => {
    card.addEventListener('click', (e) => {
      e.stopPropagation();
      openEditPostModal(card.dataset.postId);
    });
    card.addEventListener('dragstart', (e) => {
      card.classList.add('dragging');
      e.dataTransfer.setData('text/hp-post-id', card.dataset.postId);
      if (card.dataset.sourcePlatform) {
        e.dataTransfer.setData('text/hp-source-platform', card.dataset.sourcePlatform);
      }
      e.dataTransfer.effectAllowed = 'move';
    });
    card.addEventListener('dragend', () => {
      card.classList.remove('dragging');
    });
  });
}

function renderHolidayPlannerTimeline(seasonYear, weeks, filteredPosts) {
  if (!elements.hpTimelineContainer) return;

  const visibleWeeks = weeks.filter(wk => {
    if (appState.hpMonthFilter === 'dec') return wk.hasDec;
    if (appState.hpMonthFilter === 'jan') return wk.hasJan;
    return true;
  });

  const columns = appState.hpPlatform === 'all' ? HP_PLATFORM_ORDER : [appState.hpPlatform];
  const isSinglePlatform = columns.length === 1;
  const decPosts = filteredPosts.filter(p => p.scheduledDate.startsWith(`${seasonYear}-12-`));
  const janPosts = filteredPosts.filter(p => p.scheduledDate.startsWith(`${seasonYear + 1}-01-`));
  const platLabel = appState.hpPlatform === 'all' ? 'All Platforms' : (PLATFORMS_CONFIG[appState.hpPlatform]?.name || appState.hpPlatform);

  const columnHeadersHtml = columns.map(plat => {
    const cfg = PLATFORMS_CONFIG[plat];
    const displayName = plat === 'twitter' ? 'TWITTER (X)' : cfg.name.toUpperCase();
    return `
      <th data-col-platform="${plat}">
        <div class="hp-matrix-th-inner">
          ${cfg.icon}
          <span>${displayName}</span>
        </div>
      </th>
    `;
  }).join('');

  let html = '';
  let renderedDecBanner = false;
  let renderedJanBanner = false;

  visibleWeeks.forEach(wk => {
    if (!renderedDecBanner && wk.sectionMonth === 'dec' && appState.hpMonthFilter !== 'jan') {
      renderedDecBanner = true;
      const dg = decPosts.filter(p => p.postType === 'Gallery').length;
      const dp = decPosts.filter(p => p.postType === 'Promo').length;
      const dl = decPosts.filter(p => p.postType === 'Live').length;
      html += `
        <div class="hp-month-banner month-dec">
          <h3>December ${seasonYear} · ${escapeHtml(platLabel)}</h3>
          <div class="hp-month-banner-meta">
            <span><strong>${decPosts.length}</strong> posts</span>
            ${renderPostTypeBadgeHtml('Gallery')} <span>${dg}</span>
            ${renderPostTypeBadgeHtml('Promo')} <span>${dp}</span>
            ${renderPostTypeBadgeHtml('Live')} <span>${dl}</span>
          </div>
        </div>
      `;
    }

    if (!renderedJanBanner && (wk.sectionMonth === 'jan' || appState.hpMonthFilter === 'jan')) {
      renderedJanBanner = true;
      const jg = janPosts.filter(p => p.postType === 'Gallery').length;
      const jp = janPosts.filter(p => p.postType === 'Promo').length;
      const jl = janPosts.filter(p => p.postType === 'Live').length;
      html += `
        <div class="hp-month-banner month-jan">
          <h3>January ${seasonYear + 1} · ${escapeHtml(platLabel)}</h3>
          <div class="hp-month-banner-meta">
            <span><strong>${janPosts.length}</strong> posts</span>
            ${renderPostTypeBadgeHtml('Gallery')} <span>${jg}</span>
            ${renderPostTypeBadgeHtml('Promo')} <span>${jp}</span>
            ${renderPostTypeBadgeHtml('Live')} <span>${jl}</span>
          </div>
        </div>
      `;
    }

    const wkDateSet = new Set(wk.days.filter(d => d.inSeason).map(d => d.dateStr));
    const wkPosts = filteredPosts.filter(p => wkDateSet.has(p.scheduledDate));
    const wg = wkPosts.filter(p => p.postType === 'Gallery').length;
    const wp = wkPosts.filter(p => p.postType === 'Promo').length;
    const wl = wkPosts.filter(p => p.postType === 'Live').length;

    const rowsHtml = wk.days.map(day => {
      const rowClasses = [
        'hp-matrix-row',
        !day.inSeason ? 'out-of-season' : '',
        day.isToday ? 'is-today' : ''
      ].filter(Boolean).join(' ');

      const cellsHtml = columns.map(plat => {
        const cellPosts = day.inSeason
          ? filteredPosts.filter(p => p.scheduledDate === day.dateStr && (p.platforms || []).includes(plat))
          : [];

        if (cellPosts.length === 0) {
          return `
            <td class="hp-matrix-cell is-empty"
                data-date="${day.dateStr}"
                data-platform="${plat}"
                data-in-season="${day.inSeason ? '1' : '0'}"
                ${day.inSeason ? `data-quick-date="${day.dateStr}" data-quick-platform="${plat}" title="Click to schedule ${PLATFORMS_CONFIG[plat]?.name || plat} post on ${day.dayNum} ${day.monthShort}"` : ''}>
              <div class="hp-empty-dash-wrap">
                <span class="hp-empty-dash">--</span>
                ${day.inSeason ? `<span class="hp-empty-add-label">+ Add</span>` : ''}
              </div>
            </td>
          `;
        }

        return `
          <td class="hp-matrix-cell has-posts"
              data-date="${day.dateStr}"
              data-platform="${plat}"
              data-in-season="${day.inSeason ? '1' : '0'}">
            <div class="hp-matrix-slots-stack">
              ${cellPosts.map(p => renderMatrixSlotHtml(p, plat)).join('')}
            </div>
            ${day.inSeason ? `
              <button type="button" class="hp-cell-add-more" data-quick-date="${day.dateStr}" data-quick-platform="${plat}">+ Add upload</button>
            ` : ''}
          </td>
        `;
      }).join('');

      return `
        <tr class="${rowClasses}">
          <td class="hp-matrix-day-cell">
            <div class="hp-matrix-day-name">${day.fullDayName}</div>
            <div class="hp-matrix-day-date">${day.dayNum} ${day.monthShort} ${day.year}</div>
            ${day.holidayName ? `<div class="hp-matrix-day-holiday">${escapeHtml(day.holidayName)}</div>` : ''}
          </td>
          ${cellsHtml}
        </tr>
      `;
    }).join('');

    html += `
      <article class="hp-week-card ${wk.isCurrentWeek ? 'is-current-week' : ''}" id="hp-week-card-${wk.index}">
        <div class="hp-matrix-top-banner">
          <div class="hp-matrix-headline">SOCIAL UPLOADS SCHEDULE [${wk.scheduleTitleRange}]</div>
          <div class="hp-week-header">
            <div class="hp-week-title-wrap">
              <span class="hp-week-num-tag">Week ${wk.weekNum}</span>
              ${wk.isCurrentWeek ? `<span class="hp-week-badge-now">Current Week</span>` : ''}
              ${wk.isCrossover ? `<span class="hp-stat-chip">Dec → Jan Crossover</span>` : ''}
            </div>
            <div class="hp-week-header-right">
              <div class="hp-week-counts">
                <span><strong>${wkPosts.length}</strong> scheduled</span>
                ${wg ? `${renderPostTypeBadgeHtml('Gallery')} <span>${wg}</span>` : ''}
                ${wp ? `${renderPostTypeBadgeHtml('Promo')} <span>${wp}</span>` : ''}
                ${wl ? `${renderPostTypeBadgeHtml('Live')} <span>${wl}</span>` : ''}
              </div>
              <button type="button" class="btn btn-outline btn-sm hp-btn-open-week-preview" data-week-idx="${wk.index}" style="padding:0.32rem 0.68rem; font-size:0.72rem;">
                See ${escapeHtml(platLabel)} Look →
              </button>
            </div>
          </div>
        </div>

        <div class="hp-matrix-scroll">
          <table class="hp-matrix-table ${isSinglePlatform ? 'is-single-platform' : ''}">
            <thead>
              <tr>
                <th class="hp-col-day">DAY</th>
                ${columnHeadersHtml}
              </tr>
            </thead>
            <tbody>
              ${rowsHtml}
            </tbody>
          </table>
        </div>
      </article>
    `;
  });

  elements.hpTimelineContainer.innerHTML = html;

  // Bind week preview jump buttons
  elements.hpTimelineContainer.querySelectorAll('.hp-btn-open-week-preview').forEach(btn => {
    btn.addEventListener('click', () => {
      appState.hpSelectedWeekIdx = parseInt(btn.dataset.weekIdx, 10);
      appState.hpViewMode = 'preview';
      localStorage.setItem('cb_hp_view_mode', JSON.stringify('preview'));
      renderHolidayPlanner();
    });
  });

  // Bind quick-add on empty cells & "+ Add upload" buttons
  elements.hpTimelineContainer.querySelectorAll('[data-quick-date]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const prefillType = ['Gallery', 'Promo', 'Live'].includes(appState.hpTypeFilter) ? appState.hpTypeFilter : '';
      openNewPostModalPrefilled({
        date: el.dataset.quickDate,
        platform: el.dataset.quickPlatform || appState.hpPlatform,
        postType: prefillType,
        status: 'Scheduled'
      });
    });
  });

  // Bind drag & drop onto Day x Platform matrix cells to reschedule/move posts
  elements.hpTimelineContainer.querySelectorAll('.hp-matrix-cell[data-in-season="1"]').forEach(cell => {
    cell.addEventListener('dragover', (e) => {
      e.preventDefault();
      e.dataTransfer.dropEffect = 'move';
      cell.classList.add('drag-over');
    });
    cell.addEventListener('dragleave', () => {
      cell.classList.remove('drag-over');
    });
    cell.addEventListener('drop', (e) => {
      e.preventDefault();
      cell.classList.remove('drag-over');
      const postId = e.dataTransfer.getData('text/hp-post-id');
      const sourcePlat = e.dataTransfer.getData('text/hp-source-platform') || null;
      if (postId) {
        rescheduleHolidayPost(postId, cell.dataset.date, sourcePlat, cell.dataset.platform || null);
      }
    });
  });

  attachHolidayPostInteractions(elements.hpTimelineContainer);
}

function renderHolidayPlannerWeeklyPreview(seasonYear, weeks, filteredPosts) {
  if (!elements.hpPreviewContainer) return;

  const week = weeks[appState.hpSelectedWeekIdx] || weeks[0];
  const wkDateSet = new Set(week.days.filter(d => d.inSeason).map(d => d.dateStr));
  const wkPosts = filteredPosts.filter(p => wkDateSet.has(p.scheduledDate));
  const plat = appState.hpPlatform;
  const platInfo = getPlatformHandleInfo(plat);
  const hasLiveThisWeek = wkPosts.some(p => p.postType === 'Live');

  const formatDayShort = (dateStr) => {
    const match = week.days.find(d => d.dateStr === dateStr);
    return match ? `${match.dayName} ${match.dayNum} ${match.monthShort}` : dateStr;
  };

  let visualFeedHtml = '';
  if (wkPosts.length === 0) {
    visualFeedHtml = `
      <div class="hp-preview-empty">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="opacity:0.65;"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
        <h4 style="margin:0; font-family:'Outfit', sans-serif; color:var(--text-primary);">No posts scheduled for ${escapeHtml(platInfo.name)} (${plat === 'all' ? 'All Platforms' : PLATFORMS_CONFIG[plat]?.name}) in Week ${week.weekNum}</h4>
        <p>Use the day buttons on the right or click below to schedule Gallery, Promo, or Live posts and preview how this platform will look.</p>
        <button type="button" class="btn btn-primary btn-sm" id="hp-preview-empty-add">+ Schedule for Week ${week.weekNum}</button>
      </div>
    `;
  } else if (plat === 'instagram') {
    visualFeedHtml = `
      <div class="hp-ig-grid">
        ${wkPosts.map(p => {
          const typeCls = p.postType && POST_TYPES_CONFIG[p.postType] ? POST_TYPES_CONFIG[p.postType].cssClass : '';
          const typeGlyph = p.postType === 'Gallery' ? '❐ Carousel' : (p.postType === 'Promo' ? '★ Promo' : (p.postType === 'Live' ? '● LIVE' : 'Post'));
          return `
            <div class="hp-ig-tile ${typeCls} hp-preview-clickable" data-post-id="${p.id}">
              <div class="hp-tile-top">
                <span class="hp-tile-date">${formatDayShort(p.scheduledDate)} · ${escapeHtml(p.scheduledTime || '')}</span>
                ${renderPostTypeBadgeHtml(p.postType) || `<span class="hp-tile-date">${typeGlyph}</span>`}
              </div>
              <div style="display:flex; flex-direction:column; gap:0.25rem;">
                <div class="hp-tile-caption">${escapeHtml(p.title)}</div>
                <div class="hp-tile-sub">${escapeHtml(p.text)}</div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  } else if (plat === 'tiktok') {
    visualFeedHtml = `
      <div class="hp-tt-grid">
        ${wkPosts.map(p => {
          const typeCls = p.postType && POST_TYPES_CONFIG[p.postType] ? POST_TYPES_CONFIG[p.postType].cssClass : '';
          return `
            <div class="hp-tt-tile ${typeCls} hp-preview-clickable" data-post-id="${p.id}">
              <div class="hp-tile-top">
                <span class="hp-tile-date">${formatDayShort(p.scheduledDate)}</span>
                ${renderPostTypeBadgeHtml(p.postType)}
              </div>
              <div style="display:flex; flex-direction:column; gap:0.3rem;">
                <span style="font-size:0.65rem; font-weight:700; color:var(--color-tiktok);">${escapeHtml(p.scheduledTime || '')}</span>
                <div class="hp-tile-caption">${escapeHtml(p.title)}</div>
                <div class="hp-tile-sub">${escapeHtml(p.text)}</div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  } else if (plat === 'youtube') {
    visualFeedHtml = `
      <div class="hp-yt-grid">
        ${wkPosts.map(p => {
          const typeCls = p.postType && POST_TYPES_CONFIG[p.postType] ? POST_TYPES_CONFIG[p.postType].cssClass : '';
          return `
            <div class="hp-yt-card hp-preview-clickable" data-post-id="${p.id}">
              <div class="hp-yt-thumb ${typeCls}">
                <div class="hp-tile-top">
                  <span class="hp-tile-date">${formatDayShort(p.scheduledDate)} · ${escapeHtml(p.scheduledTime || '')}</span>
                  ${renderPostTypeBadgeHtml(p.postType)}
                </div>
                <div style="font-family:'Outfit',sans-serif; font-weight:800; font-size:0.9rem; color:#fff; text-shadow:0 2px 8px rgba(0,0,0,0.6);">
                  ${escapeHtml(p.title)}
                </div>
              </div>
              <div class="hp-yt-body">
                <div class="hp-post-snippet">${escapeHtml(p.text)}</div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  } else {
    // X (Twitter), BlueSky, Facebook, All Platforms — Feed Stream Mockup
    visualFeedHtml = `
      <div class="hp-feed-stream">
        ${wkPosts.map(p => {
          const typeCfg = p.postType && POST_TYPES_CONFIG[p.postType] ? POST_TYPES_CONFIG[p.postType] : null;
          const platBadges = (p.platforms || []).map(pl => `<span class="calendar-post-badge ${pl}">${getPlatformShortCode(pl)}</span>`).join('');
          const mediaCard = typeCfg ? `
            <div class="hp-feed-media-banner ${typeCfg.cssClass}">
              <span>${typeCfg.label} Asset · ${typeCfg.desc}</span>
              ${renderPostTypeBadgeHtml(p.postType)}
            </div>
          ` : '';
          return `
            <div class="hp-feed-post hp-preview-clickable" data-post-id="${p.id}">
              <div class="hp-feed-post-head">
                <div class="hp-feed-author">
                  <span class="hp-feed-mini-avatar">CB</span>
                  <div>
                    <strong style="color:var(--text-primary);">${escapeHtml(platInfo.name)}</strong>
                    <span style="color:var(--text-muted); margin-left:0.3rem; font-size:0.74rem;">${escapeHtml(platInfo.handle)}</span>
                  </div>
                </div>
                <div style="display:flex; align-items:center; gap:0.4rem; flex-wrap:wrap;">
                  <span style="font-size:0.72rem; font-weight:700; color:var(--primary);">${formatDayShort(p.scheduledDate)} · ${escapeHtml(p.scheduledTime || '')}</span>
                  ${plat === 'all' ? platBadges : ''}
                </div>
              </div>
              <div style="font-size:0.8rem; font-weight:700; color:var(--text-primary);">${escapeHtml(p.title)}</div>
              <div class="hp-feed-copy">${formatHashtagsAndLinks(escapeHtml(p.text))}</div>
              ${mediaCard}
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  // Right sidebar: day-by-day controls for this week
  const sidebarDaysHtml = week.days.map(day => {
    const dayPosts = day.inSeason ? wkPosts.filter(p => p.scheduledDate === day.dateStr) : [];
    return `
      <div class="hp-sidebar-day-row" style="${day.inSeason ? '' : 'opacity:0.42;'}">
        <div class="hp-sidebar-day-head">
          <span>
            ${day.dayName} ${day.dayNum} ${day.monthShort}
            ${day.holidayName ? `<span class="hp-holiday-tag" style="margin-left:0.35rem;">· ${escapeHtml(day.holidayName)}</span>` : ''}
          </span>
          ${day.inSeason ? `
            <button type="button" class="hp-day-add-btn" data-quick-date="${day.dateStr}" title="Schedule post on ${day.dayNum} ${day.monthShort}">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
            </button>
          ` : ''}
        </div>
        ${dayPosts.length > 0
          ? dayPosts.map(p => renderHolidayPostCardHtml(p, plat === 'all')).join('')
          : `<span style="font-size:0.7rem; color:var(--text-muted);">${day.inSeason ? 'No posts scheduled' : 'Outside Dec–Jan'}</span>`
        }
      </div>
    `;
  }).join('');

  elements.hpPreviewContainer.innerHTML = `
    <div class="grid-panel hp-preview-nav-bar">
      <div class="hp-preview-week-controls">
        <button type="button" class="btn btn-outline btn-sm" id="hp-prev-week-btn" ${week.index === 0 ? 'disabled style="opacity:0.45; cursor:not-allowed;"' : ''}>← Prev Week</button>
        <div class="hp-preview-week-title">Week ${week.weekNum} · ${week.rangeLabel}</div>
        <button type="button" class="btn btn-outline btn-sm" id="hp-next-week-btn" ${week.index === weeks.length - 1 ? 'disabled style="opacity:0.45; cursor:not-allowed;"' : ''}>Next Week →</button>
      </div>
      <div style="display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap;">
        <span class="hp-stat-chip">Week Posts <strong>${wkPosts.length}</strong></span>
        <span class="hp-stat-chip chip-gallery">Gallery <strong>${wkPosts.filter(p => p.postType === 'Gallery').length}</strong></span>
        <span class="hp-stat-chip chip-promo">Promo <strong>${wkPosts.filter(p => p.postType === 'Promo').length}</strong></span>
        <span class="hp-stat-chip chip-live">Live <strong>${wkPosts.filter(p => p.postType === 'Live').length}</strong></span>
        <button type="button" class="btn btn-outline btn-sm" id="hp-back-to-timeline">All Dec–Jan Weeks</button>
      </div>
    </div>

    <div class="hp-preview-layout">
      <div class="grid-panel hp-platform-mockup-panel">
        <div class="hp-mockup-chrome">
          <div class="hp-mockup-profile">
            <div class="hp-mockup-avatar ${hasLiveThisWeek ? 'has-live' : ''}">CB</div>
            <div class="hp-mockup-handle-wrap">
              <div class="hp-mockup-name">
                ${escapeHtml(platInfo.name)}
                ${hasLiveThisWeek ? renderPostTypeBadgeHtml('Live') : ''}
              </div>
              <div class="hp-mockup-handle">${escapeHtml(platInfo.handle)} · ${escapeHtml(platInfo.subtitle)}</div>
            </div>
          </div>
          <span class="hp-week-num-tag">Week ${week.weekNum} Preview</span>
        </div>
        ${visualFeedHtml}
      </div>

      <aside class="grid-panel hp-week-sidebar">
        <div style="display:flex; justify-content:space-between; align-items:center;">
          <h3 style="margin:0; font-family:'Outfit', sans-serif; font-size:0.95rem;">Week ${week.weekNum} Schedule</h3>
          <span style="font-size:0.72rem; color:var(--text-muted);">Click Gallery / Promo / Live to tag</span>
        </div>
        <div class="hp-sidebar-day-list">
          ${sidebarDaysHtml}
        </div>
      </aside>
    </div>
  `;

  // Bind preview navigation buttons
  const prevBtn = document.getElementById('hp-prev-week-btn');
  const nextBtn = document.getElementById('hp-next-week-btn');
  const backBtn = document.getElementById('hp-back-to-timeline');
  const emptyAddBtn = document.getElementById('hp-preview-empty-add');

  if (prevBtn && week.index > 0) {
    prevBtn.addEventListener('click', () => {
      appState.hpSelectedWeekIdx = week.index - 1;
      renderHolidayPlanner();
    });
  }
  if (nextBtn && week.index < weeks.length - 1) {
    nextBtn.addEventListener('click', () => {
      appState.hpSelectedWeekIdx = week.index + 1;
      renderHolidayPlanner();
    });
  }
  if (backBtn) {
    backBtn.addEventListener('click', () => {
      appState.hpViewMode = 'timeline';
      localStorage.setItem('cb_hp_view_mode', JSON.stringify('timeline'));
      renderHolidayPlanner();
    });
  }
  if (emptyAddBtn) {
    emptyAddBtn.addEventListener('click', () => {
      const firstDay = week.days.find(d => d.inSeason) || week.days[0];
      const prefillType = ['Gallery', 'Promo', 'Live'].includes(appState.hpTypeFilter) ? appState.hpTypeFilter : '';
      openNewPostModalPrefilled({
        date: firstDay.dateStr,
        platform: appState.hpPlatform,
        postType: prefillType,
        status: 'Scheduled'
      });
    });
  }

  elements.hpPreviewContainer.querySelectorAll('.hp-preview-clickable').forEach(el => {
    el.addEventListener('click', () => openEditPostModal(el.dataset.postId));
  });

  elements.hpPreviewContainer.querySelectorAll('[data-quick-date]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      const prefillType = ['Gallery', 'Promo', 'Live'].includes(appState.hpTypeFilter) ? appState.hpTypeFilter : '';
      openNewPostModalPrefilled({
        date: el.dataset.quickDate,
        platform: appState.hpPlatform,
        postType: prefillType,
        status: 'Scheduled'
      });
    });
  });

  attachHolidayPostInteractions(elements.hpPreviewContainer);
}

// Run app
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
