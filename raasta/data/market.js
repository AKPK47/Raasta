/* Free/low-cost courses, extra careers and card signals (job-market page removed at the user's request). Official data (PBS, SBP, BE&OE, World Bank), linked through the
   publication or the news report that carried the official release. Checked 2026-11-28. */
Object.assign(window.RAASTA.sources, {
  it_trib:   { title: 'Express Tribune: IT exports hit record $4.6b in FY26 (State Bank of Pakistan data)', url: 'https://tribune.com.pk/story/2618902/it-exports-hit-record-46b-1', checked_on: '2026-11-28' },
  it_br:     { title: 'Business Recorder: IT exports reach $3.8bn in FY25, up from $3.2bn (State Bank of Pakistan data)', url: 'https://www.brecorder.com/news/40373350', checked_on: '2026-11-28' },
  it_dt:     { title: 'Daily Times: IT exports hit record $4.6bn; freelancers earn over $1bn (SBP)', url: 'https://dailytimes.com.pk/?p=1524433', checked_on: '2026-11-28' },
  beoe_2025: { title: 'Daily Pakistan: 762,499 Pakistanis went abroad for jobs in 2025 (Bureau of Emigration data)', url: 'https://en.dailypakistan.com.pk/09-Jan-2026/how-many-pakistanis-went-abroad-for-employment-in-2025', checked_on: '2026-11-28' },
  digi_faq:  { title: 'DigiSkills.pk: FAQs (government programme by MoITT, Ignite and Virtual University)', url: 'https://digiskills.pk/faqs.aspx', checked_on: '2026-11-28' },
  digi_home: { title: 'DigiSkills.pk: free online courses with e-certificates', url: 'https://www.digiskills.pk/default.aspx', checked_on: '2026-11-28' },
  navttc_p:  { title: 'NAVTTC: Training programmes (PM Youth Skills Development, Skills of Tomorrow, Takamol)', url: 'https://navttc.gov.pk/programs/', checked_on: '2026-11-28' },
  navttc_y:  { title: 'NAVTTC: For students and youth', url: 'https://navttc.gov.pk/?p=98', checked_on: '2026-11-28' },
  gcc_2026:  { title: 'ProPakistani: Google brings 350,000 Career Certificates to Pakistan', url: 'https://propakistani.pk/2026/07/16/google-brings-350000-career-certificates-to-pakistan-to-promote-digital-skills/', checked_on: '2026-11-28' },
  gcc_sindh: { title: 'Express Tribune: Sindh offers 30,000 digital skills scholarships with Google', url: 'https://tribune.com.pk/story/2536189/sindh-offers-30000-digital-skills-scholarships-in-partnership-with-google', checked_on: '2026-11-28' },
  coursera:  { title: 'Class Central: how Coursera works (free to audit, paid certificate, financial aid)', url: 'https://ClassCentral.com/help/how-does-coursera-work', checked_on: '2026-11-28' },
  coursera_pk:{ title: 'ProPakistani: Coursera financial aid is per course', url: 'https://propakistani.pk/?p=150238', checked_on: '2026-11-28' },
  cisco:     { title: 'ProPakistani: Ministry of Federal Education and Cisco Networking Academy launch free online tech courses', url: 'https://propakistani.pk/2026/02/27/govt-launches-free-online-technology-courses-for-students/', checked_on: '2026-11-28' }
});

Object.assign(window.RAASTA, {
  courses: [
    { name: 'DigiSkills.pk', who: 'Ministry of IT and Telecom, Ignite and Virtual University', cost: 'Free', art: 'laptop',
      what: 'Free online courses in freelancing and digital skills, with e-certificates from Virtual University and Ignite. First-timers must take the Freelancing course, then pick any other course.',
      when: 'Enrolment opens in batches and seats fill fast; check the site for the next batch.', src: ['digi_home', 'digi_faq'] },
    { name: 'NAVTTC skills programmes', who: 'National Vocational and Technical Training Commission', cost: 'Free', art: 'building',
      what: 'The PM Youth Skills Development Program trains young people in 103 trades at 866 institutes, with job placement support. "Skills of Tomorrow" adds AI, Power BI, e-commerce, freelancing, graphic design and digital marketing.',
      when: 'Admissions open in batches; check the NAVTTC programmes page.', src: ['navttc_p', 'navttc_y'] },
    { name: 'Google Career Certificates', who: 'Google, with local partners', cost: 'Free with a scholarship', art: 'growth',
      what: 'Online certificates in AI, data analytics, cybersecurity, project management, digital marketing and e-commerce. Google has made 350,000 available in Pakistan, including 150,000 new scholarships in 2026.',
      when: 'Sindh is also offering 30,000 scholarships to students at its public universities.', src: ['gcc_2026', 'gcc_sindh'] },
    { name: 'Coursera, with Financial Aid', who: 'Coursera (Google, IBM, universities and more)', cost: 'Free to audit; aid for certificates', art: 'palette',
      what: 'Most courses are free to watch. A certificate costs money, but students who can\'t pay can apply for Financial Aid. You apply course by course.',
      when: 'Apply from each course page and wait for approval before starting a paid trial.', src: ['coursera', 'coursera_pk'] },
    { name: 'Cisco Networking Academy', who: 'Ministry of Federal Education with Cisco', cost: 'Free', art: 'shield',
      what: 'Free online technology courses launched for students across Pakistan to build digital skills such as networking and cybersecurity basics.',
      when: 'Check the ministry\'s announcement for how to register.', src: ['cisco'] }
  ]
});

/* more careers for the catalogue */
window.RAASTA.catalogue.push(
  { slug: 'cloud-devops', name: 'Cloud and DevOps engineering', ur: 'کلاؤڈ انجینئرنگ', art: 'laptop', streams: ['eng', 'ics'],
    blurb: 'Keep apps and websites running on cloud platforms: servers, automation and security for companies at home and abroad.',
    signal: { text: 'IT exports grew 21% in FY26', src: ['it_trib'] },
    tags: { interests: ['tech', 'organise'], goals: ['pay', 'remote', 'abroad', 'growth'], fast: 'some', maths: 'ok', style: 'computer' } },
  { slug: 'product-management', name: 'Product management', ur: 'پروڈکٹ مینجمنٹ', art: 'growth', streams: ['eng', 'ics', 'com', 'arts', 'med'],
    blurb: 'Decide what a tech product should do next by talking to users, engineers and designers. Often a step up after starting in tech or business.',
    tags: { interests: ['organise', 'persuade', 'tech'], goals: ['pay', 'growth', 'remote'], fast: 'no', maths: 'ok', style: 'mix' } },
  { slug: 'business-analytics', name: 'Business and data analytics', ur: 'بزنس اینالیٹکس', art: 'calc', streams: ['com', 'eng', 'ics', 'arts', 'med'],
    blurb: 'Turn sales, customer and finance data into reports and dashboards that help companies decide. Certificates and Excel, SQL and Power BI skills count.',
    tags: { interests: ['numbers', 'organise'], goals: ['growth', 'remote', 'pay'], fast: 'yes', maths: 'ok', style: 'computer' } },
  { slug: 'game-development', name: 'Game development', ur: 'گیم ڈویلپمنٹ', art: 'laptop', streams: ['eng', 'ics', 'arts'],
    blurb: 'Design, code and animate games for phones, PCs and consoles. Studios in Pakistan make games played around the world.',
    tags: { interests: ['create', 'tech'], goals: ['remote', 'growth'], fast: 'some', maths: 'ok', style: 'computer' } },
  { slug: 'video-content', name: 'Video editing and content creation', ur: 'ویڈیو ایڈیٹنگ', art: 'megaphone', streams: ['eng', 'ics', 'com', 'arts', 'med'],
    blurb: 'Edit videos, design thumbnails and grow channels for brands and creators. A portfolio of real work matters more than a degree.',
    tags: { interests: ['create', 'persuade'], goals: ['remote', 'growth'], fast: 'yes', maths: 'low', style: 'computer' } },
  { slug: 'ecommerce', name: 'E-commerce and entrepreneurship', ur: 'ای کامرس', art: 'truck', streams: ['com', 'eng', 'ics', 'arts', 'med'],
    blurb: 'Start and run an online shop or service: products, marketing, delivery and customers. You can begin small while still studying.',
    tags: { interests: ['persuade', 'organise'], goals: ['pay', 'growth'], fast: 'yes', maths: 'ok', style: 'mix' } },
  { slug: 'dentistry', name: 'Dentistry (BDS)', ur: 'ڈینٹسٹری', art: 'steth', streams: ['med'],
    blurb: 'Diagnose and treat teeth and gums, in hospitals or your own clinic: a medical career that many families don\'t think of besides MBBS.',
    tags: { interests: ['help'], goals: ['pay', 'stable', 'abroad'], fast: 'no', maths: 'ok', style: 'people' } },
  { slug: 'medical-imaging', name: 'Medical imaging and lab technology', ur: 'میڈیکل امیجنگ', art: 'shield', streams: ['med'],
    blurb: 'Run X-ray, CT, MRI and lab tests that doctors rely on. Allied health jobs exist in hospitals, labs and abroad.',
    tags: { interests: ['help', 'tech'], goals: ['stable', 'abroad'], fast: 'no', maths: 'ok', style: 'mix' } },
  { slug: 'petroleum-engineering', name: 'Petroleum and mining engineering', ur: 'پیٹرولیم انجینئرنگ', art: 'bolt', streams: ['eng'],
    blurb: 'Find and produce oil, gas and minerals, on site in the field or in planning teams, in Pakistan and the Gulf.',
    tags: { interests: ['tech', 'numbers'], goals: ['pay', 'abroad'], fast: 'no', maths: 'love', style: 'onsite' } },
  { slug: 'commercial-pilot', name: 'Commercial pilot', ur: 'کمرشل پائلٹ', art: 'plane', streams: ['eng', 'med', 'ics', 'com', 'arts'],
    blurb: 'Fly passenger and cargo aircraft. Training is long and expensive and needs strict medical tests, but the work can take you anywhere.',
    tags: { interests: ['tech'], goals: ['pay', 'abroad'], fast: 'no', maths: 'ok', style: 'onsite' } }
);
/* market signals on existing cards */
[['software-engineering', 'IT exports grew 21% in FY26', ['it_trib']], ['data-science', 'IT exports grew 21% in FY26', ['it_trib']], ['cybersecurity', 'IT exports grew 21% in FY26', ['it_trib']],
 ['chartered-accountancy', '5,659 accountants went abroad for work in 2025', ['beoe_2025']], ['nursing', '1,640 nurses went abroad for work in 2025', ['beoe_2025']]]
  .forEach(([slug, text, src]) => { const c = window.RAASTA.catalogue.find(x => x.slug === slug); if (c) c.signal = { text, src }; });
