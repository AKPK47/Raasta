/* One positive, sourced growth infographic per career. kind: 'series' (mini bar chart) or 'stat' (big number).
   `short` also appears on the catalogue card. Checked 2026-11-28. */
Object.assign(window.RAASTA.sources, {
  wef_fast:  { title: 'World Economic Forum: Future of Jobs Report 2025, the fastest-growing jobs', url: 'https://www.weforum.org/stories/2025/01/future-of-jobs-report-2025-the-fastest-growing-and-declining-jobs/', checked_on: '2026-11-28' },
  wef_full:  { title: 'World Economic Forum: Future of Jobs Report 2025, chapter 2 (jobs outlook)', url: 'https://www.weforum.org/publications/the-future-of-jobs-report-2025/in-full/2-jobs-outlook/', checked_on: '2026-11-28' },
  wef_net:   { title: 'World Economic Forum: Future of Jobs Report 2025, largest growing jobs', url: 'https://www.weforum.org/publications/the-future-of-jobs-report-2025/2-jobs-outlook', checked_on: '2026-11-28' },
  who_hw:    { title: 'WHO: Health workforce, projected shortfall of 11.1 million health workers by 2030', url: 'https://who.int/teams/health-workforce/about/2?=amp', checked_on: '2026-11-28' },
  who_nurse: { title: 'WHO: State of the World\'s Nursing 2025, nursing workforce grows', url: 'https://www.who.int/news/item/11-05-2025-nursing-workforce-grows--but-inequities-threaten-global-health-goals', checked_on: '2026-11-28' },
  who_oral:  { title: 'WHO: Global oral health status report, 3.5 billion people affected by oral diseases', url: 'https://who.int/news/item/18-11-2022-who-highlights-oral-health-neglect-affecting-nearly-half-of-the-world-s-population', checked_on: '2026-11-28' },
  pharma:    { title: 'ProPakistani: Pakistan pharma exports hit a record $457 million in FY25', url: 'https://propakistani.pk/2025/08/03/pakistans-pharma-sector-delivers-record-breaking-457-million-in-exports-for-fy25/amp/', checked_on: '2026-11-28' },
  sbp_dig:   { title: 'Dawn: Digital payments make up 88% of retail deals (SBP Annual Payment Systems Review FY25)', url: 'https://www.dawn.com/news/1953006', checked_on: '2026-11-28' },
  sbp_ecom:  { title: 'Dawn: E-commerce payments up 40% in Q3 FY25 (State Bank of Pakistan)', url: 'https://www.dawn.com/news/1920167', checked_on: '2026-11-28' },
  ember:     { title: 'Business Recorder: Pakistan imported 17 GW of solar panels in 2024, double 2023 (Ember Global Electricity Review 2025)', url: 'https://www.brecorder.com/news/40357512', checked_on: '2026-11-28' },
  rekodiq:   { title: 'Mining Weekly: Reko Diq copper and gold project update (jobs and timeline)', url: 'https://www.miningweekly.com/article/reko-diq-coppergold-project-pakistan-update-2025-08-01', checked_on: '2026-11-28' },
  newzoo:    { title: 'PocketGamer.biz: global games revenue passes $200bn in 2025 (Newzoo)', url: 'https://www.pocketgamer.biz/global-games-revenue-surpasses-200bn-for-the-first-time-mobile-generates-113bn/', checked_on: '2026-11-28' },
  bls_act:   { title: 'US Bureau of Labor Statistics: Actuaries, job outlook 2024-34', url: 'https://www.bls.gov/ooh/math/actuaries.htm', checked_on: '2026-11-28' },
  bls_log:   { title: 'US Bureau of Labor Statistics: Logisticians, job outlook 2024-34', url: 'https://www.bls.gov/ooh/business-and-financial/logisticians.htm', checked_on: '2026-11-28' },
  boeing:    { title: 'Boeing: 2025 Pilot and Technician Outlook (660,000 new pilots through 2044)', url: 'https://boeing.mediaroom.com/news-releases-statements?item=131568', checked_on: '2026-12-07' },
  wb_house:  { title: 'ProPakistani: World Bank says Pakistan needs nearly 10 million homes', url: 'https://propakistani.pk/2023/05/24/pakistan-needs-nearly-10-million-homes-to-meet-its-housing-needs-world-bank/', checked_on: '2026-11-28' },
  legal:     { title: 'Global Market Insights: legal services market size and forecast (market research estimate)', url: 'https://www.gminsights.com/industry-analysis/legal-services-market', checked_on: '2026-12-07' },
  css_women: { title: 'The News: Women win 48% of CSS 2024 allocations', url: 'https://www.thenews.pk/print/1377560-women-clinch-48pc-of-css-2024-allocations-dominate-top-ranks', checked_on: '2026-11-28' },
  css_2025:  { title: 'Express Tribune: CSS 2025 results, 170 recommended including 86 women', url: 'https://tribune.com.pk/story/2605714/fpsc-announces-css-2025-results-success-rate-drops-to-267pc', checked_on: '2026-11-28' }
});

{
  const IT = { kind: 'series', title: 'Pakistan\'s IT exports', unit: 'US$ billion', fmt: 'usd_bn', rows: [['FY24', 3.2], ['FY25', 3.814], ['FY26', 4.6]],
    caption: 'IT and IT-enabled services exports hit a record in FY2025-26, up 21% in a year.', src: ['it_br', 'it_trib'] };
  const HW = { kind: 'stat', big: '11.1m', label: 'more health workers the world will need by 2030, says WHO, mostly in lower-income countries like ours.', src: ['who_hw'] };
  const ECOM = { kind: 'stat', big: '+40%', label: 'more e-commerce payments in Pakistan in the third quarter of FY25 (213 million transactions), says the State Bank.', src: ['sbp_ecom'] };
  const FREE = { kind: 'stat', big: '$1bn+', label: 'earned by Pakistani freelancers in FY2025-26, the first time past $1 billion (up 50% in a year).', src: ['it_trib'] };
  const G = {
    physiotherapy: { short: 'World needs 11.1m more health workers by 2030', ...HW },
    pharmacy: { short: 'Pharma exports up 34% in FY25', kind: 'series', title: 'Pakistan\'s pharmaceutical exports', unit: 'US$ million', fmt: 'usd_m',
      rows: [['FY22', 269], ['FY23', 328], ['FY24', 341], ['FY25', 457]], caption: 'Up 34% in FY25 to $457 million, the highest in Pakistan\'s history.', src: ['pharma'] },
    nursing: { short: 'Global nursing workforce keeps growing', kind: 'series', title: 'Nurses worldwide', unit: 'million', fmt: 'm',
      rows: [['2018', 27.9], ['2023', 29.8]], caption: 'The world still needs about 4.1 million more nurses by 2030, says WHO.', src: ['who_nurse'] },
    'chartered-accountancy': { short: '5,659 accountants got jobs abroad in 2025', kind: 'stat', big: '5,659', label: 'Pakistani accountants went abroad for work in 2025, among the largest professional groups.', src: ['beoe_2025'] },
    'actuarial-science': { short: 'Actuary jobs projected +9% (US, 2025-35)', kind: 'stat', big: '+9%', label: 'projected growth in actuary jobs in the US from 2025 to 2035, "much faster than average" (the average is 3%).', src: ['bls_act'] },
    'software-engineering': { short: 'IT exports up 21% in FY26', ...IT },
    'data-science': { short: 'Big data: #1 fastest-growing job worldwide', kind: 'stat', big: '#1', label: 'Big data specialists top the world\'s fastest-growing jobs to 2030. AI and machine learning specialists are #3.', src: ['wef_fast'] },
    cybersecurity: { short: 'Security specialists: top 5 fastest-growing', kind: 'stat', big: 'Top 5', label: 'Security management specialists are among the five fastest-growing jobs worldwide to 2030.', src: ['wef_full'] },
    'ux-design': { short: 'Freelancers earned $1bn+ in FY26', ...FREE },
    'digital-marketing': { short: 'E-commerce payments up 40%', ...ECOM },
    'supply-chain': { short: 'Logistician jobs projected +18% (US, 2025-35)', kind: 'stat', big: '+18%', label: 'projected growth in logistician jobs in the US from 2025 to 2035, "much faster than average" (the average is 3%).', src: ['bls_log'] },
    'banking-fintech': { short: 'Digital payments now 88% of retail deals', kind: 'series', title: 'Share of retail payments made digitally in Pakistan', unit: '%', fmt: 'pct',
      rows: [['FY23', 78], ['FY24', 85], ['FY25', 88]], caption: 'Retail payments grew 38% in FY25. Fintech engineers are the world\'s #2 fastest-growing job.', src: ['sbp_dig', 'wef_fast'] },
    architecture: { short: 'Pakistan needs ~10m more homes', kind: 'stat', big: '~10m', label: 'homes Pakistan needs, by a World Bank estimate, about half of them in cities.', src: ['wb_house'] },
    law: { short: 'Global legal market growing ~5% a year', kind: 'series', title: 'Global legal services market', unit: 'US$ trillion', fmt: 'usd_t',
      rows: [['2025', 1.15], ['2035*', 1.95]], caption: '*Forecast by a market research firm. Rising regulation and company compliance drive demand.', src: ['legal'] },
    'civil-services': { short: 'Women won 48% of CSS 2024 posts', kind: 'stat', big: '48%', label: 'of CSS 2024 allocations went to women, a record. In CSS 2025, 86 of the 170 recommended were women.', src: ['css_women', 'css_2025'] },
    'renewable-energy': { short: '17 GW of solar imported in 2024, double 2023', kind: 'stat', big: '17 GW', label: 'of solar panels imported into Pakistan in 2024, double the year before. Renewable energy engineers are among the world\'s 15 fastest-growing jobs.', src: ['ember', 'wef_full'] },
    'agri-food': { short: 'Farm jobs: biggest growth worldwide to 2030', kind: 'stat', big: '+35m', label: 'more farm jobs expected worldwide by 2030, the largest growth in numbers of any job, says the World Economic Forum.', src: ['wef_net'] },
    'cloud-devops': { short: 'IT exports up 21% in FY26', ...IT },
    'product-management': { short: 'Project managers: among the biggest job growth', kind: 'stat', big: '↑', label: 'Project managers are among the jobs the World Economic Forum says will drive the most new jobs worldwide to 2030.', src: ['wef_net'] },
    'business-analytics': { short: 'Big data: #1 fastest-growing job worldwide', kind: 'stat', big: '#1', label: 'Big data specialists are the world\'s fastest-growing job to 2030, according to employers surveyed by the WEF.', src: ['wef_fast'] },
    'game-development': { short: 'Games market passed $200bn in 2025', kind: 'series', title: 'Global games market', unit: 'US$ billion', fmt: 'usd_bn',
      rows: [['2025', 201.6], ['2028*', 234.4]], caption: 'Up 9.1% in 2025, crossing $200bn for the first time. *Newzoo forecast.', src: ['newzoo'] },
    'video-content': { short: 'Freelancers earned $1bn+ in FY26', ...FREE },
    ecommerce: { short: 'E-commerce payments up 40%', ...ECOM },
    dentistry: { short: '3.5bn people need dental care', kind: 'stat', big: '3.5bn', label: 'people worldwide have oral diseases, 45% of the world, and three in four of them live in lower- and middle-income countries.', src: ['who_oral'] },
    'medical-imaging': { short: 'World needs 11.1m more health workers by 2030', ...HW },
    'petroleum-engineering': { short: 'Reko Diq: ~4,000 long-term jobs', kind: 'stat', big: '4,000', label: 'long-term jobs expected at the Reko Diq copper and gold mine in Balochistan, with 7,500 during construction and production from 2028.', src: ['rekodiq'] },
    'commercial-pilot': { short: '660,000 new pilots needed by 2044', kind: 'stat', big: '660k', label: 'new commercial pilots needed worldwide by 2044, says Boeing, including 45,000 in South Asia.', src: ['boeing'] }
  };
  window.RAASTA.growth = G;
  window.RAASTA.catalogue.forEach(c => { if (G[c.slug]) c.signal = { text: G[c.slug].short, src: G[c.slug].src }; });
}
/* One positive, sourced growth infographic per career. kind: 'series' (mini bar chart) or 'stat' (big number).
   `short` also appears on the catalogue card. Checked 2026-11-28. */
Object.assign(window.RAASTA.sources, {
  wef_fast:  { title: 'World Economic Forum: Future of Jobs Report 2025, the fastest-growing jobs', url: 'https://www.weforum.org/stories/2025/01/future-of-jobs-report-2025-the-fastest-growing-and-declining-jobs/', checked_on: '2026-11-28' },
  wef_full:  { title: 'World Economic Forum: Future of Jobs Report 2025, chapter 2 (jobs outlook)', url: 'https://www.weforum.org/publications/the-future-of-jobs-report-2025/in-full/2-jobs-outlook/', checked_on: '2026-11-28' },
  wef_net:   { title: 'World Economic Forum: Future of Jobs Report 2025, largest growing jobs', url: 'https://www.weforum.org/publications/the-future-of-jobs-report-2025/2-jobs-outlook', checked_on: '2026-11-28' },
  who_hw:    { title: 'WHO: Health workforce, projected shortfall of 11.1 million health workers by 2030', url: 'https://who.int/teams/health-workforce/about/2?=amp', checked_on: '2026-11-28' },
  who_nurse: { title: 'WHO: State of the World\'s Nursing 2025, nursing workforce grows', url: 'https://www.who.int/news/item/11-05-2025-nursing-workforce-grows--but-inequities-threaten-global-health-goals', checked_on: '2026-11-28' },
  who_oral:  { title: 'WHO: Global oral health status report, 3.5 billion people affected by oral diseases', url: 'https://who.int/news/item/18-11-2022-who-highlights-oral-health-neglect-affecting-nearly-half-of-the-world-s-population', checked_on: '2026-11-28' },
  pharma:    { title: 'ProPakistani: Pakistan pharma exports hit a record $457 million in FY25', url: 'https://propakistani.pk/2025/08/03/pakistans-pharma-sector-delivers-record-breaking-457-million-in-exports-for-fy25/amp/', checked_on: '2026-11-28' },
  sbp_dig:   { title: 'Dawn: Digital payments make up 88% of retail deals (SBP Annual Payment Systems Review FY25)', url: 'https://www.dawn.com/news/1953006', checked_on: '2026-11-28' },
  sbp_ecom:  { title: 'Dawn: E-commerce payments up 40% in Q3 FY25 (State Bank of Pakistan)', url: 'https://www.dawn.com/news/1920167', checked_on: '2026-11-28' },
  ember:     { title: 'Business Recorder: Pakistan imported 17 GW of solar panels in 2024, double 2023 (Ember Global Electricity Review 2025)', url: 'https://www.brecorder.com/news/40357512', checked_on: '2026-11-28' },
  rekodiq:   { title: 'Mining Weekly: Reko Diq copper and gold project update (jobs and timeline)', url: 'https://www.miningweekly.com/article/reko-diq-coppergold-project-pakistan-update-2025-08-01', checked_on: '2026-11-28' },
  newzoo:    { title: 'PocketGamer.biz: global games revenue passes $200bn in 2025 (Newzoo)', url: 'https://www.pocketgamer.biz/global-games-revenue-surpasses-200bn-for-the-first-time-mobile-generates-113bn/', checked_on: '2026-11-28' },
  bls_act:   { title: 'US Bureau of Labor Statistics: Actuaries, job outlook 2024-34', url: 'https://www.bls.gov/ooh/math/actuaries.htm', checked_on: '2026-11-28' },
  bls_log:   { title: 'US Bureau of Labor Statistics: Logisticians, job outlook 2024-34', url: 'https://www.bls.gov/ooh/business-and-financial/logisticians.htm', checked_on: '2026-11-28' },
  boeing:    { title: 'Boeing: 2025 Pilot and Technician Outlook (660,000 new pilots through 2044)', url: 'https://boeing.mediaroom.com/news-releases-statements?item=131568', checked_on: '2026-11-28' },
  wb_house:  { title: 'ProPakistani: World Bank says Pakistan needs nearly 10 million homes', url: 'https://propakistani.pk/2023/05/24/pakistan-needs-nearly-10-million-homes-to-meet-its-housing-needs-world-bank/', checked_on: '2026-11-28' },
  legal:     { title: 'Global Market Insights: legal services market size and forecast (market research estimate)', url: 'https://www.gminsights.com/industry-analysis/legal-services-market/amp', checked_on: '2026-11-28' },
  css_women: { title: 'The News: Women win 48% of CSS 2024 allocations', url: 'https://www.thenews.pk/print/1377560-women-clinch-48pc-of-css-2024-allocations-dominate-top-ranks', checked_on: '2026-11-28' },
  css_2025:  { title: 'Express Tribune: CSS 2025 results, 170 recommended including 86 women', url: 'https://tribune.com.pk/story/2605714/fpsc-announces-css-2025-results-success-rate-drops-to-267pc', checked_on: '2026-11-28' }
});

{
  const IT = { kind: 'series', title: 'Pakistan\'s IT exports', unit: 'US$ billion', fmt: 'usd_bn', rows: [['FY24', 3.2], ['FY25', 3.814], ['FY26', 4.6]],
    caption: 'IT and IT-enabled services exports hit a record in FY2025-26, up 21% in a year.', src: ['it_br', 'it_trib'] };
  const HW = { kind: 'stat', big: '11.1m', label: 'more health workers the world will need by 2030, says WHO, mostly in lower-income countries like ours.', src: ['who_hw'] };
  const ECOM = { kind: 'stat', big: '+40%', label: 'more e-commerce payments in Pakistan in the third quarter of FY25 (213 million transactions), says the State Bank.', src: ['sbp_ecom'] };
  const FREE = { kind: 'stat', big: '$1bn+', label: 'earned by Pakistani freelancers in FY2025-26, the first time past $1 billion (up 50% in a year).', src: ['it_trib'] };
  const G = {
    physiotherapy: { short: 'World needs 11.1m more health workers by 2030', ...HW },
    pharmacy: { short: 'Pharma exports up 34% in FY25', kind: 'series', title: 'Pakistan\'s pharmaceutical exports', unit: 'US$ million', fmt: 'usd_m',
      rows: [['FY22', 269], ['FY23', 328], ['FY24', 341], ['FY25', 457]], caption: 'Up 34% in FY25 to $457 million, the highest in Pakistan\'s history.', src: ['pharma'] },
    nursing: { short: 'Global nursing workforce keeps growing', kind: 'series', title: 'Nurses worldwide', unit: 'million', fmt: 'm',
      rows: [['2018', 27.9], ['2023', 29.8]], caption: 'The world still needs about 4.1 million more nurses by 2030, says WHO.', src: ['who_nurse'] },
    'chartered-accountancy': { short: '5,659 accountants got jobs abroad in 2025', kind: 'stat', big: '5,659', label: 'Pakistani accountants went abroad for work in 2025, among the largest professional groups.', src: ['beoe_2025'] },
    'actuarial-science': { short: 'Actuary jobs projected +9% (US, 2025-35)', kind: 'stat', big: '+9%', label: 'projected growth in actuary jobs in the US from 2025 to 2035, "much faster than average" (the average is 3%).', src: ['bls_act'] },
    'software-engineering': { short: 'IT exports up 21% in FY26', ...IT },
    'data-science': { short: 'Big data: #1 fastest-growing job worldwide', kind: 'stat', big: '#1', label: 'Big data specialists top the world\'s fastest-growing jobs to 2030. AI and machine learning specialists are #3.', src: ['wef_fast'] },
    cybersecurity: { short: 'Security specialists: top 5 fastest-growing', kind: 'stat', big: 'Top 5', label: 'Security management specialists are among the five fastest-growing jobs worldwide to 2030.', src: ['wef_full'] },
    'ux-design': { short: 'Freelancers earned $1bn+ in FY26', ...FREE },
    'digital-marketing': { short: 'E-commerce payments up 40%', ...ECOM },
    'supply-chain': { short: 'Logistician jobs projected +18% (US, 2025-35)', kind: 'stat', big: '+18%', label: 'projected growth in logistician jobs in the US from 2025 to 2035, "much faster than average" (the average is 3%).', src: ['bls_log'] },
    'banking-fintech': { short: 'Digital payments now 88% of retail deals', kind: 'series', title: 'Share of retail payments made digitally in Pakistan', unit: '%', fmt: 'pct',
      rows: [['FY23', 78], ['FY24', 85], ['FY25', 88]], caption: 'Retail payments grew 38% in FY25. Fintech engineers are the world\'s #2 fastest-growing job.', src: ['sbp_dig', 'wef_fast'] },
    architecture: { short: 'Pakistan needs ~10m more homes', kind: 'stat', big: '~10m', label: 'homes Pakistan needs, by a World Bank estimate, about half of them in cities.', src: ['wb_house'] },
    law: { short: 'Global legal market growing ~5% a year', kind: 'series', title: 'Global legal services market', unit: 'US$ trillion', fmt: 'usd_t',
      rows: [['2024', 1.12], ['2034*', 1.86]], caption: '*Forecast by a market research firm. Rising regulation and company compliance drive demand.', src: ['legal'] },
    'civil-services': { short: 'Women won 48% of CSS 2024 posts', kind: 'stat', big: '48%', label: 'of CSS 2024 allocations went to women, a record. In CSS 2025, 86 of the 170 recommended were women.', src: ['css_women', 'css_2025'] },
    'renewable-energy': { short: '17 GW of solar imported in 2024, double 2023', kind: 'stat', big: '17 GW', label: 'of solar panels imported into Pakistan in 2024, double the year before. Renewable energy engineers are among the world\'s 15 fastest-growing jobs.', src: ['ember', 'wef_full'] },
    'agri-food': { short: 'Farm jobs: biggest growth worldwide to 2030', kind: 'stat', big: '+35m', label: 'more farm jobs expected worldwide by 2030, the largest growth in numbers of any job, says the World Economic Forum.', src: ['wef_net'] },
    'cloud-devops': { short: 'IT exports up 21% in FY26', ...IT },
    'product-management': { short: 'Project managers: among the biggest job growth', kind: 'stat', big: '↑', label: 'Project managers are among the jobs the World Economic Forum says will drive the most new jobs worldwide to 2030.', src: ['wef_net'] },
    'business-analytics': { short: 'Big data: #1 fastest-growing job worldwide', kind: 'stat', big: '#1', label: 'Big data specialists are the world\'s fastest-growing job to 2030, according to employers surveyed by the WEF.', src: ['wef_fast'] },
    'game-development': { short: 'Games market passed $200bn in 2025', kind: 'series', title: 'Global games market', unit: 'US$ billion', fmt: 'usd_bn',
      rows: [['2025', 201.6], ['2028*', 234.4]], caption: 'Up 9.1% in 2025, crossing $200bn for the first time. *Newzoo forecast.', src: ['newzoo'] },
    'video-content': { short: 'Freelancers earned $1bn+ in FY26', ...FREE },
    ecommerce: { short: 'E-commerce payments up 40%', ...ECOM },
    dentistry: { short: '3.5bn people need dental care', kind: 'stat', big: '3.5bn', label: 'people worldwide have oral diseases, 45% of the world, and three in four of them live in lower- and middle-income countries.', src: ['who_oral'] },
    'medical-imaging': { short: 'World needs 11.1m more health workers by 2030', ...HW },
    'petroleum-engineering': { short: 'Reko Diq: ~4,000 long-term jobs', kind: 'stat', big: '4,000', label: 'long-term jobs expected at the Reko Diq copper and gold mine in Balochistan, with 7,500 during construction and production from 2028.', src: ['rekodiq'] },
    'commercial-pilot': { short: '660,000 new pilots needed by 2044', kind: 'stat', big: '660k', label: 'new commercial pilots needed worldwide by 2044, says Boeing, including 45,000 in South Asia.', src: ['boeing'] }
  };
  window.RAASTA.growth = G;
  window.RAASTA.catalogue.forEach(c => { if (G[c.slug]) c.signal = { text: G[c.slug].short, src: G[c.slug].src }; });
}
