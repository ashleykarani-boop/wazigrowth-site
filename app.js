(function () {
  'use strict';

  var CAL = 'https://calendar.app.google/c9VuKSQPjsdKh8rL7';
  var APP = 'https://wazigrowth-app.netlify.app/dashboard'; // live sample-audit app (synthetic data)
  var EMAIL = 'ashley.karani@wazigrowth.com';
  var CFG = window.WG_CONFIG || {};
  var LEAD_SPEND = ['Under $1,000 a month', '$1,000 to $5,000 a month', '$5,000 to $20,000 a month', 'Over $20,000 a month', 'Not running ads yet'];
  // Fill these in as real proof becomes available; sections appear automatically when set.
  var FOUNDER = {
    name: 'Ashley Karani',
    role: 'Analytics engineer, Kenya',
    title: 'A specialist team working alongside AI agents.',
    bio: 'Analytics engineers, insight analysts and AI engineers work with AI agents, so smaller teams get the same quality of measurement without hiring a data team.',
    roles: [
      { t: 'Analytics engineers', d: 'Connect your sources and build the pipelines, models and metrics your numbers rest on.' },
      { t: 'Insight analysts', d: 'Turn what the data shows into clear recommendations your team can act on.' },
      { t: 'AI engineers and agents', d: 'Watch your data, answer questions and draft findings. People check the work before it reaches you.' }
    ]
  };
  var VIDEO = '';     // e.g. a Loom link to a 60-second walkthrough
  var CASES = [];     // e.g. { client: 'Nairobi e-commerce brand', result: 'Cut TikTok CPA by 38% in 6 weeks', story: '...' }
  var SOCIALS = [
    { name: 'Instagram', handle: '@wazigrowth_', href: 'https://www.instagram.com/wazigrowth_' },
    { name: 'LinkedIn', handle: 'wazigrowth', href: 'https://www.linkedin.com/in/wazigrowth-8a6178454/' },
    { name: 'TikTok', handle: '@wazigrowth', href: 'https://www.tiktok.com/@wazigrowth' },
    { name: 'Facebook', handle: 'wazigrowth', href: 'https://www.facebook.com/wazigrowth' },
    { name: 'X', handle: '@wazigrowth', href: 'https://x.com/wazigrowth' }
  ];

  // To add a product, add one entry to this list. Tabs, hero, briefing, sections,
  // chat options and cross-links all render from it. Products that define
  // connectors and expSteps also show the Connect and Experiments sections.
  var PRODUCTS = [
    {
      id: 'analytics',
      name: 'WaziGrowth',
      instLabel: 'All your data',
      instCta: { t: 'Get this on your data: book the audit', kind: 'cal' },
      navCta: 'Book the audit',
      audience: 'For any team with data in more than one place',
      blurb: 'Connect any source, get insights and recommended actions, and chat with your data.',
      eyebrow: 'Your business intelligence partner',
      headline: 'Uncover the revenue opportunities hidden in your business data.',
      sub: 'We turn your disconnected data, such as your ads, sales and payments, into financial clarity, prioritised actions and measurable growth. The audit is delivered in 7 days when your data is ready, from $900, with read-only access.',
      pillars: [
        { t: 'Wazi Insights', d: 'See how the business is performing, catch anomalies early and find revenue opportunities.' },
        { t: 'Wazi Actions', d: 'Prioritised recommendations, each with its financial impact, the evidence and the next step.' },
        { t: 'Wazi Chat', d: 'Ask about performance and get answers grounded in validated business data.' }
      ],
      offer: {
        name: 'Ads Data Intelligence Audit',
        price: '$900',
        priceNote: 'delivered in 7 days once your data is ready.',
        costNote: 'Cost may vary slightly with your setup and usage. We confirm it during the audit.',
        noData: 'No data yet, or not in one place? We first consolidate it from your platforms. That work is priced separately, agreed with you based on your setup. The $900 covers the audit itself.',
        gets: [
          'Performance trends across Meta, Google and TikTok, week by week',
          'Audience and creative insight: which audiences and ad formats earn their budget',
          'Attribution gaps: what the platforms report against what was actually paid',
          'Wasted spend and missed opportunities, with the dollar amount beside each',
          'Growth levers and a ranked plan: cut, move, test and scale',
          'A 45-minute walkthrough with your team',
          'Ongoing access to an AI chat built on your audit data, for questions and new opportunities'
        ],
      },
      intel: {
        title: 'Most ad audits tell you where money is wasted. We show you where growth is being missed.',
        sub: 'We combine performance analysis, attribution checks, audience intelligence and budget diagnostics, and turn what we find into a clear growth roadmap.',
        know: [
          'Where profitable budget should be shifted',
          'Which campaigns are limiting growth',
          'Which audiences convert but are underfunded',
          'Where attribution is misleading your decisions',
          'Which actions will have the biggest impact in the next 30 days',
          'How much revenue opportunity is being left on the table'
        ],
        areas: [
          { t: 'Performance intelligence', d: 'What is driving results and what is holding growth back.' },
          { t: 'Audience intelligence', d: 'Your most profitable audiences, and the segments being overlooked.' },
          { t: 'Attribution intelligence', d: 'Tracking gaps, duplicate conversions and reporting that does not match your sales.' },
          { t: 'Budget intelligence', d: 'Where spend should rise, fall or move.' },
          { t: 'Growth intelligence', d: 'The next opportunities to scale profitably.' }
        ]
      },
      score: {
        title: 'Your executive growth summary',
        sub: 'No 30-page report. One page that tells you where you stand and what to do first.',
        overall: 69,
        cats: [['Data quality', 64], ['Attribution accuracy', 61], ['Budget efficiency', 58], ['Audience potential', 82], ['Creative performance', 70], ['Scale readiness', 77]],
        items: [
          { k: 'Biggest growth opportunity', v: 'Google brand search and Shopping, returning $6.24 and $3.84 per $1 on capped budgets' },
          { k: 'Estimated budget waste', v: '$7,600 a month on three campaigns with 9 orders between them' },
          { k: 'Highest-converting audience', v: 'Meta retargeting, $2.24 back per $1' },
          { k: 'Critical tracking issue', v: 'Meta reports $5,722 more revenue than was paid' },
          { k: 'Quick wins', v: 'Pause three campaigns this week and move the budget to proven ones' },
          { k: '90-day roadmap', v: 'Fix tracking, shift budget to warm audiences, then test higher caps on search' }
        ],
        note: 'Sample data. The Growth Opportunity Score rates six areas out of 100 from your own accounts.'
      },
      truth: {
        title: 'What your ad data reveals',
        rows: [
          { k: 'Attribution', t: 'Meta reports $14,842. Paid orders show $9,120.', v: '$5,722 unaccounted for' },
          { k: 'Audience', t: 'Warm audiences return $2.24 per $1. Broad prospecting returns $1.19.', v: 'Shift budget toward warm' },
          { k: 'Creative', t: 'Creator-style TikTok video returns $1.66 per $1. Spark ads return $0.07.', v: 'Scale the format that works' },
          { k: 'Trend', t: 'Overall return rose from $1.49 to $1.83 across the month. Meta slipped.', v: 'Meta $1.50 to $1.37' },
          { k: 'Growth lever', t: 'Google brand search returns $6.24 per $1 and is capped below demand.', v: 'Test a higher cap' }
        ],
        gap: { v: '$7,600 a month', d: 'spent on campaigns with almost no orders' },
        note: 'Illustration with sample data. Your audit uses your own accounts, orders and leads.'
      },
      getData: {
        title: 'No data yet? We consolidate it from your platforms.',
        sub: 'If your data is ready, the audit takes 7 days. If it is scattered or missing, we consolidate it, set up recording and gather enough data, then run the audit. That work is agreed with you separately, based on your setup. You do not need to clean anything up first.',
        steps: [
          { t: 'You give read-only access', d: 'An invitation to each ad account, shop or CRM, or a simple export where that is easier. We cannot change anything in your accounts.' },
          { t: 'We pull it together', d: 'We collect your Meta, Google and TikTok spend, and your orders or leads, into one view, and match them up.' },
          { t: 'We fix what is missing', d: 'If tracking is broken or a source is not recorded, we find it and tell you how to repair it, or repair it with you.' }
        ],
        callout: 'An AI agent will work with whatever numbers you give it. WaziGrowth makes sure they are the right ones.',
        chips: ['Meta Ads', 'Google Ads', 'TikTok Ads', 'Shopify and WooCommerce', 'M-Pesa and card exports', 'GA4', 'HubSpot and other CRMs', 'Spreadsheets']
      },
      sampleAudit: {
        title: 'Insights first, then the plan.',
        sub: 'One month of sample ad data, read for trends, audiences, creative, attribution gaps and growth levers. The brand and every number are an illustration, not a real client.',
        top: [
          { k: 'Not paying back', v: '$7,600', d: 'a month on campaigns with almost no orders' },
          { k: 'Return overall', v: '$1.73', d: 'back for every $1 spent, across 12 campaigns' },
          { k: 'Biggest fix', v: '$5,700', d: 'a month from two TikTok ad sets' }
        ],
        camps: [{"p":"Meta","n":"Prospecting broad","s":3760,"o":77,"r":4462,"x":1.19,"v":"Move","w":[[861,18,1104],[918,20,1261],[1112,21,1088],[869,18,1009]]},{"p":"Meta","n":"Retargeting 7-day","s":1500,"o":70,"r":3600,"x":2.4,"v":"Test","w":[[299,15,742],[470,23,1106],[443,20,1128],[288,12,624]]},{"p":"Meta","n":"Retargeting 30-day","s":1400,"o":58,"r":2900,"x":2.07,"v":"Test","w":[[340,13,674],[353,16,824],[300,12,601],[407,17,801]]},{"p":"Meta","n":"Lookalike buyers","s":3480,"o":76,"r":3880,"x":1.11,"v":"Move","w":[[918,21,1100],[917,20,960],[851,19,1034],[794,16,786]]},{"p":"TikTok","n":"Spark ads A","s":2600,"o":0,"r":0,"x":0.0,"v":"Cut","w":[[827,0,0],[784,0,0],[454,0,0],[535,0,0]]},{"p":"TikTok","n":"Spark ads B","s":3100,"o":9,"r":420,"x":0.14,"v":"Cut","w":[[1378,4,199],[947,3,118],[517,1,69],[258,1,34]]},{"p":"TikTok","n":"Creator video","s":4530,"o":193,"r":7539,"x":1.66,"v":"Keep","w":[[966,39,1618],[1351,60,2386],[924,39,1317],[1289,55,2218]]},{"p":"Google","n":"Brand search","s":1250,"o":130,"r":7800,"x":6.24,"v":"Test","w":[[254,24,1648],[288,36,2134],[373,37,2180],[335,33,1838]]},{"p":"Google","n":"Non-brand search","s":1750,"o":112,"r":5269,"x":3.01,"v":"Keep","w":[[356,21,1054],[495,31,1633],[399,29,1238],[500,31,1344]]},{"p":"Google","n":"Broad-match terms","s":1900,"o":0,"r":0,"x":0.0,"v":"Cut","w":[[577,0,0],[552,0,0],[394,0,0],[377,0,0]]},{"p":"Google","n":"Shopping","s":2660,"o":238,"r":10224,"x":3.84,"v":"Move","w":[[485,40,1619],[857,84,3997],[565,52,2020],[753,62,2588]]},{"p":"Google","n":"Performance Max","s":2130,"o":136,"r":6000,"x":2.82,"v":"Keep","w":[[527,40,1856],[617,38,1552],[544,31,1336],[442,27,1256]]}],
       insights: [
          { k: 'Trend', h: 'Overall return rose through the month', d: 'It went from $1.49 per $1 in week 1 to $1.83 in week 4, mostly because Spark ad spend fell. Meta moved the other way, from $1.50 to $1.37.', n: 'Watch Meta before it slips further.' },
          { k: 'Audience', h: 'Warm audiences earn about twice what broad ones do', d: 'Retargeting returns $2.24 per $1. Broad prospecting returns $1.19 and lookalike buyers $1.11.', n: 'Move budget toward warm audiences.' },
          { k: 'Creative', h: 'One TikTok format works, the other does not', d: 'Creator-style video returns $1.66 per $1. The two Spark ad sets return $0.07 per $1 between them.', n: 'Make more of the creator format.' },
          { k: 'Attribution', h: 'Meta reports more than was paid', d: 'Meta reports $14,842 and 281 purchases. Paid orders show $9,120 and 174 orders, a gap of $5,722.', n: 'Fix tracking before trusting its return.' },
          { k: 'Wasted opportunity', h: 'Money is going where nothing comes back', d: 'Three campaigns spent $7,600 and produced 9 orders between them.', n: 'Pause them and redeploy the budget.' },
          { k: 'Growth lever', h: 'Your best returns are capped below demand', d: 'Google brand search returns $6.24 per $1 and Shopping $3.84, both on small budgets.', n: 'Raise their caps in steps and watch the return.' }
        ],
        sections: [
          { k: 'Cut', t: 'Stop what is not working', items: [
            { h: 'TikTok Spark ads A and B', v: 'Saves $5,700 a month', d: 'A had no orders in 30 days. B had 9 orders for $3,100.' },
            { h: 'Google broad-match terms', v: 'Saves $1,900 a month', d: 'Clicks with no orders in 30 days. Remove the terms, keep the exact and phrase matches.' }
          ] },
          { k: 'Move', t: 'Put money where it pays back', items: [
            { h: 'Meta lookalike buyers to Google Shopping', v: 'Move $1,500 a month', d: 'Lookalike returns $1.11 per $1. Shopping returns $3.84 per $1.' },
            { h: 'Meta broad prospecting to Google non-brand search', v: 'Move $500 a month', d: 'Broad prospecting returns $1.19 per $1. Non-brand search returns $3.01 per $1.' }
          ] },
          { k: 'Test', t: 'Learn before you spend more', items: [
            { h: 'Raise Google brand search by $500 a month', v: 'Run for 4 weeks', d: 'It returns $6.24 per $1 and may be capped below demand. Keep it if the return holds above $4.' },
            { h: 'Merge the two Meta retargeting audiences', v: 'Run for 4 weeks', d: 'Both return about $2 per $1. Compare one merged audience against the two on cost per order.' }
          ] }
        ],
        note: 'Illustration only. Your audit uses your own ad accounts, orders and leads.'
      },
      ladderTitle: 'Start with the insight. Continue only if it pays off.',
      ladder: [
        { n: 'Step 1', t: 'Ads Data Intelligence Audit', d: 'In 7 days we read your ad and creative data for trends, audiences and gaps, then give you a ranked plan with a 45-minute walkthrough.', from: '$900', m: 'Delivered in 7 days once your data is ready. Consolidating data first is agreed separately, based on your setup. Cost may vary slightly with your setup and usage. We confirm it during the audit.' },
        { n: 'Step 2', t: '90-Day Profit Sprint', d: 'We make the fixes: repair tracking, build the dashboard and alerts, and run two controlled tests, with a monthly review.', from: 'From $3,500', m: '90 days, scoped from the audit findings. Cost may vary slightly with your setup and usage. We confirm it during the audit.' },
        { n: 'Step 3', t: 'Monthly Profit Partner', d: 'Ongoing monitoring, a weekly briefing, chat for your team, experiments and a quarterly business review.', from: 'From $700 a month', m: 'No long lock-in. Your warehouse and models stay yours. Cost may vary slightly with your setup and usage. We confirm it during the audit.' }
      ],
      contrast: [
        { before: 'Numbers in five tools that do not agree', after: 'One set of metrics every team shares' },
        { before: 'Reports nobody opens until something has gone wrong', after: 'A message when something changes, with the reason' },
        { before: 'A question to the analyst, an answer next week', after: 'Ask in plain language and get the answer with the query shown' },
        { before: 'Changes made on a hunch', after: 'Tests with lift and confidence before you roll out' }
      ],
      fit: [
        'You spend about $2,500 or more a month on paid ads.',
        'You have data in two or more places, such as ad platforms, a shop, a CRM or spreadsheets.',
        'Someone on your team makes decisions from those numbers every week.',
        'You want recommendations your team approves, not changes made behind your back.'
      ],
      notFit: [
        'You want a one-off dashboard with no questions or follow-up.',
        'You expect changes to be made in your accounts without anyone approving them.',
        'You have no data yet. Start by tracking it, then come back.'
      ],
      faq: [
        { q: 'What do you need from us to start?', a: 'A 20-minute call and read-only access to your ad accounts, your shop or CRM, and your analytics. No access is needed to book.' },
        { q: 'Do you change anything in our accounts?', a: 'No. WaziGrowth recommends an action with the reason and the expected result. Your team approves it and carries it out.' },
        { q: 'Where does our data live?', a: 'In a warehouse in your name, or where it already is. You choose what we can see and can remove access at any time.' },
        { q: 'How soon do we see a first result?', a: 'If your data is in good shape, the audit is delivered in 7 days from the day we have access, with a walkthrough of the findings. If it is not ready, we first consolidate it from your platforms, agreed and priced separately based on your setup, then run the audit.' },
        { q: 'What if our data is not in one place, or we are missing some?', a: 'That is the usual starting point. We get the data from your platforms with read-only access or simple exports, set up recording for what is missing, and gather enough data. That work is agreed and priced with you based on your infrastructure. The 7-day, $900 audit runs once the data is in.' },
        { q: 'How is this different from a spend report?', a: 'A spend report says what was spent. The audit reads your ad and creative performance against your real orders and leads, and tells you what is driving results, what is not, where the platforms and your sales disagree, and what to do next.' },
        { q: 'What does it cost?', a: 'The Ads Data Intelligence Audit is $900 when your data is ready. Consolidating data first, if needed, is agreed separately based on your setup. The 90-Day Profit Sprint starts at $3,500 and the Monthly Profit Partner from $700 a month, both scoped from the audit. Each cost may vary slightly with your setup and usage, and we confirm it during the audit.' },
        { q: 'Can we trust the answers?', a: 'Every chat answer shows the metric definition and the query behind it, so your team can check it.' }
      ],
      promises: [
        { t: 'Find the insight', d: 'Ranked by what it is worth' },
        { t: 'Fix it', d: 'You approve every move' },
        { t: 'Ask why', d: 'Plain answers, working shown' }
      ],
      sources: ['Warehouses', 'Databases', 'Ad platforms', 'CRMs', 'Spreadsheets', 'Any API'],
      ctaPrimary: 'Book the Ads Data Intelligence Audit',
      demoTitle: 'Your briefing, Wednesday morning',
      kpis: [
        { label: 'Sources', value: '6 connected', note: 'ads, shop, CRM, database, sheets' },
        { label: 'Last refresh', value: '06:00', note: 'daily schedule' },
        { label: 'Waiting', value: '3 actions', note: 'for your approval' }
      ],
      feedLabel: 'Insights and recommended actions',
      actionLabel: 'Do this',
      approveLabel: 'Approve',
      doneLabel: 'Approved. Undo',
      pendingText: 'Waiting for your approval.',
      doneText: 'Approved and marked for your team to carry out.',
      feed: [
        { tone: 'crit', tag: 'Act now', impact: 'Saves about $140 a week', insight: 'CPA rose 38% on Tuesday. TikTok spend doubled after a budget change while conversions stayed flat.', action: 'Cut the TikTok daily budget back to $92 and pause two ad sets.' },
        { tone: 'ok', tag: 'Opportunity', impact: 'About 25 to 35 more orders', insight: 'Google brand search is under its budget cap and has the lowest CPA this month.', action: 'Move $310 from TikTok to Google brand search.' },
        { tone: 'ok', tag: 'Test result', impact: 'About 14% more conversions', insight: 'Free delivery over $25 won after 14 days: 3.2% against 2.8%, at 96% confidence.', action: 'Roll it out to all customers.' }
      ],
      chat: [
        { q: 'What changed in revenue since last week?', a: 'Revenue is up 9%. Almost all of it comes from repeat customers in the Shopify orders, while new-customer revenue is flat and ad spend rose 14%.', d: 'Revenue from the orders table, week over week, split by first-order flag. Spend from the ad platform tables.' },
        { q: 'Did the free-delivery test win?', a: 'Variant B converted at 3.2% against 2.8% for the control, with 96% confidence after 14 days. It meets your rule to roll out.', d: 'Two-proportion test on orders per session. Rule set at 95% confidence and a 7-day minimum.' },
        { q: 'Which leads are going cold?', a: 'Nineteen leads have had no reply in 10 days, and fourteen of them came from the same campaign. Suggested action: send the follow-up sequence and review that landing page.', d: 'CRM leads with last activity older than 10 days, joined to campaign source.' }
      ],
      howTitle: 'We speak up when something matters, and recommend the next action.',
      howSub: 'Reports wait for someone to open them. WaziGrowth watches your data on the schedule you choose and tells your team when something changes, why it changed, and what to do about it.',
      insights: ['Trends, growth and anomalies across every source you connect', 'Joins between systems, such as ad spend to orders to repeat purchases', 'Metric definitions your whole team shares', 'Data quality checks, so a broken feed is caught before it drives a decision'],
      actions: ['A recommended next step with the reason and the expected range', 'Experiments you can set up, run and read with confidence', 'Alerts when a metric moves outside its normal range', 'Every action waits for a person to approve it'],
      outputs: ['Dashboards with a login for each team', 'Briefings by email or Slack on your schedule', 'Reports and review packs', 'Chat with your data, with the definition shown'],
      pushes: [
        { via: 'Slack alert', when: 'Tue 07:02', text: 'CPA is up 38% since yesterday. TikTok spend doubled and conversions did not. Recommended: cut the TikTok daily budget. Review and approve in the dashboard.' },
        { via: 'Email briefing', when: 'Mon 08:00', text: 'Last week revenue rose 9%, new-customer revenue was flat. Three actions are waiting for you.' },
        { via: 'Dashboard', when: 'Wed 14:20', text: 'The free-delivery test reached 96% confidence. Variant B wins. Roll it out?' }
      ],
      connectTitle: 'If it holds data, we can usually connect it.',
      connectors: [
        { t: 'Warehouses and databases', tools: 'BigQuery · Snowflake · Postgres · MySQL · Redshift', d: 'Read-only access to the tables you choose. The data stays where it is.' },
        { t: 'Ad and web platforms', tools: 'Google Ads · Meta · TikTok · Bing · GA4', d: 'Spend, clicks and conversions pulled on your schedule and kept as history.' },
        { t: 'Commerce and payments', tools: 'Shopify · WooCommerce · payment and mobile money exports', d: 'Orders, customers and refunds tied back to the campaigns that drove them.' },
        { t: 'CRM and sales', tools: 'HubSpot · Salesforce · Zoho', d: 'Leads, deals and stages, so marketing and sales read from the same numbers.' },
        { t: 'Files and sheets', tools: 'CSV · Excel · Google Sheets', d: 'Upload or link the spreadsheet your team already keeps. Refreshed on a schedule.' },
        { t: 'Anything with an API', tools: 'REST · webhooks · custom exports', d: 'If a system can send data, we build the connector and document it for you.' }
      ],
      expTitle: 'Test a change before you commit to it.',
      expSteps: [
        { when: 'Define', what: 'State the change, the metric it should move and how much of a lift counts as a win.' },
        { when: 'Run', what: 'Split traffic or customers between control and variant. Exposure is tracked from your own data.' },
        { when: 'Measure', what: 'See lift, confidence and sample size as results arrive, with the test used shown.' },
        { when: 'Decide', what: 'Roll out, extend or stop. The decision and the evidence are saved for the team.' }
      ],
      cadTitle: 'Chat with your data at the pace your team works.',
      cadDefault: 2,
      cadence: [
        { name: 'Live', d: 'Where a source supports it, questions run against the latest data it makes available. Some platforms limit how often data can be pulled.', ex: 'Best for spend checks during a campaign launch or a sales event.' },
        { name: 'Hourly', d: 'Sources refresh every hour. Alerts fire as soon as a metric moves out of range.', ex: 'Best for order volume, stock and same-day performance.' },
        { name: 'Daily', d: 'Data refreshes overnight and the morning briefing is ready before your team starts.', ex: 'Best for pacing, orders and pipeline reviews.' },
        { name: 'Weekly', d: 'A fresh view each week, with what changed and what to do about it.', ex: 'Best for Monday team reviews and experiment readouts.' },
        { name: 'Monthly', d: 'A full month, closed and reconciled, with trends against last month and last year.', ex: 'Best for board packs, client reports and budget reviews.' },
        { name: 'On demand', d: 'Upload a file or point us at a source and ask. Nothing runs on a schedule.', ex: 'Best for one-off questions and audits.' }
      ],
      channels: [
        { name: 'Dashboard', d: 'Chat inside your WaziGrowth dashboard, with charts and tables in the answer.' },
        { name: 'Email', d: 'Reply to your briefing with a question and get the answer by return email.' },
        { name: 'Slack', d: 'Ask in a channel or a direct message and get the answer where your team already works.' },
        { name: 'WhatsApp', d: 'Short answers sent to a phone message app on request, with a link to the full view.' }
      ],
      waysTitle: 'Wherever your data lives, there is a way in.',
      paths: [
        { name: 'Data in a warehouse', who: 'Teams that already keep their data in one place.', pitch: 'We connect read-only to your warehouse, agree the metric definitions with you, and put insights, actions, experiments and chat on top. Nothing leaves your environment.', steps: [
          { when: 'Week 1', what: 'Review your tables and agree on metric definitions.' },
          { when: 'Week 2', what: 'Build the metrics layer, dashboards and alerts.' },
          { when: 'Week 3 on', what: 'Chat, briefings and experiments on the schedule you choose.' }
        ] },
        { name: 'Data in tools and apps', who: 'Teams whose data sits in ad platforms, CRMs and commerce tools.', pitch: 'We connect each tool, land the data in a warehouse that you own, join it across systems, and add the same insights, actions and chat on top.', steps: [
          { when: 'Week 1', what: 'Connect your sources read-only and load the history.' },
          { when: 'Week 2', what: 'Clean and join the data. Agree on metrics and launch the first dashboard.' },
          { when: 'Week 3 on', what: 'Chat, experiments and briefings, with new sources added as you need them.' }
        ] },
        { name: 'Data in files', who: 'Teams that run on spreadsheets and exports.', pitch: 'Start with the files you already have. We clean and combine them, set up a refresh schedule, and your team can chat with the result straight away. Connect live systems later.', steps: [
          { when: 'Day 1', what: 'Share your files and the questions you want answered.' },
          { when: 'Week 1', what: 'Clean, combine and define the metrics.' },
          { when: 'Ongoing', what: 'Refresh on your schedule as new files arrive.' }
        ] }
      ],
      trustTitle: 'You stay in control of your data and your decisions.',
      trust: [
        { t: 'You pick the data', d: 'We read only the tables, files and accounts you approve, and you can remove access at any time.' },
        { t: 'Your environment', d: 'Data lands in a warehouse in your name, or stays where it already is.' },
        { t: 'Answers you can check', d: 'Every answer shows the metric definition and the query behind it, so a wrong number is caught, not trusted.' },
        { t: 'People approve actions', d: 'We recommend. Your team decides and carries out every change. Nothing is changed in your accounts for you.' },
        { t: 'Who sees what is agreed', d: 'Access for each person and team is agreed in writing before we start, and data checks run before a number reaches a decision.' },
        { t: 'You can leave cleanly', d: 'If we stop working together, you keep the warehouse, the models and the documentation.' }
      ],
      ctaTitle: 'Find out what your ad data is telling you.',
      offers: [
        { t: 'Book the Ads Data Intelligence Audit', d: 'A 20-minute call to confirm the audit fits your business. $900. Cost may vary slightly with your setup and usage. We confirm it during the audit.', cta: 'Book a time', kind: 'cal', more: ['20 minutes, no access needed', 'You get: a written scope and a timeline'] },
        { t: 'Not sure yet?', d: 'Email your monthly ad spend and the platforms you use. We reply with where we would look first, at no charge.', cta: 'Email your numbers', kind: 'mail', subject: 'Ad spend question', msg: 'Hello WaziGrowth, we spend about $[amount] a month on [Meta / Google / TikTok]. Our main concern is [concern]. Where would you look first?', more: ['No obligation', 'You get: our first view of where to look'] }
      ]
    },
    {
      id: 'marketing',
      name: 'Marketing Analytics',
      instLabel: 'Ad spend',
      instCta: { t: 'Get this on your ad data', kind: 'mail', subject: 'Ad spend audit enquiry', msg: 'Hello WaziGrowth, I would like a fixed-price ad spend audit. We spend about $[amount] a month on [platforms], and our main question is [question].' },
      navCta: 'Book a tracking check',
      audience: 'For agencies, lead-gen and e-commerce brands',
      blurb: 'Your ad platforms in one warehouse you own, with same-day alerts and recommended moves.',
      eyebrow: 'For agencies, lead-gen and e-commerce brands',
      headline: 'Every shilling of ad spend, one version of the truth.',
      sub: 'Marketing Analytics connects your ad platforms to a warehouse you own, flags what needs attention the same day, and recommends the next move with the reason. Ask your numbers anything, whenever you like.',
      promises: [
        { t: 'One source', d: 'Google, Meta, TikTok and Bing together' },
        { t: 'Same-day alerts', d: 'Pacing, CPA spikes, tracking breaks' },
        { t: 'Chat', d: 'Plain English, definitions shown' }
      ],
      sources: ['Google Ads', 'Meta', 'TikTok', 'Bing', 'More on request'],
      ctaPrimary: 'Book a tracking check',
      demoTitle: 'Your briefing, this month',
      kpis: [
        { label: 'MTD spend', value: '$10,900', note: 'of $12,800 target to date' },
        { label: 'Blended CPA', value: '$9.10', note: 'across four platforms' },
        { label: 'Tracking', value: '1 break', note: 'Bing tag not firing' }
      ],
      feedLabel: 'Insights and recommended actions',
      actionLabel: 'Do this',
      approveLabel: 'Approve',
      doneLabel: 'Approved. Undo',
      pendingText: 'Waiting for your approval.',
      doneText: 'Approved and marked for your team to carry out.',
      feed: [
        { tone: 'crit', tag: 'Act now', impact: 'Restores Bing reporting', insight: 'Bing conversions have read zero since Monday. The conversion tag stopped firing.', action: 'Re-add the Bing conversion tag. We provide the exact snippet.' },
        { tone: 'warn', tag: 'Over pace', impact: 'Brings the month back to target', insight: 'TikTok is 18% over pace and conversions are flat.', action: 'Lower the TikTok daily cap from $110 to $85.' },
        { tone: 'ok', tag: 'Opportunity', impact: 'About 25 to 35 more orders', insight: 'Google brand search is under its cap and has the lowest CPA this month.', action: 'Raise its cap by $310.' }
      ],
      chat: [
        { q: 'Which campaigns really make money?', a: 'Three of eleven campaigns return more than they cost once duplicate conversions are removed. Meta prospecting is the largest spender and sits below break-even.', d: 'ROAS = attributed revenue ÷ spend. Orders deduplicated by order ID across platforms, 7-day click window.' },
        { q: 'Why did CPA jump on Tuesday?', a: 'CPA rose 38% day over day. TikTok spend was 2.1 times higher after a budget change while conversions stayed flat, and the Bing tag stopped firing so Bing read as zero.', d: 'CPA = spend ÷ conversions, per day and platform, in dollars.' },
        { q: 'Where should budget move next week?', a: 'Suggested: move $310 from TikTok (over pace, flat conversions) to Google brand search (under its cap, lowest CPA). Waiting for your approval. Nothing changes in the ad accounts until your team applies it.', d: '28-day CPA and impression share. Shown as an action with an expected range.' }
      ],
      howTitle: 'Every number comes with what to do about it.',
      howSub: 'Dashboards wait for someone to look. We watch your accounts on the schedule you choose and tell your team what changed, why, and what to do next.',
      insights: ['Pacing against target, by platform and campaign', 'Period-over-period and year-over-year growth', 'CPA and ROAS anomalies, flagged when the new data arrives', 'Tracking breaks: missing tags, UTM gaps, mismatched conversions'],
      actions: ['Shift budget between campaigns, with the reason and expected range', 'Pause or refresh fatigued creative', 'Fix a tracking gap, with the exact tag or rule to change', 'Every action waits for your approval'],
      outputs: ['Live dashboard with a client login', 'Monday briefing by email or Slack', 'Monthly review pack', 'Chat with your data, with the metric definition shown'],
      pushes: [
        { via: 'Slack alert', when: 'Tue 07:02', text: 'Bing conversions have read zero since Monday. The tag stopped firing. Here is the fix.' },
        { via: 'Email briefing', when: 'Mon 08:00', text: 'Spend is 4% under target for the month. Three actions are waiting for you.' },
        { via: 'Dashboard', when: 'Thu 11:40', text: 'TikTok is 18% over pace with flat conversions. Lower the daily cap to $85?' }
      ],
      cadTitle: 'Ask about your ad spend whenever you need to.',
      cadDefault: 2,
      cadence: [
        { name: 'Live', d: 'Where a platform supports it, spot checks use the latest data it makes available. Platforms limit how often data can be pulled.', ex: 'Best for launch days and big sales.' },
        { name: 'Hourly', d: 'Platforms and your shop sync every hour, and alerts fire when spend or CPA moves out of range.', ex: 'Best for flash sales and new campaign launches.' },
        { name: 'Daily', d: 'Data refreshes overnight and the pacing briefing is ready before your team starts.', ex: 'Best for day-to-day account management.' },
        { name: 'Weekly', d: 'A Monday view of what changed, what to fix and what to test.', ex: 'Best for team reviews and client calls.' },
        { name: 'Monthly', d: 'The month closed and reconciled, with pacing against target and year-over-year growth.', ex: 'Best for client reports and budget resets.' },
        { name: 'On demand', d: 'Connect an account or upload an export and ask. Nothing runs on a schedule.', ex: 'Best for audits and pitches.' }
      ],
      channels: [
        { name: 'Dashboard', d: 'Chat inside your WaziGrowth dashboard, with charts and tables in the answer.' },
        { name: 'Email', d: 'Reply to your briefing with a question and get the answer by return email.' },
        { name: 'Slack', d: 'Ask in a channel or a direct message and get the answer where your team already works.' },
        { name: 'WhatsApp', d: 'Short answers sent to a phone message app on request, with a link to the full view.' }
      ],
      waysTitle: 'Already have a warehouse, or need one built?',
      paths: [
        { name: 'You have a warehouse', who: 'Larger e-commerce brands, funded lead-gen companies and agencies with a data person.', pitch: 'You have done the hard part and your data is in one place. We add a tested metrics layer so everyone uses the same numbers, same-day alerts, and a chat that shows how each answer was calculated. Nothing leaves your warehouse and we need read access only.', steps: [
          { when: 'Week 1', what: 'Audit your tables, find gaps and mismatches, and agree on metric definitions.' },
          { when: 'Week 2', what: 'Build the metrics layer, the pacing and performance dashboard, and alert rules.' },
          { when: 'Week 3 on', what: 'Chat, the weekly briefing and a monthly review.' }
        ] },
        { name: 'You need one built', who: 'Most SMEs, agencies and growing e-commerce brands.', pitch: 'Your numbers live in four dashboards that do not agree. In about two weeks we connect your ad platforms to a warehouse that you own, clean the data, and put a dashboard, alerts and an AI chat on top. If you ever leave, the data stays yours.', steps: [
          { when: 'Week 1', what: 'Connect accounts read-only, set up the warehouse and load 12 to 24 months of history.' },
          { when: 'Week 2', what: 'Normalise naming, UTMs, currency and attribution windows. Launch the dashboard.' },
          { when: 'Week 3 on', what: 'Weekly briefing, alerts, chat and a monthly review.' }
        ] },
        { name: 'You are an agency', who: 'Agencies managing 5 to 30 clients without an analytics engineer.', pitch: 'Your clients keep asking for better reporting. We become your white-label data team. We plug into each client’s ad accounts, produce reports under your brand, and give your account managers a chat tool to answer client questions in minutes.', steps: [
          { when: 'Week 1', what: 'Connect your first clients read-only and agree on a shared report layout.' },
          { when: 'Week 2', what: 'Reports under your brand. Chat tool live for your account managers.' },
          { when: 'Ongoing', what: 'New clients are added as you win them, each with its own isolated data.' }
        ] }
      ],
      trustTitle: 'Read-only, and your data stays yours.',
      trust: [
        { t: 'Read-only access', d: 'We read your ad accounts. We never change a campaign. Your team applies each action you approve.' },
        { t: 'You own the warehouse', d: 'Data sits in a warehouse in your name. If we part ways, you keep it all.' },
        { t: 'Shown working', d: 'Every answer links to the metric definition and the query behind it.' }
      ],
      ctaTitle: 'Two low-risk ways to begin.',
      offers: [
        { t: 'Tracking health check', d: 'A 15-minute call. We look at how your ad platforms and conversion tracking are set up and point out what is missing or mismatched. No access is needed to book.', cta: 'Book a time', kind: 'cal', more: ['15 minutes, no access needed','You get: a short list of tracking gaps to fix'] },
        { t: '2-week pilot', d: 'One or two platforms, a pacing dashboard and a five-findings report, with chat live for your team.', cta: 'Ask about a pilot by email', kind: 'mail', subject: 'Marketing Analytics pilot enquiry', msg: 'Hello WaziGrowth, I would like to ask about a Marketing Analytics pilot.', more: ['2 weeks','You provide: read-only access to one or two ad platforms','You get: a pacing dashboard, five findings and chat for your team'] }
      ]
    },
    {
      id: 'leads',
      name: 'Leads and CRM',
      instLabel: 'Leads and CRM',
      instCta: { t: 'Get this on your pipeline data', kind: 'mail', subject: 'Lead and pipeline audit enquiry', msg: 'Hello WaziGrowth, I would like a fixed-price audit of our lead pipeline. We use [CRM], get about [number] leads a month, and our main question is [question].' },
      demoTitle: 'Your pipeline, Monday morning',
      kpis: [
        { label: 'New leads', value: '212', note: 'last 7 days, 5 sources' },
        { label: 'Lead to sale', value: '6.4%', note: 'was 8.1% last month' },
        { label: 'Going cold', value: '19 leads', note: 'no reply in 10 days' }
      ],
      feedLabel: 'Insights and recommended actions',
      actionLabel: 'Do this',
      approveLabel: 'Approve',
      doneLabel: 'Approved. Undo',
      pendingText: 'Waiting for your approval.',
      doneText: 'Approved and marked for your team to carry out.',
      feed: [
        { tone: 'crit', tag: 'Act now', impact: 'Recovers about 6 sales a month', insight: 'Nineteen leads have had no reply in 10 days, and fourteen came from the same campaign.', action: 'Send the follow-up sequence today and review that landing page form.' },
        { tone: 'warn', tag: 'Slow response', impact: 'Lifts lead to sale', insight: 'Leads answered within one hour close at 11%. Leads answered the next day close at 3%.', action: 'Route new leads to the on-duty rep and alert after 30 minutes.' },
        { tone: 'ok', tag: 'Opportunity', impact: 'Lower cost per sale', insight: 'Referral leads close at 14% but make up only 9% of new leads.', action: 'Add a referral prompt to the post-sale email.' }
      ],
      chat: [
        { q: 'Which leads are going cold?', a: 'Nineteen leads have had no reply in 10 days, and fourteen of them came from the same campaign. Suggested action: send the follow-up sequence and review that landing page.', d: 'CRM leads with last activity older than 10 days, joined to campaign source.' },
        { q: 'Which source closes best?', a: 'Referrals close at 14%, the highest of five sources. Paid social is the largest source at 4%.', d: 'Closed-won deals divided by leads created in the period, grouped by lead source.' },
        { q: 'Why did lead to sale drop?', a: 'It fell from 8.1% to 6.4%. Median first response time rose from 52 minutes to 9 hours after a staffing change, and slow-response leads close at a third of the rate.', d: 'Lead to sale by response-time band, compared across the last two months.' }
      ]
    },
    {
      id: 'fraud',
      instLabel: 'Loans and SACCOs',
      instCta: { t: 'Ask about a scoped audit', kind: 'mail', subject: 'Fraud and anomaly audit enquiry', msg: 'Hello WaziGrowth, I would like to ask about a fraud and anomaly audit for our institution.' },
      name: 'Fraud & Anomaly Detection',
      navCta: 'Book a scoping call',
      audience: 'For SACCOs and microfinance institutions',
      blurb: 'A scoped audit that ranks suspicious members and loans, with a suggested check for each.',
      eyebrow: 'For SACCOs and microfinance institutions',
      headline: 'Find the members and loans that do not add up.',
      sub: 'A scoped audit on an anonymised export of your member and loan data. We surface duplicate identities, loan stacking, ghost borrowers and unusual approvals, rank them by risk, and recommend the next check for each.',
      promises: [
        { t: 'Ranked cases', d: 'Highest risk first, with evidence' },
        { t: 'Next steps', d: 'A suggested check for every flag' },
        { t: 'Chat', d: 'Ask about any finding or member group' }
      ],
      sources: ['Member register', 'Loan book', 'Transactions', 'Repayments', 'More on request'],
      ctaPrimary: 'Book a scoping call',
      demoTitle: 'Flagged for review',
      kpis: [
        { label: 'Records scanned', value: '48,200', note: 'members, loans, transactions' },
        { label: 'Flagged', value: '137', note: 'ranked by risk score' },
        { label: 'Linked clusters', value: '9', note: 'by phone or ID number' }
      ],
      feedLabel: 'Findings and suggested checks',
      actionLabel: 'Next check',
      approveLabel: 'Assign for review',
      doneLabel: 'Assigned. Undo',
      pendingText: 'Not yet assigned. A flag is a lead for your team to check, not a finding.',
      doneText: 'Assigned to a reviewer on your team for follow-up.',
      feed: [
        { tone: 'crit', tag: 'Review first', impact: 'Highest risk score', insight: 'Six members across two branches share one phone number, and four of them took loans within ten days.', action: 'Review the six files together and check who approved each loan.' },
        { tone: 'warn', tag: 'Review', impact: '11 members', insight: 'Eleven members hold loans from three or more lenders inside 30 days. Seven already have a late repayment.', action: 'Add a lender-check step before approval.' },
        { tone: 'warn', tag: 'Pattern to check', impact: '41% of flagged loans', insight: 'Two approvers account for 41% of flagged loans against 18% of all loans.', action: 'Have the committee sample their approvals. This is a pattern to review, not a finding.' }
      ],
      chat: [
        { q: 'Which members share a phone number?', a: 'Six members across two branches share one phone number, and four of them took loans within the same ten days. Listed with their approvers for review.', d: 'Phone numbers normalised to one format, then matched. Identity fields are hashed in the working copy.' },
        { q: 'Is anyone borrowing from several lenders at once?', a: 'Eleven members show loans from three or more lenders inside a 30-day window. Seven of them have a repayment already late.', d: 'Loan starts per member per 30-day window, joined to repayment status.' },
        { q: 'Which approvers sign off the most flagged loans?', a: 'Two approvers account for 41% of flagged loans against 18% of all loans. That is a pattern to review, not a finding of wrongdoing.', d: 'Share of flagged loans per approver compared with their share of all approvals.' }
      ],
      howTitle: 'Every flag comes with the next step.',
      howSub: 'A list of suspicious records is not enough. For each flag we show the evidence, how serious it looks, and the check your team should do next.',
      insights: ['Duplicate ID numbers and phone numbers across members', 'Loan stacking and rapid repeat borrowing', 'Ghost borrowers and dormant accounts that suddenly move', 'Round-trip deposits and unusual approval patterns'],
      actions: ['A ranked case list with the evidence behind each flag', 'A suggested check for the credit committee on every case', 'Rules you can keep running on new data', 'Every flag is a lead for a person to review, never a verdict'],
      outputs: ['Audit report for the board', 'Case list your team can work through', 'Monthly anomaly briefing', 'Chat with the findings'],
      pushes: [
        { via: 'Audit report', when: 'End of week 3', text: 'A ranked list of 137 flagged cases, nine linked clusters, and a short summary for the board.' },
        { via: 'Email briefing', when: 'Month end', text: 'Four new flags since the last export. One links to an existing cluster. Evidence attached.' },
        { via: 'Dashboard', when: 'Any time', text: 'Open a case to see the linked members, loans and the evidence behind the flag.' }
      ],
      cadTitle: 'Ask about your findings on your own schedule.',
      cadDefault: 0,
      cadence: [
        { name: 'On demand', d: 'Upload an anonymised export and ask. Each export is its own audit.', ex: 'Best for the first audit and one-off investigations.' },
        { name: 'Weekly', d: 'For larger loan books: a fresh export each week and a short list of new flags.', ex: 'Best for institutions with high loan volumes.' },
        { name: 'Monthly', d: 'The same checks on each month-end export, with new flags ranked.', ex: 'Best for the credit committee and board cycle.' },
        { name: 'Quarterly', d: 'A full re-run each quarter, with trends against the last audit.', ex: 'Best for audit and risk committee reviews.' }
      ],
      channels: [
        { name: 'Dashboard', d: 'Chat inside a secure dashboard. Answers refer to case numbers, not member names.' },
        { name: 'Email', d: 'Briefings go to named people on your team only. Identity fields stay hashed.' }
      ],
      waysTitle: 'An audit first, then monitoring if you want it.',
      paths: [
        { name: 'One-off audit', who: 'SACCOs and microfinance institutions, including those regulated by SASRA and the Central Bank of Kenya.', pitch: 'You send an anonymised export. We run the checks and hand your board a ranked case list and a short report. No integration and no access to your systems.', steps: [
          { when: 'Week 1', what: 'Sign an NDA and a data processing agreement. Export and anonymise the data.' },
          { when: 'Week 2', what: 'Run the checks and walk through the flagged cases with your team.' },
          { when: 'Week 3', what: 'Board report, case list and handover.' }
        ] },
        { name: 'Ongoing monitoring', who: 'Institutions that want new problems caught early.', pitch: 'After the audit, the same checks run on each new export. New duplicate identities, stacked loans and unusual approvals appear in a short briefing before they grow.', steps: [
          { when: 'Month 1', what: 'Turn the audit checks into rules that run on each new export.' },
          { when: 'Monthly', what: 'A briefing of new flags, ranked, with the evidence for each.' },
          { when: 'Quarterly', what: 'Review of the rules with your risk or audit committee.' }
        ] }
      ],
      trustTitle: 'Legal groundwork comes before any member data.',
      trust: [
        { t: 'Agreed in writing first', d: 'We work within the Data Protection Act 2019. An NDA and a data processing agreement are signed before any data moves.' },
        { t: 'Anonymised exports', d: 'Identity fields are hashed in our working copy. We do not need access to your live systems.' },
        { t: 'People decide', d: 'Every flag is a lead with evidence. Your committee decides what it means.' }
      ],
      ctaTitle: 'Begin with a conversation, not a data transfer.',
      offers: [
        { t: 'Scoping call', d: 'A 20-minute call. We agree what data you hold, what can be exported, and which legal steps come first. No member data is shared on this call.', cta: 'Book a time', kind: 'cal', more: ['20 minutes, no member data shared','You get: a written scope and the legal steps to complete first'] },
        { t: 'Scoped audit', d: 'Anonymised export in. Ranked case list and board report out.', cta: 'Ask about an audit by email', kind: 'mail', subject: 'Fraud and anomaly audit enquiry', msg: 'Hello WaziGrowth, I would like to ask about a fraud and anomaly audit for our institution.', more: ['Starts once legal steps are complete','You provide: an anonymised export','You get: a ranked case list and a board report'] }
      ]
    }
  ];

  var state = { saWeek: 'all', saPlat: 'Meta', saCamp: 'all', sa: 0, saAns: -1, saText: '', product: 'analytics', inst: 'analytics', path: 0, chat: 0, cad: 2, chan: 0, spend: 1, pct: 1, done: {}, lead: {}, leadStatus: '', leadMsg: '' };

  // ---------- helpers ----------
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function find(id) {
    for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i];
    return PRODUCTS[0];
  }
  function active() { return find(state.product); }
  function each(list, fn) { return list.map(fn).join(''); }
  function chip(action, i, label, on, extra) {
    return '<button type="button" class="chip ' + (extra || '') + (on ? ' on' : '') + '" data-action="' + action +
      '" data-i="' + i + '" data-key="' + action + '-' + i + '" aria-pressed="' + on + '">' + esc(label) + '</button>';
  }
  function ext(href, cls, label) {
    return '<a class="' + cls + '" href="' + esc(href) + '" target="_blank" rel="noopener">' + esc(label) + '</a>';
  }

  // ---------- sections ----------
  function header(p) {
    return '<div class="wrap nav"><a class="logo" href="./" aria-label="WaziGrowth home"><span class="mark" aria-hidden="true">WG</span>Wazi<span>Growth</span></a>' +
      '<nav class="tabs" aria-label="Page sections">' + ext(APP, 'navlink', 'Sample audit') + '<a class="navlink" href="#how">How it works</a><a class="navlink" href="#faq">FAQ</a></nav>' +
      ext(CAL, 'btn btn-dark', p.navCta) + '</div>';
  }

  function briefCard(p) {
    var inst = instance();
    var feed = each(inst.feed, function (f, i) {
      var done = !!state.done[inst.id + '-' + i];
      return '<article class="item"><div class="item-top"><span class="tag tone-' + f.tone + '">' + esc(f.tag) +
        '</span><span class="impact">' + esc(f.impact) + '</span></div>' +
        '<p class="insight">' + esc(f.insight) + '</p>' +
        '<div class="item-action"><p><span class="ml">' + esc(inst.actionLabel) + '</span>' + esc(f.action) + '</p>' +
        '<button type="button" class="btn btn-sm approve' + (done ? ' done' : '') + '" data-action="approve" data-i="' + i +
        '" data-key="approve-' + i + '" aria-pressed="' + done + '">' + esc(done ? inst.doneLabel : inst.approveLabel) + '</button></div>' +
        '<p class="status">' + esc(done ? inst.doneText : inst.pendingText) + '</p></article>';
    });
    return '<div class="brief" id="samples-top"><div class="insts" role="group" aria-label="See it on your kind of data"><span class="mono">See it on</span>' + each(PRODUCTS, function (x, i) { return chip('inst', i, x.instLabel, x.id === inst.id, 'sm'); }) + '</div><div class="brief-head"><h2>' + esc(inst.demoTitle) + '</h2><span class="badge">Sample data</span></div>' +
      '<div class="kpis">' + each(inst.kpis, function (k) {
        return '<div class="kpi"><div class="l">' + esc(k.label) + '</div><div class="v">' + esc(k.value) + '</div><div class="n">' + esc(k.note) + '</div></div>';
      }) + '</div>' +
      '<div class="feed"><div class="feed-label">' + esc(inst.feedLabel) + '</div>' + feed + '</div>' + instCta(inst) + '</div>';
  }

  function hero(p) {
    return '<section class="wrap hero" aria-labelledby="h1">' +
      '<div class="hero-copy">' +
      '<div class="eyebrow mono"><span class="dot"></span><span>' + esc(p.eyebrow) + '</span></div>' +
      '<h1 id="h1">' + esc(p.headline) + '</h1>' +
      '<p class="lede">' + esc(p.sub) + '</p>' +
      (p.pillars ? '<div class="pillars">' + each(p.pillars, function (m) { return '<div class="pillar"><b>' + esc(m.t) + '</b><span>' + esc(m.d) + '</span></div>'; }) + '</div>' : '') +
      '<div class="cta-row">' + ext(CAL, 'btn btn-dark', p.ctaPrimary) + ext(APP, 'btn btn-outline', 'See a sample audit') + (VIDEO ? ext(VIDEO, 'btn btn-outline', 'Watch the 60-second walkthrough') : '') + '</div>' +
      '</div>' +
      truthCard(p) + '</section>';
  }

  function truthCard(p) {
    var t = p.truth;
    if (!t) return '';
    return '<div class="truth"><div class="truth-head"><h2>' + esc(t.title) + '</h2><span class="badge">Sample data</span></div>' +
      '<ul class="truth-rows">' + each(t.rows, function (r) { return '<li><span class="tk mono">' + esc(r.k) + '</span><span class="tt">' + esc(r.t) + '</span><b class="tv">' + esc(r.v) + '</b></li>'; }) + '</ul>' +
      '<div class="truth-gap"><b>' + esc(t.gap.v) + '</b><span>' + esc(t.gap.d) + '</span></div>' +
      '<p class="truth-note">' + esc(t.note) + '</p></div>';
  }

  function briefing(p) {
    return '<section class="wrap briefing" id="briefing"><div class="brief-intro"><div class="mono">After the audit</div><h2 class="h2">If you want the answers every week, this is the briefing.</h2><p class="gd-callout">Sooner or later, you will want every answer about your business from one place. This is that place.</p><p class="lead">Optional. You approve every action, and nothing changes in your accounts until your team applies it.</p></div>' + briefCard(p) + '</section>';
  }

  function founder() {
    var f = FOUNDER;
    return '<section class="wrap founder" id="founder"><div class="fphoto fi" aria-hidden="true">WG</div><div class="fbody">' +
      '<div class="mono">Who you work with</div><h2 class="h3">' + esc(f.title) + '</h2><p>' + esc(f.bio) + '</p>' +
      '<div class="roles">' + each(f.roles, function (r) { return '<div class="rolecard"><b>' + esc(r.t) + '</b><span>' + esc(r.d) + '</span></div>'; }) + '</div>' +
      '</div></section>';
  }

  function cases() {
    if (!CASES.length) return '';
    return '<section class="wrap cases" id="results"><div class="mono">Results</div><h2 class="h2">What changed for our clients.</h2><div class="steps3">' +
      each(CASES, function (c) { return '<article class="s3"><div class="mono">' + esc(c.client) + '</div><h3>' + esc(c.result) + '</h3><p>' + esc(c.story) + '</p></article>'; }) + '</div></section>';
  }

  function instance() { return find(state.inst); }
  function instCta(inst) {
    var c = inst.instCta;
    var link = c.kind === 'mail'
      ? '<a class="btn btn-dark btn-sm" href="mailto:' + EMAIL + '?subject=' + encodeURIComponent(c.subject) + '&amp;body=' + encodeURIComponent(c.msg) + '">' + c.t + '</a>'
      : '<a class="btn btn-dark btn-sm" href="' + esc(CAL) + '" target="_blank" rel="noopener">' + esc(c.t) + '</a>';
    return '<div class="inst-cta"><span>This is a sample. Want it on your data?</span>' + link + '</div>';
  }

  var SPEND = [100000, 500000, 1000000, 5000000];
  var PCT = [5, 10, 15];
  function money(n) { return '$' + Math.round(n).toLocaleString('en-US'); }
  function roi() {
    var s = SPEND[state.spend], pc = PCT[state.pct], yr = s * 12 * pc / 100;
    return '<section class="band soft roi" id="roi"><div class="wrap split">' +
      '<div class="ask-left"><div class="mono">What it could be worth</div><h2 class="h2">Do the sums before you book.</h2>' +
      '<p class="hint">Choose your monthly ad spend and how much of it you think is wasted. The audit replaces this guess with a measured figure.</p>' +
      '<div class="roi-label mono">Monthly ad spend</div><div class="chips">' + each(SPEND, function (v, i) { return chip('spend', i, money(v), i === state.spend); }) + '</div>' +
      '<div class="roi-label mono">Share that may be recoverable</div><div class="chips">' + each(PCT, function (v, i) { return chip('pct', i, v + '%', i === state.pct); }) + '</div></div>' +
      '<div class="roi-out"><div class="mono">Illustration only</div><div class="big">' + money(yr) + ' a year</div>' +
      '<p>' + pc + '% of ' + money(s) + ' a month, over 12 months. This is an arithmetic example, not a forecast or a promise. Your audit measures the real figure from your own data.</p></div></div></section>';
  }

  function offer(p) {
    var o = p.offer;
    if (!o) return '';
    return '<section class="wrap offerbox" id="offer"><div class="ob-main"><div class="mono">The offer</div><h2 class="h2">' + esc(o.name) + '</h2>' +
      '<div class="ob-price"><b>' + esc(o.price) + '</b> ' + esc(o.priceNote) + '</div>' + (o.costNote ? '<p class="ob-cost">' + esc(o.costNote) + '</p>' : '') +
      (o.noData ? '<p class="ob-nodata">' + esc(o.noData) + '</p>' : '') + '<ul class="ob-gets">' + each(o.gets, function (g) { return '<li>' + esc(g) + '</li>'; }) + '</ul>' +
      '<div class="cta-row">' + ext(CAL, 'btn btn-dark', p.ctaPrimary) + '</div></div></section>';
  }

  var SA_TABS = ['Report', 'Insights', 'Cut', 'Move', 'Test', 'Ask the data'];

  function saStats(camps) {
    var by = {}, ts = 0, tr = 0;
    camps.forEach(function (c) { ts += c.s; tr += c.r; var b = by[c.p] || (by[c.p] = { s: 0, r: 0 }); b.s += c.s; b.r += c.r; });
    return { by: by, ts: ts, tr: tr };
  }

  var SA_Q = [
    { q: 'What happens if we cut the three weakest campaigns?', k: 'cut' },
    { q: 'If we move $1,500 to Google Shopping, what could revenue do?', k: 'move' },
    { q: 'Which platform returns the most per $1?', k: 'platform' },
    { q: 'Which campaign costs the most per order?', k: 'cpo' },
    { q: 'What if we raise Google brand search by $500?', k: 'brand' }
  ];

  function saAnswer(k, camps) {
    var st = saStats(camps), f = function (n) { return '$' + Math.round(n).toLocaleString('en-US'); };
    function c(n) { return camps.filter(function (x) { return x.n === n; })[0]; }
    if (k === 'cut') {
      var cut = camps.filter(function (x) { return x.v === 'Cut'; }), cs = 0, cr = 0;
      cut.forEach(function (x) { cs += x.s; cr += x.r; });
      return 'Cutting ' + cut.length + ' campaigns frees ' + f(cs) + ' a month and gives up ' + f(cr) + ' of revenue. Overall return goes from $' + (st.tr / st.ts).toFixed(2) + ' to $' + ((st.tr - cr) / (st.ts - cs)).toFixed(2) + ' per $1, if nothing else changes.';
    }
    if (k === 'move') {
      var a = c('Lookalike buyers'), b = c('Shopping');
      return 'Prediction, not a promise: $1,500 returns about ' + f(1500 * a.x) + ' in Lookalike and about ' + f(1500 * b.x) + ' in Shopping, a gain of about ' + f(1500 * (b.x - a.x)) + ' a month. It assumes Shopping keeps its current return as spend rises, which usually weakens a little.';
    }
    if (k === 'platform') {
      var rows = Object.keys(st.by).map(function (n) { return n + ' $' + (st.by[n].r / st.by[n].s).toFixed(2); }).sort(function (x, y) { return parseFloat(y.split('$')[1]) - parseFloat(x.split('$')[1]); });
      return 'Return per $1 spent: ' + rows.join(', ') + '. Google leads, and TikTok is held back by its two Spark ad sets.';
    }
    if (k === 'cpo') {
      var w = camps.filter(function (x) { return x.o > 0; }).sort(function (x, y) { return y.s / y.o - x.s / x.o; })[0];
      return w.n + ' on ' + w.p + ' costs ' + f(w.s / w.o) + ' per order, against ' + f(st.ts / camps.reduce(function (t, x) { return t + x.o; }, 0)) + ' on average. Two more campaigns spent money and had no orders at all.';
    }
    var br = c('Brand search');
    return 'Prediction, not a promise: at today’s return of $' + br.x.toFixed(2) + ' per $1, $500 would add up to about ' + f(500 * br.x) + ' a month. Brand search is limited by how many people look for you, so expect less. That is why it sits under Test.';
  }

  function sampleAudit(p) {
    var s = p.sampleAudit;
    if (!s) return '';
    function usd(n) { return '$' + Math.round(n).toLocaleString('en-US'); }
    var t = state.sa, body = '';
    if (t === 0) {
      var WEEKS = ['All of November', 'Week 1 · 1–7 Nov', 'Week 2 · 8–14 Nov', 'Week 3 · 15–21 Nov', 'Week 4 · 22–30 Nov'];
      var plats = []; s.camps.forEach(function (c) { if (plats.indexOf(c.p) < 0) plats.push(c.p); });
      var campsFor = s.camps.filter(function (c) { return state.saPlat === 'all' || c.p === state.saPlat; });
      var rows = campsFor.filter(function (c) { return state.saCamp === 'all' || c.n === state.saCamp; }).map(function (c) {
        var sp = 0, od = 0, rv = 0;
        c.w.forEach(function (x, k) { if (state.saWeek === 'all' || +state.saWeek === k) { sp += x[0]; od += x[1]; rv += x[2]; } });
        return { p: c.p, n: c.n, s: sp, o: od, r: rv, v: c.v };
      });
      var T = rows.reduce(function (t2, x) { t2.s += x.s; t2.o += x.o; t2.r += x.r; return t2; }, { s: 0, o: 0, r: 0 });
      function sel(key, label, opts, cur) {
        return '<label class="sa-f"><span>' + label + '</span><select data-sa-filter="' + key + '" data-key="saf-' + key + '">' + each(opts, function (o) { return '<option value="' + esc(o[0]) + '"' + (String(cur) === String(o[0]) ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }) + '</select></label>';
      }
      var wOpts = WEEKS.map(function (w, i) { return [i === 0 ? 'all' : String(i - 1), w]; });
      var pOpts = [['all', 'All platforms']].concat(plats.map(function (x) { return [x, x]; }));
      var cOpts = [['all', 'All campaigns']].concat(campsFor.map(function (c) { return [c.n, c.n]; }));
      body = '<div class="sa-brand"><span class="mark" aria-hidden="true">WG</span><div><b>WaziGrowth</b><span>Ads Data Intelligence Audit · Sample report · November</span></div></div>' +
        '<div class="sa-filters">' + sel('week', 'Date', wOpts, state.saWeek) + sel('plat', 'Platform', pOpts, state.saPlat) + sel('camp', 'Campaign', cOpts, state.saCamp) + '</div>' +
        '<div class="sa-top sa-top4">' + [['Spend', usd(T.s)], ['Orders', String(T.o)], ['Revenue', usd(T.r)], ['Return per $1', T.s ? '$' + (T.r / T.s).toFixed(2) : '–']].map(function (x) { return '<div><div class="mono">' + x[0] + '</div><b>' + x[1] + '</b></div>'; }).join('') + '</div>' +
        '<div class="sa-scroll"><table class="sa-tab"><thead><tr><th>Platform</th><th>Campaign</th><th>Spend</th><th>Orders</th><th>Return per $1</th><th>Action</th></tr></thead><tbody>' +
        (rows.length ? each(rows, function (c) { return '<tr class="v-' + esc(c.v.toLowerCase()) + '"><td>' + esc(c.p) + '</td><td>' + esc(c.n) + '</td><td>' + usd(c.s) + '</td><td>' + c.o + '</td><td>' + (c.s ? '$' + (c.r / c.s).toFixed(2) : '–') + '</td><td><span class="vchip">' + esc(c.v) + '</span></td></tr>'; }) : '<tr><td colspan="6">No campaigns match these filters.</td></tr>') + '</tbody></table></div>';
    } else if (t === 1) {
      body = '<h3 class="sa-h">What the data shows</h3>' + each(s.insights, function (it) { return '<div class="sa-item"><span class="mono">' + esc(it.k) + '</span><b>' + esc(it.h) + '</b><span>' + esc(it.d) + '</span><em>' + esc(it.n) + '</em></div>'; });
    } else if (t >= 2 && t <= 4) {
      var sec = s.sections.filter(function (x) { return x.k === SA_TABS[t]; })[0];
      body = '<h3 class="sa-h">' + esc(sec.t) + '</h3>' + each(sec.items, function (it) { return '<div class="sa-item"><b>' + esc(it.h) + '</b><em>' + esc(it.v) + '</em><span>' + esc(it.d) + '</span></div>'; });
    } else {
      body = '<h3 class="sa-h">Ask anything about this data</h3><p class="sa-hint">Tap a question. Predictions are simple arithmetic on the table, shown as estimates.</p>' +
        '<div class="sa-qs">' + each(SA_Q, function (x, i) { return '<button type="button" class="chip' + (state.saAns === i ? ' on' : '') + '" data-action="saq" data-i="' + i + '" data-key="saq-' + i + '" aria-pressed="' + (state.saAns === i) + '">' + esc(x.q) + '</button>'; }) + '</div>' +
        '<div class="sa-ans" aria-live="polite">' + (state.saAns >= 0 ? '<div class="mono">Answer</div><p>' + esc(saAnswer(SA_Q[state.saAns].k, s.camps)) + '</p>' : (state.saText ? '<p>' + esc(state.saText) + '</p>' : '<p class="sa-hint">Your answer appears here.</p>')) + '</div>' +
        '<form class="sa-form" data-sa-form><label class="sr" for="sa-in">Ask a question</label><input id="sa-in" name="q" type="text" autocomplete="off" placeholder="Type a question, for example: which platform is best?"><button class="btn btn-dark btn-sm" type="submit">Ask</button></form>';
    }
    return '<section class="wrap sa" id="sample-audit"><div class="sa-head"><div class="mono">What the audit looks like</div><h2 class="h2">' + esc(s.title) + '</h2><p class="lead">' + esc(s.sub) + '</p></div>' +
      '<div class="sa-app"><div class="sa-rail" role="tablist" aria-label="Sample audit">' + each(SA_TABS, function (n, i) {
        return '<button type="button" role="tab" class="sa-tabbtn' + (t === i ? ' on' : '') + '" data-action="sa" data-i="' + i + '" data-key="sa-' + i + '" aria-selected="' + (t === i) + '">' + esc(n) + '</button>';
      }) + '</div><div class="sa-pane" role="tabpanel"><span class="tag">Sample data</span>' + body + '</div></div>' +
      '<div class="sa-note">' + esc(s.note) + '</div></section>';
  }

  function getData(p) {
    var g = p.getData;
    if (!g) return '';
    return '<section class="band soft getdata" id="how"><div class="wrap"><div class="mono">Where the data comes from</div><h2 class="h2">' + esc(g.title) + '</h2><p class="lead">' + esc(g.sub) + '</p>' +
      '<ol class="gd-steps">' + each(g.steps, function (x, i) { return '<li><span class="gd-n mono">0' + (i + 1) + '</span><b>' + esc(x.t) + '</b><span>' + esc(x.d) + '</span></li>'; }) + '</ol>' +
      (g.callout ? '<p class="gd-callout">' + esc(g.callout) + '</p>' : '') + '<div class="gd-chips" aria-label="Sources we can pull from">' + each(g.chips, function (x) { return '<span class="gd-chip">' + esc(x) + '</span>'; }) + '</div></div></section>';
  }

  function intel(p) {
    var x = p.intel;
    if (!x) return '';
    return '<section class="wrap intel" id="intel"><div class="mono">What is in it for you</div><h2 class="h2">' + esc(x.title) + '</h2><p class="lead">' + esc(x.sub) + '</p>' +
      '<div class="in-grid"><div class="in-know"><h3>After the audit you will know</h3><ul>' + each(x.know, function (k) { return '<li>' + esc(k) + '</li>'; }) + '</ul></div>' +
      '<div class="in-areas"><h3>Insights you walk away with</h3>' + each(x.areas, function (r) { return '<div class="in-area"><b>' + esc(r.t) + '</b><span>' + esc(r.d) + '</span></div>'; }) + '</div></div></section>';
  }

  function score(p) {
    var s = p.score;
    if (!s) return '';
    return '<section class="band soft score" id="summary"><div class="wrap"><div class="mono">Executive summary</div><h2 class="h2">' + esc(s.title) + '</h2><p class="lead">' + esc(s.sub) + '</p>' +
      '<div class="sc-card"><span class="badge">Sample data</span><div class="sc-left"><div class="mono">Growth Opportunity Score</div><div class="sc-big"><b>' + s.overall + '</b><span>/100</span></div>' +
      '<div class="sc-cats">' + each(s.cats, function (c) { return '<div class="sc-cat"><span>' + esc(c[0]) + '</span><i><em style="width:' + c[1] + '%"></em></i><b>' + c[1] + '</b></div>'; }) + '</div></div>' +
      '<div class="sc-right">' + each(s.items, function (it) { return '<div class="sc-item"><div class="mono">' + esc(it.k) + '</div><p>' + esc(it.v) + '</p></div>'; }) + '</div></div>' +
      '<p class="sc-note">' + esc(s.note) + '</p></div></section>';
  }

  function glance(p) {
    if (!p.contrast) return '';
    return '<section class="band soft glance" aria-label="At a glance"><div class="wrap"><div class="mono">At a glance</div>' +
      '<div class="contrast"><div class="cth">Today</div><div class="cth">With ' + esc(p.name) + '</div>' +
      each(p.contrast, function (r) { return '<div class="cb">' + esc(r.before) + '</div><div class="ca"><span aria-hidden="true">&rarr;</span>' + esc(r.after) + '</div>'; }) +
      '</div></div></section>';
  }

  function fit(p) {
    if (!p.fit) return '';
    return '<section class="wrap fit" id="fit"><div class="lead"><div class="mono">Is this for you?</div><h2 class="h2">A good fit if</h2></div>' +
      '<div class="fitcols one"><div class="fitcol yes"><ul>' + each(p.fit, function (t) { return '<li>' + esc(t) + '</li>'; }) + '</ul></div></div></section>';
  }

  function faq(p) {
    if (!p.faq) return '';
    return '<section class="wrap faq" id="faq"><div class="mono">Questions buyers ask</div><div class="faqlist">' +
      each(p.faq, function (f) { return '<details><summary>' + esc(f.q) + '</summary><p>' + esc(f.a) + '</p></details>'; }) + '</div></section>';
  }

  function ladder(p) {
    if (!p.ladder) return '';
    return '<section class="wrap ladder" id="ladder"><div class="lead"><div class="mono">How we work with you</div><h2 class="h2">' + esc(p.ladderTitle) + '</h2></div>' +
      '<div class="steps3">' + each(p.ladder, function (s) {
        return '<article class="s3"><div class="mono">' + esc(s.n) + '</div><h3>' + esc(s.t) + '</h3><p>' + esc(s.d) + '</p><p class="m">' + (s.from ? '<span class="from">' + esc(s.from) + '</span> ' : '') + esc(s.m) + '</p></article>';
      }) + '</div>' + '<div class="cta-row">' + ext(CAL, 'btn btn-dark', p.ctaPrimary) + '</div></section>';
  }

  function crossLinks(p) {
    var others = PRODUCTS.filter(function (x) { return x.id !== p.id; });
    return '<section class="band soft" style="padding-block:56px"><div class="wrap cross">' +
      '<div class="lead stack"><div class="mono">One platform, ready-made for your team</div>' +
      '<h2>Start with the solution built for you, or connect any data.</h2></div>' +
      '<div class="cards">' + each(others, function (x) {
        return '<div class="xcard"><h3>' + esc(x.name) + '</h3><div class="aud">' + esc(x.audience) + '</div><p>' + esc(x.blurb) +
          '</p><button type="button" class="btn btn-outline btn-sm" data-action="product" data-id="' + x.id + '" data-key="x-' + x.id + '">Open this solution</button></div>';
      }) + '</div></div></section>';
  }

  function ask(p) {
    var inst = instance();
    var c = inst.chat[Math.min(state.chat, inst.chat.length - 1)];
    return '<section class="band tan" id="chat"><div class="wrap split">' +
      '<div class="ask-left"><div class="mono">Ask your data</div>' +
      '<h2 class="h2">Ask in plain English. See how the answer was worked out.</h2>' +
      '<p class="hint">Try a question. Your team can ask any time, on the schedule you choose.</p>' +
      '<div class="qs">' + each(inst.chat, function (x, i) { return chip('chat', i, x.q, i === state.chat, 'q'); }) + '</div></div>' +
      '<div class="answer"><div class="mono on-dark">Answer · sample data</div><p class="a">' + esc(c.a) +
      '</p><p class="d"><b>How this was calculated</b> &nbsp;' + esc(c.d) + '</p></div></div></section>';
  }

  function how(p) {
    function col(title, sub, list, hot) {
      return '<div class="col' + (hot ? ' hot' : '') + '"><h3>' + title + '</h3><div class="sub">' + sub + '</div>' +
        each(list, function (x) { return '<div class="li">' + esc(x) + '</div>'; }) + '</div>';
    }
    return '<section class="band dark" id="how"><div class="wrap">' +
      '<div class="how-head"><div class="mono on-dark">How it works</div><h2>' + esc(p.howTitle) + '</h2><p>' + esc(p.howSub) + '</p></div>' +
      '<div class="cols">' +
      col('Insights', 'We tell you what is happening', p.insights, false) +
      col('Actions', 'We tell you what to do about it', p.actions, true) +
      col('Outputs', 'What your team receives', p.outputs, false) + '</div>' +
      '<div class="pushes"><div class="mono on-dark">What lands with your team</div><div class="pushrow">' +
      each(p.pushes, function (n) {
        return '<div class="push"><div class="t"><span>' + esc(n.via) + '</span><span>' + esc(n.when) + '</span></div><p>' + esc(n.text) + '</p></div>';
      }) + '</div><div class="note">Examples use sample data.</div></div></div></section>';
  }

  function extras(p) {
    if (!p.connectors) return '';
    return '<section class="wrap connect" id="connect"><div class="stack" style="max-width:720px"><div class="mono">Connect</div>' +
      '<h2 class="h2">' + esc(p.connectTitle) + '</h2></div><div class="row">' +
      each(p.connectors, function (c) {
        return '<div class="ccard"><h3>' + esc(c.t) + '</h3><div class="tools">' + esc(c.tools) + '</div><p>' + esc(c.d) + '</p></div>';
      }) + '</div></section>' +
      '<section class="band tan"><div class="wrap split" style="gap:56px">' +
      '<div class="exp-copy"><div class="stack"><div class="mono">Experiments</div><h2 class="h2">' + esc(p.expTitle) + '</h2></div>' +
      '<div class="steps">' + each(p.expSteps, function (s) {
        return '<div class="step"><div class="w">' + esc(s.when) + '</div><div class="x">' + esc(s.what) + '</div></div>';
      }) + '</div></div>' +
      '<div class="expcard"><div class="brief-head"><h3 style="font-family:var(--display);font-size:20px">Free delivery over $25</h3><span class="badge">Sample data</span></div>' +
      '<div class="stack" style="gap:12px">' +
      '<div class="bar"><div class="l"><span>Control</span><i>2.8% conversion</i></div><div class="tr"><div class="fl" style="width:70%;background:#A8977C"></div></div></div>' +
      '<div class="bar"><div class="l"><b>Variant B</b><i>3.2% conversion</i></div><div class="tr"><div class="fl" style="width:80%;background:#6B4630"></div></div></div></div>' +
      '<div class="kpis"><div class="kpi"><div class="l">Lift</div><div class="v">+14%</div></div><div class="kpi"><div class="l">Confidence</div><div class="v">96%</div></div><div class="kpi"><div class="l">Duration</div><div class="v">14 days</div></div></div>' +
      '<div class="item-top" style="border-top:1px solid #E3D5BD;padding-top:14px;justify-content:flex-start;gap:10px"><span class="tag tone-ok">Meets your rule</span><span class="impact" style="font-size:14px">Your rule: 95% confidence and at least 7 days.</span></div>' +
      '</div></div></section>';
  }

  function cadence(p) {
    var cad = p.cadence[Math.min(state.cad, p.cadence.length - 1)];
    var chan = p.channels[Math.min(state.chan, p.channels.length - 1)];
    return '<section class="band soft"><div class="wrap split" style="gap:56px">' +
      '<div class="cad-copy"><div class="stack"><div class="mono">Chat whenever you want</div><h2 class="h2">' + esc(p.cadTitle) + '</h2></div>' +
      '<p>Choose how fresh the data needs to be and where your team wants to ask. It is the same chat either way. Each answer comes from the latest refresh on the schedule you pick, and shows the definition behind it.</p>' +
      '<div class="chips">' + each(p.cadence, function (c, i) { return chip('cad', i, c.name, i === state.cad); }) + '</div></div>' +
      '<div class="cadcard"><div class="mono on-dark">Refresh</div><div class="big">' + esc(cad.name) + '</div><p class="d">' + esc(cad.d) + '</p><p class="ex">' + esc(cad.ex) + '</p>' +
      '<div class="where"><div class="mono on-dark">Where you chat</div><div class="chips">' +
      each(p.channels, function (c, i) { return chip('chan', i, c.name, i === state.chan, 'dark sm'); }) + '</div><p>' + esc(chan.d) + '</p></div></div>' +
      '</div></section>';
  }

  function ways(p) {
    var w = p.paths[Math.min(state.path, p.paths.length - 1)];
    return '<section class="wrap ways"><div class="stack" style="max-width:720px"><div class="mono">Where you are starting from</div><h2 class="h2">' + esc(p.waysTitle) + '</h2></div>' +
      '<div class="chips">' + each(p.paths, function (x, i) { return chip('path', i, x.name, i === state.path); }) + '</div>' +
      '<div class="row" style="gap:24px;align-items:stretch">' +
      '<div class="waycard"><div class="mono">Who it is for</div><div class="who">' + esc(w.who) + '</div><div class="mono" style="padding-top:8px">What we do</div><p>' + esc(w.pitch) + '</p></div>' +
      '<div class="waysteps steps">' + each(w.steps, function (s) {
        return '<div class="step"><div class="w">' + esc(s.when) + '</div><div class="x">' + esc(s.what) + '</div></div>';
      }) + '</div></div></section>';
  }

  function trust(p) {
    return '<section class="band tan"><div class="wrap trust"><div class="lead"><div class="mono">How we handle your data</div><h2>' + esc(p.trustTitle) + '</h2></div>' +
      '<div class="facts">' + each(p.trust, function (t) { return '<div class="fact"><h3>' + esc(t.t) + '</h3><p>' + esc(t.d) + '</p></div>'; }) + '</div></div></section>';
  }

  var ICONS = {
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7.5 8 6 8-6"/></svg>',
    cal: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M8 3v4M16 3v4M3.5 10h17"/></svg>',
    Instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".8" class="f"/></svg>',
    LinkedIn: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M8 10.5V16M8 8v.01M11.5 16v-5.5M11.5 13c0-1.6 1-2.6 2.4-2.6s2.1 1 2.1 2.6V16"/></svg>',
    TikTok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4v10.5a3.5 3.5 0 1 1-3.5-3.5M14 4c.4 2.4 2 4 4.5 4.2"/></svg>',
    Facebook: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 20.5v-7h2.5l.5-3h-3V8.8c0-.9.4-1.5 1.6-1.5H17V4.6c-.3-.1-1.2-.2-2.1-.2C12.7 4.4 11 5.700 11 8.2v2.3H8.5v3H11v7"/></svg>',
    X: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 4.5 19.500 19.500M19 4.5 5 19.500"/></svg>'
  };

  function contact(p) {
    return '<section class="band contact" id="contact"><div class="wrap">' +
      '<div class="head"><div class="mono">Start here</div><h2 class="h2">' + esc(p.ctaTitle) + '</h2></div>' +
      '<div class="offers">' + each(p.offers, function (o) {
        var link = o.kind === 'mail'
          ? '<a class="btn btn-dark" href="mailto:' + EMAIL + '?subject=' + encodeURIComponent(o.subject) + '&amp;body=' + encodeURIComponent(o.msg) + '">' + ICONS.mail + esc(o.cta) + '</a>'
          : '<a class="btn btn-dark" href="' + esc(CAL) + '" target="_blank" rel="noopener">' + ICONS.cal + esc(o.cta) + '</a>';
        return '<div class="offer"><h3>' + esc(o.t) + '</h3><p>' + esc(o.d) + '</p>' +
          '<ul class="more">' + each(o.more, function (m) { return '<li>' + esc(m) + '</li>'; }) + '</ul>' + link + '</div>';
      }) + '</div>' +
      leadForm() +
      '<ol class="next"><li><b>Book or email</b><span>Pick a time or send a note. No data is needed.</span></li><li><b>A short call</b><span>We agree the question, the data and what you will get.</span></li><li><b>A written scope</b><span>Pilots are scoped and quoted after the call.</span></li></ol>' +
      '<div class="reach"><div class="reach-label mono">Or reach us directly</div><div class="reach-list">' +
      '<a class="social" href="mailto:' + EMAIL + '">' + ICONS.mail + '<b>Email us</b></a>' +
      '<a class="social" href="' + esc(CAL) + '" target="_blank" rel="noopener">' + ICONS.cal + '<b>Book a time</b></a>' +
      each(SOCIALS, function (s) {
        return '<a class="social" href="' + esc(s.href) + '" target="_blank" rel="noopener" aria-label="' + esc(s.name) + ' ' + esc(s.handle) + '">' + ICONS[s.name] + '<b>' + esc(s.name) + '</b></a>';
      }) + '</div></div>' +
      '</div></section>';
  }

  function leadForm() {
    var v = state.lead, st = state.leadStatus;
    function field(name, label, type, auto, req) {
      return '<label class="lf-f"><span>' + label + (req ? '' : ' <em>(optional)</em>') + '</span><input name="' + name + '" type="' + type + '" autocomplete="' + auto + '"' + (req ? ' required' : '') + ' value="' + esc(v[name] || '') + '" data-key="lf-' + name + '"></label>';
    }
    if (st === 'sent') {
      return '<div class="lead-form lf-done" id="audit-request" aria-live="polite"><h3>Thanks, your request is in.</h3><p>We reply within one working day with next steps. To talk sooner, <a href="' + esc(CAL) + '" target="_blank" rel="noopener">book a time</a>.</p></div>';
    }
    return '<form class="lead-form" id="audit-request" data-lead-form novalidate>' +
      '<div class="lf-head"><div class="mono">Request an audit</div><h3>Tell us about your ads and we will reply within one working day.</h3></div>' +
      '<div class="lf-grid">' +
      field('name', 'Your name', 'text', 'name', true) +
      field('email', 'Work email', 'email', 'email', true) +
      field('company', 'Company or website', 'text', 'organization', false) +
      '<label class="lf-f"><span>Monthly ad spend</span><select name="spend" data-key="lf-spend"><option value="">Choose one</option>' +
      each(LEAD_SPEND, function (o) { return '<option' + (v.spend === o ? ' selected' : '') + '>' + esc(o) + '</option>'; }) + '</select></label>' +
      '<label class="lf-f lf-wide"><span>What would you like to know? <em>(optional)</em></span><textarea name="message" rows="3" data-key="lf-message" placeholder="For example: our Meta costs per lead doubled since August.">' + esc(v.message || '') + '</textarea></label>' +
      '<label class="lf-hp" aria-hidden="true">Leave empty<input name="_gotcha" type="text" tabindex="-1" autocomplete="off"></label>' +
      '</div>' +
      '<div class="lf-foot"><button class="btn btn-dark" type="submit"' + (st === 'sending' ? ' disabled' : '') + '>' + (st === 'sending' ? 'Sending…' : 'Request my audit') + '</button>' +
      '<p class="lf-note">We use your details only to reply. See the <a href="#privacy">privacy notice</a>.</p></div>' +
      '<p class="lf-msg' + (st === 'error' ? ' err' : '') + '" role="status" aria-live="polite">' + esc(state.leadMsg) + '</p>' +
      '</form>';
  }

  function privacy() {
    return '<section class="wrap privacy" id="privacy"><h2 class="h3">Privacy notice</h2>' +
      '<p>We collect what you send us: your name, work email, company, ad spend range and the message you write in the form or by email, plus the booking details you enter in Google Calendar. We use it to reply and to plan the work you ask about, and we do not sell it. If you accept cookies, we also use Google Analytics to understand visits and, when we run ads, the Google Ads, Meta or TikTok pixels to measure them; none of these load if you reject cookies, and you can change your choice at any time with Cookie settings at the bottom of the page. Client data is handled only under the access you agree in writing, and in line with the Data Protection Act, 2019 of Kenya. To see, correct or delete what we hold about you, use the link below.</p><div class="reach-list"><a class="social" href="mailto:' + EMAIL + '?subject=Privacy%20request">' + ICONS.mail + '<b>Privacy request</b></a></div></section>';
  }

  function footer() {
    return '<div class="wrap"><span>WaziGrowth Solutions · Kenya</span><span>Figures shown on this site are sample data.</span><a href="#privacy">Privacy notice</a><a href="#" data-consent-open>Cookie settings</a></div>';
  }

  // ---------- render ----------
  function render() {
    var p = active();
    var focused = document.activeElement && document.activeElement.getAttribute && document.activeElement.getAttribute('data-key');
    document.getElementById('site-header').innerHTML = header(p);
    document.getElementById('main').innerHTML = hero(p) + intel(p) + score(p) + sampleAudit(p) + getData(p) + offer(p) + ladder(p) + briefing(p) + trust(p) + fit(p) + faq(p) + founder() + contact(p) + privacy();
    document.getElementById('site-footer').innerHTML = footer();
    document.title = 'Ads Data Intelligence Audit | WaziGrowth';
    if (focused) {
      var el = document.querySelector('[data-key="' + focused + '"]');
      if (el && el.focus) { try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); } }
    }
  }

  document.addEventListener('change', function (e) {
    var t = e.target, k = t && t.getAttribute && t.getAttribute('data-sa-filter');
    if (!k) return;
    if (k === 'week') state.saWeek = t.value;
    else if (k === 'plat') { state.saPlat = t.value; state.saCamp = 'all'; }
    else state.saCamp = t.value;
    render();
  });

  document.addEventListener('input', function (e) {
    var t = e.target, f = t && t.form;
    if (f && f.hasAttribute('data-lead-form') && t.name && t.name !== '_gotcha') state.lead[t.name] = t.value;
  });

  function leadDone(status, msg) { state.leadStatus = status; state.leadMsg = msg || ''; render(); }

  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (f && f.hasAttribute && f.hasAttribute('data-lead-form')) {
      e.preventDefault();
      var v = state.lead;
      if (f.elements._gotcha.value) return; // bot
      if (!(v.name || '').trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test((v.email || '').trim())) {
        leadDone('error', 'Please add your name and a valid email address.');
        return;
      }
      var lines = ['Name: ' + v.name, 'Email: ' + v.email, 'Company: ' + (v.company || '-'), 'Monthly ad spend: ' + (v.spend || '-'), '', v.message || ''];
      if (!CFG.formEndpoint) { // no form service yet: hand over to the visitor's email app
        location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Audit request from ' + v.name) + '&body=' + encodeURIComponent(lines.join('\n'));
        if (window.wgTrack) window.wgTrack('lead', { method: 'email' });
        return;
      }
      leadDone('sending');
      var data = new FormData();
      ['name', 'email', 'company', 'spend', 'message'].forEach(function (k) { data.append(k, v[k] || ''); });
      data.append('_subject', 'Audit request from ' + v.name);
      data.append('source', location.href);
      fetch(CFG.formEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
        .then(function (r) {
          if (!r.ok) throw new Error(r.status);
          if (window.wgTrack) window.wgTrack('lead', { method: 'form' });
          state.lead = {};
          leadDone('sent');
        })
        .catch(function () {
          leadDone('error', 'That did not go through. Please try again, or email ' + EMAIL + '.');
        });
      return;
    }
    if (!f || !f.hasAttribute || !f.hasAttribute('data-sa-form')) return;
    e.preventDefault();
    var q = (f.elements.q.value || '').toLowerCase(), k = null;
    if (/cut|stop|pause/.test(q)) k = 0; else if (/move|shift|shopping|lookalike/.test(q)) k = 1; else if (/platform|meta|tiktok|google/.test(q)) k = 2; else if (/order|cpa|cost/.test(q)) k = 3; else if (/brand|raise|increase/.test(q)) k = 4;
    if (k === null) { state.saAns = -1; state.saText = 'In this sample I can answer the five questions above. On your own data you can ask anything it holds.'; }
    else { state.saAns = k; state.saText = ''; }
    render();
  });

  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-action]') : null;
    if (!t) return;
    var a = t.getAttribute('data-action');
    var i = parseInt(t.getAttribute('data-i'), 10);
    if (a === 'inst') { state.inst = PRODUCTS[i].id; state.chat = 0; try { history.replaceState(null, '', state.inst === 'analytics' ? location.pathname : location.pathname + '?solution=' + state.inst); } catch (e) {} }
    else if (a === 'sa') { state.sa = i; state.saAns = -1; state.saText = ''; }
    else if (a === 'saq') { state.saAns = i; state.saText = ''; }
    else if (a === 'spend') state.spend = i;
    else if (a === 'pct') state.pct = i;
    else if (a === 'chat') state.chat = i;
    else if (a === 'path') state.path = i;
    else if (a === 'cad') state.cad = i;
    else if (a === 'chan') state.chan = i;
    else if (a === 'approve') {
      var ins = instance(), key = ins.id + '-' + i;
      state.done[key] = !state.done[key];
      document.getElementById('live').textContent = state.done[key] ? ins.doneText : 'Action returned to waiting for approval.';
    }
    render();
  });

  var initial = new URLSearchParams(location.search).get('solution');
  state.inst = find(initial || 'analytics').id;
  state.cad = find('analytics').cadDefault || 0;
  render();
})();
