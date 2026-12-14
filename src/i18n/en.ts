// Every figure and claim comes from the Ngaglik Agency Company Profile 2026 (English edition).
import type id from './id';

const wa = 'Hi Ngaglik Agency, I would like a free audit. Business name: , city: , website: ';

const en: typeof id = {
  lang: 'en',
  waText: wa,
  meta: {
    title: 'Ngaglik Agency · SEO, Google Ads & Websites from Yogyakarta',
    description:
      'An SEO agency based in Yogyakarta. We help education, training, and professional service businesses get found on Google, then turn those visits into enquiries.',
  },
  nav: {
    services: 'Services',
    proof: 'Results',
    process: 'How we work',
    packages: 'Packages',
    faq: 'FAQ',
    cta: 'Free audit',
    menu: 'Menu',
    close: 'Close',
    switchLabel: 'Bahasa Indonesia',
    skip: 'Skip to content',
  },
  hero: {
    title: ['Found when searched.', 'Chosen when compared.'],
    lead:
      'We help education, training, and professional service businesses get found on Google and Google Maps. Then we make sure those visits turn into conversations with people who want to buy.',
    cta: 'Get a free audit on WhatsApp',
    secondary: 'See client results',
    note: 'An SEO agency from Yogyakarta. One client per category per area.',
    bandLabel: 'Ngaglik Agency logomark pattern',
  },
  clients: {
    label: 'Sites and ad accounts we work on',
  },
  view: {
    title: 'We measure SEO up to the moment a potential customer gets in touch.',
    lead:
      'Many SEO reports stop at a traffic chart. We follow it through to the WhatsApp message, form, or phone call, then help you connect it to sales.',
    problemsTitle: 'What we often find',
    problems: [
      ['Rankings go up, the phone stays quiet.', 'Visitors with no intent to buy rarely turn into conversations.'],
      ['Plenty of articles, little direction.', 'The content has nothing to do with the services you actually sell.'],
      ['Thick reports, no decisions.', 'The numbers are all there, but none of them say what to do next month.'],
    ],
    funnelTitle: 'The path we measure',
    funnel: [
      ['Appear in search', 'impressions'],
      ['Clicked', 'clicks'],
      ['Visited', 'visits'],
      ['Contacted', 'contacts'],
      ['Become a customer', 'customers'],
    ],
  },
  services: {
    title: 'Eight SEO services, used as needed.',
    lead:
      'Not every business needs all eight. We start with what will move your numbers most, then add more only when it is worth it.',
    items: [
      ['Strategy', 'SEO audit', 'We review your website, Google Maps profile, and competitors, then build a prioritized list.'],
      ['Strategy', 'Keyword research', 'We find the words your potential customers type, along with their intent and the opportunity.'],
      ['Delivery', 'On-page optimization', 'We refine titles, structure, and page content so they match what people search for.'],
      ['Delivery', 'Content & articles', 'We write and update content that answers readers’ questions and invites them to contact you.'],
      ['Delivery', 'Local SEO & Google Maps', 'We manage your Google Maps profile: photos, categories, updates, and genuine reviews.'],
      ['Delivery', 'Links & directories', 'We build trust through relevant links and business directory listings.'],
      ['Delivery', 'Technical fixes', 'Speed, broken links, images, site structure, and Google Analytics setup.'],
      ['Measurement', 'Reporting & analytics', 'Monthly reports: Google visibility, visits, inbound contacts, and next steps.'],
    ],
    supportTitle: 'Beyond SEO, under one point of contact',
    support: [
      ['Google Ads', 'Search campaigns to reach potential customers sooner while SEO is still growing.'],
      ['Websites & software', 'Company profiles, booking systems, CRM, and HRIS. No website yet? We build the foundation first.'],
      ['Data & tracking', 'Google Analytics, Search Console, and tracking for contacts coming in by WhatsApp, form, or phone.'],
    ],
    cta: 'Ask which services fit',
  },
  proof: {
    title: 'Results you can check yourself.',
    lead: 'Every figure below has a period and a source. We include the months that went down, too.',
    visit: 'Visit site',
    caseLabel: 'Case study',
    cases: [
      {
        sector: 'Translation & languages',
        site: 'pemad.or.id',
        shot: 'pemad',
        title: 'Google visits rose 42.7% in a year.',
        stats: [
          ['5,265 → 7,514', 'visits from Google, Jan-Jun', '+42.7%'],
          ['299,860 → 1,138,035', 'search impressions, Jan-Jun', '×3.8'],
        ],
        body: 'A translation and interpreting services site. Visits rose in 5 of 6 months. June 2025 fell 3.5%.',
        work: ['Optimized service pages and articles', 'Updated older articles', 'Business directories, link and image fixes', 'Monthly report'],
        source:
          'Period: Jan-Jun 2024 compared with Jan-Jun 2025. Inbound contact data is reported separately in the monthly report. Source: pemad.or.id monthly SEO reports, processed.',
      },
      {
        sector: 'Language training',
        site: 'pemadttc.com',
        shot: 'pemadttc',
        title: 'A new site: from 17 to 101 visits a month.',
        stats: [
          ['17 → 101', 'visits from Google per month', '×5.9'],
          ['1,284 → 11,404', 'search impressions, Jul-Sep', '×8.9'],
        ],
        body:
          'This site serves a niche market, so the numbers are small by nature. What we watch is the direction of growth and the foundation it can now build on.',
        work: ['21 pages optimized', '5 articles published', 'Work done Aug 2024 to Jan 2025'],
        source: 'Period: Jul 2024 to Sep 2025. Source: pemadttc.com monthly SEO reports, data through September 2025.',
      },
    ],
    adsTitle: 'Google Ads, for demand you need to reach sooner.',
    adsLead: 'Two accounts we have managed since 2025. Figures are counted from the start of each campaign and kept separate from SEO results.',
    adsCols: ['Clicks', 'Impressions', 'Click-through rate', 'Ad spend', 'Recorded actions'],
    ads: [
      {
        name: 'VW Borobudur Star',
        sector: 'Borobudur fleet & tourism',
        period: '6 Mar 2025 to 28 Sep 2026',
        values: ['37,544', '727,505', '~5.16%', 'Rp12.9M', '16,056'],
        note: '3 active campaigns, targeting Central Java & DIY',
      },
      {
        name: 'Liburan Borobudur',
        sector: 'Tour packages',
        period: '11 Jul 2025 to 28 Sep 2026',
        values: ['16,159', '313,348', '~5.16%', 'Rp4.77M', '17,663'],
        note: '2 active campaigns',
      },
    ],
    adsSource:
      'Recorded actions count things like WhatsApp clicks or phone calls, not the number of people who bought. Source: Google Ads as of 28 Sep 2026; accounts managed through JogjaNet.',
    portfolioTitle: 'Other sites we work on',
    portfolio: [
      { sector: 'HR consulting', site: 'rsoconsulting.id', shot: 'rso', stat: '~188', label: 'visitors from Google per month', extra: '~104 ranking keywords · Lighthouse SEO 100/100' },
      { sector: 'Language courses', site: 'wisma-bahasa.com', shot: 'wisma', stat: '165', label: 'ranking keywords', extra: 'Lighthouse SEO 92/100 · referring sites growing' },
    ],
    portfolioSource:
      'Figures from Ubersuggest/Ahrefs and Google Lighthouse, taken in 2026. Values can differ by tool and date.',
    webTitle: 'Websites and systems we have built',
    web: [
      ['Education institution website', 'Next.js', '2025'],
      ['VW Borobudur Star, booking system', 'PHP · MySQL', '2025'],
      ['NGO website', 'Laravel', '2024'],
      ['Kristha Pertiwi, profile & booking', 'WordPress · WooCommerce', '2024'],
      ['Internal CRM', 'PHP · MySQL', '2026'],
      ['HRIS', 'JavaScript · Firebase', '2022'],
      ['VPS & hosting migration', 'Linux · Nginx', '2025'],
    ],
    cta: 'Want similar results? Chat with us',
  },
  process: {
    title: 'The first 90 days, with a clear target at every stage.',
    lead:
      'Timing depends on where your site starts and how quickly approvals move. We do not promise a date for reaching page 1.',
    receive: 'What you receive',
    steps: [
      { when: 'Days 0-14', name: 'Audit & baseline', get: 'Audit report and baseline', items: ['Access to Search Console, Google Analytics, and Google Maps', 'Technical and on-page audit', 'Competitor and keyword research', 'A list of quick fixes'] },
      { when: 'Days 15-30', name: 'Work plan', get: '6-month work plan', items: ['Keyword and search-intent map', 'Priorities by impact and effort', '6-month content plan', 'Realistic targets'] },
      { when: 'Days 31-90', name: 'Delivery', get: 'Published changes, plus a report', items: ['Technical and on-page fixes', 'New content and article updates', 'Google Maps and directory optimization', 'Inbound contact tracking'] },
      { when: 'Month 4 onward', name: 'Measure & improve', get: 'Monthly report and plan', items: ['Monthly report', 'Refresh declining content', 'Add new keywords', 'Review contact paths'] },
    ],
  },
  report: {
    title: 'A monthly report that ends in a decision.',
    lead:
      'Each month you get the numbers, what they mean, and the plan for next month. Your Search Console and Google Analytics data stays yours, and you can ask for access at any time.',
    items: [
      ['Google visibility', 'How often you appeared, how often you were clicked, click-through rate, and average position.'],
      ['Visits', 'Visits from Google, the most-opened pages, and the search intent behind them.'],
      ['Inbound contacts', 'WhatsApp, forms, phone calls, and which sources started conversations.'],
      ['Competitors', 'Position changes against your main competitors on priority keywords.'],
      ['Paid ads', 'Clicks, cost, and recorded actions in Google Ads, reported separately from SEO.'],
      ['Plan', 'What continues, what stops, and what we test next month.'],
    ],
    need:
      'What we need from you: access to your website and Google profile, current service details, genuine photos, and 30 minutes a month to go through the findings.',
  },
  about: {
    title: 'An SEO agency from Yogyakarta, focused on one thing: making good businesses visible on Google.',
    body:
      'We work within Google’s guidelines, measure results with data, and explain them in plain language.',
    values: [
      ['Honest', 'We report results as they are, including months that dipped and things that did not work.'],
      ['Measurable', 'Every claim has a number, a period, and a source you can check.'],
      ['Safe', 'No fake reviews or shortcuts that could get your website or Google profile suspended.'],
    ],
    sectorsTitle: 'Current focus',
    sectors: ['Education & training', 'Translation & languages', 'Professional services', 'Local businesses', 'Clinics & healthcare', 'Property & housing', 'Food & retail', 'Other small businesses'],
    teamTitle: 'Who works on your account',
    person: 'Tjahyo Adji Prakoso',
    role: 'Project Manager, Digital Solutions',
    bio:
      'SEO Specialist at PT Pemad Intl. Transearch (2024-2026), Project Manager at JogjaNet (2021 to present), and Google Ads manager for VW Borobudur Star and Liburan Borobudur (since 2025).',
    certs: 'Certifications: BNSP ISMS, Google Analytics, Google Ads, DailySEOID',
  },
  fit: {
    title: 'We are not for every business, and that is deliberate.',
    one:
      'One client per category per area. We do not take on two businesses that compete directly in the same area.',
    yesTitle: 'A good fit if',
    yes: [
      'People search Google for the service or product you offer.',
      'You have a real reputation to show: reviews, a portfolio, or a team.',
      'You can provide service details, genuine photos, and data access.',
      'You are looking for long-term growth.',
      'You want honest reporting, including when results miss the target.',
    ],
    noTitle: 'Not a fit yet if',
    no: [
      'You need sales within two weeks. SEO is not the way to get them.',
      'You want a guaranteed number 1 position. Nobody can guarantee that.',
      'You want results without preparing content and information.',
      'You are asking for methods that break Google’s guidelines.',
    ],
  },
  packages: {
    title: 'Three ways to start.',
    lead: 'Scope and price are set after the initial audit, so you never pay for work you do not need.',
    priceLabel: 'Investment',
    featured: 'Most complete',
    items: [
      { name: 'Audit & Work Plan', cadence: 'One-off project', for: 'For when you want to know first: what is broken, what is worth doing, and how big the opportunity is.', price: 'Scope-based, quoted after the initial audit', list: ['Technical and on-page audit', 'Research on 30-50 keywords', 'Google Maps and competitor audit', '6-month work plan'] },
      { name: 'Growth SEO', cadence: 'Monthly', for: 'For businesses that want full delivery: technical, content, local, and reports you can act on.', price: 'Scope-based, monthly', list: ['Everything in the audit', '4-8 content pieces a month', 'Google Maps and directory optimization', 'Monthly report with inbound contact data'] },
      { name: 'Content Engine', cadence: 'Monthly', for: 'For businesses with a solid technical base that want to become better known through content.', price: 'Scope-based, monthly', list: ['8 content pieces a month', 'Refresh of older content', 'Distribution and internal links', 'Content performance report'] },
    ],
    note: 'Google Ads and website/software builds have their own scope, cost, and timeline. Either can be added to an SEO package after the audit.',
    terms: ['Content belongs to you', 'One client per category per area', 'No ranking guarantees', 'No hidden contracts'],
    cta: 'Request package details',
  },
  faq: {
    title: 'What clients usually ask.',
    items: [
      ['What is the difference between SEO and Google Ads?', 'Ads stop when the budget runs out. SEO builds a position that lasts and keeps bringing visits as long as the pages stay relevant. When it fits, we use both: SEO for the long term, Google Ads to reach customers sooner.'],
      ['How long until I see results?', 'Usually 3 to 6 months for a website. Google Maps can be faster. It depends on your starting point, the competition, and how quickly work gets approved.'],
      ['Can you guarantee page 1?', 'No. Nobody can. We set realistic targets and report progress as it is.'],
      ['I do not have a website yet. Can we still work together?', 'Yes. We can start with your Google Maps profile, which is often the biggest source of customers for a local business. If you need a website, we build it first and optimize after.'],
      ['Is your approach safe?', 'Yes. We follow Google’s guidelines and never use fake reviews or shortcuts that could put your business at risk.'],
      ['How do I track the results?', 'Through the monthly report: Google visibility, visits, inbound contacts, and the plan. You can also ask for data access at any time.'],
    ],
    more: 'Still have a question?',
    moreCta: 'Ask us on WhatsApp',
  },
  contact: {
    title: 'A free 30-minute audit, no strings attached.',
    lead:
      'Send your business name, city, and website if you have one. We check how you show up on Google against your competitors, then tell you what to fix first.',
    steps: [
      ['Send your details', 'Business name, city, website.'],
      ['We review', '10 visibility points on Google and against competitors.'],
      ['We talk', 'Findings and priorities, with no obligation.'],
    ],
    cta: 'Start your free audit',
    waLabel: 'WhatsApp',
    waName: 'Atan',
    emailLabel: 'Email',
    locationLabel: 'Location',
    location: 'Yogyakarta, Indonesia',
    responseLabel: 'Response',
    response: 'Business days, via WhatsApp',
    consent: 'By contacting us, you agree that we may keep your contact details for this conversation.',
  },
  footer: {
    tagline: 'SEO, Google Ads, and websites from Yogyakarta.',
    rights: 'Ngaglik Agency',
    top: 'Back to top',
  },
};

export default en;
