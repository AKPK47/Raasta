/* The careers catalogue, scholarships and quiz.
   Catalogue blurbs are plain descriptions of the work, with no numbers. Pay, fees and entry rules only appear once a
   career has a researched page (window.RAASTA.careers[slug]) with sources.
   Quiz tags are Raasta's own judgement, kept here in the open so anyone can read and adjust the matching. */
Object.assign(window.RAASTA, {
  streams: { med: 'Pre-Medical', eng: 'Pre-Engineering', ics: 'ICS', com: 'Commerce', arts: 'Arts / other' },

  catalogue: [
    { slug: 'physiotherapy', name: 'Physiotherapy', ur: 'فزیوتھراپی', art: 'steth', streams: ['med'],
      blurb: 'Help people move again after injuries, strokes or surgery, in hospitals, clinics, sports teams or your own practice.',
      tags: { interests: ['help'], goals: ['help', 'stable', 'abroad'], fast: 'no', maths: 'ok', style: 'people' } },
    { slug: 'pharmacy', name: 'Pharmacy', ur: 'فارمیسی', art: 'pill', streams: ['med'],
      blurb: 'Work with medicines: in hospitals and community pharmacies, in drug companies making and testing them, or in regulation and research.',
      tags: { interests: ['help', 'organise'], goals: ['stable', 'abroad', 'pay'], fast: 'no', maths: 'ok', style: 'mix' } },
    { slug: 'nursing', name: 'Nursing', ur: 'نرسنگ', art: 'steth', streams: ['med'],
      blurb: 'Care for patients day to day in hospitals and clinics. Trained nurses are in demand in Pakistan and abroad.',
      tags: { interests: ['help'], goals: ['abroad', 'stable', 'help'], fast: 'no', maths: 'low', style: 'people' } },
    { slug: 'chartered-accountancy', name: 'Chartered accountancy (CA / ACCA)', ur: 'چارٹرڈ اکاؤنٹنسی', art: 'calc', streams: ['com', 'eng', 'ics', 'med', 'arts'],
      blurb: 'Audit, tax and company finance. Professional qualifications you study for while working and earning in a firm.',
      tags: { interests: ['numbers', 'organise'], goals: ['pay', 'growth', 'stable'], fast: 'yes', maths: 'ok', style: 'mix' } },
    { slug: 'actuarial-science', name: 'Actuarial science', ur: 'ایکچوریل سائنس', art: 'growth', streams: ['eng', 'ics'],
      blurb: 'Use maths and statistics to measure risk for insurance companies, pension funds and banks.',
      tags: { interests: ['numbers'], goals: ['pay', 'abroad', 'stable'], fast: 'no', maths: 'love', style: 'computer' } },
    { slug: 'software-engineering', name: 'Software engineering', ur: 'سافٹ ویئر انجینئرنگ', art: 'laptop', streams: ['eng', 'ics'],
      blurb: 'Build apps, websites and systems. Many people start freelancing or interning while still studying.',
      tags: { interests: ['tech', 'create'], goals: ['pay', 'remote', 'abroad', 'growth'], fast: 'some', maths: 'ok', style: 'computer' } },
    { slug: 'data-science', name: 'Data science and AI', ur: 'ڈیٹا سائنس', art: 'growth', streams: ['eng', 'ics'],
      blurb: 'Find patterns in data and build AI models that help businesses, hospitals and governments decide.',
      tags: { interests: ['numbers', 'tech'], goals: ['pay', 'growth', 'remote', 'abroad'], fast: 'no', maths: 'love', style: 'computer' } },
    { slug: 'cybersecurity', name: 'Cybersecurity', ur: 'سائبر سیکیورٹی', art: 'shield', streams: ['eng', 'ics'],
      blurb: 'Protect banks, companies and government systems from hackers, and investigate attacks when they happen.',
      tags: { interests: ['tech', 'organise'], goals: ['pay', 'stable', 'remote'], fast: 'some', maths: 'ok', style: 'computer' } },
    { slug: 'ux-design', name: 'UX and product design', ur: 'یو ایکس ڈیزائن', art: 'palette', streams: ['eng', 'ics', 'com', 'arts', 'med'],
      blurb: 'Design how apps and websites look and feel so they are easy to use. Your portfolio matters more than your stream.',
      tags: { interests: ['create', 'tech', 'help'], goals: ['remote', 'growth'], fast: 'yes', maths: 'low', style: 'computer' } },
    { slug: 'digital-marketing', name: 'Digital marketing', ur: 'ڈیجیٹل مارکیٹنگ', art: 'megaphone', streams: ['eng', 'ics', 'com', 'arts', 'med'],
      blurb: 'Grow brands online through social media, ads, content and search. A field where short courses and real projects count.',
      tags: { interests: ['persuade', 'create'], goals: ['remote', 'growth'], fast: 'yes', maths: 'low', style: 'mix' } },
    { slug: 'supply-chain', name: 'Supply chain and logistics', ur: 'سپلائی چین', art: 'truck', streams: ['com', 'eng', 'ics', 'arts', 'med'],
      blurb: 'Get products from factories to shops on time: planning, warehouses, shipping and exports.',
      tags: { interests: ['organise', 'numbers'], goals: ['stable', 'growth', 'abroad'], fast: 'no', maths: 'ok', style: 'onsite' } },
    { slug: 'banking-fintech', name: 'Banking and fintech', ur: 'بینکنگ', art: 'coins', streams: ['com', 'eng', 'ics'],
      blurb: 'Work in banks, digital wallets and payment companies: finance, risk, products and customer relationships.',
      tags: { interests: ['numbers', 'persuade'], goals: ['stable', 'pay', 'growth'], fast: 'no', maths: 'ok', style: 'people' } },
    { slug: 'architecture', name: 'Architecture', ur: 'آرکیٹیکچر', art: 'building', streams: ['eng'],
      blurb: 'Design buildings and spaces, from homes to hospitals, balancing art, engineering and how people live.',
      tags: { interests: ['create', 'tech'], goals: ['growth', 'help'], fast: 'no', maths: 'ok', style: 'onsite' } },
    { slug: 'law', name: 'Law', ur: 'قانون', art: 'law', streams: ['com', 'arts', 'eng', 'ics', 'med'],
      blurb: 'Advise and represent people and companies, in courts, firms, banks or government.',
      tags: { interests: ['persuade', 'help'], goals: ['stable', 'pay'], fast: 'no', maths: 'low', style: 'people' } },
    { slug: 'civil-services', name: 'Civil services (CSS / PMS)', ur: 'سول سروس', art: 'gov', streams: ['com', 'arts', 'eng', 'ics', 'med'],
      blurb: 'Run government departments, districts and foreign missions. You take the competitive exam after a bachelor\'s degree.',
      tags: { interests: ['help', 'organise'], goals: ['stable', 'help'], fast: 'no', maths: 'low', style: 'people' } },
    { slug: 'renewable-energy', name: 'Renewable energy engineering', ur: 'قابلِ تجدید توانائی', art: 'bolt', streams: ['eng'],
      blurb: 'Design and run solar, wind and hydro power: a growing field as Pakistan looks for cheaper electricity.',
      tags: { interests: ['tech', 'create'], goals: ['growth', 'abroad', 'help'], fast: 'no', maths: 'love', style: 'onsite' } },
    { slug: 'agri-food', name: 'Agriculture and food science', ur: 'زراعت اور فوڈ سائنس', art: 'leaf', streams: ['med', 'eng'],
      blurb: 'Grow more food with less water, keep food safe, and build better farming businesses.',
      tags: { interests: ['help', 'organise'], goals: ['stable', 'help'], fast: 'no', maths: 'ok', style: 'onsite' } }
  ],

  scholarships: [
    { name: 'HEC Need-Based Scholarship', what: 'Full tuition plus PKR 6,000 a month stipend.', who: 'Undergraduates admitted on open merit at participating public universities. Self-finance students are not eligible.', src: ['hec_nbs'] },
    { name: 'Punjab CM Honhaar Scholarship', what: '100% tuition for selected subjects at Punjab public universities and colleges.', who: 'Merit-based. Check whether your subject is on this year\'s list.', src: ['honhaar'] },
    { name: 'University aid', what: 'Many private universities offer their own need- and merit-based scholarships.', who: 'Example: Riphah lists both for its DPT programme. Ask each university\'s financial aid office.', src: ['riphah'] }
  ],
  scholarships_next: ['PEEF (Punjab Educational Endowment Fund)', 'Benazir (formerly Ehsaas) Undergraduate Scholarship', 'LUMS National Outreach Programme', 'NUST need-based aid', 'IBA Karachi financial aid', 'Sindh Educational Endowment Fund (SEEF)', 'KP Education Foundation scholarship'],

  /* Official page for each scholarship: where a student actually applies or reads the rules. Checked 2026-11-29. */
  apply: {
    'HEC Need-Based Scholarship': { url: 'https://www.hec.gov.pk/english/scholarshipsgrants/NBS/Pages/How-To-Apply.aspx', how: 'Get the form from your university\'s Financial Aid Office, or download it from HEC. Students already enrolled can apply too.' },
    'Punjab CM Honhaar Scholarship': { url: 'https://honhaarscholarship.punjabhec.gov.pk/', how: 'Register and apply on the PHEC portal. The 2026 round closed on 9 November; watch the portal for the next round.' },
    'University aid': { url: 'https://riphah.edu.pk/scholarships-financial-assistance/new-students/', how: 'Each university has its own page. This link is Riphah\'s list for new students.', label: 'Example: Riphah' },
    'PEEF (Punjab Educational Endowment Fund)': { url: 'https://www.peef.org.pk/' },
    'Benazir (formerly Ehsaas) Undergraduate Scholarship': { url: 'https://www.hec.gov.pk/english/scholarshipsgrants/Ehsaas/Pages/default.aspx' },
    'LUMS National Outreach Programme': { url: 'https://nop.lums.edu.pk/how-to-apply-nop' },
    'NUST need-based aid': { url: 'https://nust.edu.pk/admissions/scholarships/' },
    'IBA Karachi financial aid': { url: 'https://iba.edu.pk/financialassistance/needbased.php' },
    'Sindh Educational Endowment Fund (SEEF)': { url: 'https://seef.sindh.gov.pk/' },
    'KP Education Foundation scholarship': { url: 'https://ef.kp.gov.pk/scholarship/merit_cum_inaffordability' }
  },

  quiz: [
    { id: 'stream', q: 'What did you study in FSc / A Levels?', ur: 'آپ نے انٹرمیڈیٹ میں کیا پڑھا؟', max: 1, opts: [
      { v: 'med', t: 'Pre-Medical', art: 'steth' }, { v: 'eng', t: 'Pre-Engineering', art: 'building' }, { v: 'ics', t: 'ICS (computer science)', art: 'laptop' },
      { v: 'com', t: 'ICom / Commerce', art: 'calc' }, { v: 'arts', t: 'FA / Arts / other', art: 'palette' }, { v: 'alevel-sci', t: 'A Levels (sciences)', art: 'leaf' } ] },
    { id: 'interests', q: 'What do you enjoy most?', ur: 'آپ کو سب سے زیادہ کیا پسند ہے؟', max: 2, opts: [
      { v: 'help', t: 'Helping people', art: 'steth' }, { v: 'numbers', t: 'Numbers and money', art: 'calc' }, { v: 'tech', t: 'Tech and building things', art: 'laptop' },
      { v: 'create', t: 'Creating and designing', art: 'palette' }, { v: 'persuade', t: 'Talking and persuading', art: 'megaphone' }, { v: 'organise', t: 'Organising and planning', art: 'truck' } ] },
    { id: 'goals', q: 'What matters most in a career?', ur: 'آپ کے لیے کیریئر میں سب سے اہم کیا ہے؟', max: 2, opts: [
      { v: 'pay', t: 'Higher pay', art: 'coins' }, { v: 'growth', t: 'Fast growth', art: 'growth' }, { v: 'stable', t: 'A stable job', art: 'gov' },
      { v: 'abroad', t: 'Working abroad', art: 'plane' }, { v: 'remote', t: 'Working from anywhere', art: 'laptop' }, { v: 'help', t: 'Making a difference', art: 'leaf' } ] },
    { id: 'speed', q: 'How soon do you need to start earning?', ur: 'آپ کو کب تک کمانا شروع کرنا ہے؟', max: 1, opts: [
      { v: 'soon', t: 'Within 2 years', art: 'clock' }, { v: 'mid', t: 'In about 4 years', art: 'clock' }, { v: 'later', t: 'Happy to study 5+ years', art: 'building' } ] },
    { id: 'maths', q: 'How do you feel about maths?', ur: 'ریاضی کے بارے میں آپ کیا سوچتے ہیں؟', max: 1, opts: [
      { v: 'love', t: 'I enjoy it', art: 'calc' }, { v: 'ok', t: 'It\'s okay', art: 'growth' }, { v: 'low', t: 'I\'d rather avoid it', art: 'palette' } ] },
    { id: 'style', q: 'Where would you like to work?', ur: 'آپ کہاں کام کرنا پسند کریں گے؟', max: 1, opts: [
      { v: 'people', t: 'With people all day', art: 'steth' }, { v: 'computer', t: 'Mostly at a computer', art: 'laptop' },
      { v: 'mix', t: 'A mix of both', art: 'megaphone' }, { v: 'onsite', t: 'Out on site, not a desk', art: 'truck' } ] },
    { id: 'budget', q: 'What can your family spend on university?', ur: 'یونیورسٹی کے لیے گھر والے کتنا خرچ کر سکتے ہیں؟', max: 1, opts: [
      { v: 'tight', t: 'Very little: I need help', art: 'coins' }, { v: 'some', t: 'Some, if it\'s worth it', art: 'coins' }, { v: 'ok', t: 'Fees are manageable', art: 'growth' } ] }
  ]
});
