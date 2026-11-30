/* ------------------------------------------------------------------
   CLIENT TEMPLATE — copy this file to clients/<slug>.js, fill it in,
   then add one <script> line to index.html.

   Nothing here is required except slug, name, metrics and one channel.
   Any channel you leave out renders an honest empty state instead of
   inventing numbers.
------------------------------------------------------------------ */

window.PARAMAM_CLIENTS["my-client"] = {
  slug: "my-client",              // must match the file name and the switcher key
  name: "Client Name",
  domain: "client.com",
  initials: "C",                  // one or two characters, used in the avatar
  founder: "First Last",          // the person reading this
  founderRole: "Founder & CEO",
  operator: "Your Name",          // the Paramam person accountable for the account
  operatorRole: "your operator",
  since: "Jan 2027",
  accent: "#075BEB",              // any hex; the whole app re-themes
  currency: "$",
  headline: "Client Name, in the market.",
  updated: "just now",

  /* Five cards across the top. `spark` is any array of numbers (12 is ideal).
     dir: "up" is good news, "down" is bad news — the colour follows this, not the sign. */
  metrics: [
    { label: "Qualified pipeline", value: "0.00", unit: "M", delta: "+0.0%", dir: "up",
      note: "vs prior period", spark: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] },
    { label: "Blended CAC", prefix: "$", value: "0", delta: "0.0%", dir: "up",
      note: "target $0", spark: [12, 11, 11, 10, 10, 9, 9, 8, 8, 8, 7, 7] },
    { label: "Demo requests", value: "0", delta: "+0", dir: "up", note: "this month", spark: [1, 2, 2, 3, 4, 5, 5, 6, 7, 8, 9, 9] },
    { label: "Share of voice", value: "0.0", unit: "%", delta: "+0.0pt", dir: "up", note: "vs rivals", spark: [1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6] },
    { label: "AI citations", value: "0", delta: "+0", dir: "up", note: "answer engines", spark: [0, 1, 1, 2, 2, 3, 4, 5, 6, 7, 8, 9] }
  ],

  /* The big chart on the overview: one series, an optional comparison, and a mix bar. */
  pipeline: {
    series: [0.1, 0.2, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.0, 1.1],
    prev:   [0.1, 0.1, 0.2, 0.2, 0.3, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9],
    labels: ["W1", "W4", "W7", "W10", "W13", "W16", "W19"],
    total: "$1.10M", delta: "+22.0%", caption: "pipeline created · last 30 days",
    mix: [["Channel A", 50, "#075BEB"], ["Channel B", 30, "#7FA8F5"], ["Other", 20, "#C9BCA4"]]
  },

  /* Every campaign, one row each. `channel` must match a key in channels below
     so the row links to the right detail screen. */
  campaigns: [
    { name: "Campaign one", channel: "google", channelLabel: "Google Ads", type: "Search",
      spend: 1000, pipeline: 10000, cpl: 100, demos: 10, status: "Live", delta: "+5.0%" }
  ],

  /* The roster. glyph: either icon: "<lucide-name>" or brand: "<simple-icons-name>". */
  agents: [
    { icon: "search", name: "SEO Agent", desc: "Finds keyword gaps, drafts pages and ships schema.",
      status: "Running", today: "0 tasks", reads: "Search Console", writes: "Drafts",
      execute: "Internal only", approval: "Publishing" }
  ],

  activity: [
    { icon: "pen-tool", text: "What an agent just did", meta: "14m" }
  ],

  recommendations: [
    { title: "The change Paramam proposes", why: "The evidence, in one sentence.", level: "High" }
  ],

  intel: {
    series: [1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7],
    rival: [8, 8, 9, 9, 9, 10, 10, 10, 11, 11, 11, 12],
    labels: ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8", "W9", "W10", "W11", "W12"],
    competitors: [
      ["Your client", 7, "+1.0", "0", "This account", "good"],
      ["Rival", 12, "+0.2", "0", "What they changed", "risk"]
    ],
    signals: [
      ["Rival", "What they did, dated", "2h", "watch"]
    ]
  },

  /* One entry per channel screen. Copy the shape below for google, meta, linkedin,
     x, social, video, reddit, seo, content, revenue, website. */
  channels: {
    google: {
      name: "Google Ads", crumb: "Google Ads", eyebrow: "05 — Paid search",
      title: "The headline for this channel.",
      sub: "One sentence on what this screen covers.",
      metrics: [
        { label: "Spend", prefix: "$", value: "0", delta: "+0.0%", dir: "up", note: "of plan", spark: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] }
      ],
      series: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
      prev:   [1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6],
      chartTitle: "What the big chart shows", chartBig: "Headline number",
      chartDelta: "+0.0%", chartCaption: "one line of context",
      chartLegend: ["This period", "Prior period"],
      rows: {
        eyebrow: "Breakdown", title: "Breakdown",
        head: ["Name", "Type", "Spend", "Result", "Status"],
        body: [["Row one", "Exact", "$0", "0", "Live"]],
        foot: "One line of interpretation under the table."
      },
      side: [
        ["A change Paramam made, in the past tense", "Mon 09:14 · the measured effect"]
      ],
      second: {
        title: "Opportunity table", head: ["Item", "Value", "Action"],
        body: [["Row", "0", "Added"]]
      }
    }
  },

  requests: [
    { title: "What the client asked for", type: "Budget", raised: "1 Jan", status: "In review",
      owner: "Operator", body: "Their words.", reply: "The operator's answer." }
  ],

  notifications: [
    ["Today", "pen-tool", "What happened", "Why it matters", "14m", "See"]
  ],

  integrations: [
    ["googleads", "Google Ads", "Connected", "2m ago", "What it provides"]
  ],

  reports: [
    ["January · growth review", "1 Feb 2027", "Scheduled"]
  ]
};
