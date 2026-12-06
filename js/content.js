/* =====================  EDIT YOUR CONTENT HERE  ===================== */
const CONTENT = {
  theme: { accent: "#3D5E9E" },
  /* Google Sheet that can feed this page: paste its ID, share it as Anyone with the link = Viewer */
  sheet: { id: "16alj0lk_Mk7dreY3u8v_rJxvX_Lmg2fE6ooo7f5zv7U", autoLoad: true },

  profile: {
    name: "Nguyen Thuy Linh",
    firstName: "Linh",
    role: "Data Analyst / Product Analytics / Analytics Engineer",
    location: "Hanoi",
    welcomeTitle: "WELCOME, PLAYER!",
    welcomeText: "Linh's portfolio",
    headlineBefore: "I turn",
    headlineHighlight: "player data",
    headlineAfter: "into product decisions.",
    intro: "Data Analyst with 1+ year of experience turning user-behavior data into product and revenue decisions for 20+ mobile apps. I work across the full product cycle, from event tracking and KPI monitoring to funnel, retention and A/B-test analysis, with Product, UA and Monetization teams.",
    links: {
      linkedin: "https://www.linkedin.com/in/th%C3%B9y-linh-nguy%E1%BB%85n-95047a253/",
      github: "https://github.com/ngthuylinh3003",
      email: "ngthuylinh3003@gmail.com",
      cv: "https://drive.google.com/drive/folders/1mE_KtqAEjX9TgT9J35E0PO_iSYVD6BVq?hl=en"
    },
    cvLabel: "View my CV",
    bubbleLines: [
      "Hi! I'm Linh, a Data Analyst in product analytics.",
      "Players dropping at Level 1? I'll find out why.",
      "Version or variant? I'll tell you which one to ship.",
      "SQL, BigQuery and AI workflows: from raw data to answers.",
      "Press start to see my journey!"
    ]
  },

  /* level-up path under the hero, one milestone per item */
  journey: [
    { period: "2022 — 2026", level: "LV 1 · Student", title: "Mathematical Economics at NEU", desc: "Econometrics, statistics and modeling at the National Economics University. GPA 3.44 / 4.0 (Distinction)." },
    { period: "2023 — 2025", level: "LV 2 · Learner", title: "Building the DA toolkit", desc: "SQL, Python, R and Power BI through courses and side projects. Google Data Analytics and HackerRank SQL (Advanced) certificates." },
    { period: "2025", level: "LV 3 · Rookie", title: "First steps into game data", desc: "Data Analyst Intern at BlackGems: core user and revenue KPIs, onboarding and drop-off analysis for early-stage titles." },
    { period: "2026", level: "LV 4 · Game DA", title: "1+ year as a product Data Analyst, applying AI", desc: "Data Analyst at MetaGame, delivering analytics for 20+ casual games across 4 product teams. I apply AI to write and validate SQL, automate recurring version and A/B-test reports, and move faster from raw data to recommendations." }
  ],

  about: {
    paragraphs: [
      "I'm a Data Analyst with a Mathematical Economics degree from the National Economics University (NEU). For 1+ year I've turned user-behavior data into product and revenue decisions for 20+ mobile apps, working with Product, UA and Monetization teams.",
      "My work covers the full product cycle: setting event-tracking standards, monitoring KPIs, analyzing funnels, retention, LTV and A/B tests, and recommending which version or variant to ship. I combine strong SQL and statistics with business understanding and AI-assisted workflows to go from raw data to clear, actionable recommendations."
    ],
    tags: ["Product Analytics", "A/B Testing", "Retention & LTV", "Ad Monetization", "AI-assisted workflows"],
    attributes: [
      { key: "INT", name: "Analytical thinking", value: 90 },
      { key: "DEX", name: "SQL speed", value: 85 },
      { key: "WIS", name: "Product sense", value: 85 },
      { key: "CHA", name: "Data storytelling", value: 80 },
      { key: "CON", name: "Stakeholder stamina", value: 80 }
    ]
  },

  /* level: 1–5 pips */
  skills: [
    { group: "Data & engineering", abbr: "SQL", name: "SQL · BigQuery, MySQL", level: 5 },
    { group: "Data & engineering", abbr: "PY", name: "Python (Pandas, NumPy) · R", level: 3 },
    { group: "Data & engineering", abbr: "GA4", name: "Firebase / GA4 tracking", level: 5 },
    { group: "Data & engineering", abbr: "ETL", name: "ETL/ELT · dbt · Airflow · Git · GCP", level: 2 },
    { group: "Analytics", abbr: "KPI", name: "Product analytics & KPI monitoring", level: 4 },
    { group: "Analytics", abbr: "A/B", name: "A/B testing & statistics", level: 4 },
    { group: "Analytics", abbr: "LTV", name: "Funnel, cohort, retention & LTV", level: 4 },
    { group: "BI & AI", abbr: "BI", name: "Power BI · Looker Studio", level: 4 },
    { group: "BI & AI", abbr: "XLS", name: "Excel · Google Sheets", level: 4 },
    { group: "BI & AI", abbr: "AI", name: "Generative AI for SQL/Python & automation", level: 4 }
  ],

  /* work only · current: true = "IN PROGRESS" · bullets and highlights are lists */
  experience: [
    { period: "Sep 2025 — Present", current: true, role: "Data Analyst", company: "MetaGame",
      summary: "Deliver analytics for **20+ casual games** across **4 product teams**, partnering with Product, UA and Monetization to grow **retention** and **ad revenue**.",
      bullets: [
        "**Product decisions:** evaluate new versions and A/B tests on **retention, LTV, engagement and progression**, using percentile distributions alongside averages, and recommend **which version or variant to ship**.",
        "**Gameplay & experiment design:** propose gameplay optimizations and **A/B test ideas** (difficulty, tutorial flow, reward and ad pacing) from funnel and behavior analysis. One A/B-tested change added **2 minutes to first-session playtime**.",
        "**Monetization:** monitor and diagnose ad performance (**eCPM, Imp/DAU, ARPDAU**) across formats and markets to support ad-strategy decisions.",
        "**Automation:** built **AI-powered workflows on BigQuery** that automate recurring version and A/B-test reports, shortening turnaround and standardizing metrics.",
        "**Data quality:** set the studio's **event tracking standards** and validate tracking with developers before each release."
      ],
      highlights: ["+2 min first-session playtime (A/B test)", "+10% new users reaching level 1", "AI-automated version & A/B reports"] },
    { period: "Jun 2025 — Aug 2025", current: false, role: "Data Analyst Intern", company: "BlackGems",
      summary: "Built domain knowledge in mobile game products by tracking **core user and revenue KPIs** (DAU, retention, cohorts, eCPM, LTV) for early-stage titles.",
      bullets: [
        "Analyzed **onboarding flows** and **user behavior sequences** to find drop-off points, supporting tutorial and ad-frequency recommendations to improve **D1 retention**.",
        "Built **KPI dashboards** for engagement and monetization (**IAA/IAP**) that helped product teams compare versions."
      ],
      highlights: ["Onboarding drop-off analysis", "KPI dashboards (IAA/IAP)", "D1 retention recommendations"] }
  ],

  /* examples of games analyzed · logo: a key from assets/games (see js/gamelogos.js) or an image link · store: Google Play link */
  gamesNote: "14 examples · 20+ analyzed",
  games: [
    { name: "Dreamy Sticker: Room Decor", genre: "Casual", logo: "dreamy-sticker", store: "https://play.google.com/store/apps/details?id=com.sticker.decor.dream.room", color: "#F2A7B4" },
    { name: "Ragdoll Battle: Punch Hero", genre: "Simulation", logo: "ragdoll-battle", store: "https://play.google.com/store/apps/details?id=com.somia.onepunch.ragdoll.battle", color: "#9FC3E8" },
    { name: "Brainy Master Tricky Story", genre: "Puzzle", logo: "brainy-master", store: "https://play.google.com/store/apps/details?id=com.puzzlemaster.brainy.trickystory", color: "#F5C46B" },
    { name: "Left Or Right Perfect Dress Up", genre: "Puzzle", logo: "left-or-right", store: "https://play.google.com/store/apps/details?id=com.metagame.leftorrightdressfashion", color: "#F2A7B4" },
    { name: "Brainy Escape 2: Tricky Puzzle", genre: "Puzzle", logo: "brainy-escape-2", store: "https://play.google.com/store/apps/details?id=com.brainy.escape.tricky.puzzle2", color: "#B8A6E6" },
    { name: "Fashion Idol: Glam Dress Up", genre: "Simulation", logo: "fashion-idol", store: "https://play.google.com/store/apps/details?id=com.novas.fashion.idol.dressup.magic.princess.doll", color: "#F2A7B4" },
    { name: "Brainy Escape Quest", genre: "Puzzle", logo: "brainy-escape-quest", store: "https://play.google.com/store/apps/details?id=com.metagame.annoying.trick.brainypuzzle", color: "#F5C46B" },
    { name: "Keyboard Escape: +1 Speed ASMR", genre: "Simulation", logo: "keyboard-escape", store: "https://play.google.com/store/apps/details?id=com.metax.obby.escape.run", color: "#8FB573" },
    { name: "Climb & Jump: Obby 3D Tower", genre: "Adventure", logo: "climb-and-jump", store: "https://play.google.com/store/apps/details?id=com.metax.climb.jump.tower.obby.challenge", color: "#9FC3E8" },
    { name: "Obby Master: Survival Parkour", genre: "Action", logo: "blox-survival", store: "https://play.google.com/store/apps/details?id=com.blox.survival.runner.obby.parkour", color: "#9FC3E8" },
    { name: "Mukbang ASMR: Livestream Party", genre: "Simulation", logo: "mukbang-asmr", store: "https://play.google.com/store/apps/details?id=com.somia.mukbang.asmr.diy.live.party", color: "#F2A7B4" },
    { name: "Tricky Brain: Annoying Puzzle", genre: "Puzzle", logo: "tricky-brain", store: "https://play.google.com/store/apps/details?id=com.tricky.brain.annoying.puzzle.prank.master", color: "#F5C46B" },
    { name: "Obby World: Parkour Escape", genre: "Adventure", logo: "tsunami-survival", store: "https://play.google.com/store/apps/details?id=com.metax.tsunami.survival.climbescape.run", color: "#8FB573" },
    { name: "KPOP Sandbox Battle Playground", genre: "Simulation", logo: "kpop-sandbox", store: "https://play.google.com/store/apps/details?id=com.somia.kpop.ragdoll.sandbox", color: "#B8A6E6" }
  ],

  /* steps = the bullets shown under "Strategy & result" · metric = the badge */
  problems: [
    { title: "Puzzle portfolio growth (Brainy series)", metric: "↑ LTV",
      problem: "In the Brainy puzzle games, many players quit at certain levels, and the ads they saw did not match how far they had played.",
      steps: [
        "Counted how many players quit at each level, across titles and versions, to find the levels where players stop.",
        "Compared how many ads players saw with how far they had played, to spot ads that showed up too early or too often.",
        "Suggested changes to level difficulty and ad timing. Playtime, retention and LTV went up across the series."
      ],
      tags: ["Level drop-off", "Ad exposure", "Version compare"], link: "" },
    { title: "Why one Obby game had lower playtime", metric: "↑ Playtime",
      problem: "One Obby game had much lower playtime than a sister game with the same main minigame. The team wanted to know why.",
      steps: [
        "Compared the two games on onboarding, how many players start the minigame, and playtime per minigame.",
        "Found that a new \"pick a mode first\" onboarding delayed players from reaching the main minigame.",
        "Suggested a test that sends new players straight into the main minigame. Follow-up changes raised average playtime and retention."
      ],
      tags: ["Benchmarking", "Onboarding flow", "Hypothesis testing"], link: "" },
    { title: "New users leaving before level 1 (onboarding & ads)", metric: "+10% reach",
      problem: "Many new players left before finishing the first level, and early ads made it worse at the moment players are easiest to lose.",
      steps: [
        "Built a step-by-step funnel from first open to the first finished level.",
        "Looked at what players did before they quit, to find the tutorial steps and ad spots where they dropped.",
        "Worked with the team to change the ad timing and early gameplay. The share of players reaching the first level rose by 10%, and D0 LTV went up."
      ],
      tags: ["Funnel analysis", "Behavior sequence", "Ad placement"], link: "" },
    { title: "Did the gameplay change really work? (A/B test)", metric: "+2 min session",
      problem: "The team changed something in the gameplay and needed proof that it really made the first session better, not just the average.",
      steps: [
        "Compared the Firebase A/B test groups (control vs. variants) on first-session playtime, retention and LTV.",
        "Looked at percentiles (P50, P90) as well as averages, so a few heavy players could not hide the real picture.",
        "The winning variant added 2 minutes to the first session, and I recommended rolling it out."
      ],
      tags: ["A/B testing", "Percentiles", "Experiment readout"], link: "" },
    { title: "Automating recurring reports with AI", metric: "↓ Turnaround",
      problem: "Product teams kept asking for the same version and A/B-test reports, and each one meant manual queries, copy-paste and formatting.",
      steps: [
        "Wrote down the team's standard queries and metric definitions as reusable AI workflows on BigQuery.",
        "Automated the recurring version and A/B-test reports from start to finish, with short comments for analysts and product managers.",
        "Checked the AI-written SQL against trusted queries. Reports now come out faster and use the same metric definitions across 20+ games."
      ],
      tags: ["Automation", "BigQuery", "AI workflows"], link: "" },
    { title: "Ad optimization", metric: "Ad balance",
      problem: "Ads bring in revenue, but too many ads push players away. The team needed to find the right balance.",
      steps: [
        "Tracked ad metrics (eCPM, impressions per DAU, ARPDAU) by ad format, country and version.",
        "Checked how many ads players saw at each level and how that related to drop-off and retention, to find where ads hurt the most.",
        "Suggested changes to ad frequency and placement, and tested them with A/B tests before rolling out."
      ],
      tags: ["Ad monetization", "eCPM / Imp per DAU", "A/B testing"], link: "" },
    { title: "Players with no revenue", metric: "Anomaly",
      problem: "Some players played normally and saw ads, but brought in no revenue. That looked wrong, and the team wanted to know why.",
      steps: [
        "Listed the players who played and saw ads but had zero revenue, and compared them with players who did bring revenue.",
        "Broke them down by version, country, device and ad network to see where they cluster, and checked the tracking events for gaps.",
        "Reported the likely cause (tracking, ad setup or real player behavior) and what to fix."
      ],
      tags: ["Anomaly detection", "Data quality", "Segmentation"], link: "" },
    { title: "Finding the cause of a metric drop", metric: "3 causes",
      problem: "After a new version, retention and ad revenue went down, and nobody knew why.",
      steps: [
        "Compared the new and old versions step by step: first the onboarding funnel, then level by level, then by install source, device and country.",
        "Found three separate causes: a first level that was too hard, a broken build on one app store, and slower loading.",
        "Recommended an in-level hint for the hard level and a fix for the store build."
      ],
      tags: ["Breakdown analysis", "Root cause", "Version compare"], link: "" }
  ],
  dashboardsTitle: "Personal projects",
  dashboardsSub: "End-to-end projects with SQL, Python and Power BI, from raw data to a published dashboard.",
  /* url = "Open report" link (Power BI) · github = "View on GitHub" link · leave empty to hide that button
     domain + tools show as chips · bars (optional): 10 numbers 0–100 for a mini chart */
  dashboards: [
    { title: "Global skincare & beauty e-store", domain: "E-commerce", tools: ["Power BI"],
      url: "https://app.powerbi.com/view?r=eyJrIjoiNjk5NmE2MjMtNjI2Yi00MDQ4LTllMjUtMDg3YjFmOGZlNGIzIiwidCI6ImNiNDg0NDZlLTkwZTYtNGJmMS04MjViLTQwZTQ4ZmNjOWZmNiJ9", github: "",
      desc: "4-page Power BI dashboard on e-commerce sales, profit and quantity by year, products and markets, customers and countries, and discount strategy.",
      kpis: [{ l: "Sales 2023", v: "2.19M" }, { l: "Profit 2023", v: "279.9K" }, { l: "Qty 2023", v: "94K" }], bars: [] },
    { title: "Christmas shopping behavior", domain: "Retail", tools: ["Power BI"],
      url: "https://app.powerbi.com/view?r=eyJrIjoiY2JkMjMyNjQtYzYyMS00ZTk2LWE1YjktMGFmOTYzOWYyYTk3IiwidCI6ImNiNDg0NDZlLTkwZTYtNGJmMS04MjViLTQwZTQ4ZmNjOWZmNiJ9", github: "https://github.com/ngthuylinh3003/Christmas_Sales_Dashboard_Power_BI",
      desc: "8-page dashboard on 2018–2023 sales: Nov–Dec brought twice the sales of Jan–Oct with a Dec 21–26 peak, and deep discounts lowered average order value.",
      kpis: [{ l: "Pages", v: "8" }, { l: "Xmas vs rest", v: "2×" }, { l: "Data", v: "2018–23" }], bars: [] },
    { title: "Marketing campaign performance", domain: "Marketing", tools: ["SQL", "Power BI"],
      url: "https://app.powerbi.com/view?r=eyJrIjoiMDIxYjFjOWYtN2ZhYS00OTMzLTk4YjYtZTNhNjRiZWMyN2UxIiwidCI6ImNiNDg0NDZlLTkwZTYtNGJmMS04MjViLTQwZTQ4ZmNjOWZmNiJ9", github: "https://github.com/ngthuylinh3003/Marketing_Campaigns_SQL",
      desc: "BigQuery SQL for data cleaning and ad hoc questions, plus a Power BI dashboard comparing 5 campaign types across 5 companies in 2021. Display gave the best balance of ROI and cost.",
      kpis: [{ l: "Campaign types", v: "5" }, { l: "Companies", v: "5" }, { l: "Best balance", v: "Display" }], bars: [] },
    { title: "Movie ticket booking analysis", domain: "Entertainment", tools: ["Python"],
      url: "", github: "https://github.com/ngthuylinh3003/Movie_Ticket_Python",
      desc: "Python (Pandas, Seaborn) cohort analysis of 4 years of bookings: 89% of users redeemed a promotion only once, supporting a shift from one-time discounts to loyalty-based retention.",
      kpis: [{ l: "Years of data", v: "4" }, { l: "Single-use promo", v: "89%" }, { l: "Method", v: "Cohorts" }], bars: [] }
  ],
  /* what the character says in each section */
  scenes: {
    journey: "Every level taught me something new. Here's my path so far.",
    skills: "These are the tools I've learned and use in my daily work.",
    experience: "Here's where I've been leveling up.",
    games: "A few of the games I've analyzed, and problems I solved.",
    dashboards: "SQL, Python and Power BI: I take projects from raw data to dashboard."
  },

  /* typing bubble in the last section, one line at a time */
  endBubble: [
    "Thanks for taking the time to read my portfolio!",
    "Next quest: a team where data shapes the product.",
    "Want to team up? Let's talk!"
  ],

  contact: {
    heading: "Looking for someone who turns data into product decisions?",
    text: "I'm open to Data Analyst, Product Analytics and Analytics Engineering roles, in games and other consumer products. Let's talk."
  },

  footer: { left: "© 2026 Nguyen Thuy Linh · Data Analyst", right: "Thank You!" }
};
/* ===================  END OF CONTENT (no need to edit below)  =================== */
