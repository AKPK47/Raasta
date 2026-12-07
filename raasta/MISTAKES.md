# Mistakes log

| Date | What the agent got wrong | How it was caught | Fix / rule added |
| --- | --- | --- | --- |
| 2026-11-28 | Book-opening animation showed the cover label mirrored once the cover swung open | Screenshot of the animation mid-way | Label and tape set to backface-visibility:hidden; rule added to CLAUDE.md |
| 2026-11-28 | Quiz checkbox tick was drawn too large and spilled out of its box over the option text | Screenshot of the quiz page with two options picked | Tick resized to sit inside the box |
| 2026-11-28 | Washi tape on cards overlapped the section heading above it | Phone-size screenshot | Added space above taped cards |
| 2026-11-28 | Urdu lines floated right-aligned under left-aligned English headings | Desktop screenshot | Urdu subtitle lines aligned with the heading |
| 2026-11-28 | First style guide used too many colours (three highlighters, three sticky colours, three tape patterns, coloured tabs) and simple doodles; looked cluttered | User review | Palette cut to paper, ink, one highlighter, red for warnings only; one sticky, one tape style; doodles redrawn as two-tone animated illustrations. Rule added to CLAUDE.md |
| 2026-11-28 | Polaroid frame stretched to the full grid column, and a "Not yet verified" label overflowed its card | Screenshots of the career page and style guide | Polaroids no longer stretch; fact rows wrap |
| 2026-11-28 | Background doodle tile was URL-encoded with mixed quotes, which silently broke the whole page background (no paper, no lines) | Screenshot after the change | Re-encoded the SVG with %22 quotes; always screenshot after changing background layers |
| 2026-11-28 | Agent drew a piggy bank and a pink-heavy palette for a Pakistani, gender-neutral audience | User feedback | Gullak instead of piggy bank; sage/blue/kraft palette; stars instead of hearts; audience rule added to CLAUDE.md |
| 2026-11-28 | Wrapping heading letters in spans made the ribbon style (h2 span) apply to every letter, exploding the headings | Screenshot | Ribbon rules now target only the direct child (h2>span) |

## Pre-deployment review (2026-11-28)
- Seven leftover sources from the removed Job market page (unemployment, poverty) were still in data/market.js. Removed.
- The catalogue note said every ↗ note was "official data" and to "hover" for the source. Some are market research or US data, and phones can't hover. Reworded.
- The quiz ignored the "about 4 years" and "5+ years" answers. They now count a little.
- Every page had the same browser-tab title, and keyboard and screen-reader users weren't moved to the new page after a click. Fixed: the title changes and focus moves to the page heading.
- No page description, share preview or favicon for when the link is shared on WhatsApp. Added.
- The intro could only be skipped with the mouse. The Skip button now has focus and Escape also skips.

## Accuracy cross-check (2026-11-29)
Every figure was re-checked against its live source. Corrected:
- US job projections were out of date: BLS now gives 2025-35 figures (actuaries +9%, logisticians +18%), not the 2024-34 figures (+22%, +17%) we showed.
- Pharma exports: the source says "highest in Pakistan's history", not "fastest growth in two decades".
- Pilots: Boeing's "more than triple" was about all aviation staff in South and Southeast Asia, not pilots. Now shows 45,000 pilots needed in South Asia.
- Project managers: "Top 15" was not in the source; reworded to what WEF says.
- Farm jobs: removed an unsourced "driven by the green transition".
- Oral health: now uses WHO's exact "45%" and "three in four".
- Freelancer earnings: moved to a source that loads, and added the 50% rise it reports.
- DigiSkills: the "Batch-05 opened 2 November" date could not be confirmed on the official site; replaced with general advice. NAVTTC's Takamol programme is closed; removed.
- Google certificates: partner names were not in the source; removed.
- Career guides: Air University fees are from the Kamra campus sheet (label fixed); removed an unsourced claim that IBA runs its own test; removed unsourced pay caveats (e.g. "your own clinic can earn more"); fee years that the source does not state now say "not stated".

## Pre-deployment test (2026-11-29)
- Served the site over http under /raasta/ exactly as GitHub Pages will. All pages, 3 screen widths, quiz,
  filters, deep links, back/forward, reduced motion, no JavaScript and blocked fonts: 0 errors, 0 failed requests.
- The test itself first raised two false alarms (it checked the intro before its fade-out finished, and counted the
  font requests it had blocked on purpose as errors). Fixed the test, not the site.

## Deployment (2026-11-29)
- First upload put the site inside a `raasta/` folder and skipped the hidden `.github` folder, so GitHub Pages showed a 404.
  Fixed by publishing through a workflow at the repo root that serves the `raasta/` folder.
- While removing the school credit line in GitHub's web editor, a paste went into the middle of `index.html` and duplicated
  181 lines (the "select all" command didn't reach the editor). Caught by checking the committed file; restored in the next commit.

## Final verification (2026-12-07)
- I reported the weekly source check as "passing" because its runs were green. In fact it had opened two issues listing
  broken links; the job is set not to fail. Lesson: read the issues, not just the tick.
- The checker only loaded 4 of the 5 data files, so the 57 sources behind career guides (pay, fees, entry tests) were never
  checked. Added `data/guides.js`.
- It also counted sites that refuse connections from its overseas server as "broken". Opened each by hand from Pakistan:
  Punjab Honhaar and both DigiSkills pages work fine. They are now listed as "check by hand", not broken.
- Genuinely broken and fixed: Hajvery University and DUHS moved their DPT pages (new official pages confirm the same
  60% / Pre-Medical / Sindh domicile facts); the legal-market report moved and was updated, so the Law growth chart now
  shows its newer figures (US$1.15 trillion in 2025 to 1.95 trillion by 2035).
- Foundation University's page shows a "verify you're human" check to automated tools; real visitors pass it. Left as is.
- New home-page card strip: moving to a card with the keyboard parked it one card left of centre (off-by-one). Fixed.
- On phones the "need help?" panel slid in sideways because its opening animation and its centring both used the same
  CSS property. Centred it with a margin instead.
- Uploading these fixes: GitHub's web editor saved `growth.js` with the old copy still underneath, and seven other saves
  silently didn't happen, because keyboard shortcuts weren't reaching the (minimised) browser window. Caught by comparing
  every file's fingerprint with the tested copy; re-uploaded as finished files and verified each one.
- Full link check (all 104 sources): 92 fine, 1 broken, 11 that the automated checker couldn't open. Opened all 12 by hand:
  - UET Lahore removed its fee page. The old figure was also mislabelled: "Rs 50,577 a semester" was really the second
    instalment of the first semester in the 2023 table. Now shows UET's official Fall 2026 breakup (via Maqsad):
    Rs 68,067 a semester, Rs 107,871 for the first, about Rs 674,000 for 4 years.
  - Nursing pay linked to WageIndicator's internal test server, which asks for a login. Switched to the public page
    (same figures).
  - Three entry-test facts came from pmdc.org.pk, which doesn't say who runs it, isn't the medical council's site and
    doesn't load from Pakistan. Replaced with UET's ECAT portal, UAF's own news page and AKU's 2026-27 admissions document.
    ECAT's "held in July, 30% of merit" couldn't be confirmed officially (2026 had two rounds; weightings online disagree),
    so it now says only what UET states: compulsory, more than one attempt allowed, best score counts.
  - Punjab University College of Pharmacy's own site has an expired security certificate, so visitors see a warning.
    The figures are right and it's the official notice; the university needs to renew the certificate.
  - Working, but blocking automated checks: Foundation University, Boeing, Punjab Honhaar, DigiSkills, FPSC, Parhlai.
- Lag on the home page: the new card strip redrew all 54 cards and their animated icons every frame, even off screen.
  Measured 13-16 frames a second on a slowed-down CPU. Now only on-screen cards are drawn, the strip stops when not visible,
  and icons anywhere on the site pause when scrolled away: 57-60 frames a second.
