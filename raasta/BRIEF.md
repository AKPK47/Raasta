# Project brief: "Raasta" (working name)

I'm building a website for my NUST Business School capstone ("Build anything with
Claude Code"). Start in plan mode: research, then show me a written plan before
changing any files.

## Goal
A free, mobile-first website that helps students who have just finished FSc, ICS,
ICom or A Levels in Pakistan pick a university field that leads to a realistic,
well-paid career. Most families only know two options, doctor or engineer. This
site should show students the wider range of good careers in Pakistan, match them
to ones that fit, and show them how to get there on any budget.

## Who it's for
- 17–19 year olds, mostly on phones, many on slow mobile data.
- Their parents, who often make the final decision. Results must be easy to share
  on WhatsApp and easy for a parent to understand.
- English first, with Urdu labels for the main headings, buttons and results.

## Features
1. Career explorer
   - 30–40 careers that really exist in Pakistan, well beyond MBBS and
     engineering. For example: chartered accountancy (CA/ACCA), actuarial
     science, data science and AI, software, cloud and cybersecurity, UX/product
     design, digital marketing, supply chain, fintech and banking, pharmacy
     (PharmD), physiotherapy (DPT), nursing, architecture, law, media and
     content, textile and industrial engineering, renewable energy,
     agritech/food science, aviation, civil services (CSS), freelancing and
     remote work, game development.
   - Each career gets a page: what the work is day to day, starting and mid-career
     pay ranges in PKR, how fast people grow in the career, demand in Pakistan
     and abroad, how many years until you're earning, which FSc/A-Level subjects
     it needs, and an honest "who this is NOT for".

2. Where to study
   - For each career: the matching degrees, and 5–10 universities that offer them
     across different cities, public and private (e.g. NUST, LUMS, IBA, FAST,
     GIKI, COMSATS, UET, PU, QAU, Habib, NED, AKU, IBA Sukkur, Virtual University).
   - For each one: approximate annual fee, entry test (NET, ECAT, MDCAT, SAT,
     LCAT, the university's own test), the usual admission window, and whether it
     is HEC-recognised (and PEC/PMDC/PCP-accredited where that applies).

3. Matching quiz (about 3 minutes, 12–15 questions)
   - Ask about: stream and subjects, an approximate marks band, interests (use a
     simple RIASEC-style approach: hands-on, analytical, creative, social,
     enterprising, organised), how soon they need to start earning (under 2 years
     / 4 years / happy to study 5+ years), their main goal (higher pay, fast
     growth, job stability, working abroad, freedom to work remotely, impact),
     family budget band, and whether they can move to another city.
   - Result: their top 5 careers, each with a plain-language "why this fits you",
     the trade-offs, and the next 3 steps. The results need a shareable link and
     a summary page that's easy to screenshot.
   - The matching logic has to be simple and visible: a weighted score I can read
     and adjust in one JSON file. No black box.

4. Low-income pathways
   - For each career, a "lower-cost route": cheaper public universities, Virtual
     University and AIOU, evening programmes, and starting at a TEVTA/NAVTTC
     diploma and moving up.
   - A scholarships directory: HEC need-based, provincial endowment funds (e.g.
     PEEF), university need-based aid and full-ride programmes (e.g. LUMS NOP,
     NUST, Habib, IBA). For each: who's eligible, what it covers, the deadline
     month, and a link.
   - An "earn while you learn" section: CA/ACCA, which let you start working
     early; DigiSkills.pk; Coursera (including its Financial Aid option); Google
     and Microsoft career certificates; freeCodeCamp. Be honest about which
     certificates Pakistani employers actually value and which they don't.

## Look and feel: "a student's notebook"
Every page should look like a page in a Pakistani student's school notebook
("copy"). It should feel hand-made and fun, while still being easy to read.

- Paper: a ruled-notebook background (faint blue lines, a red margin line on the
  left, a slightly off-white paper texture). Optional: punched holes or a spiral
  binding down the edge.
- Handwriting: headings in a handwritten-style font (e.g. Caveat, Patrick Hand or
  Kalam from Google Fonts, plus a handwritten-style Urdu font for the Urdu labels).
  Body text stays in a clean, readable font so long passages are easy to read.
- Notebook details, used where they fit:
  - Sticky notes (slightly rotated, with a soft shadow) for tips, "who this is
    NOT for" and scholarship deadlines.
  - Highlighter strokes (yellow, green, pink) behind key numbers and keywords,
    drawn in with a quick swipe animation when they scroll into view.
  - Washi tape strips holding cards, images and quiz results "onto" the page.
  - Hand-drawn doodles: circled words, underlines, arrows pointing to important
    things, stars in the margin.
  - Paper clips, a torn-paper edge for the quiz result, a "teacher's red pen"
    style for warnings, a rubber stamp style for "HEC recognised".
  - Index tabs sticking out of the side of the book for the main sections
    (Careers, Quiz, Universities, Scholarships, Earn While You Learn).
- Cursor: on desktop, the cursor is a pen. Every click draws a small hand-drawn
  checkmark where you clicked, which fades out after about a second. On phones
  (where there's no cursor), the same checkmark appears where the user taps.
- Opening animation: when the site opens, a closed school notebook appears in
  the middle of the screen, the cover swings open like a fairytale storybook, and
  the first page turns to reveal the home page (about 2–3 seconds). Include a
  "Skip" button, and only play the full animation on the first visit of a
  session; after that, use a quick version.
- Page turns: moving to a different section plays a page-flip animation, as if
  the book is flipping to that page. It must be fast (under about 0.7 seconds)
  so moving around never feels slow.
- Little animations for options: small looping animated doodles next to options
  and careers (e.g. a stethoscope for health, a calculator for CA, a laptop for
  software, coins for finance, a plane for "work abroad", a clock for "start
  earning soon"). They should look like pen doodles that match the notebook
  style.
- Performance and accessibility rules for all of the above:
  - Build animations with CSS, SVG or small Lottie files rather than heavy GIFs.
    Where a GIF-style animation is used, use animated WebP or SVG, each under
    about 100 KB.
  - Respect the "reduce motion" setting: if it's on, skip the book opening and
    page flips and show plain fades instead.
  - All doodles and icons are original or from properly licensed free sources
    (credit them on the sources page). No copyrighted characters.
  - Text must keep good contrast on the paper background. Highlighter never goes
    behind text where it would make it hard to read.
- Before building every page, make a single style-guide page that shows the
  paper, fonts, sticky notes, highlighter, washi tape, tabs, cursor, page flip
  and two or three doodles together, so I can approve the look first.

## Rules (put these into CLAUDE.md as well)
- Never invent a salary, fee, deadline or scholarship. Every number goes in a
  data file (careers.json, universities.json, scholarships.json) with a source
  URL and a checked_on date. Use official university and HEC sites for fees and
  admissions. For salaries, use sources such as Rozee.pk, Glassdoor/PayScale
  Pakistan pages, or published industry surveys, and show them as ranges labelled
  "estimate".
- If you can't find a figure, show "Not yet verified". Never leave a blank that
  looks like zero, and never guess.
- Don't rank universities yourself. Don't say one career is "better". Show the
  trade-offs and let the student decide.
- Keep the tone encouraging, never dismissive of medicine or engineering. The
  point is more options, not attacking the old ones.
- The site must work well on a 360px-wide phone and load quickly on 3G: the
  first screen should be usable within about 3 seconds, even with the book
  animation. Load animations and doodles after the main content. Use plain
  HTML/CSS/JS (a small page-flip or animation library is fine) unless you
  suggest something better in the plan and I agree.
- No sign-up and no tracking. Quiz answers stay in the browser.

## Where to start
- First, the notebook style-guide page described under "Look and feel". Wait
  for my approval before going on.
- Then build a vertical slice: 8 careers, the quiz, and the scholarships page,
  with fully sourced data. We expand to 30–40 careers only after I've checked
  those 8.
- Use subagents for the research: one for careers and salaries, one for
  universities and fees, one for scholarships and alternative pathways. Merge
  their findings, then list anything that looked doubtful so I can check it.

## What done looks like
- A working site I can open locally, with the quiz giving sensible results for
  3 test students I'll describe to you (e.g. a pre-medical student who doesn't
  want MBBS, an ICS student who needs to earn within 2 years, an A-Level student
  with a low budget who wants to work abroad).
- A sources page listing every link used.
- A script that flags any data older than 6 months.
- A MISTAKES.md file where we log every error you make and how we caught it.
