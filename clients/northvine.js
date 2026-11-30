/* ------------------------------------------------------------------
   Paramam Client OS — client data
   Northvine · demo data. All figures are illustrative.
   To add a client: copy this file, change the values, save as
   clients/<slug>.js and add it to the switcher in app.js.
------------------------------------------------------------------ */

window.PARAMAM_CLIENTS = window.PARAMAM_CLIENTS || {};

window.PARAMAM_CLIENTS.northvine = {
  slug: "northvine",
  name: "Northvine",
  domain: "northvine.io",
  initials: "N",
  founder: "Priya Raman",
  founderRole: "Founder & CEO",
  operator: "Daniel Reyes",
  operatorRole: "your operator",
  since: "Mar 2026",
  accent: "#075BEB",
  currency: "$",
  headline: "Northvine, in the market.",
  updated: "7 minutes ago",

  metrics: [
    { label: "Qualified pipeline", value: "1.84", unit: "M", delta: "+18.4%", dir: "up", note: "vs $1.56M prior",
      spark: [30,34,31,40,38,46,52,49,58,64,71,84] },
    { label: "Blended CAC", value: "412", prefix: "$", delta: "−9.2%", dir: "up", note: "target $450",
      spark: [52,50,51,47,48,45,44,45,42,41,40,38], ink: true },
    { label: "Demo requests", value: "186", delta: "+12.7%", dir: "up", note: "28 from AI search",
      spark: [9,11,10,13,12,15,14,16,17,16,19,22] },
    { label: "Share of voice", value: "14.8", unit: "%", delta: "+2.1pt", dir: "up", note: "vs 6 rivals",
      spark: [10,10.4,10.9,11.2,11.8,12.1,12.6,12.9,13.4,13.9,14.2,14.8] },
    { label: "AI citations", value: "62", delta: "+9", dir: "up", note: "4 answer engines",
      spark: [18,21,20,26,29,33,31,38,44,49,55,62] }
  ],

  pipeline: {
    series: [0.62,0.71,0.68,0.83,0.79,0.94,1.08,1.21,1.16,1.34,1.52,1.84],
    prev:   [0.51,0.58,0.61,0.64,0.72,0.75,0.81,0.88,0.94,1.02,1.11,1.56],
    labels: ["Sep 8","Sep 22","Oct 6","Oct 20","Nov 3","Nov 17","Dec 1"],
    total: "$1.84M", delta: "+18.4%", caption: "pipeline created · last 30 days",
    mix: [["Google Ads",34,"#075BEB"],["LinkedIn",27,"#7FA8F5"],["Organic",22,"#111111"],
          ["AI search",9,"#C9BCA4"],["Community",8,"#DDD9CD"]]
  },

  campaigns: [
    { name: "Q4 compliance readiness", channel: "google", channelLabel: "Google Ads", type: "Search",
      spend: 18420, pipeline: 612000, cpl: 96, demos: 138, status: "Live", delta: "+12.4%" },
    { name: "SOC 2 for fintechs", channel: "linkedin", channelLabel: "LinkedIn", type: "ABM",
      spend: 9840, pipeline: 388000, cpl: 142, demos: 38, status: "Live", delta: "+6.1%" },
    { name: "Audit season content engine", channel: "seo", channelLabel: "SEO", type: "Organic",
      spend: 3200, pipeline: 274000, cpl: null, demos: null, status: "Live", delta: "+22.8%" },
    { name: "AI answer engine visibility", channel: "geo", channelLabel: "GEO", type: "GEO",
      spend: 2400, pipeline: 148000, cpl: null, demos: null, status: "Live", delta: "+31.0%" },
    { name: "Retargeting · pricing viewers", channel: "meta", channelLabel: "Meta Ads", type: "Retargeting",
      spend: 6410, pipeline: 268000, cpl: 310, demos: 6, status: "Watch", delta: "−18.6%" },
    { name: "Cold prospecting · fintech", channel: "meta", channelLabel: "Meta Ads", type: "Broad",
      spend: 8490, pipeline: 96000, cpl: 412, demos: 4, status: "Watch", delta: "−12.0%" },
    { name: "r/sysadmin vendor thread", channel: "reddit", channelLabel: "Reddit", type: "Community",
      spend: 0, pipeline: 96000, cpl: null, demos: null, status: "Testing", delta: "new" },
    { name: "Brand defence", channel: "google", channelLabel: "Google Ads", type: "Search",
      spend: 1180, pipeline: 42000, cpl: null, demos: null, status: "Live", delta: "+2.1%" }
  ],

  agents: [
    { icon: "search", name: "SEO Agent", desc: "Finds keyword gaps, drafts pages and ships schema.", status: "Running", today: "18 tasks",
      reads: "GSC · GA4 · crawl", writes: "Drafts · schema", execute: "Internal only", approval: "Publishing" },
    { icon: "sparkles", name: "GEO Agent", desc: "Gets Northvine cited in ChatGPT, Perplexity and AI Overviews.", status: "Running", today: "9 tasks",
      reads: "Answer engines", writes: "Citations log", execute: "Nothing", approval: "Everything" },
    { icon: "pen-tool", name: "Writer Agent", desc: "Drafts every long-form piece in the approved voice.", status: "Running", today: "6 drafts",
      reads: "Strategy · voice", writes: "Drafts", execute: "Nothing", approval: "Publishing" },
    { brand: "linkedin", name: "LinkedIn Agent", desc: "Writes ABM sequences and queues posts for the 240 named accounts.", status: "Running", today: "4 posts",
      reads: "Account list", writes: "Drafts · queue", execute: "Nothing", approval: "Posting" },
    { brand: "x", name: "X Agent", desc: "Drafts threads and reply candidates; a human posts.", status: "Running", today: "9 drafts",
      reads: "Trends · mentions", writes: "Drafts", execute: "Nothing", approval: "Posting" },
    { brand: "reddit", name: "Reddit Agent", desc: "Reads threads, drafts disclosed replies, never posts.", status: "Waiting", today: "2 drafts",
      reads: "Subreddits", writes: "Drafts", execute: "Nothing", approval: "Posting" },
    { brand: "googleads", name: "Google Ads Agent", desc: "Manages bids, negatives and budget within the approved ceiling.", status: "Running", today: "31 changes",
      reads: "Ads · search terms", writes: "Live account", execute: "Within ceiling", approval: "Above ceiling" },
    { brand: "meta", name: "Meta Ads Agent", desc: "Rotates creative and watches frequency.", status: "Idle", today: "0 today",
      reads: "Ads manager", writes: "Live account", execute: "Within ceiling", approval: "Above ceiling" },
    { icon: "file-text", name: "Content Agent", desc: "Turns one source asset into a week of posts.", status: "Running", today: "5 assets",
      reads: "Library", writes: "Drafts", execute: "Nothing", approval: "Publishing" },
    { icon: "circle-dollar-sign", name: "Revenue Agent", desc: "Keeps attribution per deal and flags stalled opportunities.", status: "Idle", today: "2 flags",
      reads: "CRM · billing", writes: "Flags", execute: "Nothing", approval: "Nothing" }
  ],

  activity: [
    { icon: "pen-tool", text: "Writer drafted “Audit season: the 6 controls auditors sample”", meta: "14m" },
    { icon: "sparkles", text: "GEO got Northvine cited in 3 new AI answers", meta: "1h" },
    { brand: "linkedin", text: "Queued 4 posts for the 240-account ABR list", meta: "2h" },
    { brand: "googleads", text: "Paused 3 keywords above the $180 CPA ceiling", meta: "3h" },
    { brand: "reddit", text: "Flagged r/sysadmin thread for a vendor reply", meta: "5h" }
  ],

  recommendations: [
    { title: "Shift $6,000 from Meta retargeting to Q4 compliance readiness",
      why: "CPL is 2.3× better there and the campaign is capped at 68% of eligible search volume.", level: "High" },
    { title: "Publish the SOC 2 vs ISO 27001 comparison",
      why: "3 drafts sit in the content studio. No page targets the query — two competitors own it.", level: "High" },
    { title: "Refresh pricing schema on /plans",
      why: "Answer engines keep quoting the old per-seat price. Corrected markup is ready to ship.", level: "Medium" }
  ],

  intel: {
    series: [11.2,11.6,12.1,11.9,12.6,13.0,12.8,13.4,13.9,14.1,14.4,14.8],
    rival: [22.4,22.8,23.1,23.5,23.2,23.8,24.0,24.4,24.1,24.6,24.9,25.2],
    labels: ["W1","W2","W3","W4","W5","W6","W7","W8","W9","W10","W11","W12"],
    competitors: [
      ["Vanta",25.2,"+0.6","412","Moved to flat $9,500 pricing","risk"],
      ["Drata",21.4,"+1.1","386","Hiring 3 enterprise AEs, EMEA","risk"],
      ["Sprinto",16.8,"−0.4","274","Started bidding on your brand","watch"],
      ["Northvine",14.8,"+2.1","241","This account","good"],
      ["Thoropass",12.6,"−0.9","188","Lost 2 review-site placements","good"],
      ["Secureframe",9.2,"−2.5","96","Paused paid search in EU","good"]
    ],
    signals: [
      ["Vanta","Published a flat $9,500 SOC 2 package — removes the per-seat objection","2h","risk"],
      ["Drata","Three enterprise AE roles opened in EMEA; no equivalent Northvine coverage","1d","risk"],
      ["Sprinto","Bidding on “northvine alternative” — 4 ads live, $2.10 CPC","2d","watch"],
      ["Thoropass","Cited in 4 AI answers for “SOC 2 automation” — was 0 in October","3d","watch"],
      ["Secureframe","Pulled paid search in EU; organic only since 21 Nov","5d","good"]
    ]
  },

  channels: {
    google: {
      name: "Google Ads", crumb: "Google Ads", eyebrow: "05 — Paid search",
      title: "Search is carrying the quarter.",
      sub: "Non-brand search, competitor terms and brand defence. Every change is logged with the reasoning and what it saved.",
      metrics: [
        { label: "Spend", prefix: "$", value: "18,420", delta: "+4.2%", dir: "up", note: "of $17,000 plan", spark: [12,13,14,13,15,16,15,17,16,18,17,18], ink: true },
        { label: "Demos", value: "138", delta: "+18.4%", dir: "up", note: "38% of all demos", spark: [9,11,10,12,11,14,13,15,14,16,17,18] },
        { label: "Cost per demo", prefix: "$", value: "96", delta: "−11.2%", dir: "up", note: "target $110", spark: [128,124,120,118,115,112,110,108,104,101,99,96] },
        { label: "Conv. value", prefix: "$", value: "612K", delta: "+22.4%", dir: "up", note: "4.2× return", spark: [380,410,400,450,470,500,490,530,560,580,600,612] },
        { label: "Quality score", value: "8.1", unit: "/10", delta: "+0.4", dir: "up", note: "across 214 keywords", spark: [7.2,7.3,7.4,7.5,7.6,7.6,7.8,7.9,8.0,8.0,8.1,8.1] }
      ],
      series: [9,11,10,12,11,14,13,15,14,16,17,18],
      prev: [8,9,9,10,11,11,12,12,13,13,14,14],
      chartTitle: "Demos from search", chartBig: "138 demos", chartDelta: "+18.4%",
      chartCaption: "weekly demos, 12 weeks", chartLegend: ["This period","Prior period"],
      rows: {
        title: "Campaign breakdown", eyebrow: "Campaign breakdown",
        head: ["Campaign","Match type","Spend","Clicks","Demos","CPL","Status"],
        body: [
          ["Q4 compliance readiness","Exact","$9,180","8.4K","86","$96","Live"],
          ["SOC 2 intent","Phrase","$4,240","3.1K","38","$112","Live"],
          ["Competitor terms","Broad","$2,180","6.9K","9","$242","Watch"],
          ["Audit checklist download","Asset","$1,640","1.2K","5","$328","Testing"],
          ["SOC 2 for seed startups","Phrase","$960","2.4K","6","$160","Live"],
          ["ISO 27001 intent","Phrase","$740","1.8K","4","$185","Watch"],
          ["Brand defence","Exact","$1,180","14.2K","—","—","Live"]
        ],
        foot: "Search impression share 61% on the core set · lost to budget 12%, lost to rank 27% · top-of-page rate 84%"
      },
      side: [
        ["Paused 3 keywords above the $180 CPA ceiling","Mon 09:14 · saved $1,240/mo"],
        ["Added 14 negative keywords from search terms report","Sun 18:02 · cut 9% junk clicks"],
        ["Moved 12% of budget to exact-match compliance terms","Fri 11:20 · CPL −$14"],
        ["Rewrote 2 RSA headlines against the Vanta pricing claim","Thu 16:40 · CTR 4.1% → 5.6%"]
      ],
      second: {
        title: "Search terms · opportunity", head: ["Search term","Demos","CPL","Action"],
        body: [
          ["soc 2 audit preparation checklist","18","$61","Added"],
          ["iso 27001 vs soc 2 difference","14","$72","Added"],
          ["vanta alternative pricing","3","$242","Watch"],
          ["compliance automation for fintech","11","$84","Added"],
          ["soc 2 cost calculator free","0","—","New"]
        ]
      }
    },

    meta: {
      name: "Meta Ads", crumb: "Meta Ads", eyebrow: "06 — Paid social",
      title: "Retargeting works, cold is thin.",
      sub: "Meta is your late-stage channel. It is also where cost per demo is deteriorating — and the fix is a frequency cap, not more budget.",
      metrics: [
        { label: "Spend", prefix: "$", value: "14,900", delta: "+3.1%", dir: "up", note: "plan $16,000", spark: [11,12,12,13,13,14,14,15,14,15,15,15], ink: true },
        { label: "Demos", value: "48", delta: "−18.6%", dir: "down", note: "23% of all demos", spark: [7,7,6,6,5,5,5,4,4,4,4,4] },
        { label: "Cost per demo", prefix: "$", value: "310", delta: "+34.2%", dir: "down", note: "target $210", spark: [231,238,244,252,261,268,274,282,291,298,304,310], risk: true },
        { label: "Frequency", value: "14.2", unit: "×", delta: "+5.4", dir: "down", note: "ceiling is 8×", spark: [9.1,9.8,10.4,11.0,11.4,11.9,12.3,12.8,13.1,13.5,13.9,14.2], risk: true },
        { label: "Return", value: "1.9", unit: "×", delta: "−0.4", dir: "down", note: "cold 1.4× · retarget 3.1×", spark: [2.4,2.3,2.3,2.2,2.2,2.1,2.1,2.0,2.0,1.9,1.9,1.9], risk: true }
      ],
      series: [231,238,244,252,261,268,274,282,291,298,304,310],
      prev: [210,210,210,210,210,210,210,210,210,210,210,210],
      chartTitle: "Cost per demo · rising", chartBig: "$310", chartDelta: "+34.2%", chartRisk: true,
      chartCaption: "12 weeks — the audience is saturated", chartLegend: ["Cost per demo","Ceiling"],
      rows: {
        eyebrow: "Ad sets", title: "Ad sets",
        head: ["Ad set","Audience","Spend","Frequency","Demos","CPL"],
        body: [
          ["Retargeting · pricing viewers","14-day","$6,410","14.2×","6","$310"],
          ["Cold · compliance titles","LAL 1%","$5,240","3.1×","3","$412"],
          ["Cold · fintech interest stack","Broad","$2,180","2.4×","1","$680"],
          ["Lookalike · closed won","LAL 2%","$1,070","1.2×","0","—"],
          ["Retargeting · demo no-show","7-day","$0","9.1×","0","—"],
          ["Cold · competitor interest","Broad","$0","—","0","—"]
        ],
        foot: "Retargeting is still the best return in the account at 3.1× — the problem is exposure, not audience quality."
      },
      side: [
        ["Rotated 2 of 4 creatives out of the retargeting set","Sun 10:05 · CTR +0.3pt"],
        ["Narrowed cold audience to compliance titles only","Fri 14:30 · CPL −$22"],
        ["Frequency cap request raised — waiting on you","Thu 09:12 · needs approval"]
      ],
      second: null
    },

    linkedin: {
      name: "LinkedIn", crumb: "LinkedIn", eyebrow: "07 — ABM & organic",
      title: "Named accounts, not audiences.",
      sub: "240 named accounts, three tiers, one thought-leader track. Engagement is the leading indicator — MQLs follow it by about nine days.",
      metrics: [
        { label: "Spend", prefix: "$", value: "9,840", delta: "+1.2%", dir: "up", note: "plan $10,500", spark: [7,7,8,8,8,9,9,9,9,10,10,10], ink: true },
        { label: "Accounts reached", value: "240", delta: "+46", dir: "up", note: "of 420 in ICP", spark: [120,140,155,170,180,192,204,212,220,230,236,240] },
        { label: "MQLs", value: "38", delta: "+26.7%", dir: "up", note: "target 34", spark: [22,24,23,27,29,28,31,33,32,35,36,38] },
        { label: "Cost per MQL", prefix: "$", value: "142", delta: "−12.4%", dir: "up", note: "target $160", spark: [168,164,160,158,154,152,150,148,146,144,143,142] },
        { label: "Engagement", value: "6.4", unit: "%", delta: "+1.1pt", dir: "up", note: "benchmark 4.2%", spark: [4.1,4.3,4.5,4.7,4.9,5.1,5.3,5.5,5.8,6.0,6.2,6.4] }
      ],
      series: [22,24,23,27,29,28,31,33,32,35,36,38],
      prev: [18,19,20,21,22,23,24,25,26,27,28,29],
      chartTitle: "MQLs from ABM", chartBig: "38 MQLs", chartDelta: "+26.7%",
      chartCaption: "from 240 target accounts · 12 weeks", chartLegend: ["This period","Prior period"],
      rows: {
        eyebrow: "ABM sequences", title: "ABM sequences",
        head: ["Sequence","Accounts","Spend","MQLs","Cost per MQL","Status"],
        body: [
          ["Tier 1 · named accounts","42","$4,820","21","$230","Live"],
          ["Tier 2 · compliance titles","98","$3,140","13","$242","Live"],
          ["Tier 3 · lookalike","100","$1,180","4","$295","Watch"],
          ["Thought leader · Priya","—","$700","—","—","New"],
          ["Retargeting · site visitors","—","$0","0","—","Paused"]
        ],
        foot: "Tier 1 reply rate is 9.4% against a 3.1% benchmark — the named-account copy is doing the work."
      },
      side: [
        ["Moved 4 Tier-1 accounts into a thought-leader sequence","Tue 08:40 · 2 replies"],
        ["Rewrote 2 ads against the Vanta flat-pricing claim","Mon 17:10 · CTR 0.61% → 0.94%"],
        ["Paused the seed-startup audience — outside ICP","Fri 12:00 · saved $640"]
      ],
      second: {
        title: "Most engaged accounts", head: ["Account","Engagement"], list: [
          ["Stripe · payments compliance","Head of GRC · 3 sessions · Hot"],
          ["Ramp · finance ops","VP Risk · 2 sessions · Hot"],
          ["Plaid · platform trust","Director Sec · 2 sessions · Warm"]
        ]
      }
    }
  },

  requests: [
    { title: "Shift $6,000 from Meta retargeting", type: "Budget", raised: "26 Nov", status: "In review", owner: "Daniel",
      body: "“Meta frequency is at 14× and CPL is up 34%. Move the $6k into the campaign that is capped by budget, not by audience.”",
      reply: "Agreed on the direction. Checking the cap: $4,200 is available today, the rest frees up on 2 Dec when the campaign cycle resets. I will execute the first move tomorrow morning and confirm." },
    { title: "Pause the “Lookalike · closed won” ad set", type: "Pause", raised: "25 Nov", status: "Accepted", owner: "Daniel", body: "", reply: "" },
    { title: "Test a new pricing table on /compare/vanta", type: "Site", raised: "23 Nov", status: "Queued", owner: "Ana", body: "", reply: "" },
    { title: "Add a case study to the fintech page", type: "Content", raised: "21 Nov", status: "In review", owner: "Daniel", body: "", reply: "" },
    { title: "Raise the LinkedIn ABM budget by $2,000", type: "Budget", raised: "18 Nov", status: "Declined", owner: "Daniel", body: "", reply: "Declined: the account is already at 96% of the ABM ceiling." }
  ],

  notifications: [
    ["Today","pen-tool","Writer finished “SOC 2 vs ISO 27001, compared”","Voice match 97%. Ready for your read.","14m","Review"],
    ["Today","sparkles","GEO Agent earned 3 new AI citations","Perplexity ×2, AI Overviews ×1 — all pointing at /pricing.","1h","See"],
    ["Today","googleads","Google Ads paused 3 keywords","Above the $180 CPA ceiling. Saved $1,240 a month.","3h","See"],
    ["Today","reddit","2 Reddit replies are waiting on you","Paramam cannot post these — a person has to.","5h","Open"],
    ["Yesterday","meta","Meta frequency passed 12×","Retargeting audience is saturating. Paramam proposed a cap.","1d","Ask why"],
    ["Yesterday","file-text","October report was opened 4 times","Priya, Marcus, Ana and one other at Northvine.","1d",""],
    ["Yesterday","linkedin","2 Tier-1 accounts visited pricing","Stripe and Ramp, both twice in 48 hours.","1d","See"],
    ["Earlier this week","circle-dollar-sign","Stripe moved to proposal","$96,000 · attributed to organic search.","3d",""],
    ["Earlier this week","workflow","New integration requested: Reddit Ads","Waiting on your approval to connect.","4d","Approve"]
  ],

  integrations: [
    ["googleads","Google Ads","Connected","2m ago","Spend, conversions, search terms"],
    ["googleanalytics","GA4","Connected","4m ago","Sessions, goals, attribution"],
    ["googlesearchconsole","Search Console","Connected","1h ago","Queries, positions, coverage"],
    ["meta","Meta Ads","Connected","3m ago","Spend, reach, frequency"],
    ["linkedin","LinkedIn","Connected","12m ago","Campaigns, accounts, engagement"],
    ["hubspot","HubSpot","Connected","5m ago","Deals, lifecycle, owners"],
    ["salesforce","Salesforce","Connected","9m ago","Opportunities, stages"],
    ["webflow","Webflow","Connected","1h ago","Pages, CMS, deploys"],
    ["wordpress","WordPress","Expiring","2d ago","Blog, redirects"],
    ["slack","Slack","Connected","live","Alerts to #growth"],
    ["notion","Notion","Connected","6h ago","Strategy docs, briefs"],
    ["stripe","Stripe","Expiring","3d ago","Revenue, subscriptions"],
    ["framer","Framer","Connected","5h ago","Marketing site, CMS"],
    ["openai","OpenAI","Connected","live","AI answer monitoring"],
    ["perplexity","Perplexity","Connected","live","Citation tracking"],
    ["mailchimp","Mailchimp","Connected","2h ago","Nurture, segments"]
  ],

  reports: [
    ["November · growth review","1 Dec 2026","Scheduled"],
    ["October · growth review","1 Nov 2026","Read"],
    ["September · growth review","1 Oct 2026","Read"],
    ["Q3 · quarterly board pack","4 Oct 2026","Read"],
    ["August · growth review","1 Sep 2026","Read"],
    ["July · growth review","1 Aug 2026","Read"],
    ["June · growth review","1 Jul 2026","Read"]
  ]
};

  // ---- additional channel datasets ----
  Object.assign(window.PARAMAM_CLIENTS.northvine.channels, {
  "x": {
    "name": "X",
    "crumb": "X",
    "eyebrow": "08 — Owned audience",
    "title": "Two threads did the work.",
    "sub": "The founder's account, operated by Paramam: threads, replies and the queue of everything waiting on a human.",
    "metrics": [
      {
        "label": "Impressions",
        "value": "1.24",
        "delta": "+18.6%",
        "dir": "up",
        "note": "12 weeks",
        "spark": [
          72,
          84,
          79,
          96,
          104,
          98,
          112,
          121,
          116,
          128,
          134,
          124
        ],
        "unit": "M"
      },
      {
        "label": "Profile visits",
        "value": "4,180",
        "delta": "+31.2%",
        "dir": "up",
        "note": "from 2 posts",
        "spark": [
          210,
          240,
          260,
          290,
          310,
          340,
          360,
          380,
          395,
          402,
          410,
          418
        ]
      },
      {
        "label": "Inbound DMs",
        "value": "62",
        "delta": "+14",
        "dir": "up",
        "note": "11 booked calls",
        "spark": [
          3,
          4,
          4,
          5,
          5,
          6,
          6,
          5,
          6,
          7,
          7,
          8
        ]
      },
      {
        "label": "Followers",
        "value": "18,420",
        "delta": "+840",
        "dir": "up",
        "note": "94% ICP-fit",
        "spark": [
          16.1,
          16.3,
          16.6,
          16.9,
          17.1,
          17.4,
          17.6,
          17.9,
          18.0,
          18.2,
          18.3,
          18.4
        ]
      },
      {
        "label": "Reply rate",
        "value": "3.8",
        "delta": "+0.9pt",
        "dir": "up",
        "note": "12 week average",
        "spark": [
          2.4,
          2.5,
          2.6,
          2.8,
          2.9,
          3.0,
          3.1,
          3.3,
          3.4,
          3.5,
          3.7,
          3.8
        ],
        "unit": "%"
      }
    ],
    "series": [
      72,
      84,
      79,
      96,
      104,
      98,
      112,
      121,
      116,
      128,
      134,
      124
    ],
    "prev": [
      60,
      64,
      62,
      70,
      74,
      72,
      80,
      86,
      84,
      90,
      94,
      88
    ],
    "chartTitle": "Impressions · 12 weeks",
    "chartBig": "1.24M",
    "chartDelta": "+18.6%",
    "chartCaption": "two threads produced 54% of it",
    "chartLegend": [
      "This period",
      "Prior period"
    ],
    "rows": {
      "eyebrow": "Posts · 30 days",
      "title": "Posts · 30 days",
      "head": [
        "Post",
        "Format",
        "Impressions",
        "Eng. rate",
        "Clicks",
        "Followers"
      ],
      "body": [
        [
          "“The 6 controls auditors actually sample”",
          "Thread",
          "418K",
          "3.1%",
          "1,284",
          "+312"
        ],
        [
          "“Your SOC 2 took 9 months. Ours took 19 days.”",
          "Post",
          "256K",
          "4.2%",
          "2,140",
          "+268"
        ],
        [
          "Vanta pricing teardown",
          "Thread",
          "184K",
          "2.8%",
          "864",
          "+104"
        ],
        [
          "Hiring a compliance lead? read this",
          "Post",
          "96K",
          "1.9%",
          "412",
          "+38"
        ],
        [
          "“Audit season starts in 9 weeks”",
          "Post",
          "88K",
          "2.2%",
          "380",
          "+46"
        ],
        [
          "Poll · biggest audit blocker",
          "Post",
          "74K",
          "5.4%",
          "210",
          "+64"
        ],
        [
          "Customer story · Plaid",
          "Draft",
          "—",
          "—",
          "—",
          "In review"
        ]
      ],
      "foot": "Median reply time 41 min. Posts published between 07:00–08:30 IST outperform the rest by 2.4×."
    },
    "side": [
      [
        "Scheduled 4 posts for the audit-season thread",
        "Today 07:00"
      ],
      [
        "Pulled one post — pricing claim needed legal review",
        "Yesterday 16:20"
      ],
      [
        "Queued 9 replies to ICP-fit threads",
        "Yesterday 11:05"
      ]
    ],
    "second": {
      "title": "Reply queue",
      "head": [
        "Thread",
        "State"
      ],
      "list": [
        [
          "@dan_secops · “what actually passes an audit in 2026?”",
          "Drafted reply · 2 sentences · Awaiting"
        ],
        [
          "@grc_weekly · “Sprinto vs Vanta vs Northvine”",
          "Drafted · discloses employment · Awaiting"
        ],
        [
          "@ciso_daily · “how long did your SOC 2 take?”",
          "Drafted reply · Awaiting"
        ]
      ]
    }
  },
  "social": {
    "name": "Instagram & Facebook",
    "crumb": "Instagram & Facebook",
    "eyebrow": "09 — Organic social",
    "title": "Saves, not likes.",
    "sub": "One account, two surfaces. Reach is a vanity number here — saves and profile visits are what precede a demo.",
    "metrics": [
      {
        "label": "Reach",
        "value": "38.2",
        "delta": "+42.1%",
        "dir": "up",
        "note": "28 days",
        "spark": [
          18,
          21,
          20,
          24,
          27,
          25,
          29,
          32,
          30,
          34,
          36,
          38
        ],
        "unit": "K"
      },
      {
        "label": "Saves",
        "value": "1,840",
        "delta": "+96.4%",
        "dir": "up",
        "note": "carousels lead",
        "spark": [
          40,
          52,
          48,
          64,
          72,
          80,
          88,
          102,
          96,
          120,
          140,
          184
        ]
      },
      {
        "label": "Profile visits",
        "value": "2,910",
        "delta": "+18.2%",
        "dir": "up",
        "note": "1,120 to link",
        "spark": [
          180,
          200,
          190,
          220,
          240,
          230,
          250,
          270,
          265,
          280,
          290,
          291
        ]
      },
      {
        "label": "Sessions posted",
        "value": "24",
        "delta": "+4",
        "dir": "up",
        "note": "3 carousels, 2 reels",
        "spark": [
          14,
          16,
          15,
          18,
          19,
          20,
          20,
          21,
          22,
          23,
          23,
          24
        ]
      },
      {
        "label": "Follower delta",
        "value": "+1,420",
        "delta": "+22.0%",
        "dir": "up",
        "note": "94% India, US",
        "spark": [
          60,
          72,
          68,
          84,
          92,
          88,
          104,
          116,
          110,
          124,
          132,
          142
        ]
      }
    ],
    "series": [
      18,
      21,
      20,
      24,
      27,
      25,
      29,
      32,
      30,
      34,
      36,
      38
    ],
    "prev": [
      14,
      16,
      15,
      18,
      20,
      19,
      22,
      24,
      23,
      26,
      27,
      29
    ],
    "chartTitle": "Reach · 12 weeks",
    "chartBig": "38.2K",
    "chartDelta": "+42.1%",
    "chartCaption": "monthly reach · saved posts drive it",
    "chartLegend": [
      "This period",
      "Prior period"
    ],
    "rows": {
      "eyebrow": "Posts that moved",
      "title": "Posts that moved",
      "head": [
        "Post",
        "Format",
        "Saves",
        "Reach",
        "Status"
      ],
      "body": [
        [
          "SOC 2 in a slide deck",
          "Carousel",
          "612",
          "18.4K",
          "Live"
        ],
        [
          "The 6 controls auditors sample",
          "Carousel",
          "488",
          "16.1K",
          "Live"
        ],
        [
          "Vanta vs Northvine, honestly",
          "Carousel",
          "392",
          "12.8K",
          "Live"
        ],
        [
          "Audit evidence, explained",
          "Carousel",
          "284",
          "9.2K",
          "Live"
        ],
        [
          "What a failed audit costs",
          "Reel",
          "240",
          "12.1K",
          "Live"
        ],
        [
          "19 days to audit-ready",
          "Reel",
          "118",
          "18.4K",
          "Live"
        ],
        [
          "Pricing, no asterisks",
          "Static",
          "96",
          "4.1K",
          "Watch"
        ]
      ],
      "foot": "Carousels out-save reels 3.1× on this account. The pricing static is the weakest format of the quarter."
    },
    "side": [
      [
        "Cut a 9-slide carousel from the SOC 2 guide",
        "Tue 11:20 · 612 saves"
      ],
      [
        "Moved posting time to 18:00 IST",
        "Mon 09:00 · reach +22%"
      ],
      [
        "Killed the static pricing post from next week",
        "Fri 15:40 · weakest format"
      ]
    ],
    "second": {
      "title": "Formats ranked",
      "head": [
        "Format",
        "Saves"
      ],
      "list": [
        [
          "Carousel · 8 slides",
          "612 saves · 4.1% engagement"
        ],
        [
          "Reel · 34s cut",
          "18.4K views · 240 saves"
        ],
        [
          "Static · pricing table",
          "Lowest reach of the set"
        ]
      ]
    }
  },
  "video": {
    "name": "TikTok & YouTube",
    "crumb": "TikTok & YouTube",
    "eyebrow": "10 — Video",
    "title": "Short cuts, one long channel.",
    "sub": "All video is cut from the same source: webinars, customer calls and audit walkthroughs. Nothing is scripted from scratch.",
    "metrics": [
      {
        "label": "Views",
        "value": "214",
        "delta": "+58.2%",
        "dir": "up",
        "note": "6 videos",
        "spark": [
          12,
          14,
          19,
          16,
          24,
          28,
          26,
          31,
          34,
          30,
          38,
          42
        ],
        "unit": "K"
      },
      {
        "label": "Watch time",
        "value": "3.2",
        "delta": "+41.0%",
        "dir": "up",
        "note": "avg 18s per view",
        "spark": [
          1.1,
          1.3,
          1.5,
          1.6,
          1.8,
          2.0,
          2.2,
          2.4,
          2.6,
          2.8,
          3.0,
          3.2
        ],
        "unit": "K hrs"
      },
      {
        "label": "Subscribers",
        "value": "+1,240",
        "delta": "+22.4%",
        "dir": "up",
        "note": "YouTube 78% of it",
        "spark": [
          60,
          72,
          84,
          96,
          110,
          124,
          138,
          152,
          168,
          182,
          196,
          210
        ]
      },
      {
        "label": "Videos shipped",
        "value": "6",
        "delta": "",
        "dir": "up",
        "note": "8 planned",
        "spark": [
          0,
          0,
          1,
          1,
          2,
          2,
          3,
          4,
          4,
          5,
          6,
          6
        ]
      },
      {
        "label": "Cost per view",
        "value": "$0.42",
        "delta": "−18.0%",
        "dir": "up",
        "note": "production included",
        "spark": [
          0.62,
          0.6,
          0.58,
          0.56,
          0.54,
          0.52,
          0.5,
          0.49,
          0.47,
          0.45,
          0.43,
          0.42
        ]
      }
    ],
    "series": [
      12,
      14,
      19,
      16,
      24,
      28,
      26,
      31,
      34,
      30,
      38,
      42
    ],
    "prev": [
      8,
      9,
      12,
      11,
      15,
      17,
      16,
      19,
      21,
      19,
      24,
      26
    ],
    "chartTitle": "Views · 12 weeks",
    "chartBig": "214K",
    "chartDelta": "+58.2%",
    "chartCaption": "12 weeks · paid amplification included",
    "chartLegend": [
      "This period",
      "Prior period"
    ],
    "rows": {
      "eyebrow": "Videos · 90 days",
      "title": "Videos · 90 days",
      "head": [
        "Video",
        "Surface",
        "Views",
        "Retention",
        "Subs",
        "Status"
      ],
      "body": [
        [
          "What a failed audit costs",
          "YouTube",
          "64K",
          "42%",
          "+410",
          "Live"
        ],
        [
          "19 days to audit-ready",
          "TikTok",
          "48K",
          "31%",
          "+286",
          "Live"
        ],
        [
          "The auditor interview",
          "YouTube",
          "38K",
          "54%",
          "+312",
          "Live"
        ],
        [
          "3 controls everyone fails",
          "TikTok",
          "34K",
          "28%",
          "+142",
          "Live"
        ],
        [
          "Pricing teardown, on camera",
          "YouTube",
          "30K",
          "36%",
          "+90",
          "Watch"
        ],
        [
          "Webinar · audit readiness (raw)",
          "—",
          "—",
          "—",
          "—",
          "Testing"
        ]
      ],
      "foot": "Retention falls off at 0:06 on every cut. The hook is the constraint, not the length."
    },
    "side": [
      [
        "Cut 3 long videos into 9 shorts for TikTok",
        "Mon 12:00 · 42K views"
      ],
      [
        "Re-cut the hook on “What a failed audit costs”",
        "Sat 09:30 · retention +11pt"
      ],
      [
        "Paused paid amplification on the weakest cut",
        "Thu 15:45 · saved $380"
      ]
    ],
    "second": null
  },
  "reddit": {
    "name": "Reddit",
    "crumb": "Reddit",
    "eyebrow": "11 — Community",
    "title": "Read, draft, disclose.",
    "sub": "The highest-intent channel you have, and the one with the least room for error. Paramam drafts; a named operator posts.",
    "metrics": [
      {
        "label": "Threads engaged",
        "value": "12",
        "delta": "+4",
        "dir": "up",
        "note": "all operator-posted",
        "spark": [
          4,
          5,
          5,
          6,
          6,
          7,
          8,
          8,
          9,
          10,
          11,
          12
        ]
      },
      {
        "label": "Clicks to site",
        "value": "4,100",
        "delta": "+64.0%",
        "dir": "up",
        "note": "avg 3.2s dwell",
        "spark": [
          1.8,
          2.0,
          2.2,
          2.1,
          2.6,
          2.9,
          2.7,
          3.2,
          3.5,
          3.7,
          3.9,
          4.1
        ]
      },
      {
        "label": "Demo referrals",
        "value": "34",
        "delta": "+12",
        "dir": "up",
        "note": "11% of new demos",
        "spark": [
          1,
          2,
          2,
          3,
          3,
          4,
          4,
          5,
          5,
          6,
          6,
          7
        ]
      },
      {
        "label": "Removed posts",
        "value": "0",
        "delta": "",
        "dir": "up",
        "note": "14 months clean",
        "spark": [
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0,
          0
        ]
      },
      {
        "label": "Karma earned",
        "value": "+1,284",
        "delta": "+22.4%",
        "dir": "up",
        "note": "4 accounts",
        "spark": [
          620,
          700,
          760,
          820,
          900,
          960,
          1020,
          1080,
          1140,
          1200,
          1240,
          1284
        ]
      }
    ],
    "series": [
      180,
      220,
      260,
      240,
      310,
      340,
      300,
      380,
      420,
      440,
      460,
      520
    ],
    "prev": [
      120,
      140,
      160,
      150,
      190,
      200,
      180,
      220,
      240,
      250,
      260,
      300
    ],
    "chartTitle": "Referral clicks",
    "chartBig": "4,100 clicks",
    "chartDelta": "+64.0%",
    "chartCaption": "12 weeks · r/sysadmin and r/msp",
    "chartLegend": [
      "This period",
      "Prior period"
    ],
    "rows": {
      "eyebrow": "Threads · 90 days",
      "title": "Threads · 90 days",
      "head": [
        "Thread",
        "Upvotes",
        "Comments",
        "Demos",
        "Status"
      ],
      "body": [
        [
          "r/sysadmin · “best SOC 2 tool for a 20-person team”",
          "412",
          "18",
          "6",
          "Live"
        ],
        [
          "r/msp · “compliance for clients, what are you using”",
          "286",
          "14",
          "4",
          "Live"
        ],
        [
          "r/compliance · “auditor wants evidence I don’t have”",
          "318",
          "22",
          "5",
          "Live"
        ],
        [
          "r/sysadmin · “Vanta vs Sprinto vs Northvine”",
          "—",
          "—",
          "—",
          "Testing"
        ],
        [
          "r/startups · “cheapest way to get SOC 2”",
          "—",
          "—",
          "—",
          "Testing"
        ]
      ],
      "foot": "Every comment discloses “I work at Northvine”. Two accounts are established with real history before they post."
    },
    "side": [
      [
        "Drafted reply to the vendor-comparison thread",
        "Today 08:15 · awaiting review"
      ],
      [
        "Flagged a thread where a competitor astroturfed",
        "Tue 13:00 · not acted on"
      ],
      [
        "Upvoted nothing. Paramam never votes.",
        "—"
      ]
    ],
    "second": {
      "title": "How this channel is run",
      "head": [
        "Rule",
        "State"
      ],
      "list": [
        [
          "Drafted by Paramam, posted by a named operator",
          "Nothing automated"
        ],
        [
          "Employment disclosed in every comment",
          "Always"
        ],
        [
          "No vote manipulation, no sock accounts",
          "Never"
        ],
        [
          "No posting where promotion is banned",
          "Never"
        ]
      ]
    }
  },
  "seo": {
    "name": "SEO & GEO",
    "crumb": "SEO & GEO",
    "eyebrow": "12 — Organic & AI search",
    "title": "Found in search, quoted in answers.",
    "sub": "Classic search and answer engines, measured together. A citation in ChatGPT is worth a ranking now — this is where both are tracked.",
    "metrics": [
      {
        "label": "Organic clicks",
        "value": "42.1",
        "delta": "+18.4%",
        "dir": "up",
        "note": "Google + AI surfaces",
        "spark": [
          24,
          26,
          25,
          29,
          31,
          30,
          34,
          36,
          35,
          38,
          40,
          42
        ],
        "unit": "K"
      },
      {
        "label": "Top-10 keywords",
        "value": "186",
        "delta": "+22",
        "dir": "up",
        "note": "of 1,140 tracked",
        "spark": [
          142,
          148,
          150,
          156,
          160,
          164,
          168,
          172,
          176,
          180,
          183,
          186
        ]
      },
      {
        "label": "AI citations",
        "value": "62",
        "delta": "+9",
        "dir": "up",
        "note": "4 engines",
        "spark": [
          18,
          21,
          20,
          26,
          29,
          33,
          31,
          38,
          44,
          49,
          55,
          62
        ]
      },
      {
        "label": "Share of AI answers",
        "value": "9.4",
        "delta": "+2.1pt",
        "dir": "up",
        "note": "category: SOC 2",
        "spark": [
          3.1,
          3.4,
          3.9,
          4.4,
          4.8,
          5.1,
          5.6,
          6.2,
          6.9,
          7.6,
          8.4,
          9.4
        ],
        "unit": "%"
      },
      {
        "label": "Indexed pages",
        "value": "46",
        "delta": "+6",
        "dir": "up",
        "note": "0 errors",
        "spark": [
          38,
          38,
          39,
          40,
          40,
          41,
          42,
          43,
          44,
          45,
          46,
          46
        ]
      }
    ],
    "series": [
      24,
      26,
      25,
      29,
      31,
      30,
      34,
      36,
      35,
      38,
      40,
      42
    ],
    "prev": [
      22,
      23,
      23,
      25,
      26,
      27,
      28,
      29,
      30,
      31,
      32,
      33
    ],
    "chartTitle": "Organic clicks",
    "chartBig": "42.1K",
    "chartDelta": "+18.4%",
    "chartCaption": "6.1K now from AI surfaces",
    "chartLegend": [
      "Organic clicks",
      "Prior period"
    ],
    "rows": {
      "eyebrow": "Keywords that matter",
      "title": "Keywords that matter",
      "head": [
        "Keyword",
        "Position",
        "Volume",
        "Landing page",
        "Δ"
      ],
      "body": [
        [
          "soc 2 audit checklist",
          "2 → 1",
          "4.4K",
          "/guides/soc-2-checklist",
          "+1"
        ],
        [
          "soc 2 vs iso 27001",
          "4 → 3",
          "3.8K",
          "/guides/iso-vs-soc2",
          "+1"
        ],
        [
          "soc 2 automation software",
          "11 → 8",
          "6.2K",
          "/platform",
          "+3"
        ],
        [
          "compliance automation for fintech",
          "7 → 6",
          "1.9K",
          "/industries/fintech",
          "+1"
        ],
        [
          "vanta pricing",
          "23 → 19",
          "5.1K",
          "/compare/vanta",
          "+4"
        ],
        [
          "how long does soc 2 take",
          "6 → 5",
          "2.8K",
          "/guides/timeline",
          "+1"
        ]
      ],
      "foot": "42 keywords moved up, 6 moved down. The decreases are all on pages with no internal link from /platform."
    },
    "side": [
      [
        "Shipped answer-engine schema on 4 pages",
        "Mon 10:20 · 3 new citations"
      ],
      [
        "Added FAQ blocks to the comparison pages",
        "Sun 14:00 · AIO picks up 2"
      ],
      [
        "Fixed 2 broken internal links from the crawl",
        "Sat 09:10 · no errors now"
      ]
    ],
    "second": {
      "title": "Where you are cited",
      "head": [
        "Engine",
        "Citations"
      ],
      "list": [
        [
          "ChatGPT",
          "24"
        ],
        [
          "Perplexity",
          "18"
        ],
        [
          "AI Overviews",
          "14"
        ],
        [
          "Gemini",
          "6"
        ]
      ]
    }
  },
  "content": {
    "name": "Content studio",
    "crumb": "Content studio",
    "eyebrow": "13 — Content operations",
    "title": "Everything starts from one strategy doc.",
    "sub": "Drafts, reviews and the publish queue. Paramam writes; nothing ships until a person signs it off.",
    "metrics": [
      {
        "label": "Shipped",
        "value": "38",
        "delta": "+9",
        "dir": "up",
        "note": "last 30 days",
        "spark": [
          22,
          24,
          26,
          27,
          29,
          30,
          31,
          33,
          34,
          36,
          37,
          38
        ]
      },
      {
        "label": "In review",
        "value": "6",
        "delta": "",
        "dir": "up",
        "note": "2 need your read",
        "spark": [
          4,
          5,
          4,
          6,
          5,
          6,
          6,
          7,
          6,
          6,
          6,
          6
        ]
      },
      {
        "label": "Avg time to publish",
        "value": "2.4",
        "delta": "−0.6",
        "dir": "up",
        "note": "brief to live",
        "spark": [
          4.1,
          3.9,
          3.8,
          3.5,
          3.4,
          3.2,
          3.0,
          2.9,
          2.7,
          2.6,
          2.5,
          2.4
        ],
        "unit": "d"
      },
      {
        "label": "Content pipeline",
        "value": "$512K",
        "delta": "+28.4%",
        "dir": "up",
        "note": "attributed",
        "spark": [
          210,
          240,
          260,
          290,
          310,
          340,
          380,
          410,
          440,
          470,
          490,
          512
        ]
      },
      {
        "label": "Words published",
        "value": "48.2",
        "delta": "+12.1%",
        "dir": "up",
        "note": "14 pieces",
        "spark": [
          30,
          32,
          34,
          36,
          37,
          39,
          41,
          42,
          44,
          45,
          47,
          48
        ],
        "unit": "K"
      }
    ],
    "series": [
      22,
      24,
      26,
      27,
      29,
      30,
      31,
      33,
      34,
      36,
      37,
      38
    ],
    "prev": [
      16,
      17,
      18,
      19,
      20,
      21,
      22,
      23,
      23,
      24,
      25,
      26
    ],
    "chartTitle": "Pieces shipped",
    "chartBig": "38 shipped",
    "chartDelta": "+9",
    "chartCaption": "last 30 days · brief to live in 2.4 days",
    "chartLegend": [
      "This period",
      "Prior period"
    ],
    "rows": {
      "eyebrow": "Production board",
      "title": "Production board",
      "head": [
        "Piece",
        "Stage",
        "Owner",
        "Words",
        "Status"
      ],
      "body": [
        [
          "SOC 2 vs ISO 27001, compared",
          "Drafted",
          "Writer",
          "1,840",
          "Live"
        ],
        [
          "Audit season: the 6 controls auditors sample",
          "Review",
          "Writer",
          "—",
          "Testing"
        ],
        [
          "SOC 2 evidence checklist",
          "Legal",
          "Writer",
          "2,100",
          "Testing"
        ],
        [
          "Vanta pricing, honestly",
          "Review",
          "Writer",
          "1,240",
          "Testing"
        ],
        [
          "Pricing, no asterisks",
          "Scheduled",
          "Writer",
          "—",
          "Live"
        ],
        [
          "19 days to audit-ready",
          "Scheduled",
          "Writer",
          "—",
          "Live"
        ]
      ],
      "foot": "Voice match 96% across the set. One draft is held because it repeats a competitor's pricing claim without a source."
    },
    "side": [
      [
        "Drafted the ISO vs SOC 2 comparison",
        "Mon 09:40 · 1,840 words"
      ],
      [
        "Held one draft for a missing source",
        "Mon 11:00 · legal"
      ],
      [
        "Turned the webinar into 9 posts",
        "Sun 18:20 · 5 shipped"
      ]
    ],
    "second": {
      "title": "Waiting on a human",
      "head": [
        "Item",
        "State"
      ],
      "list": [
        [
          "SOC 2 evidence checklist",
          "Legal review · 2 days"
        ],
        [
          "Vanta pricing, honestly",
          "Your read requested"
        ],
        [
          "Pricing page schema",
          "Ready to ship"
        ]
      ]
    }
  },
  "revenue": {
    "name": "Revenue",
    "crumb": "Revenue",
    "eyebrow": "14 — Revenue intelligence",
    "title": "Attribution you can argue with.",
    "sub": "Pipeline, closed won and the path each deal actually took — credited to first touch, not last click.",
    "metrics": [
      {
        "label": "Pipeline",
        "value": "1.84",
        "delta": "+18.4%",
        "dir": "up",
        "note": "open, weighted 62%",
        "spark": [
          0.94,
          1.08,
          1.21,
          1.16,
          1.34,
          1.52,
          1.44,
          1.58,
          1.62,
          1.71,
          1.78,
          1.84
        ],
        "unit": "M"
      },
      {
        "label": "Closed won",
        "value": "412",
        "delta": "+31.2%",
        "dir": "up",
        "note": "YTD $1.28M",
        "spark": [
          212,
          248,
          270,
          290,
          320,
          344,
          360,
          372,
          388,
          398,
          404,
          412
        ],
        "unit": "K"
      },
      {
        "label": "Win rate",
        "value": "24.1",
        "delta": "+2.4pt",
        "dir": "up",
        "note": "of qualified opps",
        "spark": [
          18,
          19,
          19,
          20,
          20,
          21,
          21,
          22,
          22,
          23,
          23,
          24
        ],
        "unit": "%"
      },
      {
        "label": "Net revenue retention",
        "value": "118",
        "delta": "+6",
        "dir": "up",
        "note": "trailing 12m",
        "spark": [
          106,
          108,
          109,
          110,
          111,
          113,
          114,
          115,
          116,
          117,
          117,
          118
        ],
        "unit": "%"
      },
      {
        "label": "CAC payback",
        "value": "7.2",
        "delta": "−1.4",
        "dir": "up",
        "note": "target 9",
        "spark": [
          11.2,
          10.8,
          10.4,
          10.1,
          9.8,
          9.4,
          9.1,
          8.8,
          8.4,
          8.0,
          7.6,
          7.2
        ],
        "unit": "mo"
      }
    ],
    "series": [
      0.94,
      1.08,
      1.21,
      1.16,
      1.34,
      1.52,
      1.44,
      1.58,
      1.62,
      1.71,
      1.78,
      1.84
    ],
    "prev": [
      0.72,
      0.78,
      0.81,
      0.83,
      0.9,
      0.96,
      1.02,
      1.1,
      1.14,
      1.2,
      1.28,
      1.34
    ],
    "chartTitle": "Pipeline and closed won",
    "chartBig": "$1.84M open",
    "chartDelta": "+18.4%",
    "chartCaption": "12 weeks · weighted pipeline",
    "chartLegend": [
      "Pipeline",
      "Prior period"
    ],
    "rows": {
      "eyebrow": "Open opportunities",
      "title": "Open opportunities",
      "head": [
        "Account",
        "Stage",
        "Value",
        "Source",
        "Owner",
        "Last touch"
      ],
      "body": [
        [
          "Stripe · payments GRC",
          "Proposal",
          "$96,000",
          "Organic",
          "Paramam",
          "2d"
        ],
        [
          "Ramp · finance ops",
          "Discovery",
          "$64,000",
          "LinkedIn",
          "Paramam",
          "4d"
        ],
        [
          "Plaid · platform trust",
          "Legal",
          "$120,000",
          "AI search",
          "Paramam",
          "1d"
        ],
        [
          "Mercury · banking ops",
          "Discovery",
          "$42,000",
          "Paid search",
          "Paramam",
          "6d"
        ],
        [
          "Brex · risk",
          "Proposal",
          "$88,000",
          "Paid search",
          "Paramam",
          "3d"
        ],
        [
          "Deel · compliance",
          "Closed won",
          "$54,000",
          "Community",
          "Paramam",
          "8d"
        ]
      ],
      "foot": "Every open deal lists the channel that created it and the last touch — attribution is per deal, not modelled."
    },
    "side": [
      [
        "Stripe moved to proposal",
        "2h ago · $96,000"
      ],
      [
        "Plaid requested the security questionnaire",
        "1d ago · legal"
      ],
      [
        "Deel closed won",
        "8d ago · $54,000"
      ]
    ],
    "second": {
      "title": "Closed won by source",
      "head": [
        "Source",
        "Share"
      ],
      "list": [
        [
          "Paid search",
          "34%"
        ],
        [
          "LinkedIn",
          "27%"
        ],
        [
          "Organic",
          "22%"
        ],
        [
          "AI search",
          "9%"
        ],
        [
          "Community",
          "8%"
        ]
      ]
    }
  },
  "website": {
    "name": "Website",
    "crumb": "Website",
    "eyebrow": "15 — Website performance",
    "title": "The site is a channel, not a brochure.",
    "sub": "Traffic, conversion and every change Paramam made to the site this week — with what it moved.",
    "metrics": [
      {
        "label": "Sessions",
        "value": "42.1",
        "delta": "+12.4%",
        "dir": "up",
        "note": "30 days",
        "spark": [
          30,
          32,
          31,
          34,
          36,
          35,
          38,
          39,
          38,
          40,
          41,
          42
        ],
        "unit": "K"
      },
      {
        "label": "Conversion rate",
        "value": "3.14",
        "delta": "+0.42pt",
        "dir": "up",
        "note": "demo requests",
        "spark": [
          2.1,
          2.2,
          2.3,
          2.4,
          2.5,
          2.6,
          2.7,
          2.8,
          2.9,
          3.0,
          3.1,
          3.14
        ],
        "unit": "%"
      },
      {
        "label": "LCP",
        "value": "1.2",
        "delta": "−0.3",
        "dir": "up",
        "note": "p75 mobile",
        "spark": [
          1.9,
          1.8,
          1.7,
          1.6,
          1.5,
          1.5,
          1.4,
          1.4,
          1.3,
          1.3,
          1.2,
          1.2
        ],
        "unit": "s"
      },
      {
        "label": "Pages live",
        "value": "46",
        "delta": "+6",
        "dir": "up",
        "note": "4 in draft",
        "spark": [
          38,
          39,
          40,
          40,
          41,
          42,
          43,
          44,
          45,
          45,
          46,
          46
        ]
      },
      {
        "label": "Ship requests",
        "value": "2",
        "delta": "",
        "dir": "up",
        "note": "open",
        "spark": [
          1,
          1,
          0,
          1,
          1,
          2,
          1,
          2,
          2,
          2,
          2,
          2
        ]
      }
    ],
    "series": [
      30,
      32,
      31,
      34,
      36,
      35,
      38,
      39,
      38,
      40,
      41,
      42
    ],
    "prev": [
      26,
      27,
      26,
      28,
      29,
      28,
      30,
      31,
      30,
      32,
      33,
      34
    ],
    "chartTitle": "Traffic and conversion",
    "chartBig": "42.1K sessions",
    "chartDelta": "+18.2%",
    "chartCaption": "1,322 demos from site · 12 weeks",
    "chartLegend": [
      "This period",
      "Prior period"
    ],
    "rows": {
      "eyebrow": "Top pages",
      "title": "Top pages",
      "head": [
        "Page",
        "Sessions",
        "CVR",
        "Δ",
        "Status"
      ],
      "body": [
        [
          "/platform",
          "8,420",
          "4.8%",
          "+0.6",
          "Live"
        ],
        [
          "/guides/soc-2-checklist",
          "6,180",
          "2.1%",
          "+0.3",
          "Live"
        ],
        [
          "/pricing",
          "5,240",
          "6.4%",
          "+0.4",
          "Live"
        ],
        [
          "/compare/vanta",
          "3,880",
          "3.2%",
          "−0.2",
          "Live"
        ],
        [
          "/industries/fintech",
          "2,940",
          "2.8%",
          "+0.2",
          "Live"
        ],
        [
          "/guides/timeline",
          "2,410",
          "1.9%",
          "+0.4",
          "Live"
        ],
        [
          "/guides/iso-vs-soc2",
          "—",
          "—",
          "—",
          "Testing"
        ]
      ],
      "foot": "/compare/vanta lost conversion after the pricing table changed. Paramam has a variant ready for a 2-week test."
    },
    "side": [
      [
        "Shipped: pricing page schema + FAQ",
        "Mon · lifted AI citations on /pricing"
      ],
      [
        "Shipped: 3 internal links into /platform",
        "Sun · target pages moved +3"
      ],
      [
        "Queued: /compare/vanta pricing variant",
        "Needs your approval to test"
      ]
    ],
    "second": {
      "title": "Core Web Vitals",
      "head": [
        "Metric",
        "Value"
      ],
      "list": [
        [
          "LCP · mobile",
          "1.2s"
        ],
        [
          "INP",
          "84ms"
        ],
        [
          "CLS",
          "0.02"
        ],
        [
          "Accessibility",
          "98"
        ]
      ]
    }
  }
});
