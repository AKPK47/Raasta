/* Raasta career data. Every figure points to a source id; every source has a URL and the date we checked it.
   Rules (CLAUDE.md): never invent a number; unknown = null and shows "Not yet verified"; pay is always an estimate. */
window.RAASTA = {
  checked_on: '2026-11-28',
  sources: {
    pu:       { title: 'University of the Punjab: Doctor of Physical Therapy (5 years)', url: 'https://pu.edu.pk/program/show/900750', checked_on: '2026-11-28' },
    riphah:   { title: 'Riphah International University: DPT programme page', url: 'https://riphah.edu.pk/?p=12585', checked_on: '2026-11-28' },
    usp:      { title: 'University of Southern Punjab: DPT eligibility', url: 'https://usp.edu.pk/doctor-of-physical-therapy-dpt/', checked_on: '2026-11-28' },
    hup:      { title: 'Hajvery University: DPT entry requirements (FSc or A Levels)', url: 'https://hup.edu.pk/academics/faculty-of-allied-health-science/dpt-doctor-of-physical-therapy/', checked_on: '2026-12-07' },
    umt:      { title: 'UMT: DPT eligibility (MDCAT or UMT admission test)', url: 'https://skt.umt.edu.pk/Programs/Undergraduate-Programs/Doctor-of-Physical-Therapy.aspx', checked_on: '2026-11-28' },
    kmu:      { title: 'Khyber Medical University IHS Swat: DPT eligibility and KMU-CAT', url: 'https://ihsswat.kmu.edu.pk/programs.php', checked_on: '2026-11-28' },
    duhs:     { title: 'DUHS: Admissions in Doctor of Physiotherapy (fee structure 2024-25)', url: 'https://www.duhs.edu.pk/dow-institute-of-physical-medicine-rehabilitation/doctor-of-physiotherapy/doctor-of-physiotherapy-admission/', checked_on: '2026-11-28' },
    duhs_elig:{ title: 'DUHS: Doctor of Physical Therapy admissions (eligibility)', url: 'https://www.duhs.edu.pk/dow-institute-of-physical-medicine-rehabilitation/doctor-of-physical-therapy/doctor-of-physiotherapy-admission/', checked_on: '2026-12-07' },
    altamash: { title: 'Altamash Institute (JSMU affiliated): DPT fee structure 2024-25', url: 'https://altamash.edu.pk/dpt/?p=115', checked_on: '2026-11-28' },
    fui:      { title: 'Foundation University Islamabad: DPT fee structure Fall 2025 to Spring 2026', url: 'https://fush.fui.edu.pk/index.php/fucp-fee-structure-policy-for-dpt', checked_on: '2026-11-28' },
    bahria:   { title: 'Bahria University: semester fee structure (DPT row)', url: 'https://bahria.edu.pk/content/Downloads/c644ab05-fc98-4858-a486-b65617daa0a9.pdf', checked_on: '2026-11-28' },
    paylab:   { title: 'Paylab Pakistan: Physiotherapist salary survey', url: 'https://www.paylab.com/pk/salaryinfo/medicine-social-care/physiotherapist?lang=en', checked_on: '2026-11-28' },
    tuf:      { title: 'The University of Faisalabad blog: DPT salary in Pakistan (a university\'s own estimate)', url: 'https://blog.tuf.edu.pk/?p=6519', checked_on: '2026-11-28' },
    ahpc:     { title: 'Dental News PK: June 30, 2026 deadline for allied health registration under the AHPC Act 2022', url: 'https://www.dentalnews.pk/29-Jan-2026/pakistan-mandatory-registration-allied-health-professionals', checked_on: '2026-11-28' },
    hec_nbs:  { title: 'HEC: Need-Based Scholarship eligibility', url: 'https://www.hec.gov.pk/english/scholarshipsgrants/NBS/Pages/Eligibility-Criteria.aspx', checked_on: '2026-11-28' },
    honhaar:  { title: 'Punjab Government: CM Honhaar Scholarship Program', url: 'https://punjab.gov.pk/node/6433', checked_on: '2026-12-07' }
  },

  careers: {
    physiotherapy: {
      name: 'Physiotherapy', urdu: 'فزیوتھراپی', short: 'DPT',
      what: 'Physiotherapists help people move again. They assess injuries and conditions, plan exercises and hands-on treatment, and guide recovery after sports injuries, strokes, surgery or long-term pain, in hospitals, clinics, sports teams, home visits or their own practice.',
      what_src: ['pu'],
      facts: [
        { k: 'Degree', v: 'Doctor of Physical Therapy (DPT)', src: ['pu'] },
        { k: 'Length', v: '5 years (10 semesters)', src: ['pu', 'riphah'] },
        { k: 'Stream', v: 'FSc Pre-Medical, or A Levels with Biology, Chemistry and Physics', src: ['pu', 'hup'] },
        { k: 'Marks needed', v: 'Usually 60%; a few private universities ask for less (e.g. 45%)', src: ['riphah', 'duhs_elig', 'usp'] },
        { k: 'Years until you earn', v: '5 (plus any internship your employer expects)', src: ['pu'] }
      ],
      pay: {
        note: 'Estimates only. Pay surveys for physiotherapists in Pakistan are small, so treat these as a rough guide and ask people working in the field.',
        rows: [
          { label: 'Typical range (middle 80% of survey)', value: 'PKR 32,225 to 93,633 a month (gross)', src: ['paylab'], caveat: 'fewer than 20 verified respondents' },
          { label: 'After about 5 years', value: 'about PKR 62,166 a month (gross)', src: ['paylab'], caveat: 'same small survey' },
          { label: 'Fresh graduate, a university\'s own estimate', value: 'PKR 40,000 to 60,000 a month', src: ['tuf'], caveat: 'published by a university that offers DPT' }
        ]
      },
      entry: [
        { text: 'There is no single national entry test for DPT; each university sets its own process.', src: ['umt', 'kmu', 'riphah'] },
        { text: 'Khyber Medical University campuses require the KMU-CAT test.', src: ['kmu'] },
        { text: 'UMT accepts either MDCAT or its own admission test.', src: ['umt'] },
        { text: 'Riphah weighs your FSc marks (60%) and an interview (40%).', src: ['riphah'] },
        { text: 'DUHS (Karachi) open-merit seats need a Sindh domicile.', src: ['duhs_elig'] }
      ],
      rules: [
        { text: 'Physiotherapists are allied health professionals. Under the Allied Health Professionals Council (AHPC) Act 2022, registration with the AHPC became mandatory, with a government deadline of 30 June 2026.', src: ['ahpc'] }
      ],
      good_fit: 'you like biology and helping people recover, but MBBS isn\'t for you.',
      not_for: 'you\'d rather not work hands-on with patients all day, or you want to start earning within 2 years.',
      next_steps: ['check each university\'s entry test', 'shortlist 3 universities', 'apply for need-based aid early'],
      universities: [
        { name: 'Dow University of Health Sciences (DUHS)', city: 'Karachi', type: 'Public',
          fee_text: 'Open merit: PKR 180,000 a year + PKR 50,000 admission. Self-finance: PKR 300,000 a year + PKR 60,000 admission. Exam fee PKR 13,000.',
          five_year: 950000, five_year_note: 'open merit: admission + 5 years tuition, excluding exam fees',
          fee_year: '2024-25', src: ['duhs', 'duhs_elig'], flag: 'Fees are for 2024-25; check the current year.' },
        { name: 'Altamash Institute (affiliated with JSMU)', city: 'Karachi', type: 'Private',
          fee_text: 'PKR 110,000 a semester + PKR 50,000 admission. Exam fee PKR 7,000 (one time) and a JSMU share of PKR 6,050.',
          five_year: 1150000, five_year_note: 'admission + 10 semesters tuition, excluding exam fee and JSMU share',
          fee_year: '2024-25', src: ['altamash'], flag: 'Fees are for the 2024-25 batch.' },
        { name: 'Foundation University Islamabad', city: 'Islamabad / Rawalpindi', type: 'Private',
          fee_text: 'PKR 277,000 a semester + PKR 13,000 exam fee a semester. PKR 360,000 due at admission (includes PKR 50,000 admission, PKR 10,000 registration and PKR 10,000 refundable security).',
          five_year: 2960000, five_year_note: 'admission + registration + 10 semesters of tuition and exam fees, excluding refundable security and hostel',
          fee_year: 'Fall 2025 to Spring 2026', src: ['fui'], flag: null },
        { name: 'Riphah International University', city: 'Islamabad / Lahore', type: 'Private',
          fee_text: 'First semester: PKR 224,915 (excluding taxes). Need- and merit-based scholarships available.',
          five_year: null, five_year_note: '',
          fee_year: 'not stated', src: ['riphah'], flag: 'The page does not say which year or campus this fee is for.' },
        { name: 'Bahria University', city: 'Campus not stated', type: 'Private',
          fee_text: 'First semester: PKR 271,296 (PKR 8,572 per credit hour x 18 credit hours, plus PKR 45,000 misc., PKR 30,000 admission, PKR 22,000 caution money and PKR 20,000 exam and registration).',
          five_year: null, five_year_note: '',
          fee_year: 'not stated', src: ['bahria'], flag: 'The fee sheet does not say which campus or year.' },
        { name: 'Khyber Medical University (KMU)', city: 'Peshawar and other KP campuses', type: 'Public',
          fee_text: null, five_year: null, five_year_note: '', fee_year: null, src: ['kmu'], flag: 'Fee not yet verified. 60% in FSc Pre-Medical and the KMU-CAT test are required.' },
        { name: 'University of the Punjab', city: 'Lahore', type: 'Public',
          fee_text: null, five_year: null, five_year_note: '', fee_year: null, src: ['pu'], flag: 'Fee not yet verified. 50 seats; FSc Pre-Medical or equivalent.' }
      ],
      money: [
        { name: 'HEC Need-Based Scholarship', what: 'Full tuition plus PKR 6,000 a month stipend.', who: 'Students admitted on open merit at participating public universities. Self-finance students are not eligible.', src: ['hec_nbs'] },
        { name: 'Punjab CM Honhaar Scholarship', what: '100% tuition for selected subjects at Punjab public universities and colleges.', who: 'Merit-based; check whether DPT is on this year\'s list of disciplines.', src: ['honhaar'] },
        { name: 'University aid', what: 'Many private universities offer their own need- and merit-based scholarships.', who: 'Example: Riphah lists both for DPT. Ask each university\'s financial aid office.', src: ['riphah'] }
      ],
      doubts: [
        'Pay figures come from a survey with fewer than 20 respondents; real ranges may differ by city and employer.',
        'Riphah and Bahria fee pages do not state the year or campus.',
        'DUHS and Altamash fees are 2024-25 and have probably risen.',
        'Public Punjab and KP fees (PU, KMU) still need an official source.',
        'Whether DPT is included in the current Honhaar scholarship disciplines is unconfirmed.'
      ]
    }
  }
};
